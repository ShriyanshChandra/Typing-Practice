const SHORT_WORDS = [
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "it",
    "for", "not", "on", "with", "he", "as", "you", "do", "at", "this",
    "but", "his", "by", "from", "they", "we", "say", "her", "she", "or",
    "an", "will", "my", "one", "all", "would", "there", "their", "what",
    "so", "up", "out", "if", "about", "who", "get", "which", "go", "me",
    "when", "make", "can", "like", "time", "no", "just", "him", "know", "take",
    "into", "year", "your", "good", "some", "could", "them", "see", "other",
    "than", "then", "now", "look", "only", "come", "its", "over", "also",
    "back", "use", "two", "how", "our", "work", "first", "well", "way",
    "even", "new", "want", "any", "give", "day", "most", "us", "top",
    "ask", "tell", "seem", "feel", "try", "call", "last", "long", "own", "old",
    "big", "high", "next", "few", "same", "able", "over", "once", "very",
    "too", "move", "live", "stay", "mind", "head", "read", "word", "side",
    "run", "pay", "meet", "set", "turn", "keep", "hand", "play", "lot", "let",
    "put", "cut", "end", "low", "far", "air", "law", "car", "city", "name",
    "line", "real", "best", "girl", "guy", "show", "life", "book", "eye",
    "room", "area", "mark", "map", "food", "bird", "sun", "moon", "star",
    "fish", "tree", "rock", "fire", "wind", "rain", "snow", "grow", "form",
    "land", "dog", "cat", "cow", "pig", "box", "hat", "door", "red", "blue"
];

const LONG_WORDS = [
    "different", "practice", "example", "question", "important", "together",
    "something", "possible", "control", "problem", "knowledge", "language",
    "business", "computer", "learning", "experience", "building", "development",
    "following", "understand", "consider", "education", "information", "community",
    "necessary", "structure", "variable", "function", "keyboard", "challenge",
    "people", "because", "think", "after", "person", "thing", "world", "place",
    "woman", "child", "point", "government", "company", "number", "group", "great",
    "little", "right", "small", "large", "early", "young", "public", "beneath",
    "under", "above", "through", "while", "where", "never", "always", "often",
    "maybe", "perhaps", "suddenly", "actually", "really", "rather", "almost", "enough",
    "happen", "carry", "start", "begin", "finish", "friend", "family", "change",
    "believe", "break", "stand", "learn", "study", "write", "speak", "sound", "light",
    "water", "house", "story", "issue", "money", "month", "state", "night", "power",
    "service", "system", "school", "music", "history", "minute", "second", "before",
    "around", "minute", "result", "research", "design", "process", "nature", "period",
    "policy", "series", "market", "sense", "nation", "action", "health", "effort",
    "model", "season", "visual", "source", "create", "strong", "simple", "center",
    "visual", "report", "better", "reason", "return", "figure", "member", "office"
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
    // 1. Build Allowed Chars String
    let allowedChars = "";
    const keys = settings.keys || {};

    if (keys.all) {
        allowedChars += "abcdefghijklmnopqrstuvwxyz";
    } else {
        if (keys.topRow) allowedChars += KEYS.topRow;
        if (keys.middleRow) allowedChars += KEYS.middleRow;
        if (keys.bottomRow) allowedChars += KEYS.bottomRow;
        if (keys.custom && settings.customKeys) allowedChars += settings.customKeys.join('');
    }

    // 2. Add extras
    if (keys.coding) allowedChars += KEYS.coding;

    // 3. Fallback if empty to "all" to prevent crash
    if (allowedChars.length === 0) allowedChars = "abcdefghijklmnopqrstuvwxyz";

    // 4. Generate filtered list
    let validShortWords = filterWords(SHORT_WORDS, allowedChars);
    let validLongWords = filterWords(LONG_WORDS, allowedChars);
    const totalValidWords = validShortWords.length + validLongWords.length;
    const useRandomStrings = totalValidWords < 5; // Threshold for falling back to random generation

    let text = "";
    let count = 0;
    // Ensure we generate 'wordCount' words
    const targetCount = typeof wordCount === 'number' ? wordCount : 25;
    const wordCounts = {};

    // Remove duplicates from lists to ensure cleaner pools
    validShortWords = [...new Set(validShortWords)];
    validLongWords = [...new Set(validLongWords)];

    while (count < targetCount) {
        let word;
        let attempts = 0;
        const maxAttempts = 50;

        // Try to find a word that hasn't been used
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
                // Selection logic: 30% chance for long word, 70% for short (slightly increased long probability)
                const wantLong = Math.random() < 0.30;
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
                    word = "the";
                }
            }

            const currentCount = wordCounts[word] || 0;

            // Stricter repetition logic
            if (totalValidWords > targetCount + 10) {
                // If we have plenty of words, strictly enforce NO repetition
                if (currentCount === 0) break;
            } else if (totalValidWords > targetCount) {
                // If we have just enough, try to avoid repetition but allow if stuck
                if (currentCount === 0) break;
                // If we've tried many times and still stuck, maybe allow 1 rep
                if (attempts > 30 && currentCount < 2) break;
            } else {
                // Pool is smaller than target count, we MUST repeat
                if (currentCount < 2) break; // Try to keep to 1
                if (currentCount < 3 && attempts > 10) break; // Allow 2
                if (attempts > 20) break; // Give up and take whatever
            }
        }

        // Track usage
        wordCounts[word] = (wordCounts[word] || 0) + 1;

        // Modifiers
        if (keys.capitalize && Math.random() > 0.8) { // Reduced cap freq slightly
            word = word.charAt(0).toUpperCase() + word.slice(1);
        }

        if (keys.basicPunctuation && Math.random() > 0.85) {
            word += KEYS.basicPunctuation[Math.floor(Math.random() * KEYS.basicPunctuation.length)];
        }

        if (keys.advancedPunctuation && Math.random() > 0.85) {
            word += KEYS.advancedPunctuation[Math.floor(Math.random() * KEYS.advancedPunctuation.length)];
        }

        text += word + " ";
        count++;
    }
    return text.trim();
};
