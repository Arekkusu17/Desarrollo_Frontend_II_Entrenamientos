import { Link } from 'react-router';
import { PlanProgress } from './PlanProgress.jsx';

export function HomeOverview({ workouts, plan }) {
    const shortest = workouts.reduce((current, workout) =>
        workout.duration < current.duration ? workout : current, workouts[0]);

    return (
        <div className="home-overview">
            {shortest && (
                <section className="home-panel home-quick" aria-labelledby="quick-heading">
                    <div className="home-panel-copy">
                        <h2 id="quick-heading">Rutina corta</h2>
                        <p className="home-quick-title">{shortest.title}</p>
                        <div className="home-quick-meta">
                            <span className="category" data-category={shortest.category}>{shortest.category}</span>
                            <span>{shortest.duration} min</span>
                        </div>
                    </div>
                    <Link className="button button-outline" to={`/entrenamientos/${shortest.id}`}
                        aria-label={`Abrir rutina corta: ${shortest.title}`}>
                        Ver rutina <span aria-hidden="true">↗</span>
                    </Link>
                </section>
            )}
            <section className="home-panel home-plan" aria-labelledby="home-plan-heading">
                <div className="home-panel-copy">
                    <h2 id="home-plan-heading">Mi plan</h2>
                    {plan.length > 0
                        ? <PlanProgress plan={plan} />
                        : <p className="home-plan-empty">Guarda una rutina para empezar a registrar tu progreso.</p>}
                </div>
                <Link className="home-plan-link" to="/plan">
                    Abrir mi plan <span aria-hidden="true">→</span>
                </Link>
            </section>
        </div>
    );
}
