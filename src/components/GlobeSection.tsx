import Image from "next/image";

export default function GlobeSection() {
  return (
    <section className="w-[85%] mx-auto py-6 md:py-8 lg:py-10">
      {/* globe header */}
      <div className="w-full text-black">
        <h1 className="text-3xl md:w-[70%] lg:w-[45%] font-medium">
          Empowering independent business owners everywhere
        </h1>
        <h2 className="text-2xl md:w-[90%] lg:w-[60%] py-6">
          Millions of businesses in <span className="font-bold">175 countries</span> around the world have made over <span className="font-bold">$496 billion USD</span> in sales using Shopify.
        </h2>
        {/* link with arrow */}
        <div className="w-fit group text-lg text-lightgreen gap-2 font-bold">
          <a href="#">Learn more about Shopify</a>
          <div className="inline-block group-hover:translate-x-1 transition-all duration-400 ease-in-out">
            <i className="fa-solid fa-arrow-right-long"></i>
          </div>
        </div>
      </div>
      {/* globe earth image */}
      <div className="w-full md:w-[80%] lg:w-[70%] mx-auto my-4 flex justify-center items-center">
        <Image src="/images/shopify-earth-image.png" alt="globe image" width={800} height={400} />
      </div>
    </section>
  );
}
