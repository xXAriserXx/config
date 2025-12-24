import Image from "next/image";
import styles from "./About.module.css";
import aboutImg from "@/assets/about.png";

type AboutDict = {
    title: string;
    description: string;
};

export default function About({ dict }: { dict: AboutDict }) {
    return (
        <section id="about" className={styles.about}>
            <div className={`container ${styles.container}`}>
                <div className={styles.textColumn}>
                    <h2 className={styles.title}>{dict.title}</h2>
                    <p className={styles.description}>{dict.description}</p>
                </div>
                <div className={styles.imageColumn}>
                    <div className={styles.imageWrapper}>
                        <Image
                            src={aboutImg}
                            alt="Apartment Interior"
                            width={600}
                            height={500}
                            placeholder="blur"
                            className={styles.image}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
