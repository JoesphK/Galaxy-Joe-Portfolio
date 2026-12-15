import { Link } from "react-router-dom";

export const IntroSection = () => {
  return (
    <section id="intro" className="px-4 py-12 scroll-mt-8">
      <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text + buttons (left) */}
        <div className="order-2 md:order-1 flex flex-col items-center gap-8 text-center">
          <p className="text-lg md:text-xl lg:text-2xl leading-relaxed text-muted-foreground">
            I am a cloud/DevOps engineer with years of experience, capable of transforming your infrastructure to be a resilient, reliable and scalable one, while also providing tools to monitor it and ensure it stays that way.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/projects" className="cosmic-button">
              Projects
            </Link>
            <Link to="/about" className="cosmic-button">
              About
            </Link>
            <Link to="/about#skills" className="cosmic-button">
              Skills
            </Link>
            <a href="#contact" className="cosmic-button">
              Contact
            </a>
          </div>
        </div>

        {/* Personal image (right). The file name has a space, hence %20. The
            photo is portrait, so object-position keeps the face centred in the circle. */}
        <div className="order-1 md:order-2 flex justify-center">
          <img
            id="profile-photo"
            src="/New%20personal%20image.jpeg"
            alt="Youssef Elbishbishy"
            width="369"
            height="337"
            className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full object-cover object-[51%_50%] border-2 border-primary/50 shadow-xl"
          />
        </div>
      </div>
    </section>
  );
};
