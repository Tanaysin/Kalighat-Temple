import { useState, useEffect } from 'react';
import LoadingScreen from '@/components/LoadingScreen';
import Store from './Store';

const Index = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }

  return <Store />;
};

export default Index;
