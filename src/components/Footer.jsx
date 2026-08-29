import { createWhatsAppLink, phoneLink, shopInfo } from "../data/shopData";
import styles from "./Footer.module.css";

function Footer() { return <footer className={styles.footer}><div className="container"><div className={styles.grid}><div><a href="#home" className={styles.name}>{shopInfo.displayName}</a><p className={styles.tagline}>{shopInfo.tagline}</p><p className={styles.story}>Your style. Your fit. Your story.</p></div><div><h4>Quick Links</h4><div className={styles.links}><a href="#home">Home</a><a href="#services">Services</a><a href="#designs">Designs</a><a href="#about">About</a><a href="#contact">Contact</a></div></div><div><h4>Contact</h4><a href={phoneLink}>{shopInfo.displayPhone}</a><p>{shopInfo.address}</p><a href={shopInfo.instagram} target="_blank" rel="noopener noreferrer">{shopInfo.instagramHandle}</a><a className={styles.footerWhatsApp} href={createWhatsAppLink()} target="_blank" rel="noopener noreferrer">WhatsApp Us ↗</a></div></div><div className={styles.bottom}><span>© 2026 Prince Tailors. All rights reserved.</span><span>Made for a perfect fit.</span></div></div></footer>; }

export default Footer;
