const WORDS = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
    "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
    "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
    "an", "will", "my", "one", "all", "would", "there", "their", "what",
    "so", "up", "out", "if", "about", "who", "get", "which", "go", "me"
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

    let validWords = filterWords(WORDS, allowedChars);
    const useRandomStrings = validWords.length < 5; // Threshold for falling back to random generation

    let text = "";
    let count = 0;
    // Ensure we generate 'wordCount' words
    const targetCount = typeof wordCount === 'number' ? wordCount : 25;

    while (count < targetCount) {
        let word;

        if (useRandomStrings) {
            // Generate a random "word" from allowed chars
            const wordLength = Math.floor(Math.random() * 5) + 3;
            word = "";
            for (let i = 0; i < wordLength; i++) {
                word += allowedChars[Math.floor(Math.random() * allowedChars.length)];
            }
        } else {
            word = validWords[Math.floor(Math.random() * validWords.length)];
        }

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
