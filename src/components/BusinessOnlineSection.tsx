import Image from "next/image";

export default function BusinessOnlineSection() {
  return (
    <section className="w-full bg-midgreen py-10 md:py-16 lg:py-20">
      {/* container */}
      <div className="w-[90%] mx-auto">
        {/* heading */}
        <h2 className="text-4xl text-white font-medium">Bring your business online</h2>
        {/* paragraph with link */}
        <div className="flex justify-between items-center flex-wrap pb-10">
          <p className="text-base text-white">
            Create an ecommerce website backed by powerful tools that help you find customers, drive sales, and manage your day-to-day.
          </p>
          {/* link with arrow */}
          <div className="flex items-center group text-lg text-white gap-2 m-2 font-bold">
            <a href="#">Explore more examples</a>
            <div className="group-hover:translate-x-1 transition-all duration-400 ease-in-out">
              <i className="fa-solid fa-arrow-right-long"></i>
            </div>
          </div>
        </div>

        {/* cards section 1 */}
        <div className="w-full flex gap-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          {/* card 1 */}
          <div className="group cursor-pointer hover-lift">
            <div className="overflow-hidden rounded-lg">
              <Image 
                className="w-full transition-transform duration-300 group-hover:scale-105" 
                src="/images/card1.jpg" 
                alt="Food & Drink business" 
                width={200} 
                height={150} 
              />
            </div>
            {/* card bottom */}
            <a className="text-white group m-2 block" href="#">
              <div className="font-semibold text-sm group-hover:underline group-hover:underline-offset-2 transition-all duration-200">
                FOOD & DRINK
              </div>
              <div className="text-lg group-hover:text-green-300 transition-colors duration-200">Blue Tokai</div>
            </a>
          </div>
          {/* card 2 */}
          <div className="group cursor-pointer hover-lift">
            <div className="overflow-hidden rounded-lg">
              <Image 
                className="w-full transition-transform duration-300 group-hover:scale-105" 
                src="/images/card2.jpg" 
                alt="Jewelry business" 
                width={200} 
                height={150} 
              />
            </div>
            {/* card bottom */}
            <a className="text-white group m-2 block" href="#">
              <div className="font-semibold text-sm group-hover:underline group-hover:underline-offset-2 transition-all duration-200">
                JEWELRY
              </div>
              <div className="text-lg group-hover:text-green-300 transition-colors duration-200">Quirksmith</div>
            </a>
          </div>
          {/* card 3 */}
          <div className="group cursor-pointer hover-lift">
            <div className="overflow-hidden rounded-lg">
              <Image 
                className="w-full transition-transform duration-300 group-hover:scale-105" 
                src="/images/card3.jpg" 
                alt="Electronics business" 
                width={200} 
                height={150} 
              />
            </div>
            {/* card bottom */}
            <a className="text-white group m-2 block" href="#">
              <div className="font-semibold text-sm group-hover:underline group-hover:underline-offset-2 transition-all duration-200">
                ELECTRONICS
              </div>
              <div className="text-lg group-hover:text-green-300 transition-colors duration-200">Crossbeats</div>
            </a>
          </div>
          {/* card 4 */}
          <div className="group cursor-pointer hover-lift">
            <div className="overflow-hidden rounded-lg">
              <Image 
                className="w-full transition-transform duration-300 group-hover:scale-105" 
                src="/images/card4.jpg" 
                alt="Beauty business" 
                width={200} 
                height={150} 
              />
            </div>
            {/* card bottom */}
            <a className="text-white group m-2 block" href="#">
              <div className="font-semibold text-sm group-hover:underline group-hover:underline-offset-2 transition-all duration-200">
                BEAUTY
              </div>
              <div className="text-lg group-hover:text-green-300 transition-colors duration-200">Mcaffeine</div>
            </a>
          </div>
          {/* card 5 */}
          <div className="hidden lg:block group cursor-pointer hover-lift">
            <div className="overflow-hidden rounded-lg">
              <Image 
                className="w-full transition-transform duration-300 group-hover:scale-105" 
                src="/images/card5.jpg" 
                alt="Fashion business" 
                width={200} 
                height={150} 
              />
            </div>
            {/* card bottom */}
            <a className="text-white group m-2 block" href="#">
              <div className="font-semibold text-sm group-hover:underline group-hover:underline-offset-2 transition-all duration-200">
                FASHION
              </div>
              <div className="text-lg group-hover:text-green-300 transition-colors duration-200">Bunaai</div>
            </a>
          </div>
        </div>

        {/* cards section 2 - Take the best path forward */}
        <div className="py-8 lg:pt-14">
          <h2 className="text-3xl text-white font-base mb-12">Take the best path forward</h2>
          <div className="w-full grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-white">
            {/* card 1 */}
            <div className="w-[80%] mx-auto sm:w-full">
              <Image src="/images/2card(1).png" alt="website icon" width={50} height={50} />
              <h2 className="my-2 md:my-4 font-semibold text-xl">Start an online business</h2>
              <p>Create a business, whether you&apos;ve got a fresh idea or are looking for a new way to make money.</p>
            </div>
            {/* card 2 */}
            <div className="w-[80%] mx-auto sm:w-full">
              <Image src="/images/2card(2).png" alt="website icon" width={50} height={50} />
              <h2 className="my-2 md:my-4 font-semibold text-xl">Move your business online</h2>
              <p>Turn your retail store into an online store and keep serving customers without missing a beat.</p>
            </div>
            {/* card 3 */}
            <div className="w-[80%] mx-auto sm:w-full">
              <Image src="/images/2card(3).png" alt="website icon" width={50} height={50} />
              <h2 className="my-2 md:my-4 font-semibold text-xl">Switch to Shopify</h2>
              <p>Bring your business to Shopify, no matter which ecommerce platform you&apos;re currently using.</p>
            </div>
            {/* card 4 */}
            <div className="w-[80%] mx-auto sm:w-full">
              <Image src="/images/2card(4).png" alt="website icon" width={50} height={50} />
              <h2 className="my-2 md:my-4 font-semibold text-xl">Hire a Shopify expert</h2>
              <p>Get set up with the help of a trusted freelancer or agency from the Shopify Experts Marketplace.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
