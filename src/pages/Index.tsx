import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryFilter from '@/components/CategoryFilter';
import RestaurantFilter from '@/components/RestaurantFilter';
import FoodCard, { type FoodItem } from '@/components/FoodCard';
import Cart, { type CartItem } from '@/components/Cart';

// Sample data
import butterChickenImage from '@/assets/butter-chicken.jpg';
import biryaniImage from '@/assets/biryani.jpg';
import samosaImage from '@/assets/samosa.jpg';
import dosaImage from '@/assets/dosa.jpg';
import paneerMakhaniImage from '@/assets/paneer-makhani.jpg';
import dalMakhaniImage from '@/assets/dal-makhani.jpg';
import muttonBiryaniImage from '@/assets/mutton-biryani.jpg';
import vegBiryaniImage from '@/assets/veg-biryani.jpg';
import pavBhajiImage from '@/assets/pav-bhaji.jpg';
import idliSambarImage from '@/assets/idli-sambar.jpg';

const categories = [
  { id: 'all', name: 'All', emoji: '🍽️' },
  { id: 'curries', name: 'Curries', emoji: '🍛' },
  { id: 'biryani', name: 'Biryani', emoji: '🍚' },
  { id: 'snacks', name: 'Snacks', emoji: '🥟' },
  { id: 'south-indian', name: 'South Indian', emoji: '🫓' },
  { id: 'desserts', name: 'Desserts', emoji: '🍰' },
];

const restaurants = [
  { id: 'all', name: 'All Restaurants', emoji: '🏪' },
  { id: 'spice-palace', name: 'Spice Palace', emoji: '🏛️' },
  { id: 'mumbai-street', name: 'Mumbai Street Food', emoji: '🚛' },
  { id: 'south-spice', name: 'South Spice', emoji: '🌴' },
  { id: 'royal-kitchen', name: 'Royal Kitchen', emoji: '👑' },
];

const sampleFoodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Butter Chicken',
    description: 'Creamy tomato-based curry with tender chicken pieces and aromatic spices',
    price: 320,
    image: butterChickenImage,
    rating: 4.8,
    prepTime: '15-20 min',
    category: 'curries',
    restaurantId: 'spice-palace',
    isSpicy: true,
  },
  {
    id: '2',
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice cooked with marinated chicken and traditional spices',
    price: 380,
    image: biryaniImage,
    rating: 4.9,
    prepTime: '25-30 min',
    category: 'biryani',
    restaurantId: 'royal-kitchen',
    isSpicy: false,
  },
  {
    id: '3',
    name: 'Samosa (4 pcs)',
    description: 'Crispy pastry filled with spiced potatoes and peas, served with chutneys',
    price: 120,
    image: samosaImage,
    rating: 4.6,
    prepTime: '5-10 min',
    category: 'snacks',
    restaurantId: 'mumbai-street',
    isVegetarian: true,
  },
  {
    id: '4',
    name: 'Masala Dosa',
    description: 'Crispy rice crepe filled with spiced potato curry, served with sambar and chutney',
    price: 150,
    image: dosaImage,
    rating: 4.7,
    prepTime: '12-15 min',
    category: 'south-indian',
    restaurantId: 'south-spice',
    isVegetarian: true,
  },
  {
    id: '5',
    name: 'Paneer Makhani',
    description: 'Rich and creamy cottage cheese curry in tomato-based gravy',
    price: 280,
    image: paneerMakhaniImage,
    rating: 4.5,
    prepTime: '15-18 min',
    category: 'curries',
    restaurantId: 'spice-palace',
    isVegetarian: true,
  },
  {
    id: '6',
    name: 'Mutton Biryani',
    description: 'Aromatic basmati rice cooked with tender mutton pieces and saffron',
    price: 450,
    image: muttonBiryaniImage,
    rating: 4.8,
    prepTime: '30-35 min',
    category: 'biryani',
    restaurantId: 'royal-kitchen',
    isSpicy: true,
  },
  {
    id: '7',
    name: 'Pav Bhaji',
    description: 'Spicy vegetable curry served with buttered bread rolls',
    price: 140,
    image: pavBhajiImage,
    rating: 4.4,
    prepTime: '10-12 min',
    category: 'snacks',
    restaurantId: 'mumbai-street',
    isVegetarian: true,
    isSpicy: true,
  },
  {
    id: '8',
    name: 'Idli Sambar (4 pcs)',
    description: 'Steamed rice cakes served with lentil curry and coconut chutney',
    price: 100,
    image: idliSambarImage,
    rating: 4.3,
    prepTime: '8-10 min',
    category: 'south-indian',
    restaurantId: 'south-spice',
    isVegetarian: true,
  },
  {
    id: '9',
    name: 'Dal Makhani',
    description: 'Creamy black lentils slow-cooked with butter and aromatic spices',
    price: 220,
    image: dalMakhaniImage,
    rating: 4.6,
    prepTime: '15-18 min',
    category: 'curries',
    restaurantId: 'spice-palace',
    isVegetarian: true,
  },
  {
    id: '10',
    name: 'Veg Biryani',
    description: 'Fragrant basmati rice cooked with mixed vegetables and aromatic spices',
    price: 250,
    image: vegBiryaniImage,
    rating: 4.4,
    prepTime: '20-25 min',
    category: 'biryani',
    restaurantId: 'royal-kitchen',
    isVegetarian: true,
  },
];

const Index = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeRestaurant, setActiveRestaurant] = useState('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredItems, setFilteredItems] = useState(sampleFoodItems);
  const { toast } = useToast();

  // Filter items based on restaurant, category and search
  useEffect(() => {
    let filtered = sampleFoodItems;

    // Filter by restaurant
    if (activeRestaurant !== 'all') {
      filtered = filtered.filter(item => item.restaurantId === activeRestaurant);
    }

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(item => item.category === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  }, [activeCategory, activeRestaurant, searchQuery]);

  const handleAddToCart = (item: FoodItem, quantityChange: number) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantityChange }
            : cartItem
        );
      } else {
        return [...prev, { ...item, quantity: quantityChange }];
      }
    });

    if (quantityChange > 0) {
      toast({
        title: "Added to cart",
        description: `${item.name} has been added to your cart.`,
      });
    }
  };

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(id);
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: "Removed from cart",
      description: "Item has been removed from your cart.",
    });
  };

  const handleCheckout = () => {
    toast({
      title: "Order placed!",
      description: "Your order has been placed successfully. We'll prepare it right away!",
    });
    setCartItems([]);
    setIsCartOpen(false);
  };

  const handleOrderNow = () => {
    const menuSection = document.getElementById('menu-section');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItems={totalCartItems}
        onCartClick={() => setIsCartOpen(true)}
        onSearch={setSearchQuery}
      />
      
      <Hero onOrderNow={handleOrderNow} />
      
      <RestaurantFilter
        restaurants={restaurants}
        activeRestaurant={activeRestaurant}
        onRestaurantChange={setActiveRestaurant}
      />
      
      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* Menu Section */}
      <section id="menu-section" className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Authentic Indian Cuisine
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Traditional recipes, authentic flavors, and the finest spices in every dish
            </p>
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">
                No items found. Try a different search or category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cart */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
};

export default Index;