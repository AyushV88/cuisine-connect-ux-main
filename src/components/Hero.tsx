import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-indian-food.jpg';

interface HeroProps {
  onOrderNow: () => void;
}

const Hero = ({ onOrderNow }: HeroProps) => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage}
          alt="Delicious food spread"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-foreground/40" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 py-16">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Authentic Indian
          <span className="block text-primary-glow">Cuisine</span>
        </h1>
        <p className="text-xl text-white/90 mb-8 max-w-md animate-fade-in animation-delay-200">
          From traditional curries to street food favorites, taste the rich flavors of India delivered fresh
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            variant="food" 
            size="lg"
            onClick={onOrderNow}
            className="text-lg px-8 py-6 h-auto"
          >
            Order Now
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => navigate('/menu')}
            className="text-lg px-8 py-6 h-auto bg-background/10 border-background/30 text-background hover:bg-background/20"
          >
            Browse Menu
          </Button>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse-slow" />
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-pulse-slow" />
    </section>
  );
};

export default Hero;