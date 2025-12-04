import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Menu from './components/Menu';
import Lobby from './components/Lobby';
import Game from './components/Game';
import Results from './components/Results';
import Matchmaking from './components/Matchmaking';

// Determine API URL based on environment
// For Android (Emulator), localhost is 10.0.2.2
// For Real Device, you need your computer's local IP (e.g., 192.168.1.x)
// For Web/Desktop, localhost works
const getApiUrl = () => {
  if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    return 'http://localhost:3001';
  }
  // Replace this with your computer's local IP for testing on phone
  // e.g., return 'http://192.168.1.35:3001';
  return 'http://localhost:3001';
};

const socket = io(getApiUrl());

function App() {
  const [gameState, setGameState] = useState('menu'); // menu, lobby, matchmaking, playing, results
  const [userData, setUserData] = useState({ name: '', avatar: '' });
  const [gameMode, setGameMode] = useState(null);
  const [gameData, setGameData] = useState(null); // { roomId, questions, opponent, ... }
  const [finalScore, setFinalScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);

  useEffect(() => {
    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('match_found', (data) => {
      console.log('Match found!', data);
      setGameData(data);
      setGameState('playing');
    });

    socket.on('opponent_score', (data) => {
      setOpponentScore(data.score);
    });

    return () => {
      socket.off('connect');
      socket.off('match_found');
      socket.off('opponent_score');
    };
  }, []);

  const handleStart = (name, avatar) => {
    setUserData({ name, avatar });
    setGameState('lobby');
  };

  const handleSelectMode = (mode) => {
    setGameMode(mode);
    setGameState('matchmaking');
    socket.emit('join_queue', { name: userData.name, avatar: userData.avatar, mode });
  };

  const handleFinish = (score) => {
    setFinalScore(score);
    setGameState('results');
    socket.emit('game_over', { roomId: gameData.roomId, score });
  };

  const handleRestart = () => {
    setGameState('lobby');
    setFinalScore(0);
    setOpponentScore(0);
    setGameData(null);
  };

  return (
    <div className="app-container">
      {gameState === 'menu' && <Menu onStart={handleStart} />}

      {gameState === 'lobby' && (
        <Lobby
          name={userData.name}
          avatar={userData.avatar}
          onSelectMode={handleSelectMode}
        />
      )}

      {gameState === 'matchmaking' && (
        <Matchmaking mode={gameMode} onCancel={handleRestart} />
      )}

      {gameState === 'playing' && gameData && (
        <Game
          questions={gameData.questions}
          opponent={Object.values(gameData.players).find(p => p.name !== userData.name)}
          opponentScore={opponentScore}
          socket={socket}
          roomId={gameData.roomId}
          onFinish={handleFinish}
        />
      )}

      {gameState === 'results' && (
        <Results
          score={finalScore}
          opponentScore={opponentScore}
          opponentName={Object.values(gameData?.players || {}).find(p => p.name !== userData.name)?.name}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;
