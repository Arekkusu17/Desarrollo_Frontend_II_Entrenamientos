import { ApolloClient, HttpLink, InMemoryCache, gql } from '@apollo/client';
import { appUrl } from '../appUrl.js';
import { isSummary, isText } from './workouts.js';

const GET_WORKOUT = gql`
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

function isDetail(workout) {
    return isSummary(workout) && Number.isInteger(workout.calories)
        && workout.calories >= 0 && Array.isArray(workout.exercises)
        && workout.exercises.every(exercise =>
            exercise && isText(exercise.name) && isText(exercise.repetitions));
}

export function createWorkoutClient() {
    return new ApolloClient({
        link: new HttpLink({ uri: appUrl('graphql') }),
        cache: new InMemoryCache(),
        queryDeduplication: false,
    });
}

export async function loadWorkout(client, { request, params }) {
    const { data } = await client.query({
        query: GET_WORKOUT,
        variables: { id: params.id },
        fetchPolicy: 'no-cache',
        context: {
            fetchOptions: { signal: request.signal },
        },
    });
    if (data?.workout === null) {
        return null;
    }
    if (!isDetail(data?.workout) || data.workout.id !== params.id) {
        throw new Error('El entrenamiento recibido no es válido.');
    }

    return data.workout;
}
