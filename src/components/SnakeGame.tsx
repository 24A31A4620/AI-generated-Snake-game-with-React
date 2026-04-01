import React, { useState, useEffect, useCallback, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = 'UP';

export const SnakeGame: React.FC<{ onScoreUpdate: (score: number) => void }> = ({ onScoreUpdate }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<string>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [score, setScore] = useState(0);
  const snakeRef = useRef<Point[]>(snake);

  // Sync snakeRef with snake state
  useEffect(() => {
    snakeRef.current = snake;
  }, [snake]);

  // Sync score with parent component
  useEffect(() => {
    onScoreUpdate(score);
  }, [score, onScoreUpdate]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setIsPaused(false);
    setScore(0);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    const prevSnake = snakeRef.current;
    const head = prevSnake[0];
    const newHead = { ...head };

    switch (direction) {
      case 'UP': newHead.y -= 1; break;
      case 'DOWN': newHead.y += 1; break;
      case 'LEFT': newHead.x -= 1; break;
      case 'RIGHT': newHead.x += 1; break;
    }

    // Check collisions
    if (
      newHead.x < 0 || newHead.x >= GRID_SIZE ||
      newHead.y < 0 || newHead.y >= GRID_SIZE ||
      prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
    ) {
      setIsGameOver(true);
      return;
    }

    const newSnake = [newHead, ...prevSnake];

    // Check food
    if (newHead.x === food.x && newHead.y === food.y) {
      setScore(s => s + 10);
      setFood(generateFood(newSnake));
      setSnake(newSnake);
    } else {
      newSnake.pop();
      setSnake(newSnake);
    }
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear with trail effect
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid (jarring)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Food (glitchy block)
    const isFlicker = Math.random() > 0.8;
    ctx.fillStyle = isFlicker ? '#ffffff' : '#ffff00';
    ctx.shadowBlur = isFlicker ? 20 : 10;
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(
      food.x * cellSize + 2,
      food.y * cellSize + 2,
      cellSize - 4,
      cellSize - 4
    );
    
    // Food Artifacts
    if (Math.random() > 0.9) {
      ctx.fillStyle = '#ff00ff';
      ctx.fillRect(
        food.x * cellSize + Math.random() * cellSize,
        food.y * cellSize + Math.random() * cellSize,
        4,
        4
      );
    }

    // Snake (raw blocks)
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#00ffff' : 'rgba(0, 255, 255, 0.7)';
      
      // Add occasional static noise to segments
      if (Math.random() > 0.95) {
        ctx.fillStyle = Math.random() > 0.5 ? '#ffffff' : '#ff00ff';
      }

      ctx.shadowBlur = isHead ? 15 : 0;
      ctx.shadowColor = '#00ffff';
      
      ctx.fillRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2
      );

      // Internal head detail
      if (isHead) {
        ctx.fillStyle = '#000000';
        ctx.fillRect(segment.x * cellSize + 4, segment.y * cellSize + cellSize / 2 - 1, cellSize - 8, 2);
      }
    });

    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="relative flex flex-col items-center p-4">
      <div className="w-full flex justify-between items-center mb-4 px-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-glitch-magenta uppercase tracking-widest">DATA_HARVEST</span>
          <div 
            className="text-2xl font-mono text-glitch-cyan glitch-text"
            data-text={score.toString().padStart(4, '0')}
          >
            {score.toString().padStart(4, '0')}
          </div>
        </div>
        <div className="text-right">
          <span className="text-[10px] text-glitch-cyan uppercase tracking-widest">STATUS</span>
          <div className="text-xs text-glitch-magenta animate-pulse">
            {isPaused ? 'HALTED' : isGameOver ? 'CORRUPTED' : 'EXECUTING'}
          </div>
        </div>
      </div>
      
      <div className="relative jarring-border bg-black p-1">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="block"
        />
        
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-30">
            {isGameOver ? (
              <>
                <h2 className="text-4xl font-pixel text-glitch-magenta mb-8 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <button
                  onClick={resetGame}
                  className="jarring-button"
                >
                  REBOOT_SYSTEM
                </button>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-pixel text-glitch-cyan mb-8 glitch-text" data-text="SYSTEM_PAUSED">SYSTEM_PAUSED</h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="jarring-button"
                >
                  RESUME_PROCESS
                </button>
                <p className="mt-6 text-[10px] text-glitch-magenta font-mono uppercase tracking-[0.4em] animate-pulse">Waiting for user input...</p>
              </>
            )}
          </div>
        )}
      </div>
      
      <div className="mt-6 grid grid-cols-2 gap-4 w-full font-mono text-[10px]">
        <div className="jarring-border p-2 bg-black/50">
          <span className="text-glitch-magenta">INPUT:</span> ARROW_KEYS
        </div>
        <div className="jarring-border p-2 bg-black/50">
          <span className="text-glitch-cyan">CMD:</span> SPACE_TO_PAUSE
        </div>
      </div>
    </div>
  );
};
