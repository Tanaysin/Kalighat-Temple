import { ShoppingCart, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { useNavigate, useLocation } from 'react-router-dom';
import kaliLogo from '@/assets/kali-logo.png';

interface HeaderProps {
  onSearchClick: () => void;
}

const Header = ({ onSearchClick }: HeaderProps) => {
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const cartCount = getCartCount();

  return (
    <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-lg border-b border-primary/20 shadow-lg">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => navigate('/')}
        >
          <img 
            src={kaliLogo} 
            alt="কালী Logo" 
            className="w-10 h-10 transition-transform group-hover:scale-110 group-hover:rotate-12"
          />
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              কালী
            </h1>
            <p className="text-xs text-muted-foreground">Unlock the Power of Creativity</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <button
            onClick={() => navigate('/')}
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === '/' ? 'text-primary' : 'text-foreground'
            }`}
          >
            Shop
          </button>
          <button
            onClick={() => navigate('/temple')}
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === '/temple' ? 'text-primary' : 'text-foreground'
            }`}
          >
            About Temple
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onSearchClick}
            className="hover:bg-primary/10"
          >
            <Search className="w-5 h-5" />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/cart')}
            className="relative hover:bg-primary/10"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center animate-scale-in">
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
