import { useState } from 'react';
import { ProductCard, Product } from './ProductCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
}

const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Miniature Dragon Figurine',
    description: 'Highly detailed fantasy dragon with intricate scales and wings',
    price: 24.99,
    originalPrice: 34.99,
    image: 'https://images.unsplash.com/photo-1605895770262-c72b353f9090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHByaW50ZWQlMjBtaW5pYXR1cmUlMjBmaWd1cmluZXxlbnwxfHx8fDE3NTc3NTUzNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Miniatures',
    rating: 4.8,
    reviews: 124,
    inStock: true,
    isNew: true,
    isSale: true,
  },
  {
    id: '2',
    name: 'Modern Geometric Vase',
    description: 'Contemporary decorative vase with angular design',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1748599327993-3e8b4f18c9d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHByaW50ZWQlMjB2YXNlJTIwZGVjb3JhdGl2ZXxlbnwxfHx8fDE3NTc3NTUzNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Home & Decor',
    rating: 4.6,
    reviews: 89,
    inStock: true,
  },
  {
    id: '3',
    name: 'Custom Phone Case',
    description: 'Personalized protective case with unique pattern design',
    price: 19.99,
    originalPrice: 29.99,
    image: 'https://images.unsplash.com/photo-1747228983994-60a79f4b4e2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHByaW50ZWQlMjBwaG9uZSUyMGNhc2V8ZW58MXx8fHwxNzU3NzU1MzYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Accessories',
    rating: 4.4,
    reviews: 256,
    inStock: true,
    isSale: true,
  },
  {
    id: '4',
    name: 'Artistic Pendant Necklace',
    description: 'Elegant jewelry piece with intricate geometric patterns',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1690124815040-6604fbc46254?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHByaW50ZWQlMjBqZXdlbHJ5JTIwcGVuZGFudHxlbnwxfHx8fDE3NTc3NTUzNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Jewelry',
    rating: 4.9,
    reviews: 67,
    inStock: true,
    isNew: true,
  },
  {
    id: '5',
    name: 'Drone Replacement Part',
    description: 'High-quality propeller guard for quadcopter drones',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1741517540162-451e3f5d6318?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZiUyMHByaW50ZWQlMjBkcm9uZSUyMHBhcnR8ZW58MXx8fHwxNzU3NzU1Mzc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Tech Parts',
    rating: 4.3,
    reviews: 198,
    inStock: false,
  },
  {
    id: '6',
    name: 'Chess Set Pieces',
    description: 'Complete chess set with medieval-themed pieces',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1605895770262-c72b353f9090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMHByaW50ZWQlMjBtaW5pYXR1cmUlMjBmaWd1cmluZXxlbnwxfHx8fDE3NTc3NTUzNjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Games',
    rating: 4.7,
    reviews: 143,
    inStock: true,
    isSale: true,
  },
];

export function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showMore, setShowMore] = useState(false);

  const categories = ['all', 'Miniatures', 'Home & Decor', 'Accessories', 'Jewelry', 'Tech Parts', 'Games'];

  const filteredProducts = selectedCategory === 'all' 
    ? sampleProducts 
    : sampleProducts.filter(product => product.category === selectedCategory);

  const displayedProducts = showMore ? filteredProducts : filteredProducts.slice(0, 6);

  return (
    <section id="products" className="py-16 bg-secondary/10">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our collection of premium 3D printed products, carefully crafted with attention to detail
          </p>
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="grid w-full grid-cols-7 lg:w-auto lg:flex lg:mx-auto">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category} className="text-xs lg:text-sm">
                {category === 'all' ? 'All' : category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {!showMore && filteredProducts.length > 6 && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowMore(true)}
            >
              Show More Products
            </Button>
          </div>
        )}

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 text-sm text-muted-foreground">
            <Badge variant="outline">✓ Free Shipping Over $50</Badge>
            <Badge variant="outline">✓ 30-Day Returns</Badge>
            <Badge variant="outline">✓ Quality Guaranteed</Badge>
          </div>
        </div>
      </div>
    </section>
  );
}