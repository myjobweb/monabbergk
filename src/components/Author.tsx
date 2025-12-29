import { Award, BookOpen, Users } from "lucide-react";
import authorPhoto from "@/assets/author-photo.jpeg";
const Author = () => {
  return <section className="py-20 bg-secondary/30" id="author">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Author Image placeholder */}
          <div className="relative order-2 lg:order-1">
            <div className="relative w-full max-w-md mx-auto">
              {/* Decorative background */}
              <div className="absolute inset-0 gradient-primary rounded-3xl transform rotate-3 opacity-20" />
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform -rotate-3" />
              
              {/* Main card */}
              <div className="relative bg-card rounded-3xl p-8 shadow-card">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/20">
                  <img alt="মনবার স্যার" src="/lovable-uploads/dd33d28c-83af-4c12-8206-411cfeb7be3c.jpg" className="w-full h-full object-fill" />
                </div>
                
                <h3 className="text-2xl font-bold text-center text-foreground mb-2">মোনাব্বের স্যার</h3>
                <p className="text-center text-muted-foreground mb-6">শিক্ষক ও লেখক</p>

                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-secondary rounded-xl">
                    <Award className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <div className="text-lg font-bold text-foreground">১২+</div>
                    <div className="text-xs text-muted-foreground">বছর</div>
                  </div>
                  <div className="text-center p-3 bg-secondary rounded-xl">
                    <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <div className="text-lg font-bold text-foreground">১০০০০+</div>
                    <div className="text-xs text-muted-foreground">ছাত্র</div>
                  </div>
                  <div className="text-center p-3 bg-secondary rounded-xl">
                    <BookOpen className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <div className="text-lg font-bold text-foreground">৫+</div>
                    <div className="text-xs text-muted-foreground">বই</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6 order-1 lg:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              লেখক <span className="text-primary">পরিচিতি</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">মোনাব্বের স্যার একজন অভিজ্ঞ শিক্ষক যিনি গত ১২ বছর ধরে প্রতিযোগিতামূলক পরীক্ষার জন্য শিক্ষার্থীদের প্রস্তুত করছেন। তাঁর শিক্ষাদান পদ্ধতি "কম মুখস্থ, বেশি বোঝা" নীতির উপর ভিত্তি করে তৈরি।</p>

            <p className="text-muted-foreground leading-relaxed">
              তিনি বিশ্বাস করেন যে সঠিক পদ্ধতিতে পড়াশোনা করলে যেকোনো প্রতিযোগিতামূলক পরীক্ষায় 
              সাফল্য অর্জন করা সম্ভব। তাঁর এই বইটি সেই অভিজ্ঞতার ফসল।
            </p>

            <ul className="space-y-3">
              {["BCS, Primary, Bank পরীক্ষায় সফল শত শত ছাত্র", "সহজ ভাষায় জটিল বিষয় বোঝানোর দক্ষতা", "পরীক্ষামূলক প্রশ্ন বিশ্লেষণে অভিজ্ঞ"].map((item, index) => <li key={index} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </span>
                  <span className="text-foreground">{item}</span>
                </li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>;
};
export default Author;