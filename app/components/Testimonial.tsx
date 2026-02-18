import { CTA } from "./CTA";
import Image from "next/image";
export function Testimonials() {
  return (
    <section className="py-12 sm:py-16 px-6 sm:px-16 bg-brand-bg">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-20">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full border-4 border-black overflow-hidden mb-3">
                <Image
                  src={`/testimonial/test${i}.png`}
                  alt="Client"
                  width={144}
                  height={144}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mb-2 text-xl md:text-2xl text-black tracking-tighter">
                ★★★★★
              </div>
              <p className="text-sm md:text-md text-gray-700 font-medium leading-relaxed">
                "We are extremely satisfied with the professional and compassionate care
                provided."
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}