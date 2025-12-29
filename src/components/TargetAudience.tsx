import { 
  Building2, 
  GraduationCap, 
  School, 
  Landmark, 
  Stethoscope, 
  Briefcase 
} from "lucide-react";

const audiences = [
  {
    icon: Landmark,
    title: "BCS পরীক্ষার্থী",
    description: "বাংলাদেশ সিভিল সার্ভিস পরীক্ষার প্রস্তুতি"
  },
  {
    icon: School,
    title: "প্রাইমারি শিক্ষক",
    description: "প্রাথমিক বিদ্যালয় সহকারী শিক্ষক নিয়োগ"
  },
  {
    icon: GraduationCap,
    title: "NTRCA পরীক্ষার্থী",
    description: "শিক্ষক নিবন্ধন ও প্রত্যয়ন পরীক্ষা"
  },
  {
    icon: Building2,
    title: "বিশ্ববিদ্যালয় ভর্তিচ্ছু",
    description: "বিশ্ববিদ্যালয় ভর্তি পরীক্ষার প্রস্তুতি"
  },
  {
    icon: Stethoscope,
    title: "মেডিকেল ভর্তিচ্ছু",
    description: "মেডিকেল কলেজ ভর্তি পরীক্ষা"
  },
  {
    icon: Briefcase,
    title: "ব্যাংক ও ইন্স্যুরেন্স",
    description: "ব্যাংক ও বীমা প্রতিষ্ঠানের নিয়োগ পরীক্ষা"
  }
];

const TargetAudience = () => {
  return (
    <section className="py-20 bg-background" id="audience">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            এই বই <span className="text-primary">কাদের জন্য?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            সকল প্রতিযোগিতামূলক পরীক্ষায় সাধারণ জ্ঞানের জন্য এই বই আপনার সেরা সঙ্গী
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((audience, index) => (
            <div
              key={index}
              className="group relative p-6 bg-card rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-soft"
            >
              <div className="absolute top-0 left-0 w-full h-1 gradient-primary rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:gradient-primary transition-all duration-300">
                  <audience.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {audience.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {audience.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
