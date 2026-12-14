import { Briefcase, Code, User } from "lucide-react";

const highlights = [
  {
    icon: Code,
    title: "DevOps engineering",
    text: "Automating system deployments and enhancing monitoring using modern technologies.",
  },
  {
    icon: User,
    title: "Cloud engineering",
    text: "Create and deploy infrastructure on cloud environments and write it as code to save it.",
  },
  {
    icon: Briefcase,
    title: "Agentic AI",
    text: "Capable of deploying automated AI agents and MCP models.",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Who am<span className="text-primary"> I?</span>
        </h2>

        <div className="max-w-3xl mx-auto space-y-6 text-center">
          <h3 className="text-2xl font-semibold">
            An experienced DevOps and cloud engineer
          </h3>

          <p className="text-muted-foreground">
            I am a DevOps engineer with experience with automation, administration and monitoring tools, capable of quickly adapting to new and emerging tools and situations.
          </p>

          <p className="text-muted-foreground">
            I am also a cloud engineer with experience with migrating, building and modernizing infrastructure, either by hand or through code.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
            <a href="#contact" className="cosmic-button">
              Get In Touch
            </a>

            <a
              href="https://drive.google.com/drive/folders/1OogiDqzBMaUMCk0RvtKGUOD1MwbS85wu?usp=sharing"
              className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="gradient-border p-6 card-hover flex flex-col items-center gap-4 text-center"
            >
              <div className="p-3 rounded-full bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">{title}</h4>
                <p className="text-muted-foreground mt-1">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
