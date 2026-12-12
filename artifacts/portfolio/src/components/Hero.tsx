import { ArrowDown, ArrowUpRight } from "lucide-react";
import { resumeUrl } from "@/data/portfolio";
import AnimatedContent from "./ui/AnimatedContent";
import HeroVoiceIntro from "./HeroVoiceIntro";

export default function Hero() {
  return (
    <AnimatedContent className="intro">
      <div>
        <p className="availability"><span /> Open to work · West Bengal, India</p>
        <h1>Rudranil <em>Kesh</em></h1>
        <p className="lead">I’m a backend developer and BCA student. I build web apps and AI tools that help people get everyday work done.</p>
        <div className="actions">
          <a href="#projects">See my work <ArrowDown /></a>
          <a href={resumeUrl} target="_blank" rel="noreferrer">View résumé <ArrowUpRight /></a>
        </div>
        <HeroVoiceIntro />
      </div>
      <figure className="photo">
        <img src="/assets/images/portrait-768.webp" alt="Rudranil at home with his guitar on the wall" width="768" height="768" fetchPriority="high" />
        <figcaption>Hi, that’s me!</figcaption>
      </figure>
    </AnimatedContent>
  );
}
