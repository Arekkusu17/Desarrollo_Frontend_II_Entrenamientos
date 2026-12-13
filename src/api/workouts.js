import { appUrl } from '../appUrl.js';

export const isText = value => typeof value === 'string' && value.trim().length > 0;

export function isSummary(workout) {
    return workout && isText(workout.id) && isText(workout.title)
        && isText(workout.category) && isText(workout.description)
        && Number.isInteger(workout.duration) && workout.duration > 0;
}

export async function loadWorkouts({ request }) {
    const response = await fetch(appUrl('api/workouts'), {
        signal: request.signal,
    });
    if (!response.ok) {
        throw new Error('No se pudo cargar el catálogo.');
    }

    const workouts = await response.json();
    if (!Array.isArray(workouts) || !workouts.every(isSummary)) {
        throw new Error('El catálogo recibido no es válido.');
    }

    return workouts;
}
