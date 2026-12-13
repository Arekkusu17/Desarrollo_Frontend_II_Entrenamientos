import { useState } from 'react';
import {
    Link, NavLink, Outlet, useNavigation, useRevalidator,
} from 'react-router';
import { loadWorkout, loadWorkouts } from './api/workouts.js';
import { Catalog } from './pages/Catalog.jsx';
import { Workout } from './pages/Workout.jsx';
import { Plan } from './pages/Plan.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { readPlan, savePlan } from './plan.js';

function Layout() {
    const [plan, setPlan] = useState(readPlan);
    const [storageError, setStorageError] = useState(false);
    const navigation = useNavigation();

    function updatePlan(nextPlan) {
        try {
            savePlan(nextPlan);
            setPlan(nextPlan);
            setStorageError(false);
        } catch {
            setStorageError(true);
        }
    }

    function addWorkout({ id, title, duration }) {
        updatePlan([...plan, { id, title, duration, completed: false }]);
    }

    function toggleWorkout(id) {
        updatePlan(plan.map(entry => entry.id === id
            ? { ...entry, completed: !entry.completed }
            : entry));
    }

    function removeWorkout(id) {
        updatePlan(plan.filter(entry => entry.id !== id));
    }

    return (
        <>
            <a className="skip" href="#main">Saltar al contenido</a>
            <header className="site-header">
                <div className="shell header-inner">
                    <Link className="brand" to="/" aria-label="Fitness, inicio">
                        <span className="brand-symbol" aria-hidden="true">F</span>
                        Fitness<span className="brand-dot" aria-hidden="true">.</span>
                    </Link>
                    <nav aria-label="Navegación principal">
                        <NavLink to="/" end>Entrenamientos</NavLink>
                        <NavLink to="/plan">Mi plan <span className="nav-count">{plan.length}</span></NavLink>
                    </nav>
                </div>
            </header>
            <main id="main" className="shell">
                {storageError && <p className="notice" role="alert">No se pudo guardar el cambio en este navegador.</p>}
                {navigation.state === 'loading' && <p role="status" className="loading">Cargando…</p>}
                <Outlet context={{ plan, addWorkout, toggleWorkout, removeWorkout }} />
            </main>
            <footer className="site-footer">
                <div className="shell footer-inner"><span>Fitness</span><span>Desarrollo Frontend II</span></div>
            </footer>
        </>
    );
}

function Loading() {
    return <p className="shell loading" role="status">Cargando entrenamientos…</p>;
}

function RequestError() {
    const revalidator = useRevalidator();
    return (
        <section className="standalone">
            <h1>No pudimos cargar los datos</h1>
            <p role="alert">Ocurrió un problema al consultar el entrenamiento o el catálogo.</p>
            <button className="button" disabled={revalidator.state === 'loading'} onClick={() => revalidator.revalidate()}>
                Reintentar
            </button>
            <Link className="text-link" to="/">Ir al catálogo</Link>
        </section>
    );
}

export const routes = [{
    Component: Layout,
    HydrateFallback: Loading,
    children: [
        { index: true, Component: Catalog, loader: loadWorkouts, ErrorBoundary: RequestError },
        { path: 'entrenamientos/:id', Component: Workout, loader: loadWorkout, ErrorBoundary: RequestError },
        { path: 'plan', Component: Plan },
        { path: '*', Component: NotFound },
    ],
}];
