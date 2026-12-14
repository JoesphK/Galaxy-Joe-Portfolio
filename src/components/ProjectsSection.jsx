import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Deployed Dependency-Track through ArgoCD and Kubernetes",
    description: "Simplify deploying Dependency-Track, an open-source application for monitoring CVEs, using K8s, EKS and ArgoCD.",
    image: "/projects/project1.png",
    tags: ["EKS", "Kubernetes", "ArgoCD"],
    demoUrl: "https://github.com/JoesphK/Dependency-Track-ArgoCD-edition",
    githubUrl: "https://github.com/JoesphK/Dependency-Track-ArgoCD-edition",
  },
  {
    id: 2,
    title: "Multi-cloud infrastructure with Terraform",
    description:
      "Deploy your AWS or Azure cloud infrastructure and save it as code with a wide feature set.",
    image: "/projects/project2.png",
    tags: ["AWS", "Terraform", "Azure"],
    demoUrl: "https://github.com/JoesphK/Cloud-infra-by-Terraform",
    githubUrl: "https://github.com/JoesphK/Cloud-infra-by-Terraform",
  },
  {
    id: 3,
    title: "Application migration to AWS",
    description:
      "Migration of an application from Azure to AWS while ensuring resilience, monitoring and high availability.",
    image: "/projects/project3.png",
    tags: ["AWS RDS", "AWS CloudWatch", "AWS ALB"],
    demoUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7364988418679885826/",
    githubUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7364988418679885826/",
  },
    {
    id: 4,
    title: "Ephemeral test environment deployer",
    description:
      "With a click of a button, your project will be deployed as a container on AWS machines.",
    image: "/projects/project4.png",
    tags: ["Ansible", "GitHub Actions", "AWS ECR", "AWS SSM"],
    demoUrl: "https://github.com/JoesphK/Container-DT-Backend",
    githubUrl: "https://github.com/JoesphK/Container-DT-Backend",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Featured <span className="text-primary"> Projects </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my recent projects. Each project was designed to be scalable, resilient and
          automated.
        </p>

        <div className="grid grid-cols-1 gap-12 max-w-4xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              {/* Large image: ~75% of the card. Shown uncropped on a dark backdrop. */}
              <div className="aspect-video overflow-hidden bg-black/30 flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 text-left">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-lg font-semibold mb-1"> {project.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank" rel="noopener noreferrer"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank" rel="noopener noreferrer"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank" rel="noopener noreferrer"
            href="https://github.com/JoesphK"
          >
            Check My GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
