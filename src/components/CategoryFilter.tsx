import { Button } from '@/components/ui/button';

interface Category {
  id: string;
  name: string;
  emoji: string;
}

interface CategoryFilterProps {
  categories: Category[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <section className="py-8 bg-gradient-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
          Browse by Category
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "food" : "outline"}
              onClick={() => onCategoryChange(category.id)}
              className="flex items-center space-x-2 px-6 py-3 h-auto transition-all duration-300 hover:scale-105"
            >
              <span className="text-xl">{category.emoji}</span>
              <span className="font-medium">{category.name}</span>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryFilter;