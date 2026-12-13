import { jest } from '@jest/globals';
import { act, screen } from '@testing-library/react';
import { createRoot } from 'react-dom/client';
import { startApp } from '../src/startApp.jsx';

const startWorker = jest.fn();
jest.unstable_mockModule('../src/mocks/browser.js', () => ({
    worker: { start: startWorker },
}));

let root;

beforeEach(() => {
    document.body.innerHTML = '<div id="root"></div>';
    root = createRoot(document.getElementById('root'));
    startWorker.mockReset();
});

afterEach(async () => {
    await act(async () => root.unmount());
    document.head.innerHTML = '';
    window.history.replaceState(null, '', '/');
});

test('inicia MSW antes de cargar el catálogo REST', async () => {
    startWorker.mockImplementationOnce(() => {
        expect(document.getElementById('root')).toBeEmptyDOMElement();
    });

    await act(async () => startApp(root, false));

    expect(await screen.findByRole('heading', { name: 'Fuerza total' })).toBeVisible();
    expect(startWorker).toHaveBeenCalledWith({
        onUnhandledRequest: 'bypass',
        quiet: true,
        serviceWorker: { url: 'http://localhost/mockServiceWorker.js' },
    });
});

test('abre un detalle por hash y carga el worker desde la subcarpeta publicada', async () => {
    window.history.replaceState(null, '', '/fitness-demo/#/entrenamientos/cardio-por-intervalos');
    document.head.innerHTML = '<base href="./">';

    await act(async () => startApp(root, true));

    expect(await screen.findByRole('heading', { name: 'Cardio por intervalos' })).toBeVisible();
    expect(screen.getByText('Escaladores')).toBeVisible();
    expect(startWorker).toHaveBeenCalledWith({
        onUnhandledRequest: 'bypass',
        quiet: true,
        serviceWorker: { url: 'http://localhost/fitness-demo/mockServiceWorker.js' },
    });
});

test('ofrece volver a cargar si el worker no arranca', async () => {
    startWorker.mockRejectedValueOnce(new Error('Service Worker no disponible'));

    await act(async () => startApp(root, false));

    expect(screen.getByRole('heading', { name: 'No se pudo iniciar Fitness' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Volver a cargar' })).toBeVisible();
});
