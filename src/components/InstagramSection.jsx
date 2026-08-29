import { shopInfo } from "../data/shopData";
import styles from "./InstagramSection.module.css";

const gallery = ["/images/pic1.jpeg", "/images/pic4.jpeg", "/images/pic2.jpeg", "/images/fatherpic.jpeg", "/images/pic3.jpeg", "/images/pic6.png"];

function InstagramSection() { return <section className="section section-tinted"><div className="container"><div className="section-header"><span className="section-label">Stay In The Loop</span><h2 className="section-title">Follow Us on Instagram</h2><p className="section-subtitle">Follow us for our latest designs, tailoring work and new styles.</p><p className={styles.handle}>{shopInfo.instagramHandle}</p></div><div className={styles.gallery}>{gallery.map((image, index) => <a href={shopInfo.instagram} target="_blank" rel="noopener noreferrer" key={`${image}-${index}`} className={styles.tile}><img src={image} alt={`Prince Tailors design ${index + 1}`} loading="lazy" /><span>↗</span></a>)}</div><div className={styles.cta}><a href={shopInfo.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Follow on Instagram <span>↗</span></a></div></div></section>; }

export default InstagramSection;
