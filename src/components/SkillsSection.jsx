import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Cloud providers
  { name: "AWS", category: "Cloud providers" },
  { name: "Microsoft Azure", category: "Cloud providers" },
  { name: "EKS", category: "DevOps tools" },
  { name: "Azure AKS", category: "DevOps tools" },
  { name: "ECR", category: "DevOps tools" },
  { name: "ECS", category: "DevOps tools" },
  { name: "Lambda", category: "DevOps tools" },

//Agentic tools
  { name: "CrewAI", category: "Agentic tools" },
  { name: "OpenAI SDK", category: "Agentic tools" },
  { name: "MCP", category: "Agentic tools" },



  // OS and langs
  { name: "Linux", category: "OS and languages" },
  { name: "Windows", category: "OS and languages" },
  { name: "Python", category: "OS and languages" },
  { name: "SQL", category: "OS and languages" },
  { name: "MySQL", category: "OS and languages" },
  { name: "MSSQL", category: "OS and languages" },
  { name: "Bash & PowerShell", category: "OS and languages" },

  // DevOps tools
  { name: "Grafana", category: "DevOps tools" },
  { name: "Zabbix", category: "DevOps tools" },
  { name: "Git/ GitHub Actions", category: "DevOps tools" },
  { name: "Docker", category: "DevOps tools" },
  { name: "ArgoCD", category: "DevOps tools" },
  { name: "K8s", category: "DevOps tools" },
  { name: "Prometheus", category: "DevOps tools" },
  { name: "Terraform", category: "DevOps tools" },
  { name: "Ansible", category: "DevOps tools" },
  { name: "Helm", category: "DevOps tools" },
  { name: "VMware ESXi", category: "DevOps tools" },

];

const categories = ["All", "Cloud providers", "OS and languages", "DevOps tools", "Agentic tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "All" || skill.category === activeCategory
  );
  return (
    <section id="skills" className="py-24 px-4 relative scroll-mt-8">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-forefround hover:bd-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <h3 className="font-semibold text-lg text-center">{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
