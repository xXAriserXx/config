import styles from "./Footer.module.css";

export default function Footer({ lang }: { lang: string }) {
    // Hardcoded for now or passed from dictionary
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.container}`}>
                <div className={styles.brand}>
                    <span className={styles.logo}>Casamì</span>
                    <p>Grotte, Agrigento</p>
                </div>
                <div className={styles.info}>
                    <p>© {new Date().getFullYear()} Casamì. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
