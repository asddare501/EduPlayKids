import React from 'react';
import { useShapeGame } from '../../lib/stores/useShapeGame';
import { useAudio } from '../../lib/stores/useAudio';

const GameUI: React.FC = () => {
  const { score, totalShapes, currentLevel, maxLevel, resetGame } = useShapeGame();
  const { toggleMute, isMuted } = useAudio();

  const progress = (score / totalShapes) * 100;

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      pointerEvents: 'none',
      zIndex: 10
    }}>
      {/* Header UI */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '20px',
        right: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        pointerEvents: 'auto'
      }}>
        {/* Level and Score Display */}
        <div style={{
          display: 'flex',
          gap: '10px',
          alignItems: 'center'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '20px',
            padding: '15px 25px',
            fontSize: '20px',
            fontWeight: 'bold',
            color: 'var(--secondary)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            border: '3px solid var(--secondary)',
            minWidth: '100px',
            textAlign: 'center'
          }}>
            🎯 {currentLevel}/{maxLevel}
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '20px',
            padding: '15px 25px',
            fontSize: '24px',
            fontWeight: 'bold',
            color: 'var(--primary)',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            border: '3px solid var(--accent)',
            minWidth: '100px',
            textAlign: 'center'
          }}>
            ⭐ {score}/{totalShapes}
          </div>
        </div>

        {/* Sound Toggle */}
        <button
          onClick={toggleMute}
          style={{
            background: isMuted ? 'var(--fun)' : 'var(--success)',
            border: '3px solid white',
            borderRadius: '50%',
            width: '70px',
            height: '70px',
            fontSize: '30px',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease'
          }}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>


      {/* Instructions */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '20px',
        right: '20px',
        textAlign: 'center',
        pointerEvents: 'auto'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '20px',
          padding: '15px 25px',
          fontSize: '18px',
          color: 'var(--primary)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          border: '3px solid var(--fun)',
          fontWeight: '600'
        }}>
          🎯 Drag the shapes to match their homes! 🎯
        </div>
      </div>

      {/* Reset Button */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        right: '20px',
        pointerEvents: 'auto'
      }}>
        <button
          onClick={resetGame}
          style={{
            background: 'var(--secondary)',
            color: 'white',
            border: '3px solid white',
            borderRadius: '50px',
            padding: '15px 25px',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            transition: 'all 0.2s ease',
            minWidth: '80px'
          }}
        >
          🔄 Reset
        </button>
      </div>

      {/* Global styles for animations */}
      <style>{`
        @keyframes progress-shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        button:hover {
          transform: scale(1.05);
        }
        
        button:active {
          transform: scale(0.95);
        }
      `}</style>
    </div>
  );
};

export default GameUI;
