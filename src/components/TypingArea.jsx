import React, { useEffect, useRef } from 'react';

const TypingArea = ({ text, cursor, errors, onKeyPress }) => {
    const containerRef = useRef(null);

    // Handle global keydown events
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Ignore modifier keys
            if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                onKeyPress(e.key);
            } else if (e.key === 'Space') { // Sometimes space comes as ' ' or 'Space' depending on browser/OS, usually ' '
                // e.key is ' ' for space
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onKeyPress]);

    // Auto-scroll to cursor if needed (simple version)
    useEffect(() => {
        if (containerRef.current) {
            // logic to keep cursor in view can go here
        }
    }, [cursor]);

    return (
        <div
            ref={containerRef}
            style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '2rem',
                lineHeight: '1.6',
                letterSpacing: '0.1em',
                wordBreak: 'keep-all', // Don't break words mid-word
                overflowWrap: 'break-word', // Break massive words if needed
                whiteSpace: 'pre-wrap', // Preserve spaces and wrap
                outline: 'none',
                cursor: 'default',
                userSelect: 'none'
            }}
        >
            {text.split('').map((char, index) => {
                let color = 'var(--text-secondary)'; // Future text (default dim)
                let backgroundColor = 'transparent';

                const isCurrent = index === cursor;
                const isPast = index < cursor;
                const isError = errors[index];

                if (isCurrent) {
                    backgroundColor = 'var(--accent-color)';
                    color = 'var(--bg-color)'; // Contrast text for block cursor
                } else if (isPast) {
                    if (errors[index]) {
                        color = 'var(--error-color)';
                    } else {
                        color = 'var(--success-color)'; // Correct typed text (green)
                    }
                }

                // If it's a current character and it was an error?
                // Usually cursor is on the character *waiting* to be typed. 
                // Logic: 
                // - Past indices are ALREADY typed.
                // - Current index is WAITING.

                return (
                    <span
                        key={index}
                        style={{
                            color: color,
                            backgroundColor: backgroundColor,
                            borderBottom: isCurrent ? '2px solid transparent' : 'none',
                            borderRadius: isCurrent ? '4px' : '0',
                            padding: '0 2px'
                        }}
                    >
                        {char}
                    </span>
                );
            })}
        </div>
    );
};

import PropTypes from 'prop-types';

TypingArea.propTypes = {
    text: PropTypes.string.isRequired,
    cursor: PropTypes.number.isRequired,
    errors: PropTypes.object.isRequired,
    onKeyPress: PropTypes.func.isRequired
};

export default TypingArea;
