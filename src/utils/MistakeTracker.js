const STORAGE_KEY = 'typing_mistakes_v1';

class MistakeTracker {
    constructor() {
        this.mistakes = this.loadMistakes();
    }

    loadMistakes() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : {};
        } catch (e) {
            console.warn('Failed to load mistakes', e);
            return {};
        }
    }

    saveMistakes() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.mistakes));
        } catch (e) {
            console.warn('Failed to save mistakes', e);
        }
    }

    recordMistake(char) {
        if (!char) return;
        const lowerChar = char.toLowerCase();
        this.mistakes[lowerChar] = (this.mistakes[lowerChar] || 0) + 1;
        this.saveMistakes();
    }

    getWeakestKeys(limit = 3) {
        return Object.entries(this.mistakes)
            .sort(([, a], [, b]) => b - a) // Sort by count desc
            .slice(0, limit)
            .map(([char]) => char);
    }

    clear() {
        this.mistakes = {};
        this.saveMistakes();
    }
}

export const mistakeTracker = new MistakeTracker();
