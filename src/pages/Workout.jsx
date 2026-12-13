import { Link, useLoaderData, useOutletContext } from 'react-router';
import { NotFound } from './NotFound.jsx';

export function Workout() {
    const workout = useLoaderData();
    const { plan, addWorkout } = useOutletContext();

    if (!workout) {
        return <NotFound workout />;
    }

    const isSaved = plan.some(entry => entry.id === workout.id);

    return (
        <div className="standalone detail">
            <Link className="back-link" to="/">← Volver al catálogo</Link>
            <div className="detail-header">
                <span className="category" data-category={workout.category}>{workout.category}</span>
                <h1>{workout.title}</h1>
                <p>{workout.description}</p>
                <dl className="metrics">
                    <div><dt>Duración</dt><dd>{workout.duration} min</dd></div>
                    <div><dt>Calorías estimadas</dt><dd>{workout.calories} kcal</dd></div>
                </dl>
                {isSaved ? (
                    <Link className="button button-lime" to="/plan">Ver en mi plan</Link>
                ) : (
                    <button className="button button-lime" onClick={() => addWorkout(workout)}>Agregar a mi plan</button>
                )}
            </div>
            <section className="exercise-section" aria-labelledby="exercise-heading">
                <h2 id="exercise-heading">Ejercicios</h2>
                {workout.exercises.length === 0 ? (
                    <p className="empty">Aún no hay ejercicios para este entrenamiento.</p>
                ) : (
                    <ol className="exercise-list">
                        {workout.exercises.map(exercise => (
                            <li key={exercise.name}><strong>{exercise.name}</strong><span>{exercise.repetitions}</span></li>
                        ))}
                    </ol>
                )}
            </section>
        </div>
    );
}
