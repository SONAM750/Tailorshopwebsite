import { useState } from "react";
import { createWhatsAppLink, shopInfo } from "../data/shopData";
import styles from "./Navbar.module.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Designs", href: "#designs" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <a href="#home" className={styles.logo} onClick={closeMenu}>
          <span className={styles.logoMark}>{shopInfo.logoMark}</span>
          <span>{shopInfo.displayName}</span>
        </a>
        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.href}><a href={link.href}>{link.label}</a></li>
          ))}
        </ul>
        <a className={`${styles.navCta} btn btn-whatsapp`} href={createWhatsAppLink()} target="_blank" rel="noopener noreferrer">
          WhatsApp Us
        </a>
        <button className={styles.hamburger} onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={open}>
          <span /><span /><span />
        </button>
      </div>
      <div className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}</a>
        ))}
        <a href={createWhatsAppLink()} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>WhatsApp Us</a>
      </div>
    </nav>
  );
}

export default Navbar;
