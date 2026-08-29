import { createWhatsAppLink, whatsappMessages } from "../data/shopData";
import styles from "./WomenShirt.module.css";

const features = [
  { title: "Custom Fit for Every Body Type", text: "Measured and shaped around you." },
  { title: "Expert Stitching", text: "Neat, durable, and beautifully finished." },
  { title: "Perfect Detailing", text: "Thoughtful touches that elevate the piece." },
  { title: "Custom Designs", text: "Your style, tailored to your occasion." },
];

function WomenShirt() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.imageWrap}>
            <img src="/images/liningshirt.jpg" alt="Women's custom shirt stitching by Prince Tailors" loading="lazy" />
          </div>
          <div className={styles.content}>
            <span className="section-label">Crafted For Her</span>
            <h2 className="section-title">Women's Custom<br /><em>Shirt Stitching</em></h2>
            <p className={styles.tagline}>Tailored for You. Perfected for Every You.</p>
            <div className={styles.features}>
              {features.map((f) => (
                <div className={styles.feature} key={f.title}>
                  <span>✦</span>
                  <div>
                    <strong>{f.title}</strong>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.actions}>
              <a href={createWhatsAppLink(whatsappMessages.appointment)} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Book Your Appointment</a>
              <a href={createWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">WhatsApp Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WomenShirt;
