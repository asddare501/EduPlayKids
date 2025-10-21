import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { useAudio } from "./lib/stores/useAudio";
import { useShapeGame } from "./lib/stores/useShapeGame";
import GameCanvas from "./components/game/GameCanvas";
import GameUI from "./components/game/GameUI";
import StartScreen from "./components/game/StartScreen";
import SuccessScreen from "./components/game/SuccessScreen";
import LevelCompleteScreen from "./components/game/LevelCompleteScreen";
import "@fontsource/inter";

function App() {
  const { gamePhase } = useShapeGame();
  const [showCanvas, setShowCanvas] = useState(false);

  // Show the canvas once everything is loaded
  useEffect(() => {
    setShowCanvas(true);
  }, []);

  // Initialize audio
  useEffect(() => {
    const initAudio = async () => {
      try {
        const hitAudio = new Audio('/sounds/hit.mp3');
        const successAudio = new Audio('/sounds/success.mp3');
        const backgroundAudio = new Audio('/sounds/background.mp3');
        
        hitAudio.preload = 'auto';
        successAudio.preload = 'auto';
        backgroundAudio.preload = 'auto';
        backgroundAudio.loop = true;
        backgroundAudio.volume = 0.3;
        
        useAudio.getState().setHitSound(hitAudio);
        useAudio.getState().setSuccessSound(successAudio);
        useAudio.getState().setBackgroundMusic(backgroundAudio);
      } catch (error) {
        console.log('Audio initialization failed:', error);
      }
    };

    initAudio();
  }, []);

  if (!showCanvas) {
    return (
      <div style={{ 
        width: '100vw', 
        height: '100vh', 
        background: 'var(--background)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Comic Neue, cursive',
        fontSize: '24px',
        color: 'var(--primary)'
      }}>
        Loading Shape Adventure...
      </div>
    );
  }

  return (
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      position: 'relative', 
      overflow: 'hidden',
      background: 'var(--background)',
      fontFamily: 'Comic Neue, cursive'
    }}>
      {gamePhase === 'start' && <StartScreen />}
      
      {gamePhase === 'success' && <SuccessScreen />}
      
      {gamePhase === 'levelComplete' && <LevelCompleteScreen />}

      {gamePhase === 'playing' && (
        <>
          <Canvas
            camera={{
              position: [0, 0, 10],
              fov: 50,
              near: 0.1,
              far: 1000
            }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "default"
            }}
            style={{ background: 'transparent' }}
          >
            <Suspense fallback={null}>
              <GameCanvas />
            </Suspense>
          </Canvas>
          <GameUI />
        </>
      )}
    </div>
  );
}

export default App;
