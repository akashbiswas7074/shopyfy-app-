"use client";

import { useState } from "react";

export default function HeroSection() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setMessage("Please enter your email address");
      return;
    }
    
    setIsLoading(true);
    setMessage("");
    
    // Simulate API call
    setTimeout(() => {
      setMessage("Thank you! Check your email for next steps.");
      setEmail("");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <section className="w-full py-10 md:py-16 lg:py-20 bg-lightbrown">
      {/* main container */}
      <div className="w-[90%] mx-auto h-fit flex flex-col lg:flex-row justify-center items-center gap-10">
        {/* left */}
        <div className="w-full md:w-[70%] lg:w-1/2">
          <h1 className="text-center md:text-left text-[2.5rem] lg:text-[3rem] tracking-tight lg:leading-[4rem] font-bold text-midgreen md:w-[85%] lg:w-[90%] animate-fade-in">
            The easiest way to sell online in India
          </h1>
          <p className="text-[1.4rem] my-4 sm:my-8 animate-fade-in-delay">
            Try one of the most powerful platforms on the market for free. No technical knowledge needed.
          </p>
          {/* input div */}
          <form onSubmit={handleEmailSubmit} className="animate-fade-in-delay-2">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <input 
                type="email" 
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full md:w-[70%] text-lg py-[10px] px-3 bg-white border shadow-sm border-black placeholder-slate-600 focus:outline-none focus:border-lightgreen focus:ring-lightgreen block rounded focus:ring-1 transition-all duration-200"
                placeholder="Enter your email address" 
                required
              />
              {/* button */}
              <button 
                type="submit"
                disabled={isLoading}
                className="btn-primary h-[3.25rem] w-full md:w-[8.8rem] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : (
                  "Try for free"
                )}
              </button>
            </div>
            {message && (
              <p className={`text-sm mt-2 ${message.includes("Thank you") ? "text-green-600" : "text-red-600"}`}>
                {message}
              </p>
            )}
          </form>
          <p className="text-black text-[.95rem] mt-6 animate-fade-in-delay-3">
            Try Shopify free for 14 days, no credit card required. By entering your email, you agree to receive marketing emails from Shopify.
          </p>
        </div>

        {/* right */}
        <div className="w-full lg:w-1/2 flex justify-center items-center animate-fade-in-right">
          <video 
            muted 
            loop 
            playsInline 
            autoPlay
            poster="https://cdn.shopify.com/shopifycloud/brochure/assets/home/hero/exp-inbrochurebannerv2-video-poster-f61611dccbbf0aaa60f0e6aa3662448acc8ab35938a29bae99a61366874a43ef.png"
            className="video__video rounded-lg shadow-2xl hover:shadow-3xl transition-shadow duration-300"
          >
            <source 
              src="https://cdn.shopify.com/shopifycloud/brochure/assets/home/inbrochurebannerv2-97d1a3f03a5f9e8d85306e06358d6cff68f2316530f6a1b8a81e0440ee684ea9.webm" 
              type="video/webm" 
            />
            <source 
              src="https://cdn.shopify.com/shopifycloud/brochure/assets/home/inbrochurebannerv2-93b969f720ff8e3bb6b2a4b73b9bad151aca616ce7fd7d84219c232b7411f20c.mp4" 
              type="video/mp4" 
            />
          </video>
        </div>
      </div>
    </section>
  );
}
