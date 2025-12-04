import React from 'react';

export default function Results({ score, opponentScore, opponentName, onRestart }) {
    const isWinner = score > opponentScore;
    const isDraw = score === opponentScore;

    return (
        <div className="card fade-in" style={{ maxWidth: '600px' }}>
            <h1>{isWinner ? '🎉 Kazandın! 🎉' : isDraw ? '🤝 Berabere!' : '😔 Kaybettin'}</h1>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', margin: '2rem 0' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>SEN</div>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: isWinner ? '#4ade80' : 'white' }}>
                        {score}
                    </div>
                </div>

                <div style={{ alignSelf: 'center', fontSize: '2rem', color: 'var(--text-secondary)' }}>VS</div>

                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>{opponentName || 'Rakip'}</div>
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: !isWinner && !isDraw ? '#4ade80' : 'white' }}>
                        {opponentScore}
                    </div>
                </div>
            </div>

            <button onClick={onRestart} className="success">
                Tekrar Oyna 🔄
            </button>
        </div>
    );
}
