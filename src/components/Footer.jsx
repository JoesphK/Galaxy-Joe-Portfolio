import { ArrowUp, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "youssef.bsh.likex@gmail.com",
    href: "mailto:youssef.bsh.likex@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "0 114 665 1590",
    href: "tel:01146651590",
  },
  { icon: MapPin, label: "Location", value: "Cairo, Egypt" },
];

const socials = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/joesphelbishbishy",
  },
  { icon: Github, label: "GitHub", href: "https://github.com/JoesphK" },
];

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative z-10 py-12 px-4"
    >
      <div className="mx-auto max-w-4xl flex flex-col items-center gap-10 bg-card border border-border rounded-2xl shadow-lg px-6 py-10 md:px-10">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground mt-2">
            Interested in working with me? Reach out through any of these.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-8">
          {contacts.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <div className="p-3 rounded-full bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="font-medium">{label}</h3>
                {href ? (
                  <a
                    href={href}
                    className="text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    {value}
                  </a>
                ) : (
                  <span className="text-muted-foreground">{value}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              <Icon />
            </a>
          ))}
        </div>

        <div className="w-full border-t border-border pt-6 flex flex-col items-center gap-4">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Back to top"
            className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
          >
            <ArrowUp size={20} />
          </a>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Joe King studios. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
