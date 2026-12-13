const GET_WORKOUT = `
    query GetWorkout($id: ID!) {
        workout(id: $id) {
            id
            title
            category
            duration
            description
            calories
            exercises { name repetitions }
        }
    }
`;

const isText = value => typeof value === 'string' && value.trim().length > 0;

function isSummary(workout) {
    return workout && isText(workout.id) && isText(workout.title)
        && isText(workout.category) && isText(workout.description)
        && Number.isInteger(workout.duration) && workout.duration > 0;
}

function isDetail(workout) {
    return isSummary(workout) && Number.isInteger(workout.calories)
        && workout.calories >= 0 && Array.isArray(workout.exercises)
        && workout.exercises.every(exercise =>
            exercise && isText(exercise.name) && isText(exercise.repetitions));
}

export async function loadWorkouts({ request }) {
    const response = await fetch(new URL('/api/workouts', request.url), {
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

export async function loadWorkout({ request, params }) {
    const response = await fetch(new URL('/graphql', request.url), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            operationName: 'GetWorkout',
            query: GET_WORKOUT,
            variables: { id: params.id },
        }),
        signal: request.signal,
    });
    if (!response.ok) {
        throw new Error('No se pudo cargar el entrenamiento.');
    }

    const { data, errors } = await response.json();
    if (errors?.length) {
        throw new Error('No se pudo cargar el entrenamiento.');
    }
    if (data?.workout === null) {
        return null;
    }
    if (!isDetail(data?.workout) || data.workout.id !== params.id) {
        throw new Error('El entrenamiento recibido no es válido.');
    }

    return data.workout;
}
