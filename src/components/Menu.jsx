import React, { useState } from 'react';

const AVATARS = ['🐶', '🐱', '🦁', '🐯', '🐻', '🐼', '🐨', '🐸', '🦄', '🐲'];

export default function Menu({ onStart }) {
    const [name, setName] = useState('');
    const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            onStart(name, selectedAvatar);
        }
    };

    return (
        <div className="card fade-in">
            <h1>Matematik Yarışması</h1>
            <p style={{ marginBottom: '2rem', color: 'var(--text-secondary)' }}>
                Hoş geldin! Başlamak için karakterini seç ve ismini gir.
            </p>

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '2rem' }}>
                    {AVATARS.map(avatar => (
                        <button
                            key={avatar}
                            type="button"
                            onClick={() => setSelectedAvatar(avatar)}
                            style={{
                                background: selectedAvatar === avatar ? 'var(--accent-primary)' : 'rgba(255,255,255,0.1)',
                                fontSize: '2rem',
                                padding: '0.5rem',
                                width: '60px',
                                height: '60px',
                                borderRadius: '50%',
                                border: selectedAvatar === avatar ? '3px solid white' : 'none'
                            }}
                        >
                            {avatar}
                        </button>
                    ))}
                </div>

                <input
                    type="text"
                    placeholder="İsmin nedir?"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    maxLength={15}
                    autoFocus
                />

                <button type="submit" disabled={!name.trim()} style={{ width: '100%' }}>
                    Başla! 🚀
                </button>
            </form>
        </div>
    );
}
