import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import BookPreview from "@/components/BookPreview";
import VideoSection from "@/components/VideoSection";
import Author from "@/components/Author";
import TargetAudience from "@/components/TargetAudience";
import OrderForm from "@/components/OrderForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Recent GK With Basic View | প্রতিযোগিতামূলক পরীক্ষার সেরা সাধারণ জ্ঞান বই</title>
        <meta 
          name="description" 
          content="BCS, Primary, NTRCA, Bank পরীক্ষার জন্য সেরা সাধারণ জ্ঞানের বই। ১২ বছরের শিক্ষকতার অভিজ্ঞতায় তৈরি। মাত্র ৳৪০০ মূল্যে অর্ডার করুন।" 
        />
        <meta name="keywords" content="Recent GK, সাধারণ জ্ঞান, BCS বই, Primary পরীক্ষা, Bank Job, বাংলাদেশ, মনবার স্যার" />
        <meta property="og:title" content="Recent GK With Basic View | প্রতিযোগিতামূলক পরীক্ষার সেরা বই" />
        <meta property="og:description" content="কম মুখস্থ, বেশি বোঝার কনসেপ্টে তৈরি। এখনই অর্ডার করুন।" />
        <meta property="og:type" content="product" />
        <link rel="canonical" href="https://recentgk.com" />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <BookPreview />
          <VideoSection />
          <Author />
          <TargetAudience />
          <OrderForm />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
