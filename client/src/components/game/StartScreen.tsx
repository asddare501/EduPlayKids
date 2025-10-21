import React from 'react';
import { useShapeGame } from '../../lib/stores/useShapeGame';

const StartScreen: React.FC = () => {
  const { startGame } = useShapeGame();

  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(45deg, var(--background) 0%, var(--accent) 100%)',
      color: 'var(--primary)',
      textAlign: 'center',
      padding: '20px'
    }}>
      {/* Title */}
      <h1 style={{
        fontSize: 'clamp(40px, 8vw, 80px)',
        fontWeight: '800',
        marginBottom: '20px',
        textShadow: '3px 3px 6px rgba(0,0,0,0.1)',
        animation: 'bounce 2s infinite'
      }}>
        🔷 Shape Match Adventure! 🔷
      </h1>

      {/* Subtitle */}
      <p style={{
        fontSize: 'clamp(20px, 4vw, 32px)',
        marginBottom: '40px',
        fontWeight: '600',
        color: 'var(--secondary)'
      }}>
        Help the shapes find their perfect homes! ✨
      </p>

      {/* Animated shapes preview */}
      <div style={{
        display: 'flex',
        gap: '20px',
        marginBottom: '50px',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        {['🔵', '🟥', '🔺', '⭐'].map((shape, index) => (
          <div
            key={index}
            style={{
              fontSize: '60px',
              animation: `float ${2 + index * 0.3}s ease-in-out infinite`,
              animationDelay: `${index * 0.2}s`
            }}
          >
            {shape}
          </div>
        ))}
      </div>

      {/* Start Button */}
      <button
        onClick={startGame}
        style={{
          fontSize: 'clamp(24px, 5vw, 36px)',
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
          e.currentTarget.style.boxShadow = '0 12px 35px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'scale(0.98)';
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
      >
        🚀 Let's Play! 🚀
      </button>

      {/* Instructions */}
      <div style={{
        marginTop: '40px',
        fontSize: 'clamp(16px, 3vw, 22px)',
        color: 'var(--secondary)',
        fontWeight: '600',
        maxWidth: '600px',
        lineHeight: '1.4'
      }}>
        👆 Drag each shape to its matching home<br />
        🎵 Turn on sound for extra fun!
      </div>

      {/* Global styles for animations */}
      <style>{`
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
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>
    </div>
  );
};

export default StartScreen;
