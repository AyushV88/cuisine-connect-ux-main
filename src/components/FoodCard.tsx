import { useState } from 'react';
import { Plus, Minus, Star, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  prepTime: string;
  category: string;
  restaurantId: string;
  isVegetarian?: boolean;
  isSpicy?: boolean;
}

interface FoodCardProps {
  item: FoodItem;
  onAddToCart: (item: FoodItem, quantity: number) => void;
}

const FoodCard = ({ item, onAddToCart }: FoodCardProps) => {
  const [quantity, setQuantity] = useState(0);

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 0) {
      setQuantity(newQuantity);
      if (newQuantity > 0) {
        onAddToCart(item, newQuantity - quantity);
      }
    }
  };

  return (
    <div className="bg-card rounded-xl shadow-food-card hover:shadow-elegant transition-all duration-300 hover:scale-105 overflow-hidden group">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {item.isVegetarian && (
            <Badge className="bg-accent text-accent-foreground">🌱 Veg</Badge>
          )}
          {item.isSpicy && (
            <Badge className="bg-destructive text-destructive-foreground">🌶️ Spicy</Badge>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <Badge className="bg-background/90 text-foreground">
            <Star className="w-3 h-3 mr-1 fill-primary text-primary" />
            {item.rating}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {item.name}
          </h3>
          <div className="flex items-center text-muted-foreground text-sm">
            <Clock className="w-3 h-3 mr-1" />
            {item.prepTime}
          </div>
        </div>
        
        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Price and Add to Cart */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">
            ₹{item.price.toFixed(0)}
          </span>
          
          {quantity === 0 ? (
            <Button 
              variant="food"
              size="sm"
              onClick={() => handleQuantityChange(1)}
              className="px-4"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          ) : (
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuantityChange(quantity - 1)}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="font-medium text-foreground min-w-[2rem] text-center">
                {quantity}
              </span>
              <Button 
                variant="food"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuantityChange(quantity + 1)}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodCard;