import React from 'react';

export default function Lobby({ name, avatar, onSelectMode }) {
    const modes = [
        { id: '+', label: 'Toplama', icon: '+' },
        { id: '-', label: 'Çıkartma', icon: '-' },
        { id: '*', label: 'Çarpma', icon: '×' },
        { id: '/', label: 'Bölme', icon: '÷' },
        { id: 'mixed', label: 'Karışık', icon: '?' },
    ];

    return (
        <div className="card fade-in">
            <div className="avatar">{avatar}</div>
            <h2>Merhaba, {name}!</h2>
            <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                Hangi işlemde yarışmak istersin?
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {modes.map(mode => (
                    <button
                        key={mode.id}
                        onClick={() => onSelectMode(mode.id)}
                        className="secondary"
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{mode.icon}</span>
                        <span>{mode.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
