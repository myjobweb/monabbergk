import { 
  GraduationCap, 
  Brain, 
  Table2, 
  FileText, 
  History, 
  Target 
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "১২ বছরের শিক্ষকতার অভিজ্ঞতা",
    description: "দীর্ঘ অভিজ্ঞতার আলোকে তৈরি কন্টেন্ট যা পরীক্ষায় কাজে আসবে"
  },
  {
    icon: Brain,
    title: "কম মুখস্থ, বেশি বোঝা",
    description: "যুক্তি দিয়ে বুঝে পড়ুন, মুখস্থের চাপ কমান"
  },
  {
    icon: Table2,
    title: "স্মার্ট টেবিল ও কলাম",
    description: "তথ্য গুলো সাজানো গোছানো টেবিলে, সহজে মনে রাখুন"
  },
  {
    icon: FileText,
    title: "সংক্ষিপ্ত কিন্তু পূর্ণাঙ্গ",
    description: "প্রয়োজনীয় সব তথ্য সংক্ষেপে, সময় বাঁচান"
  },
  {
    icon: History,
    title: "বিগত বছরের MCQ",
    description: "আগের পরীক্ষার প্রশ্ন অন্তর্ভুক্ত, প্রস্তুতি নিন সহজে"
  },
  {
    icon: Target,
    title: "সকল পরীক্ষার উপযোগী",
    description: "BCS, Primary, NTRCA, University, Medical, Bank & Insurance"
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-background" id="features">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            কেন এই বই <span className="text-primary">আলাদা?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Recent GK With Basic View বইটি প্রতিযোগিতামূলক পরীক্ষার জন্য বিশেষভাবে তৈরি
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 lg:p-8 bg-card rounded-2xl shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 mb-6 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
