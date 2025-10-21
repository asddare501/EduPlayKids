import React from 'react';
import { useShapeGame } from '../../lib/stores/useShapeGame';
import { useAudio } from '../../lib/stores/useAudio';

const GameUI: React.FC = () => {
  const { score, totalShapes, resetGame } = useShapeGame();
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
        {/* Score Display */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '20px',
          padding: '15px 25px',
          fontSize: '24px',
          fontWeight: 'bold',
          color: 'var(--primary)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          border: '3px solid var(--accent)',
          minWidth: '120px',
          textAlign: 'center'
        }}>
          ⭐ {score}/{totalShapes}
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

      {/* Progress Bar */}
      <div style={{
        position: 'absolute',
        top: '100px',
        left: '20px',
        right: '20px',
        pointerEvents: 'auto'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.9)',
          borderRadius: '25px',
          padding: '10px',
          border: '3px solid var(--secondary)'
        }}>
          <div style={{
            background: 'var(--accent)',
            height: '20px',
            borderRadius: '15px',
            width: `${progress}%`,
            transition: 'width 0.5s ease',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {progress > 0 && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(45deg, transparent 25%, rgba(255,255,255,0.3) 25%, rgba(255,255,255,0.3) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.3) 75%)',
                backgroundSize: '20px 20px',
                animation: 'progress-shine 1s linear infinite'
              }} />
            )}
          </div>
        </div>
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
