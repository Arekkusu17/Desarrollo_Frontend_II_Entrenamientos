export function PlanProgress({ plan }) {
    const completed = plan.filter(entry => entry.completed).length;

    return (
        <div className="plan-progress">
            <p role="status">{completed} de {plan.length} completados</p>
            <progress aria-label="Progreso del plan" value={completed} max={plan.length} />
        </div>
    );
}
