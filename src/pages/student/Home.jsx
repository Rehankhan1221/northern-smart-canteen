import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import Features from "../../components/Features";
import FoodCategories from "../../components/FoodCategories";
import DealsSection from "../../components/DealsSection";
import PopularItems from "../../components/PopularItems";
import HowItWorks from "../../components/HowItWorks";
import FAQ from "../../components/FAQ";
import Testimonials from "../../components/Testimonials";
import Newsletter from "../../components/Newsletter";
import Footer from "../../components/Footer";
import FloatingOffer from "../../components/FloatingOffer";
import GroupOrderOffer from "../../components/GroupOrderOffer";
import AboutSection from "../../components/AboutSection";

import {
  UserRound,
  Home as HomeIcon,
  Utensils,
  ClipboardList,
  Info,
} from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-[#F7F7FA] text-[#111111]">
      {/* MAIN NAVBAR */}
      <Navbar />

      <main className="mx-auto max-w-[1500px] px-3 md:px-5">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-white">
          <div className="mx-auto grid min-h-[420px] max-w-[1400px] grid-cols-[1fr_1fr] items-center px-4 py-4 sm:px-8 md:min-h-[580px] md:grid-cols-[1.15fr_0.85fr] md:px-12 md:py-6">
            {/* LEFT: TEXT */}
            <div className="relative z-10">
              <p className="mb-3 text-[9px] font-bold uppercase tracking-[2px] text-gray-500 sm:text-xs">
                Northern University Smart Canteen
              </p>

              <h1 className="text-[25px] font-extrabold leading-[1.15] tracking-tight text-black sm:text-4xl md:text-6xl">
                Smart Canteen at Your Fingertips
              </h1>

              <p className="mt-3 max-w-md text-[11px] leading-relaxed text-gray-600 sm:mt-5 sm:text-base">
                Order your favourite food online and enjoy a quick and easy
                campus dining experience.
              </p>

              <Link
                to="/menu"
                className="mt-5 inline-flex rounded-full bg-black px-5 py-2.5 text-[11px] font-bold text-white transition hover:bg-gray-800 sm:mt-7 sm:px-8 sm:py-3.5 sm:text-sm"
              >
                Order Now
              </Link>
            </div>

            {/* RIGHT: BURGER IMAGE */}
            <div className="relative flex h-[190px] items-center justify-center sm:h-[350px] md:h-[480px]">
              <div className="absolute right-[-8%] top-[-8%] h-[116%] w-[105%] bg-black [clip-path:polygon(100%_0%,100%_100%,0%_100%)] md:right-[-12%] md:top-[-10%] md:h-[120%] md:w-[115%]" />

              <img
                src="https://pngimg.com/uploads/burger_sandwich/burger_sandwich_PNG4135.png"
                alt="Delicious burger"
                className="relative z-10 w-full max-w-[280px] object-contain drop-shadow-2xl sm:max-w-[380px] md:max-w-[500px] lg:max-w-[560px]"
              />
            </div>
          </div>
        </section>

        {/* FEATURES STRIP */}
        <Features />

        {/* FOOD CATEGORIES */}
        <FoodCategories />

        {/* SPECIAL DEALS */}
        <DealsSection />

        {/* POPULAR ITEMS */}
        <PopularItems />

        {/* HOW IT WORKS */}
        <HowItWorks />

        {/* FAQ */}
        <FAQ />

        {/* TESTIMONIALS */}
        <Testimonials />

        {/* NEWSLETTER */}

        <AboutSection />

        <Newsletter />
      </main>

      {/* FOOTER */}
      <Footer />
      <GroupOrderOffer />

      {/* FLOATING OFFER */}
      <FloatingOffer />

      {/* MOBILE BOTTOM NAVIGATION */}

      {/* SPACE FOR MOBILE NAV */}
      <div className="h-16 md:hidden" />
    </div>
  );
}

export default Home;
