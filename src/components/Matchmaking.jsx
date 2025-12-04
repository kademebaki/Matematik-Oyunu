import React from 'react';

export default function Matchmaking({ mode, onCancel }) {
    return (
        <div className="card fade-in" style={{ textAlign: 'center' }}>
            <div className="loader" style={{ fontSize: '4rem', marginBottom: '2rem', animation: 'spin 2s linear infinite' }}>
                ⏳
            </div>
            <h2>Rakip Aranıyor...</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Mod: {mode === 'mixed' ? 'Karışık' : mode}
            </p>
            <button onClick={onCancel} className="danger">
                İptal Et
            </button>
            <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
}
