import styles from "./Amenities.module.css";

type AmenitiesDict = {
    title: string;
    description: string;
    list: string[];
};

export default function Amenities({ dict }: { dict: AmenitiesDict }) {
    return (
        <section id="amenities" className={styles.amenities}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.title}>{dict.title}</h2>
                <p className={styles.description}>{dict.description}</p>
                <ul className={styles.list}>
                    {dict.list.map((item, index) => (
                        <li key={index} className={styles.item}>{item}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
