const SHORT_WORDS = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
    "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
    "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
    "an", "will", "my", "one", "all", "would", "there", "their", "what",
    "so", "up", "out", "if", "about", "who", "get", "which", "go", "me"
];

const LONG_WORDS = [
    "different", "practice", "example", "question", "important", "together",
    "something", "possible", "control", "problem", "knowledge", "language",
    "business", "computer", "learning", "experience", "building", "development",
    "following", "understand", "consider", "education", "information", "community",
    "necessary", "structure", "variable", "function", "keyboard", "challenge"
];

const PUNCTUATION = [".", ",", "!", "?", ";", ":", "-", '"', "'", "(", ")"];
const NUMBERS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const KEYS = {
    topRow: "qwertyuiop",
    middleRow: "asdfghjkl",
    bottomRow: "zxcvbnm",
    basicPunctuation: ".,",
    advancedPunctuation: ".,?!",
    coding: "{}[]();:<>!@#$%^&*+=_-|/`" + "0123456789"
};

const filterWords = (words, allowedChars) => {
    if (!allowedChars) return words;
    const allowedSet = new Set(allowedChars.toLowerCase().split(''));
    return words.filter(word => {
        // Allow words that consist ONLY of allowed chars (case insensitive for checking)
        return word.toLowerCase().split('').every(char => allowedSet.has(char));
    });
};

export const generateText = (wordCount = 25, settings = {}) => {
    // If first arg is object (legacy call protection), handle it? 
    // Actually hook calls it as generateText(settings.wordCount, settings) -- wait, checks hook.

    // 1. Build Allowed Chars String
    let allowedChars = "";
    const keys = settings.keys || {};

    if (keys.all) {
        // If all is true, effectively all letters are allowed.
        // But we still respect specific flags? 
        // "All Keys" usually means all letters + some punctuation maybe.
        // Let's assume standard behavior: all letters allowed.
        allowedChars += "abcdefghijklmnopqrstuvwxyz";
    } else {
        if (keys.topRow) allowedChars += KEYS.topRow;
        if (keys.middleRow) allowedChars += KEYS.middleRow;
        if (keys.bottomRow) allowedChars += KEYS.bottomRow;
        if (keys.custom && settings.customKeys) allowedChars += settings.customKeys.join('');
    }

    // 2. Add extras
    // Note: These might be additive even if "All Keys" is checked
    if (keys.coding) allowedChars += KEYS.coding;
    // numbers toggle was removed in new UI but logic might drift.
    // let's rely on 'coding' or specific rows.
    // wait, user removed "Numbers" specific toggle, replaced by checkbox list? Yes.

    // 3. Fallback if empty to "all" to prevent crash
    if (allowedChars.length === 0) allowedChars = "abcdefghijklmnopqrstuvwxyz";

    // 4. Generate filtered list
    // If allowedChars is very restrictive (e.g. just "a"), filtering WORDS might yield nothing.
    // In that case, we should generate random strings from allowedChars.

    let validShortWords = filterWords(SHORT_WORDS, allowedChars);
    let validLongWords = filterWords(LONG_WORDS, allowedChars);
    const totalValidWords = validShortWords.length + validLongWords.length;
    const useRandomStrings = totalValidWords < 5; // Threshold for falling back to random generation

    let text = "";
    let count = 0;
    // Ensure we generate 'wordCount' words
    const targetCount = typeof wordCount === 'number' ? wordCount : 25;
    const wordCounts = {};

    while (count < targetCount) {
        let word;
        let attempts = 0;
        const maxAttempts = 20; // Safety break to prevent infinite loops if pool is small

        // Try to find a word that hasn't been used too much
        while (attempts < maxAttempts) {
            attempts++;

            if (useRandomStrings) {
                // Generate a random "word" from allowed chars
                const wordLength = Math.floor(Math.random() * 5) + 3;
                word = "";
                for (let i = 0; i < wordLength; i++) {
                    word += allowedChars[Math.floor(Math.random() * allowedChars.length)];
                }
            } else {
                // Selection logic: 25% chance for long word, 75% for short
                // But ensure we actually possess words in that category
                const wantLong = Math.random() < 0.25;
                let pool = [];

                if (wantLong && validLongWords.length > 0) {
                    pool = validLongWords;
                } else if (validShortWords.length > 0) {
                    pool = validShortWords;
                } else if (validLongWords.length > 0) {
                    pool = validLongWords;
                }

                if (pool.length > 0) {
                    word = pool[Math.floor(Math.random() * pool.length)];
                } else {
                    // Disaster fallback (should be covered by useRandomStrings but strictly safe)
                    word = "the";
                }
            }

            const currentCount = wordCounts[word] || 0;
            // Allow if used less than 2 times
            if (currentCount < 2) break;
            // Rarely allow a 3rd time (10% chance)
            if (currentCount === 2 && Math.random() < 0.1) break;

            // If we reached here, we try again to find a different word
        }

        // Track usage
        wordCounts[word] = (wordCounts[word] || 0) + 1;

        // Modifiers
        if (keys.capitalize && Math.random() > 0.7) {
            word = word.charAt(0).toUpperCase() + word.slice(1);
        }

        if (keys.basicPunctuation && Math.random() > 0.8) {
            word += KEYS.basicPunctuation[Math.floor(Math.random() * KEYS.basicPunctuation.length)];
        }

        if (keys.advancedPunctuation && Math.random() > 0.8) {
            word += KEYS.advancedPunctuation[Math.floor(Math.random() * KEYS.advancedPunctuation.length)];
        }

        text += word + " ";
        count++;
    }
    return text.trim();
};
