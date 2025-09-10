import Link from "next/link";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  return (
    <section
      className={styles.heroSection}
      style={{ backgroundImage: "url('/hero-bg.jpg')" }}
    >
      <div className={styles.overlay}></div>
      <div className={styles.content}>
        <h1 className={styles.title}>Step Into Comfort</h1>
        <p className={styles.subtitle}>
          AI-designed Crocs for ultimate style & comfort.
        </p>
        <Link href="/products" className={styles.button}>
          Shop Now
        </Link>
      </div>
    </section>
  );
}
