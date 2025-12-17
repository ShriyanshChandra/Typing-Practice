import { useState, useEffect, useCallback } from 'react';
import { generateText } from '../utils/textGenerator';
import { generateAIText } from '../utils/aiGenerator';
import { mistakeTracker } from '../utils/MistakeTracker';

// Basic click sound synthesis
const playClickSound = () => {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05);

        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.05);
    } catch (e) {
        console.error("Audio play failed", e);
    }
};

export const useTypingEngine = (settings = {}) => {
    const [text, setText] = useState("");
    const [cursor, setCursor] = useState(0);
    const [errors, setErrors] = useState({}); // Map of index -> boolean (true if error occurred there)
    const [startTime, setStartTime] = useState(null);
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(null);
    const [totalKeystrokes, setTotalKeystrokes] = useState(0);
    const [lessonErrorCount, setLessonErrorCount] = useState(0); // Errors in current lesson only
    const [lastPressedKey, setLastPressedKey] = useState(null);

    // New state to track completed chars from previous rounds
    const [historyTypedChars, setHistoryTypedChars] = useState(0);
    const [totalDuration, setTotalDuration] = useState(0); // Track accumulated time from previous lessons

    const reset = useCallback(() => {
        // Initial load
        if (settings.aiMode && settings.apiKey) {
            setText("Generating AI Lesson...");
            const weakKeys = mistakeTracker.getWeakestKeys(5);
            generateAIText(weakKeys, settings.apiKey).then(aiText => {
                if (aiText) setText(aiText);
                else setText(generateText(50, settings));
            });
        } else {
            setText(generateText(settings.wordCount || 25, settings));
        }

        setCursor(0);
        setErrors({});
        setStartTime(null);
        setWpm(0);
        setAccuracy(null);
        setTotalKeystrokes(0);
        setLessonErrorCount(0);
        setLastPressedKey(null);
        setHistoryTypedChars(0);
        setTotalDuration(0);
    }, [settings]);

    // Initialize on mount
    useEffect(() => {
        reset();
    }, [reset]);

    const handleKeyPress = useCallback((key) => {
        // Prevent typing if logic thinks we are "done" before reset, though we auto-regen now
        // if (cursor >= text.length) return; 

        if (!startTime) {
            setStartTime(Date.now());
        }

        setTotalKeystrokes(prev => prev + 1);

        setLastPressedKey(key);
        if (settings.sound) playClickSound();

        setTimeout(() => setLastPressedKey(null), 200);

        const targetChar = text[cursor];

        // Calculate stats on every keypress
        const now = Date.now();
        const start = startTime || now;

        if (key === targetChar) {
            // Correct
            const newCursor = cursor + 1;
            setCursor(newCursor);

            // Check for completion
            if (newCursor === text.length) {
                // Text completed!
                setHistoryTypedChars(prev => prev + text.length);

                // Add current lesson time to total duration and pause timer
                const now = Date.now();
                const start = startTime || now;
                const durationSoFar = now - start;
                setTotalDuration(prev => prev + durationSoFar);
                setStartTime(null);

                // Async Text Generation logic would need to be handled carefully in a real app to avoid "flashing"
                // For now, we will reset to "Loading..." or similar if AI is taking time, 
                // but since this is synchronous logic structure, let's make a quick async handler wrapper OR
                // just trigger a side effect?

                // Simplest approach: Sync fallback, then update when Async ready.
                // BUT generateText is sync. generateAIText is async.

                if (settings.aiMode && settings.apiKey) {
                    const weakKeys = mistakeTracker.getWeakestKeys(5);
                    setText("Generating AI Lesson..."); // Temporary loading state
                    generateAIText(weakKeys, settings.apiKey).then(aiText => {
                        if (aiText) setText(aiText);
                        else setText(generateText(settings.wordCount || 25, settings)); // Fallback
                    });
                } else {
                    setText(generateText(settings.wordCount || 25, settings));
                }

                setCursor(0);
                setErrors({});
                setLessonErrorCount(0); // Reset errors for next lesson
            }

            const totalCorrect = historyTypedChars + newCursor;

            // Calculate total time: previous lessons duration + current lesson duration
            const currentLessonDuration = startTime ? (now - startTime) : 0;
            const totalTimeMs = totalDuration + currentLessonDuration;
            const timeElapsedMin = totalTimeMs / 60000;

            const currentWpm = Math.round((totalCorrect / 5) / timeElapsedMin);
            if (isFinite(currentWpm) && currentWpm > 0) {
                setWpm(currentWpm);
            }

            // Per-lesson Accuracy Calculation
            const currentLessonTotal = newCursor + lessonErrorCount;
            const currentAccuracy = Math.round((newCursor / currentLessonTotal) * 100);
            if (isFinite(currentAccuracy)) {
                setAccuracy(Math.max(0, currentAccuracy));
            }


        } else {
            // Incorrect logic remains mostly same, just updating accuracy denominator
            if (!errors[cursor]) {
                const newErrorCount = lessonErrorCount + 1;
                setLessonErrorCount(newErrorCount);
                setErrors(prev => ({ ...prev, [cursor]: true }));

                // Record mistake for AI
                mistakeTracker.recordMistake(targetChar);

                // Per-lesson Accuracy Calculation
                // correct chars so far is 'cursor' (since we haven't advanced)
                const currentLessonTotal = cursor + newErrorCount;
                const currentAccuracy = Math.round((cursor / currentLessonTotal) * 100);

                if (isFinite(currentAccuracy)) {
                    setAccuracy(Math.max(0, currentAccuracy));
                }
            }
        }
    }, [cursor, text, startTime, errors, lessonErrorCount, historyTypedChars, settings, totalDuration]);

    // Removed useEffect for WPM/Accuracy to avoid set-state-in-effect warning

    return {
        text,
        cursor,
        errors,
        wpm,
        accuracy,
        lastPressedKey,
        reset,
        handleKeyPress
    };
};
