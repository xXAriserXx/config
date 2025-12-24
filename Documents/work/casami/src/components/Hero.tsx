import Image from "next/image";
import styles from "./Hero.module.css";
import heroImg from "@/assets/hero.png";

type HeroDict = {
    title: string;
    subtitle: string;
};

export default function Hero({ dict }: { dict: HeroDict }) {
    return (
        <section className={styles.hero}>
            <div className={styles.imageWrapper}>
                <Image
                    src={heroImg}
                    alt="Terrace view"
                    fill
                    priority
                    placeholder="blur"
                    className={styles.image}
                />
                <div className={styles.overlay} />
            </div>
            <div className={`container ${styles.content}`}>
                <h1 className={styles.title}>{dict.title}</h1>
                <p className={styles.subtitle}>{dict.subtitle}</p>
            </div>
        </section>
    );
}
