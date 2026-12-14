import { Award } from "lucide-react";

const certificates = [
  {
    title: "Microsoft Certified: Azure Solutions Architect Expert (AZ-305)",
    issuer: "Microsoft",
    // url: "https://www.credly.com/badges/YOUR_BADGE_ID/public_url",
  },
  {
    title: "AWS Certified Solutions Architect - Associate (SAA-C03)",
    issuer: "Amazon Web Services",
    // url: "YOUR_AWS_SAA_CREDENTIAL_URL",
  },
];

const CertificateSection = () => {
  return (
    <section id="certificates" className="py-20 px-4 scroll-mt-16">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Certifications</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.title}
              className="bg-card rounded-lg shadow-xs p-6 card-hover flex items-start gap-4 text-left"
            >
              <div className="p-3 rounded-full bg-primary/10 shrink-0">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-1">{cert.title}</h3>
                <p className="text-muted-foreground">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificateSection;
