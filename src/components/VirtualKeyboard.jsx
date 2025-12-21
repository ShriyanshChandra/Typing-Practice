import React from 'react';

const KEYS = [
    ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Backspace'],
    ['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
    ['CapsLock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'", 'Enter'],
    ['Shift', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/', 'Shift'],
    ['Space']
];

const VirtualKeyboard = ({ activeKey, pressedKey, isInteractive = false, selectedKeys = [], onKeyToggle, showFingerGuides = false }) => {

    // Finger mapping for coloring
    const getFingerColor = (key) => {
        if (!key) return 'transparent';
        const k = key.toLowerCase();

        // Left Pinky (including Tab, CapsLock, Left Shift)
        if (['1', 'q', 'a', 'z', '`', 'tab', 'capslock', 'shift'].includes(k)) return 'var(--finger-pinky)';
        // Left Ring
        if (['2', 'w', 's', 'x'].includes(k)) return 'var(--finger-ring)';
        // Left Middle
        if (['3', 'e', 'd', 'c'].includes(k)) return 'var(--finger-middle)';
        // Left Index
        if (['4', '5', 'r', 't', 'f', 'g', 'v', 'b'].includes(k)) return 'var(--finger-index-left)';

        // Right Index
        if (['6', '7', 'y', 'u', 'h', 'j', 'n', 'm'].includes(k)) return 'var(--finger-index-right)';
        // Right Middle
        if (['8', 'i', 'k', ','].includes(k)) return 'var(--finger-middle)';
        // Right Ring
        if (['9', 'o', 'l', '.'].includes(k)) return 'var(--finger-ring)';
        // Right Pinky (including Backspace, Enter, and other right-side special keys)
        if (['0', '-', '=', 'p', '[', ']', '\\', ';', "'", '/', 'backspace', 'enter'].includes(k)) return 'var(--finger-pinky)';

        return 'transparent';
    };

    const isKeyActive = (keyLabel) => {
        if (isInteractive) return false; // In interactive mode, we don't show typing progress
        if (!activeKey) return false;
        if (activeKey === ' ' && keyLabel === 'Space') return true;
        return activeKey.toLowerCase() === keyLabel.toLowerCase();
    };

    const isKeyPressed = (keyLabel) => {
        if (isInteractive) return false;
        if (!pressedKey) return false;
        if (pressedKey === ' ' && keyLabel === 'Space') return true;
        return pressedKey.toLowerCase() === keyLabel.toLowerCase();
    };

    const isKeySelected = (keyLabel) => {
        if (!isInteractive || !selectedKeys) return false;
        if (keyLabel === 'Space') return false; // Usually we don't select space for lessons? Or maybe we do. Text generator assumes space is always there.
        // Let's assume we match exact char or lowercase?
        return selectedKeys.includes(keyLabel.toLowerCase()) || selectedKeys.includes(keyLabel);
    };

    const handleKeyClick = (keyLabel) => {
        if (!isInteractive || !onKeyToggle) return;
        // Ignore special keys for now unless we want to support them
        if (['Shift', 'CapsLock', 'Tab', 'Enter', 'Backspace', 'Space'].includes(keyLabel)) return;
        onKeyToggle(keyLabel);
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center', // Center the whole keyboard
            gap: '0.5rem',
            padding: '1rem',
            background: 'var(--surface-color)',
            borderRadius: '1rem',
            marginTop: isInteractive ? '1rem' : '2rem',
            userSelect: 'none',
            transform: isInteractive ? 'scale(0.8)' : 'none', // Scale down slightly for modal
            transformOrigin: 'top center'
        }}>
            {KEYS.map((row, rowIndex) => (
                <div key={rowIndex} style={{ display: 'flex', gap: '0.5rem' }}>
                    {row.map((keyLabel, keyIndex) => {
                        let width = '3rem'; // Default 1u

                        // Row 0
                        if (keyLabel === 'Backspace') width = '6rem'; // 2u to align with 15u total

                        // Row 1
                        if (keyLabel === 'Tab') width = '4.5rem'; // 1.5u
                        if (keyLabel === '\\') width = '4.5rem'; // 1.5u

                        // Row 2
                        if (keyLabel === 'CapsLock') width = '5.25rem'; // 1.75u
                        if (keyLabel === 'Enter') width = '7.25rem'; // Calculated for alignment: 51.5 - 5.25 - 33 - 6 = 7.25

                        // Row 3
                        if (keyLabel === 'Shift') {
                            if (keyIndex === 0) width = '6.75rem'; // Left Shift (2.25u)
                            else width = '9.25rem'; // Right Shift (Calculated: 51.5 - 6.75 - 30 - 5.5 = 9.25)
                        }

                        // Space Row
                        if (keyLabel === 'Space') width = '20rem';

                        const active = isKeyActive(keyLabel);
                        const pressed = isKeyPressed(keyLabel);
                        const selected = isKeySelected(keyLabel);

                        const isSpecial = ['Shift', 'CapsLock', 'Tab', 'Enter', 'Backspace', 'Space'].includes(keyLabel);
                        const clickable = isInteractive && !isSpecial;

                        // Finger Guide Color
                        // Removed !isSpecial check so modifiers get colored
                        const fingerColor = showFingerGuides && keyLabel !== 'Space' ? getFingerColor(keyLabel) : 'transparent';


                        return (
                            <div
                                key={keyIndex}
                                onClick={() => handleKeyClick(keyLabel)}
                                style={{
                                    width: width,
                                    height: '3rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: '0.5rem',
                                    background: active || selected
                                        ? 'var(--accent-color)'
                                        : (pressed
                                            ? 'var(--key-text)'
                                            : (showFingerGuides && keyLabel !== 'Space'
                                                ? fingerColor
                                                : 'var(--key-bg)')),
                                    color: active || selected
                                        ? 'var(--bg-color)'
                                        : (pressed
                                            ? 'var(--bg-color)'
                                            : 'var(--key-text)'),
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem',
                                    transition: 'all 0.1s ease',
                                    boxShadow: active || pressed || selected ? '0 0 10px var(--key-active-bg)' : 'none',
                                    border: (active || selected) ? '2px solid var(--key-active-bg)' : '1px solid transparent',
                                    // Removed borderBottom since we are using background color now
                                    borderBottom: (active || selected) ? '2px solid var(--key-active-bg)' : '1px solid transparent',
                                    cursor: clickable ? 'pointer' : 'default',
                                    opacity: (isInteractive && isSpecial) ? 0.5 : 1
                                }}
                            >
                                {keyLabel === 'Space' ? '' : keyLabel}
                            </div>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};

import PropTypes from 'prop-types';

VirtualKeyboard.propTypes = {
    activeKey: PropTypes.string,
    pressedKey: PropTypes.string,
    isInteractive: PropTypes.bool,
    selectedKeys: PropTypes.array,
    onKeyToggle: PropTypes.func,
    showFingerGuides: PropTypes.bool
};

export default VirtualKeyboard;
