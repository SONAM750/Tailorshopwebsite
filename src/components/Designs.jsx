import { useMemo, useState } from "react";
import { categories, designs } from "../data/designs";
import DesignCard from "./DesignCard";
import styles from "./Designs.module.css";

function Designs() {
  const [active, setActive] = useState("All");
  const filtered = useMemo(() => active === "All" ? designs : designs.filter((design) => design.category === active), [active]);

  return (
    <section id="designs" className="section">
      <div className="container">
        <div className="section-header"><span className="section-label">The Collection</span><h2 className="section-title">Explore Our Designs</h2><p className="section-subtitle">Choose a style or bring us your own design.</p></div>
        <div className={styles.filters}>
          {categories.map((category) => <button key={category} className={`${styles.filterBtn} ${active === category ? styles.filterActive : ""}`} onClick={() => setActive(category)}>{category}</button>)}
        </div>
        <div className={styles.grid}>{filtered.map((design) => <DesignCard key={design.id} design={design} />)}</div>
      </div>
    </section>
  );
}

export default Designs;
