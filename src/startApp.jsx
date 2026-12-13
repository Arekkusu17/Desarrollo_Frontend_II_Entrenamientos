import { StrictMode } from 'react';
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router';
import { createRoutes } from './App.jsx';
import { appUrl } from './appUrl.js';

export async function startApp(root, useHashRouting) {
    try {
        const { worker } = await import('./mocks/browser.js');
        await worker.start({
            onUnhandledRequest: 'bypass',
            quiet: true,
            serviceWorker: { url: appUrl('mockServiceWorker.js') },
        });
        const createRouter = useHashRouting ? createHashRouter : createBrowserRouter;
        const router = createRouter(createRoutes());
        root.render(<StrictMode><RouterProvider router={router} /></StrictMode>);
    } catch {
        root.render(
            <main className="shell standalone">
                <h1>No se pudo iniciar Fitness</h1>
                <p role="alert">Comprueba que el navegador admite Service Workers y vuelve a cargar.</p>
                <button className="button" onClick={() => window.location.reload()}>Volver a cargar</button>
            </main>,
        );
    }
}
