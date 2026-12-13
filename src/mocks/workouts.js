export const workouts = [
    {
        id: 'fuerza-total', title: 'Fuerza total', category: 'Fuerza', duration: 40, calories: 240,
        description: 'Trabaja los principales grupos musculares en una sesión con mancuernas.',
        exercises: [
            { name: 'Sentadilla goblet', repetitions: '3 series de 12' },
            { name: 'Remo con mancuernas', repetitions: '3 series de 10' },
            { name: 'Peso muerto rumano', repetitions: '3 series de 10' },
        ],
    },
    {
        id: 'cardio-por-intervalos', title: 'Cardio por intervalos', category: 'Cardio', duration: 25, calories: 210,
        description: 'Alterna bloques de esfuerzo y recuperación para trabajar tu resistencia.',
        exercises: [
            { name: 'Marcha rápida', repetitions: '1 ronda de 5 min' },
            { name: 'Escaladores', repetitions: '4 rondas de 30 s' },
            { name: 'Jumping jacks', repetitions: '4 rondas de 30 s' },
        ],
    },
    {
        id: 'movilidad-de-cadera', title: 'Movilidad de cadera', category: 'Movilidad', duration: 20, calories: 70,
        description: 'Dedica unos minutos a mover caderas y zona lumbar con ejercicios controlados.',
        exercises: [
            { name: 'Rotación 90/90', repetitions: '2 series de 8 por lado' },
            { name: 'Círculos de cadera', repetitions: '2 series de 10 por lado' },
            { name: 'Estiramiento de flexores', repetitions: '2 rondas de 30 s por lado' },
        ],
    },
    {
        id: 'tren-superior', title: 'Tren superior', category: 'Fuerza', duration: 35, calories: 180,
        description: 'Entrena hombros, espalda y brazos con mancuernas y tu propio peso.',
        exercises: [
            { name: 'Flexiones', repetitions: '3 series de 8' },
            { name: 'Press de hombros', repetitions: '3 series de 10' },
            { name: 'Curl de bíceps', repetitions: '3 series de 12' },
        ],
    },
    {
        id: 'cardio-bajo-impacto', title: 'Cardio de bajo impacto', category: 'Cardio', duration: 30, calories: 150,
        description: 'Trabaja la resistencia con pasos continuos y movimientos sin saltos.',
        exercises: [
            { name: 'Paso lateral', repetitions: '4 rondas de 45 s' },
            { name: 'Toques de talón', repetitions: '4 rondas de 45 s' },
            { name: 'Marcha con brazos', repetitions: '4 rondas de 45 s' },
        ],
    },
    {
        id: 'movilidad-de-espalda', title: 'Movilidad de espalda', category: 'Movilidad', duration: 15, calories: 50,
        description: 'Haz una pausa activa con rotaciones y estiramientos de la espalda.',
        exercises: [
            { name: 'Gato-vaca', repetitions: '2 series de 10' },
            { name: 'Rotación torácica', repetitions: '2 series de 8 por lado' },
            { name: 'Postura del niño', repetitions: '2 rondas de 45 s' },
        ],
    },
];
