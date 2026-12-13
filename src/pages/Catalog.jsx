import { useState } from 'react';
import { Link, useLoaderData, useOutletContext } from 'react-router';
import { HomeOverview } from '../components/HomeOverview.jsx';

const ALL_CATEGORY = 'Todos';
const CATEGORIES = [ALL_CATEGORY, 'Fuerza', 'Cardio', 'Movilidad'];
const CATEGORY_MARK = { Fuerza: '▰', Cardio: '↗', Movilidad: '≈' };

export function Catalog() {
    const workouts = useLoaderData();
    const { plan } = useOutletContext();
    const [category, setCategory] = useState(ALL_CATEGORY);
    const [query, setQuery] = useState('');
    const search = query.trim().toLocaleLowerCase('es');
    const visible = workouts.filter(workout =>
        (category === ALL_CATEGORY || workout.category === category)
        && workout.title.toLocaleLowerCase('es').includes(search));

    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <h1>Entrena a<br />tu ritmo<span>.</span></h1>
                    <p>Encuentra tu próxima rutina y organiza tus entrenamientos en un plan personal.</p>
                    <Link className="button button-lime" to="#catalog-heading">Explorar rutinas <span aria-hidden="true">↓</span></Link>
                </div>
            </section>

            <HomeOverview workouts={workouts} plan={plan} />

            <section className="catalog" aria-labelledby="catalog-heading">
                <div className="catalog-heading">
                    <h2 id="catalog-heading" tabIndex={-1}>Entrenamientos</h2>
                    <label className="search">Buscar por nombre
                        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
                            placeholder="Ej. fuerza total" />
                    </label>
                </div>
                <div className="filters">
                    <div className="categories" aria-label="Filtrar por categoría" role="group">
                        {CATEGORIES.map(option => (
                            <button key={option} type="button" data-category={option} aria-pressed={category === option}
                                onClick={() => setCategory(option)}>
                                {option}
                            </button>
                        ))}
                    </div>
                    <span className="result-count" role="status">{visible.length} {visible.length === 1 ? 'rutina' : 'rutinas'}</span>
                </div>

                {workouts.length === 0 && <p className="empty">Aún no hay entrenamientos en el catálogo.</p>}
                {workouts.length > 0 && visible.length === 0 && (
                    <p className="empty">No hay entrenamientos que coincidan con estos filtros.</p>
                )}
                {visible.length > 0 && (
                    <ul className="cards grid grid-cols-1 gap-4 tablet:grid-cols-2 desktop:grid-cols-3">
                        {visible.map(workout => (
                            <li key={workout.id} className="min-w-0">
                                <article className="card">
                                    <div className="card-meta">
                                        <span className="category" data-category={workout.category}>
                                            <span aria-hidden="true">{CATEGORY_MARK[workout.category]}</span> {workout.category}
                                        </span>
                                        <span>{workout.duration} min</span>
                                    </div>
                                    <h3>{workout.title}</h3>
                                    <p>{workout.description}</p>
                                    <Link className="card-link" to={`/entrenamientos/${workout.id}`}
                                        aria-label={`Ver detalle de ${workout.title}`}>
                                        Ver detalle <span aria-hidden="true">↗</span>
                                    </Link>
                                </article>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </>
    );
}
