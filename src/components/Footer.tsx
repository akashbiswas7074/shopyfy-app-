export default function Footer() {
  return (
    <footer className="w-full bg-darkgreen">
      {/* container */}
      <div className="w-[90%] mx-auto h-fit text-white pb-6">
        {/* footer top */}
        <ul className="py-6 flex flex-wrap gap-6 lg:gap-8 justify-center md:justify-start">
          <li className="inline-block font-semibold text-lg hover:underline underline-offset-[10px] sm:underline-offset-[30px] decoration-2 cursor-pointer">About</li>
          <li className="inline-block font-semibold text-lg hover:underline underline-offset-[10px] sm:underline-offset-[30px] decoration-2 cursor-pointer">Careers</li>
          <li className="inline-block font-semibold text-lg hover:underline underline-offset-[10px] sm:underline-offset-[30px] decoration-2 cursor-pointer">Press and Media</li>
          <li className="inline-block font-semibold text-lg hover:underline underline-offset-[10px] sm:underline-offset-[30px] decoration-2 cursor-pointer">Shopify Plus</li>
          <li className="inline-block font-semibold text-lg hover:underline underline-offset-[10px] sm:underline-offset-[30px] decoration-2 cursor-pointer">Sitemap</li>
        </ul>
        <hr className="border-slate-600" />
        
        {/* footer mid */}
        <div className="flex md:gap-10 lg:gap-20">
          {/* footer mid left */}
          <div className="w-1/2 flex flex-col md:flex-row md:gap-6 md:justify-between">
            {/* 1/3 online store */}
            <ul className="cursor-pointer">
              <li className="font-bold mt-6 text-sm">ONLINE STORE</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Sell online</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Features</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Examples</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Website builder</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Online retail</li>
            </ul>
            {/* 2/3 */}
            <ul className="cursor-pointer md:mt-12">
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Ecommerce website</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Domain names</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Themes</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Shopping cart</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Ecommerce hosting</li>
            </ul>
            {/* 3/3 */}
            <ul className="cursor-pointer md:mt-12">
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Mobile commerce</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Ecommerce software</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Online store builder</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Dropshipping Business</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Store themes</li>
            </ul>
          </div>
          {/* footer mid right */}
          <div className="w-1/2 flex flex-col md:flex-row md:gap-6 justify-between">
            {/* 1/3 online store */}
            <ul className="cursor-pointer">
              <li className="font-bold mt-6 text-sm">POINT OF SALE</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Point of sale</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Features</li>
            </ul>
            {/* 2/3 */}
            <ul className="cursor-pointer">
              <li className="font-bold mt-6 text-sm">SUPPORT</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">24/7 support</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Shopify Help Center</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Shopify Community</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">API documentation</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Free tools</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Free stock photos</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Websites for sale</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Logo Maker</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Business name generator</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Research</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Legal</li>
            </ul>
            {/* 3/3 */}
            <ul className="cursor-pointer">
              <li className="font-bold mt-6 text-sm">SHOPIFY</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Contact</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Partner program</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Affiliate program</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">App developers</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Investors</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Blog topics</li>
              <li className="my-2 text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">Community Events</li>
            </ul>
          </div>
        </div>
      </div>

      {/* footer end */}
      <hr className="border-slate-600" />
      <div className="w-[90%] mx-auto h-fit text-white">
        <div className="py-4 md:py-10 flex flex-col gap-6 md:flex-row">
          {/* social media links */}
          <ul className="md:w-1/2 flex justify-center md:justify-start space-x-6">
            <a href="#" className="text-xl"><i className="fa-brands fa-facebook"></i></a>
            <a href="#" className="text-xl"><i className="fa-brands fa-twitter"></i></a>
            <a href="#" className="text-xl"><i className="fa-brands fa-youtube"></i></a>
            <a href="#" className="text-xl"><i className="fa-brands fa-instagram"></i></a>
            <a href="#" className="text-xl"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="#" className="text-xl"><i className="fa-brands fa-pinterest"></i></a>
          </ul>
          {/* footer end right */}
          <ul className="md:w-1/2 flex justify-center md:justify-end space-x-6">
            <li className="inline-block text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">
              <a href="#">Terms of Service</a>
            </li>
            <li className="inline-block text-[#b6babf] hover:text-white transition-all duration-300 ease-in-out">
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">
                <i className="fa-solid fa-globe"></i>
                India
                <i className="fa-solid fa-caret-down"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
