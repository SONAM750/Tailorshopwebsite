import { createWhatsAppLink } from "../data/shopData";
import styles from "./DesignCard.module.css";

function DesignCard({ design }) {
  const message = `Hello Prince Tailors, I am interested in ${design.name}. Please share more details.`;
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}><img src={design.image} alt={`${design.name} by Prince Tailors`} loading="lazy" /><span className={styles.category}>{design.category}</span></div>
      <div className={styles.body}><h3>{design.name}</h3><p>{design.description}</p><div className={styles.footer}><span className={styles.price}>Price on Enquiry</span><a href={createWhatsAppLink(message)} target="_blank" rel="noopener noreferrer" className={styles.enquire}>Enquire <span>↗</span></a></div></div>
    </article>
  );
}

export default DesignCard;
