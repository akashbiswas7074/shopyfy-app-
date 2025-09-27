import Image from "next/image";

export default function WhereverYoureGoingSection() {
  return (
    <section className="w-full bg-white">
      {/* container */}
      <div className="w-[90%] md:w-[85%] lg:w-[80%] mx-auto">
        {/* header */}
        <header className="w-full sm:w-[35rem] sm:mx-auto pt-10 md:pt-16 lg:py-12 pb-4">
          <h1 className="text-black text-center text-4xl font-medium">With you wherever you&apos;re going</h1>
          <p className="text-slate-500 text-center text-xl pt-4">
            One platform with all the ecommerce and point of sale features you need to start, run, and grow your business.
          </p>
        </header>

        {/* image block 1 */}
        <div className="w-full h-fit flex flex-col-reverse lg:flex-row items-center gap-4 md:gap-6 lg:gap-8 my-12 lg:my-8">
          {/* image left */}
          <div className="w-full lg:w-1/2 h-fit">
            <video 
              muted 
              loop 
              playsInline 
              autoPlay
              poster="https://cdn.shopify.com/shopifycloud/brochure/assets/home/poster-sell-9a9415a0989001f51a3870a065e65b4cfaa5dbaa250288f60a7e5b6ba4f22394.jpg"
              className="video__video"
            >
              <source
                src="https://cdn.shopify.com/shopifycloud/brochure/assets/home/sell-animation-desktop-1b186d853b04bce6dbc12bb63bd5bc4bc1ff60cd1a06fd12f85261c8acc66d0a.webm"
                type="video/webm"
              />
              <source
                src="https://cdn.shopify.com/shopifycloud/brochure/assets/home/sell-animation-desktop-e91e64db2d38816861b2eb3243eb9d8b28225f47269954d9f257cc850bb2f33a.mp4"
                type="video/mp4"
              />
            </video>
          </div>
          {/* content right */}
          <div className="w-full lg:w-1/2 h-fit">
            <h2 className="text-3xl text-black">Sell everywhere</h2>
            <p className="w-full lg:w-[75%] text-slate-500 my-6">
              Use one platform to sell products to anyone, anywhere—in person with Point of Sale and online through your website, social media, and online marketplaces.
            </p>
            {/* link with arrow */}
            <div className="w-fit group text-lg text-lightgreen gap-2 font-bold">
              <a href="#">Explore ways to sell</a>
              <div className="inline-block group-hover:translate-x-1 transition-all duration-400 ease-in-out">
                <i className="fa-solid fa-arrow-right-long"></i>
              </div>
            </div>
          </div>
        </div>

        {/* image block 2 */}
        <div className="w-full h-fit flex flex-col lg:flex-row items-center gap-4 md:gap-6 lg:gap-8 my-12 lg:my-8">
          {/* content left */}
          <div className="w-full lg:w-1/2 h-fit">
            <h2 className="text-3xl text-black">Market your business</h2>
            <p className="w-full lg:w-[85%] text-slate-500 my-6">
              Take the guesswork out of marketing with built-in tools that help you create, execute, and analyze digital marketing campaigns.
            </p>
            {/* link with arrow */}
            <div className="w-fit group text-lg text-lightgreen gap-2 font-bold">
              <a href="#">Explore how to market your business</a>
              <div className="inline-block group-hover:translate-x-1 transition-all duration-400 ease-in-out">
                <i className="fa-solid fa-arrow-right-long"></i>
              </div>
            </div>
          </div>
          {/* image right */}
          <div className="w-full lg:w-1/2 h-fit">
            <Image src="/images/image-block-2.jpg" alt="Digital Marketing image" width={600} height={400} />
          </div>
        </div>

        {/* image block 3 */}
        <div className="w-full h-fit flex flex-col-reverse lg:flex-row items-center gap-4 md:gap-6 lg:gap-8 my-12 lg:my-8">
          {/* image left */}
          <div className="w-full lg:w-1/2 h-fit">
            <Image src="/images/image-block-3.png" alt="Shopify dashboard image" width={600} height={400} />
          </div>
          {/* content right */}
          <div className="w-full lg:w-1/2 h-fit">
            <h2 className="text-3xl text-black">Manage everything</h2>
            <p className="w-full lg:w-[70%] text-slate-500 my-6">
              Gain the insights you need to grow—use a single dashboard to manage orders, shipping, and payments anywhere you go.
            </p>
            {/* link with arrow */}
            <div className="w-fit group text-lg text-lightgreen gap-2 font-bold">
              <a href="#">Explore how to manage your business</a>
              <div className="inline-block group-hover:translate-x-1 transition-all duration-400 ease-in-out">
                <i className="fa-solid fa-arrow-right-long"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
