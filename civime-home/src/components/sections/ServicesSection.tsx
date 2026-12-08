import { services } from "../../data/civimeData";
import { FadeIn } from "../motion/FadeIn";

export function ServicesSection() {
  return (
    <section id="explore" className="services-section">
      <FadeIn delay={0} y={40}>
        <h2 className="services-heading">Services</h2>
      </FadeIn>

      <div className="services-list">
        {services.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <a href="#how" className="service-row">
              <span className="service-row__num">{service.number}</span>
              <div className="service-row__body">
                <div className="service-row__title-wrap">
                  <h3>{service.name}</h3>
                  <span className="service-row__tag">{service.tag}</span>
                </div>
                <p>{service.description}</p>
              </div>
            </a>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

