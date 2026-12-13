import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { routes } from './App.jsx';
import './styles.css';

const root = createRoot(document.getElementById('root'));

try {
    const { worker } = await import('./mocks/browser.js');
    await worker.start({ onUnhandledRequest: 'bypass', quiet: true });
    root.render(<RouterProvider router={createBrowserRouter(routes)} />);
} catch {
    root.render(
        <main className="shell standalone">
            <h1>No se pudo iniciar Fitness</h1>
            <p role="alert">La simulación de datos requiere un navegador con Service Workers en localhost o HTTPS.</p>
        </main>,
    );
}
