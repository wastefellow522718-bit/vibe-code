import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Point, Direction, GameState } from '../types';
import { GRID_SIZE, INITIAL_SPEED, SPEED_INCREMENT, MIN_SPEED } from '../constants';
import { cn } from '../lib/utils';
import { Trophy, Play, Pause, RotateCcw } from 'lucide-react';

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];

const getRandomPoint = (exclude: Point[]): Point => {
  let point: Point;
  do {
    point = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (exclude.some((p) => p.x === point.x && p.y === point.y));
  return point;
};

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    food: getRandomPoint(INITIAL_SNAKE),
    direction: 'UP',
    score: 0,
    isGameOver: false,
    isPaused: true,
  });
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const lastMoveRef = useRef<number>(0);

  const resetGame = () => {
    setState({
      snake: INITIAL_SNAKE,
      food: getRandomPoint(INITIAL_SNAKE),
      direction: 'UP',
      score: 0,
      isGameOver: false,
      isPaused: false,
    });
    setSpeed(INITIAL_SPEED);
  };

  const moveSnake = useCallback(() => {
    if (state.isGameOver || state.isPaused) return;

    setState((prev) => {
      const head = prev.snake[0];
      const newHead = { ...head };

      switch (prev.direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prev.snake.some((p) => p.x === newHead.x && p.y === newHead.y)
      ) {
        return { ...prev, isGameOver: true };
      }

      const newSnake = [newHead, ...prev.snake];
      let newFood = prev.food;
      let newScore = prev.score;

      // Check food
      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newFood = getRandomPoint(newSnake);
        newScore += 10;
        setSpeed((s) => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
      } else {
        newSnake.pop();
      }

      return {
        ...prev,
        snake: newSnake,
        food: newFood,
        score: newScore,
      };
    });
  }, [state.isGameOver, state.isPaused]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': setState((s) => s.direction !== 'DOWN' ? { ...s, direction: 'UP' } : s); break;
        case 'ArrowDown': setState((s) => s.direction !== 'UP' ? { ...s, direction: 'DOWN' } : s); break;
        case 'ArrowLeft': setState((s) => s.direction !== 'RIGHT' ? { ...s, direction: 'LEFT' } : s); break;
        case 'ArrowRight': setState((s) => s.direction !== 'LEFT' ? { ...s, direction: 'RIGHT' } : s); break;
        case ' ': setState((s) => ({ ...s, isPaused: !s.isPaused })); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    let animationFrameId: number;

    const loop = (time: number) => {
      if (time - lastMoveRef.current > speed) {
        moveSnake();
        lastMoveRef.current = time;
      }
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [moveSnake, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(state.food.x * size + 2, state.food.y * size + 2, size - 4, size - 4);

    // Snake
    state.snake.forEach((p, i) => {
      ctx.fillStyle = i === 0 ? '#00f3ff' : 'rgba(0, 243, 255, 0.6)';
      ctx.shadowBlur = i === 0 ? 20 : 0;
      ctx.shadowColor = '#00f3ff';
      ctx.fillRect(p.x * size + 1, p.y * size + 1, size - 2, size - 2);
    });

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [state]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-black/40 backdrop-blur-xl border border-neon-cyan/20 rounded-2xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-neon-magenta/5 pointer-events-none" />
      
      <div className="flex justify-between w-full items-center z-10">
        <div className="flex items-center gap-3">
          <Trophy className="text-neon-yellow w-6 h-6 animate-pulse" />
          <span className="font-mono text-2xl text-neon-yellow tracking-tighter">
            SCORE: {state.score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="font-mono text-xs text-neon-cyan/50 tracking-widest uppercase">
          SYSTEM_STATUS: {state.isGameOver ? 'CRITICAL_ERROR' : state.isPaused ? 'STANDBY' : 'ACTIVE'}
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className={cn(
            "border-2 border-neon-cyan/30 rounded-lg shadow-[0_0_30px_rgba(0,243,255,0.1)] transition-all duration-500",
            state.isGameOver && "opacity-50 grayscale blur-[2px]"
          )}
        />
        
        {(state.isPaused || state.isGameOver) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-20">
            {state.isGameOver ? (
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold text-neon-magenta glitch-text uppercase tracking-tighter">
                  CONNECTION_LOST
                </h2>
                <p className="font-mono text-neon-cyan/70 text-sm">FINAL_SCORE: {state.score}</p>
                <button
                  onClick={resetGame}
                  className="flex items-center gap-2 px-6 py-3 bg-neon-magenta/20 border border-neon-magenta text-neon-magenta hover:bg-neon-magenta hover:text-black transition-all duration-300 font-bold uppercase tracking-widest"
                >
                  <RotateCcw className="w-5 h-5" />
                  REBOOT_SYSTEM
                </button>
              </div>
            ) : (
              <button
                onClick={() => setState((s) => ({ ...s, isPaused: false }))}
                className="flex items-center gap-2 px-8 py-4 bg-neon-cyan/20 border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all duration-300 font-bold uppercase tracking-widest group"
              >
                <Play className="w-6 h-6 group-hover:scale-110 transition-transform" />
                INITIALIZE
              </button>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full z-10">
        <div className="p-3 border border-neon-cyan/10 rounded bg-neon-cyan/5">
          <div className="text-[10px] text-neon-cyan/50 uppercase font-bold mb-1">Navigation</div>
          <div className="text-xs font-mono text-neon-cyan">ARROW_KEYS</div>
        </div>
        <div className="p-3 border border-neon-magenta/10 rounded bg-neon-magenta/5">
          <div className="text-[10px] text-neon-magenta/50 uppercase font-bold mb-1">Action</div>
          <div className="text-xs font-mono text-neon-magenta">SPACE_TO_PAUSE</div>
        </div>
      </div>
    </div>
  );
};
