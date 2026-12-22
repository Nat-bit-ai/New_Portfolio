import { aboutContent } from "@/data/site";
import { ParticlePortrait } from "@/components/ParticlePortrait";

export function About() {
  return (
    <section className="about" id="about">
      <div className="intro">
        <figure>
          <ParticlePortrait />
          <figcaption>
            <b>{aboutContent.captionName}</b>
            {aboutContent.captionDepartment}
          </figcaption>
        </figure>
        <div>
          <h2>{aboutContent.heading}</h2>
          {aboutContent.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
