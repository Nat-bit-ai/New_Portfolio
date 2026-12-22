import { educationItems } from "@/data/education";

export function Education() {
  return (
    <section id="education">
      <h2 className="dsp">
        <span className="sp ol" data-io="">
          Education
        </span>
        <span className="sp" data-io="" data-b="200">
          &amp; certificates
        </span>
      </h2>
      <div className="edu">
        {educationItems.map((item) => (
          <div key={item.id} className="ed rv">
            <h3>
              {item.title} <span className="bd">{item.badge}</span>
            </h3>
            <time>{item.period}</time>
            <p className="org">{item.institution}</p>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
