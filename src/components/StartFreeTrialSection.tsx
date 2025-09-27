"use client";

import { useState } from "react";

export default function StartFreeTrialSection() {
  const [isLoading, setIsLoading] = useState(false);

  const handleStartTrial = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert("Trial started! Check your email for next steps.");
    }, 1500);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-[90%] mx-auto flex flex-col justify-center items-center py-12">
      <h1 className="text-3xl text-black font-medium animate-fade-in">Start your business journey with Shopify</h1>
      <p className="w-full sm:w-[75%] md:w-[65%] lg:w-[55%] text-xl md:text-center text-slate-500 my-6 animate-fade-in-delay">
        Try Shopify for free, and explore all the tools and services you need to start, run, and grow your business.
      </p>
      <button 
        onClick={handleStartTrial}
        disabled={isLoading}
        className="btn-primary h-[3.1rem] w-[10rem] disabled:opacity-50 disabled:cursor-not-allowed animate-fade-in-delay-2"
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          "Start free trial"
        )}
      </button>
      {/* back on top */}
      <div 
        className="w-fit group text-lg text-lightgreen gap-2 font-bold md:self-end mt-20 lg:mt-16 cursor-pointer animate-fade-in-delay-3"
        onClick={scrollToTop}
      >
        <span className="group-hover:text-midgreen transition-colors duration-200">Back to top</span>
        <div className="inline-block group-hover:-translate-y-1 mr-1 transition-all duration-400 ease-in-out">
          <i className="fa-solid fa-arrow-up-long"></i>
        </div>
      </div>
    </section>
  );
}
