import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h1 className={styles.navbarLogo}>Crocs AI</h1>
      <ul className={styles.navLinks}>
        <li>
          <Link href="/"><button className={styles.navButton}>Home</button></Link>
        </li>
        <li>
          <Link href="/products"><button className={styles.navButton}>Products</button></Link>
        </li>
        <li>
          <Link href="/about"><button className={styles.navButton}>About</button></Link>
        </li>
        <li>
          <Link href="/contact"><button className={styles.navButton}>Contact</button></Link>
        </li>
      </ul>
    </nav>
  );
}
