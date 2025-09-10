import styles from "@/components/About.module.css";
// import styles from "@/components/About.module.css";

export default function AboutPage() {
  return (
    <main className={styles.aboutContainer}>
      <h1 className={styles.sectionTitle}>About Crocs AI</h1>
      <p className={styles.paragraph}>
        Crocs AI is dedicated to redefining comfort and style through cutting-edge AI technology...
      </p>

      <div className={styles.subSection}>
        <h2>Our Mission</h2>
        <p>To revolutionize footwear by combining AI-driven design with sustainable materials...</p>
      </div>

      <div className={styles.subSection}>
        <h2>Our Vision</h2>
        <p>To be the leading brand in smart, comfortable, and sustainable footwear worldwide.</p>
      </div>

      <div className={styles.subSection}>
        <h2>Our Values</h2>
        <ul>
          <li>Innovation – Leveraging AI for design</li>
          <li>Comfort – Maximum comfort in every step</li>
          <li>Sustainability – Eco-friendly materials</li>
          <li>Customer Focus – User-centric design</li>
        </ul>
      </div>

      <div className={styles.subSection}>
        <h2>Meet Our Team</h2>
        <div className={styles.teamGrid}>
          <div className={styles.teamCard}>
            <h3>Alice Johnson</h3>
            <p>AI Designer</p>
          </div>
          <div className={styles.teamCard}>
            <h3>Bob Smith</h3>
            <p>Product Engineer</p>
          </div>
          <div className={styles.teamCard}>
            <h3>Carol Lee</h3>
            <p>Marketing Head</p>
          </div>
        </div>
      </div>

      <div className={styles.cta}>
        <a href="/products">Shop Now</a>
      </div>
    </main>
  );
}
