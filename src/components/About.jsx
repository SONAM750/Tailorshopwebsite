import { shopInfo } from "../data/shopData";
import styles from "./About.module.css";

function About() {
  return <section id="about" className="section"><div className="container">
    <div className={styles.layout}><div className={styles.imageWrap}>
      <img src="/images/aboutsection.png" alt="Women's custom shirt stitching promotion by Prince Tailors" loading="lazy" /></div>
      <div className={styles.content}><span className="section-label">The Story Behind The Stitch</span>
      <h2 className="section-title">About Prince Tailors</h2>
      <p className={styles.text}>Prince Tailors is a local tailoring shop in Fazilka focused on custom stitching, quality workmanship and personalized fitting.</p>
      <p className={styles.text}>From formal wear and traditional outfits to women's custom shirts, we create outfits according to your measurements and style preferences.</p>
      <div className={styles.address}><span>⌖</span><div><strong>Find us in Fazilka</strong><p>{shopInfo.address}</p>
      </div>
      </div>
      </div></div></div></section>;
}

export default About;
