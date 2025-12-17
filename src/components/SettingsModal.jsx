import React from 'react';
import PropTypes from 'prop-types';
import VirtualKeyboard from './VirtualKeyboard';

const SettingsModal = ({ isOpen, onClose, settings, onSettingsChange }) => {
    if (!isOpen) return null;

    const handleKeysChange = (key, value) => {
        onSettingsChange({
            ...settings,
            keys: { ...settings.keys, [key]: value }
        });
    };

    const handleCheckboxChange = (key) => {
        // Logic: If 'all' is checked, uncheck others? Or just let them coexist?
        // User request seems to imply radio-like behavior for "All Keys" vs others?
        // Or simply additive. "Coding" implies specific set. 
        // Let's implement additive for now, but if 'all' is clicked it might reset others or just be a superset.

        const newKeys = { ...settings.keys, [key]: !settings.keys[key] };

        onSettingsChange({
            ...settings,
            keys: newKeys
        });
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }} onClick={onClose}>
            <style>
                {`
                    .settings-modal-content {
                        scrollbar-width: none; /* Firefox */
                        -ms-overflow-style: none; /* IE/Edge */
                    }
                    .settings-modal-content::-webkit-scrollbar {
                        display: none; /* Chrome/Safari/Opera */
                    }
                `}
            </style>
            <div className="settings-modal-content" style={{
                background: 'var(--surface-color)',
                padding: '2rem',
                borderRadius: '1rem',
                width: '90%',
                maxWidth: '800px',
                boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                border: '1px solid var(--text-secondary)',
                maxHeight: '80vh',
                overflowY: 'auto'
            }} onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>Settings</h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-secondary)',
                            fontSize: '1.5rem',
                            cursor: 'pointer'
                        }}
                    >
                        &times;
                    </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

                    {/* Word Count */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-primary)' }}>Word Count</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--bg-color)', padding: '0.25rem 0.5rem', borderRadius: '0.5rem', border: '1px solid var(--surface-color)' }}>
                            <button
                                onClick={() => onSettingsChange({ ...settings, wordCount: Math.max(15, (settings.wordCount || 25) - 1) })}
                                style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1.2rem', padding: '0 0.5rem' }}
                            >
                                -
                            </button>
                            <span style={{ color: 'var(--accent-color)', fontWeight: 'bold', minWidth: '1.5rem', textAlign: 'center' }}>
                                {settings.wordCount || 25}
                            </span>
                            <button
                                onClick={() => onSettingsChange({ ...settings, wordCount: Math.min(40, (settings.wordCount || 25) + 1) })}
                                style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '1.2rem', padding: '0 0.5rem' }}
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <hr style={{ borderColor: 'var(--surface-color)', opacity: 0.5 }} />

                    <h3 style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--text-secondary)' }}>Keys</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {[
                            { id: 'all', label: 'All Keys' },
                            { id: 'middleRow', label: 'Middle Row' },
                            { id: 'topRow', label: 'Top Row' },
                            { id: 'bottomRow', label: 'Bottom Row' },
                            { id: 'capitalize', label: 'Capitalize' },
                            { id: 'basicPunctuation', label: ', .' },
                            { id: 'advancedPunctuation', label: 'English Vocabulary { , . ? ! }' },
                            { id: 'coding', label: 'Coding' },
                            { id: 'custom', label: 'Custom', isPremium: true }
                        ].map((item) => (
                            <React.Fragment key={item.id}>
                                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '0.5rem' }}>
                                    <input
                                        type="checkbox"
                                        checked={settings.keys?.[item.id] || false}
                                        onChange={() => handleCheckboxChange(item.id)}
                                        style={{
                                            accentColor: 'var(--accent-color)',
                                            width: '18px',
                                            height: '18px'
                                        }}
                                    />
                                    <span style={{ color: 'var(--text-primary)' }}>
                                        {item.label}
                                        {item.isPremium && <span style={{ color: 'gold', marginLeft: '0.5rem', fontSize: '0.8rem' }} title="Premium Feature">★</span>}
                                    </span>
                                </label>
                                {item.id === 'custom' && settings.keys?.custom && (
                                    <div style={{ marginTop: '1rem', marginBottom: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                                        <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                            Click keys to toggle them for practice:
                                        </p>
                                        <VirtualKeyboard
                                            isInteractive={true}
                                            selectedKeys={settings.customKeys || []}
                                            onKeyToggle={(key) => {
                                                const current = settings.customKeys || [];
                                                const keyLower = key.toLowerCase();
                                                let updated;
                                                if (current.includes(keyLower)) {
                                                    updated = current.filter(k => k !== keyLower);
                                                } else {
                                                    updated = [...current, keyLower];
                                                }
                                                onSettingsChange({ ...settings, customKeys: updated });
                                            }}
                                        />
                                    </div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>



                    {/* Sound */}
                    <hr style={{ borderColor: 'var(--surface-color)', opacity: 0.5 }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-primary)' }}>Sound Effects</span>
                        <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '48px', height: '24px' }}>
                            <input
                                type="checkbox"
                                checked={settings.sound}
                                onChange={(e) => onSettingsChange({ ...settings, sound: e.target.checked })}
                                style={{ opacity: 0, width: 0, height: 0 }}
                            />
                            <span style={{
                                position: 'absolute',
                                cursor: 'pointer',
                                top: 0, left: 0, right: 0, bottom: 0,
                                backgroundColor: settings.sound ? 'var(--accent-color)' : '#71717a',
                                transition: '.4s',
                                borderRadius: '24px'
                            }}>
                                <span style={{
                                    position: 'absolute',
                                    content: '""',
                                    height: '16px',
                                    width: '16px',
                                    left: settings.sound ? '26px' : '4px',
                                    bottom: '4px',
                                    backgroundColor: 'var(--bg-color)',
                                    transition: '.4s',
                                    borderRadius: '50%'
                                }} />
                            </span>
                        </label>
                    </div>

                    <hr style={{ borderColor: 'var(--surface-color)', opacity: 0.5 }} />

                    {/* Finger Guides */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-primary)' }}>Show Finger Guides</span>
                        <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '48px', height: '24px' }}>
                            <input
                                type="checkbox"
                                checked={settings.showFingerGuides || false}
                                onChange={(e) => onSettingsChange({ ...settings, showFingerGuides: e.target.checked })}
                                style={{ opacity: 0, width: 0, height: 0 }}
                            />
                            <span style={{
                                position: 'absolute',
                                cursor: 'pointer',
                                top: 0, left: 0, right: 0, bottom: 0,
                                backgroundColor: settings.showFingerGuides ? 'var(--accent-color)' : '#71717a',
                                transition: '.4s',
                                borderRadius: '24px'
                            }}>
                                <span style={{
                                    position: 'absolute',
                                    content: '""',
                                    height: '16px',
                                    width: '16px',
                                    left: settings.showFingerGuides ? '26px' : '4px',
                                    bottom: '4px',
                                    backgroundColor: 'var(--bg-color)',
                                    transition: '.4s',
                                    borderRadius: '50%'
                                }} />
                            </span>
                        </label>
                    </div>

                    <hr style={{ margin: '1.5rem 0', borderColor: 'var(--surface-color)', opacity: 0.5 }} />

                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--text-primary)', marginBottom: '1rem' }}>AI Adaptive Mode</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {/* AI Mode Toggle */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ color: 'var(--text-primary)' }}>
                                Enable AI Lessons
                                <span style={{ color: 'gold', marginLeft: '0.5rem', fontSize: '0.8rem' }} title="Premium Feature">★</span>
                            </span>
                            <label className="switch" style={{ position: 'relative', display: 'inline-block', width: '48px', height: '24px' }}>
                                <input
                                    type="checkbox"
                                    checked={settings.aiMode || false}
                                    onChange={(e) => onSettingsChange({ ...settings, aiMode: e.target.checked })}
                                    style={{ opacity: 0, width: 0, height: 0 }}
                                />
                                <span style={{
                                    position: 'absolute',
                                    cursor: 'pointer',
                                    top: 0, left: 0, right: 0, bottom: 0,
                                    backgroundColor: settings.aiMode ? 'var(--accent-color)' : '#71717a',
                                    transition: '.4s',
                                    borderRadius: '24px'
                                }}>
                                    <span style={{
                                        position: 'absolute',
                                        content: '""',
                                        height: '16px',
                                        width: '16px',
                                        left: settings.aiMode ? '26px' : '4px',
                                        bottom: '4px',
                                        backgroundColor: 'var(--bg-color)',
                                        transition: '.4s',
                                        borderRadius: '50%'
                                    }} />
                                </span>
                            </label>
                        </div>
                    </div>

                </div>


            </div>

        </div >
    );
};

SettingsModal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    settings: PropTypes.object.isRequired,
    onSettingsChange: PropTypes.func.isRequired
};

export default SettingsModal;
