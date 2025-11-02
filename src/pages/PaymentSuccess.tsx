import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2, Home, Package } from 'lucide-react';

const PaymentSuccess = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Confetti effect or celebration animation could be added here
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="max-w-lg w-full animate-scale-in">
        <CardContent className="p-8 text-center space-y-6">
          <div className="relative">
            <div className="absolute inset-0 animate-glow opacity-50">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-green-500 to-green-600 blur-2xl" />
            </div>
            <CheckCircle2 className="w-24 h-24 mx-auto text-green-500 relative z-10 animate-scale-in" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Payment Successful!
            </h1>
            <p className="text-muted-foreground">
              Your order has been confirmed and will be delivered soon
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Package className="w-4 h-4" />
              <span>Order ID: #KALI-{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
            </div>
            <p className="text-xs text-muted-foreground">
              A confirmation email has been sent to your registered email address
            </p>
          </div>

          <div className="pt-4 space-y-3">
            <Button
              size="lg"
              className="w-full gap-2"
              onClick={() => navigate('/')}
            >
              <Home className="w-5 h-5" />
              Continue Shopping
            </Button>
            
            <p className="text-sm text-muted-foreground">
              Thank you for choosing Kali. May positivity illuminate your path! 🙏
            </p>
          </div>

          <div className="pt-6 border-t">
            <p className="text-xs text-muted-foreground">
              This was a demo transaction. No real payment was processed.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentSuccess;
