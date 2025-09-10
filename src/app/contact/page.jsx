import styles from "@/components/ContactForm.module.css";

export default function ContactPage() {
  return (
    <main className={styles.contactContainer}>
      <div className={styles.contactCard}>
        <h1>Contact Us</h1>
        <form className="space-y-4">
          <div>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="Your Name" />
          </div>
          <div>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Write your message here..." />
          </div>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </main>
  );
}
