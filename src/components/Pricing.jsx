import { services } from "../data/pricing";
import styles from "./Pricing.module.css";

const iconMap = { jacket: "▧", shirt: "⌁", scissors: "✂", ruler: "⌗", needle: "╱", star: "✦" };

function Pricing() {
  return (
    <section id="services" className="section section-tinted">
      <div className="container"><div className="section-header"><span className="section-label">What We Do</span><h2 className="section-title">Our Tailoring Services</h2><p className="section-subtitle">Expert stitching. Custom designs. Perfect fitting.</p></div><div className={styles.grid}>{services.map((service) => <div className={styles.card} key={service.id}><span className={styles.icon}>{iconMap[service.icon]}</span><h3>{service.title}</h3><p>{service.description}</p><span className={styles.line} /></div>)}</div></div>
    </section>
  );
}

export default Pricing;
