import styles from "./Location.module.css";

type LocationDict = {
    title: string;
    description: string;
};

export default function Location({ dict }: { dict: LocationDict }) {
    return (
        <section id="location" className={styles.location}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.title}>{dict.title}</h2>
                <p className={styles.description}>{dict.description}</p>
                <div className={styles.mapPlaceholder}>
                    <span>Map Integration Placeholder</span>
                </div>
            </div>
        </section>
    );
}
