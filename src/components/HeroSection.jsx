export const HeroSection = () => {
  return (
    <section id="hero" className="px-4 pt-36 pb-8 flex justify-center">
      <h1 className="z-10 text-center text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
        <span className="opacity-0 animate-fade-in"> Hi, I'm</span>
        <span className="text-primary opacity-0 animate-fade-in-delay-1">
          {" "}
          Youssef
        </span>
        <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
          {" "}
          Elbishbishy
        </span>
      </h1>
    </section>
  );
};
