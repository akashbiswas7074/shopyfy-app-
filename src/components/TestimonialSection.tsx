import Image from "next/image";

export default function TestimonialSection() {
  return (
    <section className="w-full h-fit">
      {/* testimonial container */}
      <div className="w-[90%] h-fit mx-auto flex flex-col md:flex-row">
        {/* testimonial image left */}
        <div className="w-full md:w-1/2">
          <Image 
            className="w-full h-full object-cover object-center overflow-hidden" 
            src="/images/alicia-souza-testimonial@desktop-d947199e09069edaf78e332d87ba932b45805e3c91d032ba8a083a6f67ad04b5.jpg" 
            alt="testimonial image"
            width={600}
            height={400}
          />
        </div>
        {/* testimonial content right */}
        <div className="w-full md:w-1/2 text-white bg-darkgreen flex justify-center items-center lg:py-6">
          <div className="w-[95%] md:w-[90%] lg:w-[85%] mx-auto flex flex-col items-center">
            <p className="text-[1.2rem] md:text-[1.5rem] lg:text-[1.8rem] font-medium lg:font-semibold my-4 md:my-6 lg:my-10">
              &ldquo;Shopify was my knight in shining armor when I exhausted every other possibility of getting my online store up and running. It was stunningly easy to use, with more features and plug-ins that I didn&apos;t even know I wanted.&rdquo;
            </p>
            <Image src="/images/testimonial-icon.png" alt="" width={100} height={50} />
            <h2 className="text-lg font-medium my-4 md:my-6 lg:my-10">Alicia | Alicia Souza</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
