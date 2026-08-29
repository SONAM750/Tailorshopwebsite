import { createWhatsAppLink, phoneLink, shopInfo } from "../data/shopData";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.heroCopy}>
        <span className={styles.eyebrow}>EXPERT TAILORING <i /> PERFECT FIT</span>
        <h1>Perfect Fit.<br /><em>Perfect You.</em></h1>
        <p>Custom tailoring designed around your style, measurements and personality.</p>
        <div className={styles.actions}>
          <a href="#services" className="btn btn-primary">Explore Our Services <span>↗</span></a>
          <a href={createWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">WhatsApp Us</a>
        </div>
        <div className={styles.heroDetails}>
          <a href={phoneLink}><span className={styles.detailIcon}>✦</span><span><small>Call us</small>{shopInfo.displayPhone}</span></a>
          <span className={styles.detailDivider} />
          <span><span className={styles.detailIcon}>⌖</span><span><small>Visit us</small>{shopInfo.locationShort}</span></span>
        </div>
      </div>
      <div className={styles.heroVisual}>
        <img src="/images/heroimg.jpeg" alt="Prince Tailors men's formal tailoring promotion" />
       
      </div>
    </section>
  );
}

export default Hero;
