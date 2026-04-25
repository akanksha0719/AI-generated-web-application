import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GameStatus, Position } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Position>(INITIAL_DIRECTION);
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);
  const speedRef = useRef(150);

  useEffect(() => {
    const savedHighScore = localStorage.getItem('snake-highscore');
    if (savedHighScore) setHighScore(parseInt(savedHighScore));
  }, []);

  const generateFood = useCallback((currentSnake: Position[]) => {
    let newFood: Position;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setFood(generateFood(INITIAL_SNAKE));
    setStatus(GameStatus.PLAYING);
    speedRef.current = 150;
  };

  const moveSnake = useCallback(() => {
    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setStatus(GameStatus.GAME_OVER);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check collision with food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => {
          const newScore = s + 10;
          if (newScore > highScore) {
            setHighScore(newScore);
            localStorage.setItem('snake-highscore', newScore.toString());
          }
          return newScore;
        });
        setFood(generateFood(newSnake));
        speedRef.current = Math.max(80, speedRef.current - 2);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, generateFood, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case 'Enter':
          if (status !== GameStatus.PLAYING) resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, status]);

  const gameLoop = useCallback((timestamp: number) => {
    if (status === GameStatus.PLAYING) {
      if (timestamp - lastUpdateRef.current > speedRef.current) {
        moveSnake();
        lastUpdateRef.current = timestamp;
      }
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
  }, [status, moveSnake]);

  useEffect(() => {
    if (status === GameStatus.PLAYING) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [status, gameLoop]);

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex justify-between w-full max-w-[400px] mb-2 font-mono text-xs tracking-widest uppercase">
        <div className="flex flex-col">
          <span className="opacity-50">SCORE</span>
          <span className="neon-text-cyan text-xl">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="opacity-50">HI-SCORE</span>
          <span className="neon-text-magenta text-xl">{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      <div className="relative w-[320px] h-[320px] bg-black/80 glitch-border overflow-hidden">
        {/* The Grid Canvas/Divs */}
        <div className="grid grid-cols-20 grid-rows-20 w-full h-full opacity-20">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-neon-cyan/10" />
          ))}
        </div>

        {/* Snake and Food */}
        <div className="absolute inset-0">
          {snake.map((segment, i) => (
            <motion.div
              key={`${segment.x}-${segment.y}-${i}`}
              className="absolute bg-neon-cyan shadow-[0_0_8px_#00f3ff]"
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(segment.x * 100) / GRID_SIZE}%`,
                top: `${(segment.y * 100) / GRID_SIZE}%`,
                opacity: 1 - (i / snake.length) * 0.5,
              }}
              layoutId={i === 0 ? 'head' : `body-${i}`}
            />
          ))}

          <motion.div
            className="absolute bg-neon-magenta shadow-[0_0_12px_#ff00ff] rounded-sm"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x * 100) / GRID_SIZE}%`,
              top: `${(food.y * 100) / GRID_SIZE}%`,
            }}
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {status !== GameStatus.PLAYING && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-10 p-6 text-center"
            >
              <h2 className="text-3xl neon-text-magenta mb-4 tracking-tighter">
                {status === GameStatus.IDLE ? 'NEURAL_LINK: IDLE' : 'CONNECTION_LOST: GAME_OVER'}
              </h2>
              <p className="text-neon-cyan opacity-80 mb-6 text-sm">
                SYSTEM_INITIATE: PRESS [ENTER] TO START_STREAMING
              </p>
              <button
                onClick={resetGame}
                className="px-6 py-2 border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black transition-colors uppercase tracking-widest text-sm"
              >
                PROCEED_RUN
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="text-[10px] opacity-40 uppercase tracking-widest font-mono text-center max-w-[320px]">
        USE_ARROWS TO DIRECT_SIGNAL // LOGIC_ERROR_DETECTION: ON_STREAM
      </div>
    </div>
  );
}
