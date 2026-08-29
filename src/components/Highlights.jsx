import styles from "./Highlights.module.css";

const highlights = [
  { icon: "✦", title: "Custom Designs", text: "Your idea, tailored your way." },
  { icon: "◈", title: "Perfect Fit", text: "Measured and made for you." },
  { icon: "◷", title: "Timely Delivery", text: "Quality work, on time." },
  { icon: "♡", title: "Customer Satisfaction", text: "A finish you'll feel good in." },
];

function Highlights() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {highlights.map((item) => (
            <div className={styles.card} key={item.title}><span className={styles.icon}>{item.icon}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Highlights;
