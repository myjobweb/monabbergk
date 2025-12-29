import { Button } from "@/components/ui/button";
import { ArrowDown, Star, Users, BookOpen } from "lucide-react";
import bookCover from "@/assets/book-cover.png";
const Hero = () => {
  const scrollToOrder = () => {
    document.getElementById("order-form")?.scrollIntoView({
      behavior: "smooth"
    });
  };
  return <section className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-60 h-60 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-12 lg:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-6rem)]">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full text-sm font-medium text-secondary-foreground">
              <Star className="w-4 h-4 fill-warning text-warning" />
              প্রতিযোগিতামূলক পরীক্ষার জন্য সেরা বই
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Recent GK With
              <span className="text-primary block">Basic View</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              ১২ বছরের শিক্ষকতার অভিজ্ঞতার আলোকে তৈরি। কম মুখস্থ, বেশি বুঝে পড়ুন। 
              BCS, Primary, Bank সহ সকল চাকরির পরীক্ষার জন্য প্রস্তুত হোন।
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="xl" onClick={scrollToOrder}>
                এখনই অর্ডার করুন
                <ArrowDown className="w-5 h-5 animate-bounce" />
              </Button>
              <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                ৳৪০০
                <span className="text-sm font-normal text-muted-foreground">+ ডেলিভারি</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-secondary rounded-full">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">১২+</div>
                <div className="text-xs text-muted-foreground">বছরের অভিজ্ঞতা</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-secondary rounded-full">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">৫০০+</div>
                <div className="text-xs text-muted-foreground">গুরুত্বপূর্ণ তথ্য</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 mx-auto mb-2 bg-secondary rounded-full">
                  <Star className="w-6 h-6 text-primary fill-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">৫.০</div>
                <div className="text-xs text-muted-foreground">রেটিং</div>
              </div>
            </div>
          </div>

          {/* Book Image */}
          <div className="relative flex justify-center lg:justify-end animate-scale-in" style={{
          animationDelay: "0.2s"
        }}>
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-75" />
              
              <img alt="Recent GK With Basic View বইয়ের কভার" className="relative z-10 w-64 md:w-80 lg:w-96 h-auto animate-float drop-shadow-2xl" src="/lovable-uploads/81ad734c-f07c-4298-8cc7-d1f9d8d599d7.jpg" />
              
              {/* Price tag */}
              <div className="absolute -bottom-4 -right-4 z-20 bg-card shadow-card rounded-2xl p-4 animate-scale-in" style={{
              animationDelay: "0.4s"
            }}>
                <div className="text-xs text-muted-foreground">মূল্য</div>
                <div className="text-3xl font-bold text-primary">৳৪০০</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;