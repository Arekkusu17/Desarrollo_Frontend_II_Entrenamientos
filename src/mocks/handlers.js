import { graphql, http, HttpResponse } from 'msw';
import { workouts } from './workouts.js';

export const handlers = [
    http.get(/\/api\/workouts$/, () => HttpResponse.json(
        workouts.map(({ id, title, category, duration, description }) => ({
            id, title, category, duration, description,
        })),
    )),
    graphql.link(/\/graphql$/).query('GetWorkout', ({ variables }) => {
        const workout = workouts.find(({ id }) => id === variables.id);

        return HttpResponse.json({
            data: { workout: workout ?? null },
        });
    }),
];
