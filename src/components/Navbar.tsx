import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookOpen, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <BookOpen className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-foreground">Recent GK</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection("features")}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              বৈশিষ্ট্য
            </button>
            <button 
              onClick={() => scrollToSection("author")}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              লেখক
            </button>
            <button 
              onClick={() => scrollToSection("audience")}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              কাদের জন্য
            </button>
            <Button onClick={() => scrollToSection("order-form")}>
              অর্ডার করুন
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => scrollToSection("features")}
                className="text-left py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                বৈশিষ্ট্য
              </button>
              <button 
                onClick={() => scrollToSection("author")}
                className="text-left py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                লেখক
              </button>
              <button 
                onClick={() => scrollToSection("audience")}
                className="text-left py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                কাদের জন্য
              </button>
              <Button onClick={() => scrollToSection("order-form")} className="w-full">
                অর্ডার করুন
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
