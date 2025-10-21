import React, { useEffect } from 'react';
import { useShapeGame } from '../../lib/stores/useShapeGame';
import { useAudio } from '../../lib/stores/useAudio';

const LevelCompleteScreen: React.FC = () => {
  const { currentLevel, maxLevel, nextLevel } = useShapeGame();
  const { playSuccess, speakGerman } = useAudio();

  useEffect(() => {
    playSuccess();
    speakGerman(`Super gemacht! Level ${currentLevel} abgeschlossen!`);
  }, [playSuccess, speakGerman, currentLevel]);

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, var(--success) 0%, var(--accent) 100%)',
      color: 'white',
      textAlign: 'center',
      padding: '20px',
      zIndex: 1000,
      animation: 'fadeIn 0.3s ease-in'
    }}>
      <h1 style={{
        fontSize: 'clamp(40px, 8vw, 70px)',
        fontWeight: '800',
        marginBottom: '20px',
        textShadow: '3px 3px 6px rgba(0,0,0,0.2)',
        animation: 'bounce 1s ease-in-out'
      }}>
        🎉 Super! 🎉
      </h1>

      <p style={{
        fontSize: 'clamp(24px, 5vw, 36px)',
        marginBottom: '20px',
        fontWeight: '600'
      }}>
        Level {currentLevel} geschafft!
      </p>

      <div style={{
        fontSize: '60px',
        marginBottom: '30px',
        animation: 'spin 2s linear infinite'
      }}>
        ⭐
      </div>

      <button
        onClick={nextLevel}
        style={{
          fontSize: 'clamp(24px, 5vw, 32px)',
          fontWeight: 'bold',
          fontFamily: 'Comic Neue, cursive',
          padding: '20px 40px',
          backgroundColor: 'var(--primary)',
          color: 'white',
          border: '4px solid white',
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
          transition: 'all 0.3s ease',
          minWidth: '250px',
          minHeight: '80px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        {currentLevel < maxLevel ? `🚀 Level ${currentLevel + 1}!` : '🏆 Fertig!'}
      </button>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-20px);
          }
          60% {
            transform: translateY(-10px);
          }
        }
        
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default LevelCompleteScreen;
