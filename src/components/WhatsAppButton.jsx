import { createWhatsAppLink, whatsappMessages } from "../data/shopData";
import styles from "./WhatsAppButton.module.css";

function WhatsAppButton() { return <a href={createWhatsAppLink(whatsappMessages.general)} target="_blank" rel="noopener noreferrer" className={styles.fab} aria-label="Enquire on WhatsApp"><span>◌</span><small>Chat with us</small></a>; }

export default WhatsAppButton;
