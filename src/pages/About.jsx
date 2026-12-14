import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";

// About on top, Skills below. The navbar's "Skills" link goes to /about#skills.
export const About = () => (
  <>
    <AboutSection />
    <SkillsSection />
  </>
);
