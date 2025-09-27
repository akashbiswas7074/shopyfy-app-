import Image from "next/image";

export default function BrandSection() {
  return (
    <section className="w-[90%] h-fit my-12 mx-auto">
      <div className="flex flex-wrap justify-around gap-10">
        <Image src="/images/brand1.png" alt="brand image" width={120} height={60} />
        <Image src="/images/brand2.png" alt="brand image" width={120} height={60} />
        <Image src="/images/brand3.png" alt="brand image" width={120} height={60} />
        <Image src="/images/brand4.png" alt="brand image" width={120} height={60} />
        <Image src="/images/brand5.png" alt="brand image" width={120} height={60} />
        <Image src="/images/brand6.png" alt="brand image" width={120} height={60} />
        <Image src="/images/brand7.png" alt="brand image" width={120} height={60} />
      </div>
    </section>
  );
}
