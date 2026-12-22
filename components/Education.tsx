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
            <p className="org ed-org">
              {item.institutionImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  className="ed-logo"
                  src={item.institutionImage}
                  alt={item.institutionImageAlt || item.institution}
                  width={28}
                  height={28}
                />
              ) : null}
              <span>{item.institution}</span>
            </p>
            <p>{item.description}</p>
            {item.certificates?.length || item.certificateUrl ? (
              <div className="ed-cert">
                {item.certificates?.map((cert) => (
                  <a
                    key={cert.url}
                    className="lnk"
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cert.label} ↗
                  </a>
                ))}
                {!item.certificates?.length && item.certificateUrl ? (
                  <a
                    className="lnk"
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.certificateLabel || "View certificate"} ↗
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
