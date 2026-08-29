import styles from "./HowItWorks.module.css";

const steps = [
  { num: "01", title: "Choose Your Style", desc: "Browse our services or bring your own design." },
  { num: "02", title: "Share Your Requirements", desc: "Visit the shop or contact us on WhatsApp." },
  { num: "03", title: "Get Your Perfect Fit", desc: "We tailor your outfit around your measurements." },
];

function HowItWorks() { return <section className="section"><div className="container"><div className="section-header"><span className="section-label">Simple By Design</span><h2 className="section-title">How It Works</h2></div><div className={styles.grid}>{steps.map((step) => <div className={styles.card} key={step.num}><span className={styles.num}>{step.num}</span><h3>{step.title}</h3><p>{step.desc}</p></div>)}</div></div></section>; }

export default HowItWorks;
