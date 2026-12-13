# Fitness Frontend

Aplicación React para la evaluación sumativa de Desarrollo Frontend II (PFY2202), Semana 8, Forma B.

El catálogo permite buscar y filtrar entrenamientos. El detalle muestra sus ejercicios, repeticiones y calorías estimadas. En **Mi plan** puedes guardar rutinas, marcarlas como completadas y quitarlas. El navegador guarda el plan en `localStorage` para conservarlo al recargar. El catálogo y el plan usan datos de demostración.

## Requisitos y ejecución

Se verificó con Node.js 26.8.1. Usa Node.js 22.13 o posterior de la serie 22, o Node.js 24 o superior y un navegador con Service Workers. Desde la raíz del proyecto:

```bash
npm ci
npx cypress install
npm run dev
```

Abre `http://127.0.0.1:5173`. Para probar la compilación optimizada, ejecuta `npm run build` y luego `npm run preview`.

## Integraciones simuladas

| Integración | Datos |
| --- | --- |
| REST `GET /api/workouts` | ID, título, duración en minutos, categoría y descripción |
| GraphQL `POST /graphql`, operación `GetWorkout(id)` | Detalle, calorías estimadas y ejercicios con sus repeticiones |

MSW usa los mismos manejadores en el navegador y en Jest. En el navegador funciona en localhost o HTTPS. Si se sirve la compilación en un servidor estático, las rutas de la SPA deben resolverse a `index.html`.

## Verificación

```bash
npm run lint
npm run test:coverage
npm run build
```

Con `npm run dev` en ejecución, abre otra terminal y ejecuta `npm run cy:run`. La variante `npm run cy:open` abre Cypress en modo interactivo.

- **Jest + React Testing Library** verifican datos renderizados, filtros, navegación y estados de error. MSW simula respuestas REST y GraphQL válidas y con errores. También se comprueba la persistencia del plan.
- **Cobertura** incluye las pantallas, los servicios, la navegación y la persistencia. El informe excluye el arranque de Vite y la infraestructura de mocks. Jest exige al menos 90 % en sentencias, funciones y líneas. El informe HTML queda en `coverage/lcov-report/index.html`.
- **Cypress** ejecuta cuatro flujos: filtrar el catálogo, navegar al detalle y regresar, marcar un entrenamiento como completado y verificarlo tras recargar, y quitar una rutina del plan y comprobar que el cambio persiste.
