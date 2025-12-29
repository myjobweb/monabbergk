import { FileText, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const BookPreview = () => {
  const [showPdf, setShowPdf] = useState(false);
  
  const pdfUrl = "/book-preview.pdf";

  return (
    <section id="book-preview" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            বইয়ের নমুনা পড়ুন
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            কেনার আগে বইয়ের কিছু অংশ পড়ে দেখুন। আমাদের লেখার স্টাইল ও কনটেন্ট কোয়ালিটি সম্পর্কে ধারণা নিন।
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {!showPdf ? (
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                বিনামূল্যে নমুনা অধ্যায়
              </h3>
              <p className="text-muted-foreground mb-6">
                বইয়ের প্রথম ২০ পৃষ্ঠা পড়ুন সম্পূর্ণ বিনামূল্যে
              </p>
              <Button 
                onClick={() => setShowPdf(true)}
                className="gap-2"
                size="lg"
              >
                <FileText className="w-5 h-5" />
                নমুনা পড়ুন
              </Button>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h3 className="font-semibold text-foreground">বইয়ের নমুনা</h3>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(pdfUrl, '_blank')}
                    className="gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    নতুন ট্যাবে খুলুন
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPdf(false)}
                  >
                    বন্ধ করুন
                  </Button>
                </div>
              </div>
              <div className="aspect-[3/4] md:aspect-[4/3] w-full">
                <iframe
                  src={pdfUrl}
                  className="w-full h-full"
                  title="Book Preview PDF"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookPreview;
