import { journeyItems } from "@/data/journey";

export function Journey() {
  return (
    <section id="journey">
      <h2 className="dsp">
        <span className="sp ol" data-io="">
          Journey
        </span>
      </h2>
      <div className="zz">
        <i className="zl" />
        <i className="zf" />
        {journeyItems.map((item) => (
          <div key={item.id} className="zi">
            <span className="zn" aria-hidden="true" data-y={item.year}>
              {item.year}
            </span>
            <div className="zc">
              <time>{item.period}</time>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
