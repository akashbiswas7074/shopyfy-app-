import Image from "next/image";

export default function SupportSection() {
  return (
    <section className="w-full h-fit">
      {/* support container */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-0">
        {/* support content left */}
        <div className="w-full md:w-[60%] lg:w-1/2 bg-lightbrown flex justify-center items-center lg:py-6">
          <div className="w-[90%] md:w-[95%] lg:w-[85%] mx-auto flex flex-col">
            <h1 className="md:w-[85%] lg:w-[80%] xl:w-[70%] text-black font-medium text-4xl my-6 lg:mb-10">
              Get the help you need, every step of the way
            </h1>
            {/* 2 cards with link */}
            <div className="flex flex-col md:flex-row gap-6">
              {/* Shopify support */}
              <div className="w-full lg:w-1/2 h-fit">
                <h2 className="text-2xl text-black">Shopify support</h2>
                <p className="w-full lg:w-[90%] text-slate-500 my-4">
                  Contact support 24/7, whether you&apos;re troubleshooting issues or looking for business advice.
                </p>
                {/* link with arrow */}
                <div className="w-fit group text-lightgreen gap-2 font-bold">
                  <a href="#">Contact support</a>
                  <div className="inline-block group-hover:translate-x-1 transition-all duration-400 ease-in-out">
                    <i className="fa-solid fa-arrow-right-long"></i>
                  </div>
                </div>
              </div>
              {/* Shopify App Store */}
              <div className="w-full lg:w-1/2 h-fit">
                <h2 className="text-2xl text-black">Shopify App Store</h2>
                <p className="w-full lg:w-[90%] text-slate-500 my-4">
                  Add features and functionality to your business with 6,000+ apps that integrate directly with Shopify.
                </p>
                {/* link with arrow */}
                <div className="w-fit group text-lightgreen gap-2 font-bold">
                  <a href="#">Visit the Shopify App Store</a>
                  <div className="inline-block group-hover:translate-x-1 transition-all duration-400 ease-in-out">
                    <i className="fa-solid fa-arrow-right-long"></i>
                  </div>
                </div>
              </div>
            </div>
            {/* Shopify Experts Marketplace card with link */}
            <div className="w-full lg:w-[65%] h-fit my-6">
              <h2 className="text-2xl text-black">Shopify Experts Marketplace</h2>
              <p className="w-full lg:w-[90%] text-slate-500 my-4">
                Hire a Shopify expert to help you with everything from store setup to SEO.
              </p>
              {/* link with arrow */}
              <div className="w-fit group text-lightgreen gap-2 font-bold">
                <a href="#">Explore the Shopify Experts Marketplace</a>
                <div className="inline-block group-hover:translate-x-1 transition-all duration-400 ease-in-out">
                  <i className="fa-solid fa-arrow-right-long"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* support img right */}
        <div className="w-[90%] mx-auto md:w-[40%] lg:w-1/2">
          <Image 
            className="w-full h-full object-cover object-center overflow-hidden" 
            src="/images/support.jpg" 
            alt="support person image"
            width={600}
            height={400}
          />
        </div>
      </div>
    </section>
  );
}
