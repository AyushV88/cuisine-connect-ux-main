import { X, Home, Menu as MenuIcon, Info, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu = ({ isOpen, onClose }: MobileMenuProps) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-xl font-semibold text-foreground">Menu</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>
      </div>
      
      <div className="p-4 space-y-4">
        <Button
          variant="ghost"
          className="w-full justify-start text-left"
          onClick={() => handleNavigation('/')}
        >
          <Home className="w-4 h-4 mr-3" />
          Home
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start text-left"
          onClick={() => handleNavigation('/menu')}
        >
          <MenuIcon className="w-4 h-4 mr-3" />
          Browse Menu
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start text-left"
          onClick={() => {
            // Scroll to about section if on home page
            if (window.location.pathname === '/') {
              const aboutSection = document.getElementById('about-section');
              aboutSection?.scrollIntoView({ behavior: 'smooth' });
              onClose();
            } else {
              handleNavigation('/#about');
            }
          }}
        >
          <Info className="w-4 h-4 mr-3" />
          About Us
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start text-left"
          onClick={() => {
            // Scroll to contact section if on home page
            if (window.location.pathname === '/') {
              const contactSection = document.getElementById('contact-section');
              contactSection?.scrollIntoView({ behavior: 'smooth' });
              onClose();
            } else {
              handleNavigation('/#contact');
            }
          }}
        >
          <Phone className="w-4 h-4 mr-3" />
          Contact
        </Button>
        
        <Button
          variant="ghost"
          className="w-full justify-start text-left"
          onClick={() => {
            window.open('https://maps.google.com', '_blank');
            onClose();
          }}
        >
          <MapPin className="w-4 h-4 mr-3" />
          Locations
        </Button>
      </div>
    </div>
  );
};

export default MobileMenu;