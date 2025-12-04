import React, { useState, useEffect } from 'react';

export default function Game({ questions, opponent, opponentScore, socket, roomId, onFinish }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [streak, setStreak] = useState(0);
    const [feedback, setFeedback] = useState(null);

    const currentQuestion = questions[currentIndex];

    useEffect(() => {
        if (timeLeft <= 0) {
            onFinish(score);
            return;
        }
        const timer = setInterval(() => {
            setTimeLeft(t => t - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft, onFinish, score]);

    const handleAnswer = (selected) => {
        if (!currentQuestion) return;

        let newScore = score;
        if (selected === currentQuestion.answer) {
            newScore = score + 10 + streak * 2;
            setScore(newScore);
            setStreak(s => s + 1);
            setFeedback('correct');
        } else {
            setStreak(0);
            setFeedback('wrong');
        }

        // Send score update
        socket.emit('update_score', { roomId, score: newScore });

        // Next question
        setTimeout(() => {
            setFeedback(null);
            if (currentIndex < questions.length - 1) {
                setCurrentIndex(prev => prev + 1);
            } else {
                onFinish(newScore);
            }
        }, 300);
    };

    if (!currentQuestion) return <div>Yükleniyor...</div>;

    return (
        <div className="card fade-in" style={{ maxWidth: '900px' }}>
            {/* Header with Scores */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '2rem', marginBottom: '2rem', alignItems: 'center' }}>

                {/* Player Score */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.2rem', color: 'var(--accent-primary)' }}>SEN</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{score}</div>
                </div>

                {/* Timer */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: timeLeft < 10 ? '#ef4444' : 'white' }}>
                        {timeLeft}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Saniye</div>
                </div>

                {/* Opponent Score */}
                <div style={{ textAlign: 'center', opacity: 0.8 }}>
                    <div style={{ fontSize: '1.2rem', color: 'var(--accent-secondary)' }}>
                        {opponent ? opponent.name : 'Rakip'} {opponent?.avatar}
                    </div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{opponentScore}</div>
                </div>
            </div>

            {/* Progress Bars */}
            <div style={{ position: 'relative', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginBottom: '2rem' }}>
                {/* Player Progress */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, height: '100%',
                    width: `${(score / (questions.length * 10)) * 100}%`,
                    background: 'var(--accent-primary)', borderRadius: '3px', transition: 'width 0.3s'
                }} />
                {/* Opponent Progress */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, height: '100%',
                    width: `${(opponentScore / (questions.length * 10)) * 100}%`,
                    background: 'var(--accent-secondary)', borderRadius: '3px', transition: 'width 0.3s',
                    opacity: 0.5
                }} />
            </div>

            {/* Question */}
            <div style={{
                fontSize: '4rem',
                fontWeight: 'bold',
                margin: '1rem 0 2rem',
                color: feedback === 'correct' ? '#4ade80' : feedback === 'wrong' ? '#ef4444' : 'white',
                transition: 'color 0.3s'
            }}>
                {currentQuestion.num1} {currentQuestion.op} {currentQuestion.num2} = ?
            </div>

            {/* Options */}
            <div className="game-grid">
                {currentQuestion.options.map((opt, idx) => (
                    <button
                        key={idx}
                        className="option-btn"
                        onClick={() => handleAnswer(opt)}
                        disabled={feedback !== null}
                        style={{
                            background: feedback && opt === currentQuestion.answer ? 'rgba(74, 222, 128, 0.2)' : undefined,
                            borderColor: feedback && opt === currentQuestion.answer ? '#4ade80' : undefined
                        }}
                    >
                        {opt}
                    </button>
                ))}
            </div>

            {streak > 2 && (
                <div style={{ marginTop: '1rem', color: '#fbbf24', fontWeight: 'bold', fontSize: '1.2rem' }}>
                    🔥 {streak} Seri!
                </div>
            )}
        </div>
    );
}
