export function Hero() {
    return (
      <section className="relative h-[650px] md:h-[850px] w-full flex items-center px-6 md:px-16">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img src="/hero.png" alt="Vet caring for dog" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/10" /> 
        </div>
        <div className="container mx-auto">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.1] mb-4 md:mb-6 drop-shadow-md tracking-tight uppercase">
            Expert Veterinary Care, Delivered to your doorstep.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white font-semibold mb-8 md:mb-10 max-w-md drop-shadow-sm">
            Compassionate, stress-free house calls for dogs and cats. Personalized medical attention in the comfort of your home.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#"
              className="bg-brand-blue shadow-lg text-white px-8 md:px-10 py-4 md:py-5 rounded-md font-bold uppercase tracking-wider text-xs sm:text-sm text-center hover:bg-brand-blue/90 hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200"
            >
              Book a Housecall
            </a>
            <a
              href="#"
              className="bg-brand-green/90 border border-white text-white px-8 md:px-10 py-4 md:py-5 rounded-md font-bold uppercase tracking-wider text-xs sm:text-sm text-center backdrop-blur-sm hover:bg-brand-green hover:border-white/80 hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200"
            >
              View Our Services
            </a>
          </div>
        </div>
        </div>
      </section>
    );
  }