# Fitness Frontend

Aplicación React para la evaluación sumativa de Desarrollo Frontend II (PFY2202), Semana 8.

[Probar Fitness en GitHub Pages](https://arekkusu17.github.io/Desarrollo_Frontend_II_Entrenamientos/)

El inicio destaca la rutina más corta disponible y muestra el progreso del plan personal. El catálogo permite buscar y filtrar entrenamientos. El detalle muestra sus ejercicios, repeticiones y calorías estimadas. En **Mi plan** puedes guardar rutinas, marcarlas como completadas y quitarlas. El navegador guarda el plan en `localStorage` para conservarlo al recargar. El catálogo y el plan usan datos de demostración.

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

Apollo Client consulta los detalles de GraphQL. MSW usa los mismos manejadores REST y GraphQL en el navegador y en Jest. En el navegador, el worker arranca antes de cargar el catálogo y funciona en localhost o HTTPS.

## Verificación

```bash
npm run lint
npm run test:coverage
npm run build
```

Con `npm run dev` en ejecución, abre otra terminal y ejecuta `npm run test:e2e`. La variante `npm run test:e2e:open` abre Cypress en modo interactivo.

- **Jest + React Testing Library** verifican el arranque, los estados vacíos, la navegación con foco, los errores REST y GraphQL, el reintento y la persistencia del plan.
- **Cobertura** incluye las pantallas, los servicios, la navegación y la persistencia. El informe incluye el arranque de la app y los manejadores de MSW. Excluye el punto de entrada de Vite y el adaptador de MSW para el navegador. Jest exige al menos 90 % en sentencias, funciones y líneas. El informe HTML queda en `coverage/lcov-report/index.html`.
- **Cypress** ejecuta cuatro flujos: enfocar y filtrar el catálogo, navegar entre dos fichas de entrenamiento, conservar el progreso al recargar y quitar una rutina del plan.

## Evidencias de la Semana 8

Evidencias del 14 de diciembre de 2026. Los reportes corresponden al commit `bb929a1` y las capturas de la aplicación muestran también los ajustes de presentación posteriores. Los tamaños corresponden al área del navegador.

### Diseño adaptable

#### Escritorio · 1440 × 996 px

[![Inicio de Fitness en escritorio, con tres columnas de entrenamientos](docs/evidencias/semana-8/capturas/01-inicio-escritorio.png)](docs/evidencias/semana-8/capturas/01-inicio-escritorio.png)

#### Tablet · 768 × 996 px

[![Inicio de Fitness en tablet, con dos columnas de entrenamientos](docs/evidencias/semana-8/capturas/02-inicio-tablet.png)](docs/evidencias/semana-8/capturas/02-inicio-tablet.png)

#### Móvil · 375 × 996 px

[![Inicio de Fitness en móvil, con una columna de entrenamientos](docs/evidencias/semana-8/capturas/03-inicio-movil.png)](docs/evidencias/semana-8/capturas/03-inicio-movil.png)

### Flujos de la aplicación

#### Catálogo filtrado

El listado REST muestra las dos rutinas de Cardio.

[![Captura de catálogo filtrado](docs/evidencias/semana-8/capturas/04-catalogo-filtrado.png)](docs/evidencias/semana-8/capturas/04-catalogo-filtrado.png)

#### Detalle de una rutina en escritorio

La consulta GraphQL muestra ejercicios, repeticiones y calorías estimadas.

[![Captura de detalle de una rutina en escritorio](docs/evidencias/semana-8/capturas/05-detalle-escritorio.png)](docs/evidencias/semana-8/capturas/05-detalle-escritorio.png)

#### Mi plan en escritorio

La lista muestra una de tres rutinas completadas.

[![Captura de mi plan en escritorio](docs/evidencias/semana-8/capturas/06-mi-plan-escritorio.png)](docs/evidencias/semana-8/capturas/06-mi-plan-escritorio.png)

### Reportes de verificación

#### Jest y React Testing Library

23 pruebas aprobadas en 2 suites.

[![Captura de Jest](docs/evidencias/semana-8/capturas/08-resultado-jest.png)](docs/evidencias/semana-8/capturas/08-resultado-jest.png)

#### Cobertura de Jest

99,08 % en sentencias, 97,95 % en funciones y 99,01 % en líneas.

[![Captura del reporte de cobertura](docs/evidencias/semana-8/capturas/07-cobertura-jest.png)](docs/evidencias/semana-8/capturas/07-cobertura-jest.png)

#### Cypress

4 pruebas E2E aprobadas en Electron.

[![Captura de Cypress](docs/evidencias/semana-8/capturas/09-resultado-cypress.png)](docs/evidencias/semana-8/capturas/09-resultado-cypress.png)

#### ESLint

Sin errores ni advertencias.

[![Captura de ESLint](docs/evidencias/semana-8/capturas/10-resultado-eslint.png)](docs/evidencias/semana-8/capturas/10-resultado-eslint.png)

#### Vite

Compilación de producción exitosa.

[![Captura de Vite](docs/evidencias/semana-8/capturas/11-resultado-compilacion.png)](docs/evidencias/semana-8/capturas/11-resultado-compilacion.png)

## Estilos y GitHub Pages

Tailwind CSS gestiona la cuadrícula adaptable del catálogo. La identidad visual está en `src/styles.css`.

La compilación usa rutas con hash y recursos relativos para funcionar en la subcarpeta de GitHub Pages. El workflow de `.github/workflows/pages.yml` verifica ESLint, las pruebas de Jest y la compilación antes de desplegar. La publicación se ejecuta con GitHub Actions al subir cambios a `main`.

Para verificar localmente la compilación dentro de una subcarpeta:

```bash
npm run build
npm run preview -- --base /fitness-demo/
```

Abre `http://127.0.0.1:4173/fitness-demo/` y desde ahí ingresa a un entrenamiento.
