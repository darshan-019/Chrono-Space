import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  badge?: "new" | "bestseller";
  rating?: number;
}

const ProductCard = ({ id, name, price, image, category, badge }: ProductCardProps) => {
  return (
    <Link to={`/product/${id}`} className="group block card-hover bg-background">
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {badge && (
          <div className="absolute top-4 left-4">
            <Badge 
              variant={badge === "new" ? "new" : "luxury"}
              className="text-[10px] tracking-[0.1em] font-medium"
            >
              {badge === "new" ? "NEW" : "BESTSELLER"}
            </Badge>
          </div>
        )}
        {/* Quick view overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-foreground/5 opacity-0 transition-all duration-500 group-hover:opacity-100">
          <span className="text-xs font-medium tracking-[0.2em] text-foreground border-b border-foreground/50 pb-1 hover:border-foreground transition-colors duration-300">
            QUICK VIEW
          </span>
        </div>
      </div>
      <div className="pt-5 pb-2 text-center space-y-2">
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          {category}
        </p>
        <h3 className="font-serif text-sm font-light text-foreground tracking-wide">
          {name}
        </h3>
        <p className="text-sm font-medium text-foreground">₹{price.toLocaleString('en-IN')}</p>
      </div>
    </Link>
  );
};

export default ProductCard;