import Image from "next/image";
import styles from "./Gallery.module.css";
import heroImg from "@/assets/hero.png";
import aboutImg from "@/assets/about.png";
import kitchenImg from "@/assets/kitchen.png";
import detailImg from "@/assets/detail.png";

type GalleryDict = {
    title: string;
};

export default function Gallery({ dict }: { dict: GalleryDict }) {
    const images = [
        heroImg,
        aboutImg,
        kitchenImg,
        detailImg
    ];

    return (
        <section id="gallery" className={styles.gallery}>
            <div className="container">
                <h2 className={styles.title}>{dict.title}</h2>
                <div className={styles.grid}>
                    {images.map((src, index) => (
                        <div key={index} className={styles.imageWrapper}>
                            <Image
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                fill
                                placeholder="blur"
                                className={styles.image}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
