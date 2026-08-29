import { createWhatsAppLink, whatsappMessages, shopInfo } from "../data/shopData";
import styles from "./OfferBanner.module.css";

function OfferBanner() {
  return (
    <section className={styles.banner}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.text}>
            <span className={styles.tag}>New Customer?</span>
            <h2>Get {shopInfo.firstOrderOffer} on your first order</h2>
            <p>Bring your design and let us tailor it — your first piece comes with a little welcome gift.</p>
          </div>
          <a href={createWhatsAppLink(whatsappMessages.offer)} target="_blank" rel="noopener noreferrer" className="btn btn-gold">Claim Offer on WhatsApp <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}

export default OfferBanner;
