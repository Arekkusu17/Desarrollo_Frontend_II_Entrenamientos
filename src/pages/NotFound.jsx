import { Link } from 'react-router';

export function NotFound({ workout = false }) {
    return (
        <section className="standalone">
            <h1>{workout ? 'Entrenamiento no encontrado' : 'Página no encontrada'}</h1>
            <Link className="button" to="/">Volver al catálogo</Link>
        </section>
    );
}
