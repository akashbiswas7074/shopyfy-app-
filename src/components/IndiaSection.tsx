import Image from "next/image";

export default function IndiaSection() {
  return (
    <section className="w-full h-fit bg-[#F3FCF4] py-[2rem] lg:py-[4.2rem]">
      {/* heading */}
      <h1 className="w-[90%] mx-auto font-medium text-3xl text-midgreen">Explore more from Shopify in India</h1>
      <div className="w-[90%] mx-auto h-fit bg-white flex flex-col lg:flex-row items-center my-8 lg:my-8">
        {/* content left */}
        <div className="w-full lg:w-1/2 h-fit p-6">
          <h1 className="text-black font-bold mb-4 lg:mb-6">START</h1>
          <h2 className="text-3xl text-black">Launch your store with the help of a Shopify Expert</h2>
          <p className="w-full lg:w-[90%] text-slate-500 my-6">
            Find hundreds of experts from India ready to help you get your store up and running, from choosing a theme to building a fully customized site.
          </p>
          {/* link with arrow */}
          <div className="w-fit group text-lg text-lightgreen gap-2 font-bold">
            <a href="#">Browse Experts in India</a>
            <div className="inline-block group-hover:translate-x-1 transition-all duration-400 ease-in-out">
              <i className="fa-solid fa-arrow-right-long"></i>
            </div>
          </div>
        </div>
        {/* image right */}
        <div className="w-full lg:w-1/2 h-fit">
          <Image className="w-full" src="/images/india-expert.jpg" alt="shopify expert image" width={600} height={400} />
        </div>
      </div>
    </section>
  );
}
