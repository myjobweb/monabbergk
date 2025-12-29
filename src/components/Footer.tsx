import { BookOpen, Phone, Mail, MapPin } from "lucide-react";
const Footer = () => {
  return <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold">Recent GK</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              প্রতিযোগিতামূলক পরীক্ষার জন্য সেরা সাধারণ জ্ঞানের বই। 
              ১২ বছরের অভিজ্ঞতার আলোকে তৈরি।
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">যোগাযোগ</h3>
            <ul className="space-y-3 text-sm text-background/70">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>01719472409</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>recentgkwithbasicview@gmail.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>রংপুর, বাংলাদেশ</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">দ্রুত লিঙ্ক</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li>
                <a href="#features" className="hover:text-primary transition-colors">
                  বইয়ের বৈশিষ্ট্য
                </a>
              </li>
              <li>
                <a href="#author" className="hover:text-primary transition-colors">
                  লেখক পরিচিতি
                </a>
              </li>
              <li>
                <a href="#order-form" className="hover:text-primary transition-colors">
                  অর্ডার করুন
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/50">
          <p>© {new Date().getFullYear()} Recent GK With Basic View. সর্বস্বত্ব সংরক্ষিত।</p>
          <a href="/admin" className="hover:text-primary transition-colors">
            Admin
          </a>
        </div>
      </div>
    </footer>;
};
export default Footer;