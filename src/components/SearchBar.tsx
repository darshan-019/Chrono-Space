import { useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchBar = ({ isOpen, onClose }: SearchBarProps) => {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-background/98 backdrop-blur-sm">
      <div className="container flex h-full flex-col items-center justify-center">
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-6 top-6 text-foreground/60 hover:text-foreground hover:bg-transparent"
          onClick={onClose}
        >
          <X className="h-6 w-6" />
        </Button>
        
        <div className="w-full max-w-2xl space-y-8">
          <h2 className="text-center font-serif text-2xl font-light tracking-wide text-foreground">
            What are you looking for?
          </h2>
          
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search watches..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-14 pl-12 pr-4 text-base bg-secondary border-0 focus-visible:ring-1 focus-visible:ring-foreground/20"
              autoFocus
            />
          </div>
          
          <div className="text-center">
            <p className="text-xs text-muted-foreground tracking-wide">
              Popular: Men's Watches, Women's Watches, Chronograph, Gold
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;