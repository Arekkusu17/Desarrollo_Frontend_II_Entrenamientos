import { Link, useOutletContext } from 'react-router';

export function Plan() {
    const { plan, toggleWorkout, removeWorkout } = useOutletContext();
    const completed = plan.filter(entry => entry.completed).length;

    return (
        <section className="standalone personal-plan">
            <Link className="back-link" to="/">← Volver al catálogo</Link>
            <h1>Mi plan</h1>
            {plan.length === 0 ? (
                <div className="empty">
                    <p>Todavía no has agregado entrenamientos a tu plan.</p>
                    <Link className="button" to="/">Explorar rutinas</Link>
                </div>
            ) : (
                <>
                    <p role="status">{completed} de {plan.length} completados</p>
                    <progress aria-label="Progreso del plan" value={completed} max={plan.length} />
                    <ul className="plan-list">
                        {plan.map(entry => (
                            <li key={entry.id}>
                                <div>
                                    <Link to={`/entrenamientos/${entry.id}`}>{entry.title}</Link>
                                    <span>{entry.duration} min</span>
                                </div>
                                <label>
                                    <input type="checkbox" checked={entry.completed}
                                        onChange={() => toggleWorkout(entry.id)} />
                                    Completado
                                </label>
                                <button className="button button-outline" aria-label={`Quitar ${entry.title} del plan`}
                                    onClick={() => removeWorkout(entry.id)}>Quitar</button>
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    );
}
