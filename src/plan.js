const STORAGE_KEY = 'fitness:plan';

export function readPlan() {
    try {
        const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
        if (Array.isArray(saved)) {
            return saved.filter(item => item && typeof item.id === 'string'
                && typeof item.title === 'string' && Number.isInteger(item.duration)
                && typeof item.completed === 'boolean');
        }
    } catch {
        return [];
    }

    return [];
}

export function savePlan(plan) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
}
