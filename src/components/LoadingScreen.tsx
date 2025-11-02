import { useEffect, useState } from 'react';
import omSymbol from '@/assets/om-symbol.png';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 flex items-center justify-center z-50">
      <div className="text-center space-y-8">
        <div className="relative">
          <div className="absolute inset-0 animate-glow opacity-50">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-primary via-secondary to-accent blur-2xl" />
          </div>
          <img
            src={omSymbol}
            alt="Om Symbol"
            className="w-32 h-32 mx-auto animate-float relative z-10"
          />
        </div>
        
        <div className="space-y-3">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Kali
          </h1>
          <p className="text-lg text-muted-foreground">
            Unlock the Power of Positivity
          </p>
        </div>

        <div className="w-64 mx-auto space-y-2">
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground">Loading divine essence...</p>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
