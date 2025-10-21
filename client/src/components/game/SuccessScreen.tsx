import React, { useEffect } from 'react';
import { useShapeGame } from '../../lib/stores/useShapeGame';
import { useAudio } from '../../lib/stores/useAudio';

const SuccessScreen: React.FC = () => {
  const { resetGame, startGame } = useShapeGame();
  const { playSuccess } = useAudio();

  useEffect(() => {
    playSuccess();
  }, [playSuccess]);

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(45deg, var(--success) 0%, var(--accent) 50%, var(--fun) 100%)',
      color: 'white',
      textAlign: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Celebration Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 70%)',
        animation: 'pulse 2s ease-in-out infinite'
      }} />

      {/* Confetti elements */}
      {Array.from({length: 20}).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: '20px',
            height: '20px',
            background: ['var(--primary)', 'var(--secondary)', 'var(--accent)', 'var(--fun)'][Math.floor(Math.random() * 4)],
            borderRadius: Math.random() > 0.5 ? '50%' : '0',
            animation: `confetti ${2 + Math.random() * 2}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}

      {/* Success Message */}
      <h1 style={{
        fontSize: 'clamp(50px, 10vw, 100px)',
        fontWeight: '800',
        marginBottom: '20px',
        textShadow: '4px 4px 8px rgba(0,0,0,0.3)',
        animation: 'celebration 1s ease-in-out infinite',
        zIndex: 2
      }}>
        🎉 Amazing Work! 🎉
      </h1>

      {/* Congratulations */}
      <p style={{
        fontSize: 'clamp(24px, 5vw, 40px)',
        marginBottom: '30px',
        fontWeight: '600',
        textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
        zIndex: 2
      }}>
        You matched all the shapes perfectly! 🌟
      </p>

      {/* Stars */}
      <div style={{
        fontSize: '60px',
        marginBottom: '40px',
        animation: 'spin 3s linear infinite',
        zIndex: 2
      }}>
        ⭐⭐⭐⭐⭐
      </div>

      {/* Achievement message */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.9)',
        color: 'var(--primary)',
        borderRadius: '25px',
        padding: '20px 30px',
        fontSize: 'clamp(18px, 4vw, 28px)',
        fontWeight: '700',
        marginBottom: '50px',
        border: '4px solid white',
        boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
        zIndex: 2
      }}>
        🏆 Shape Master Champion! 🏆
      </div>

      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: '20px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        zIndex: 2
      }}>
        <button
          onClick={startGame}
          style={{
            fontSize: 'clamp(20px, 4vw, 28px)',
            fontWeight: 'bold',
            fontFamily: 'Comic Neue, cursive',
            padding: '18px 35px',
            backgroundColor: 'var(--primary)',
            color: 'white',
            border: '4px solid white',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
            transition: 'all 0.3s ease',
            minWidth: '200px',
            minHeight: '70px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          🔄 Play Again!
        </button>

        <button
          onClick={resetGame}
          style={{
            fontSize: 'clamp(20px, 4vw, 28px)',
            fontWeight: 'bold',
            fontFamily: 'Comic Neue, cursive',
            padding: '18px 35px',
            backgroundColor: 'var(--secondary)',
            color: 'white',
            border: '4px solid white',
            borderRadius: '50px',
            cursor: 'pointer',
            boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
            transition: 'all 0.3s ease',
            minWidth: '200px',
            minHeight: '70px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          🏠 Back to Start
        </button>
      </div>

      {/* Global styles for animations */}
      <style>{`
        @keyframes celebration {
          0%, 100% {
            transform: scale(1) rotate(0deg);
          }
          25% {
            transform: scale(1.1) rotate(-2deg);
          }
          75% {
            transform: scale(1.1) rotate(2deg);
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
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 0.8;
          }
        }
        
        @keyframes confetti {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 1;
          }
          50% {
            transform: translateY(-30px) rotate(180deg);
            opacity: 0.7;
          }
        }
      `}</style>
    </div>
  );
};

export default SuccessScreen;
