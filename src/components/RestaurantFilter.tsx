import { Button } from '@/components/ui/button';

interface Restaurant {
  id: string;
  name: string;
  emoji: string;
}

interface RestaurantFilterProps {
  restaurants: Restaurant[];
  activeRestaurant: string;
  onRestaurantChange: (restaurantId: string) => void;
}

const RestaurantFilter = ({ restaurants, activeRestaurant, onRestaurantChange }: RestaurantFilterProps) => {
  return (
    <section className="py-8 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-foreground mb-2">
            Choose Your Restaurant
          </h2>
          <p className="text-muted-foreground">
            Discover amazing food from our partner restaurants
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-3">
          {restaurants.map((restaurant) => (
            <Button
              key={restaurant.id}
              variant={activeRestaurant === restaurant.id ? "food" : "outline"}
              onClick={() => onRestaurantChange(restaurant.id)}
              className="flex items-center space-x-2 px-4 py-2 transition-all hover:scale-105"
            >
              <span className="text-lg">{restaurant.emoji}</span>
              <span>{restaurant.name}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RestaurantFilter;