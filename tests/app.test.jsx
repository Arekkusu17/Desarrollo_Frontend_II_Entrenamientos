import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { jest } from '@jest/globals';
import { graphql, http, HttpResponse } from 'msw';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { createRoutes } from '../src/App.jsx';
import { server } from './setup.js';

function renderApp(path = '/') {
    const user = userEvent.setup();
    render(<RouterProvider router={createMemoryRouter(createRoutes(), { initialEntries: [path] })} />);
    return user;
}

test('muestra el título, la duración y la categoría obtenidos por REST', async () => {
    renderApp();

    const heading = await screen.findByRole('heading', { name: 'Fuerza total' });
    const card = within(heading.closest('article'));
    expect(card.getByText('40 min')).toBeVisible();
    expect(card.getByText('Fuerza')).toBeVisible();
    expect(screen.getAllByRole('article')).toHaveLength(6);
});

test('combina el filtro por categoría con la búsqueda y comunica resultados vacíos', async () => {
    const user = renderApp();

    await user.click(await screen.findByRole('button', { name: 'Cardio' }));
    expect(screen.getByRole('button', { name: 'Cardio' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('article')).toHaveLength(2);

    const search = screen.getByRole('searchbox', { name: 'Buscar por nombre' });
    await user.type(search, '  INTERVALOS ');
    expect(screen.getByRole('heading', { name: 'Cardio por intervalos' })).toBeVisible();
    expect(screen.getAllByRole('article')).toHaveLength(1);

    await user.type(search, 'xyz');
    expect(screen.getByText('No hay entrenamientos que coincidan con estos filtros.')).toBeVisible();
});

test('abre el detalle GraphQL desde un entrenamiento del catálogo', async () => {
    const user = renderApp();
    await user.click(await screen.findByRole('link', { name: 'Ver detalle de Fuerza total' }));

    expect(await screen.findByRole('heading', { name: 'Fuerza total', level: 1 })).toBeVisible();
    expect(screen.getByText('Sentadilla goblet')).toBeVisible();
    expect(screen.getByText('3 series de 12')).toBeVisible();
    expect(screen.getByText('240 kcal')).toBeVisible();
});

test('reintenta tras un error REST y recupera el catálogo', async () => {
    server.use(http.get('*/api/workouts', () => HttpResponse.json({}, { status: 500 }), { once: true }));
    const user = renderApp();

    await user.click(await screen.findByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByRole('heading', { name: 'Fuerza total' })).toBeVisible();
});

test('presenta un error ante una respuesta REST con campos inválidos', async () => {
    server.use(http.get('*/api/workouts', () => HttpResponse.json([{ id: 'incompleto' }])));
    renderApp();

    expect(await screen.findByRole('heading', { name: 'No pudimos cargar los datos' })).toBeVisible();
});

test.each([
    ['error de GraphQL', () => HttpResponse.json({ errors: [{ message: 'Fallo simulado' }] })],
    ['error HTTP', () => HttpResponse.json({}, { status: 503 })],
    ['detalle incompleto', () => HttpResponse.json({ data: { workout: { id: 'fuerza-total' } } })],
])('maneja %s en el detalle', async (_scenario, reply) => {
    server.use(graphql.link('*/graphql').query('GetWorkout', reply));
    renderApp('/entrenamientos/fuerza-total');

    expect(await screen.findByRole('heading', { name: 'No pudimos cargar los datos' })).toBeVisible();
});

test.each([
    ['/entrenamientos/no-existe', 'Entrenamiento no encontrado'],
    ['/no-existe', 'Página no encontrada'],
])('ofrece volver al catálogo desde %s', async (path, title) => {
    const user = renderApp(path);
    expect(await screen.findByRole('heading', { name: title })).toBeVisible();
    await user.click(screen.getByRole('link', { name: 'Volver al catálogo' }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos' })).toBeVisible();
});

test('guarda una rutina, registra su progreso y permite quitarla', async () => {
    const user = renderApp('/entrenamientos/fuerza-total');

    await user.click(await screen.findByRole('button', { name: 'Agregar a mi plan' }));
    await user.click(screen.getByRole('link', { name: 'Ver en mi plan' }));
    const completed = screen.getByRole('checkbox', { name: 'Completado' });

    expect(completed).not.toBeChecked();
    await user.click(completed);
    expect(completed).toBeChecked();
    expect(screen.getByRole('progressbar')).toHaveValue(1);
    expect(JSON.parse(window.localStorage.getItem('fitness:plan'))).toEqual([
        { id: 'fuerza-total', title: 'Fuerza total', duration: 40, completed: true },
    ]);

    await user.click(screen.getByRole('button', { name: 'Quitar Fuerza total del plan' }));
    expect(screen.getByText('Todavía no has agregado entrenamientos a tu plan.')).toBeVisible();
});

test('recupera un plan guardado y descarta entradas inválidas', async () => {
    window.localStorage.setItem('fitness:plan', JSON.stringify([
        { id: 'fuerza-total', title: 'Fuerza total', duration: 40, completed: true },
        null,
        { id: 'incompleto' },
    ]));
    renderApp('/plan');

    expect(await screen.findByRole('checkbox', { name: 'Completado' })).toBeChecked();
    expect(screen.getByText('1 de 1 completados')).toBeVisible();
});

test('un almacenamiento ilegible no impide abrir el plan', async () => {
    window.localStorage.setItem('fitness:plan', '{');
    renderApp('/plan');

    expect(await screen.findByText('Todavía no has agregado entrenamientos a tu plan.')).toBeVisible();
});

test('avisa si el navegador rechaza el guardado y conserva el plan previo', async () => {
    const user = renderApp('/entrenamientos/fuerza-total');
    const add = await screen.findByRole('button', { name: 'Agregar a mi plan' });
    const storageWrite = jest.spyOn(window.Storage.prototype, 'setItem').mockImplementation(() => {
        throw new Error('Almacenamiento deshabilitado');
    });

    try {
        await user.click(add);
        expect(screen.getByRole('alert')).toHaveTextContent('No se pudo guardar');
        expect(screen.getByRole('button', { name: 'Agregar a mi plan' })).toBeVisible();
    } finally {
        storageWrite.mockRestore();
    }
});

test('enfoca el título del catálogo al acceder desde la navegación', async () => {
    const user = renderApp('/plan');

    await user.click(await screen.findByRole('link', { name: 'Entrenamientos' }));
    expect(await screen.findByRole('heading', { name: 'Entrenamientos' })).toHaveFocus();
});

test('distingue un catálogo sin rutinas de una búsqueda sin coincidencias', async () => {
    server.use(http.get('*/api/workouts', () => HttpResponse.json([])));
    renderApp();

    expect(await screen.findByText('Aún no hay entrenamientos en el catálogo.')).toBeVisible();
    expect(screen.queryByText('No hay entrenamientos que coincidan con estos filtros.')).not.toBeInTheDocument();
});

test('reintenta el detalle GraphQL tras un error temporal', async () => {
    server.use(graphql.link('*/graphql').query('GetWorkout', () => HttpResponse.json({
        errors: [{ message: 'Fallo temporal' }],
    }), { once: true }));
    const user = renderApp('/entrenamientos/fuerza-total');

    await user.click(await screen.findByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByText('Sentadilla goblet')).toBeVisible();
});

test('conserva la ficha si el entrenamiento todavía no tiene ejercicios', async () => {
    server.use(graphql.link('*/graphql').query('GetWorkout', () => HttpResponse.json({
        data: {
            workout: {
                id: 'fuerza-total',
                title: 'Fuerza total',
                duration: 40,
                category: 'Fuerza',
                description: 'Rutina en preparación',
                calories: 240,
                exercises: [],
            },
        },
    })));
    renderApp('/entrenamientos/fuerza-total');

    expect(await screen.findByRole('heading', { name: 'Fuerza total' })).toBeVisible();
    expect(screen.getByText('Aún no hay ejercicios para este entrenamiento.')).toBeVisible();
});

test('destaca la rutina más corta disponible y permite abrir su detalle', async () => {
    const user = renderApp();

    const summary = await screen.findByRole('region', { name: 'Rutina corta' });
    expect(within(summary).getByText('15 min')).toBeVisible();
    await user.click(within(summary).getByRole('link', {
        name: 'Abrir rutina corta: Movilidad de espalda',
    }));

    expect(await screen.findByRole('heading', { name: 'Movilidad de espalda', level: 1 })).toBeVisible();
});

test('muestra el progreso guardado en el inicio y enlaza con el plan', async () => {
    window.localStorage.setItem('fitness:plan', JSON.stringify([
        { id: 'fuerza-total', title: 'Fuerza total', duration: 40, completed: true },
        { id: 'tren-superior', title: 'Tren superior', duration: 35, completed: false },
    ]));
    const user = renderApp();

    const summary = await screen.findByRole('region', { name: 'Mi plan' });
    expect(within(summary).getByRole('status')).toHaveTextContent('1 de 2 completados');
    expect(within(summary).getByRole('progressbar')).toHaveValue(1);
    await user.click(within(summary).getByRole('link', { name: 'Abrir mi plan' }));
    expect(await screen.findByRole('heading', { name: 'Mi plan', level: 1 })).toBeVisible();
});
