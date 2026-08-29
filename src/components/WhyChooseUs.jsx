import styles from "./WhyChooseUs.module.css";

const reasons = [
  { number: "01", title: "Expert Tailoring", text: "Skilled tailoring with attention to every detail." },
  { number: "02", title: "Perfect Stitch", text: "Neat stitching for a clean, polished finish." },
  { number: "03", title: "Custom Fit", text: "Tailored according to your measurements and needs." },
  { number: "04", title: "Customer Satisfaction", text: "Quality work and a fitting you feel comfortable in." },
];

function WhyChooseUs() {
  return <section className="section dark-section"><div className="container"><div className={styles.heading}><span className="section-label">The Prince Promise</span><h2 className="section-title">Made With Care.<br /><em>Made For You.</em></h2></div><div className={styles.grid}>{reasons.map((reason) => <div className={styles.card} key={reason.number}><span>{reason.number}</span><h3>{reason.title}</h3><p>{reason.text}</p></div>)}</div></div></section>;
}

export default WhyChooseUs;
