import { useState, useEffect } from 'react';
import { products, categories } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import Header from '@/components/Header';
import SearchDialog from '@/components/SearchDialog';
import { Badge } from '@/components/ui/badge';
import { Sparkles } from 'lucide-react';
import kaliLogo from '@/assets/kali-logo.png';

const Store = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All Products' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useEffect(() => {
    if (searchQuery) {
      setSelectedCategory('All Products');
    }
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      <Header onSearchClick={() => setSearchOpen(true)} />

      {/* Hero Banner */}
      <section className="relative h-96 overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/20">
        <div className="absolute inset-0 flex items-center justify-center">
          <img 
            src={kaliLogo} 
            alt="কালী Sacred Symbol" 
            className="w-[600px] h-[600px] object-contain opacity-20 animate-spin-slow"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_100%)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="space-y-6 animate-fade-in relative z-10">
            {/* <div className="inline-block p-4 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/30 mb-4">
              <img 
                src={kaliLogo} 
                alt="কালী Logo" 
                className="w-24 h-24 animate-pulse"
              />
            </div> */}
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent drop-shadow-2xl">
              Unlock the Power of Creativity
            </h1>
            <p className="text-xl md:text-2xl text-foreground/90 max-w-2xl mx-auto font-medium">
              Sacred ritual items to illuminate your spiritual journey
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-semibold">Shop by Category</h2>
        </div>
        
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              className="cursor-pointer px-4 py-2 text-sm transition-all hover:scale-105"
              onClick={() => {
                setSelectedCategory(category);
                setSearchQuery('');
              }}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Products Grid */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
            {searchQuery && <span className="text-primary"> for "{searchQuery}"</span>}
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">No products found</p>
            <p className="text-sm text-muted-foreground mt-2">Try adjusting your search or category filter</p>
          </div>
        )}
      </section>

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onCategorySelect={setSelectedCategory}
        onSearch={setSearchQuery}
      />
    </div>
  );
};

export default Store;
