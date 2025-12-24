import styles from "./Rooms.module.css";

type RoomItem = {
    name: string;
    desc: string;
};

type RoomsDict = {
    title: string;
    description: string;
    items: RoomItem[];
};

export default function Rooms({ dict }: { dict: RoomsDict }) {
    return (
        <section id="rooms" className={styles.rooms}>
            <div className={`container ${styles.container}`}>
                <h2 className={styles.title}>{dict.title}</h2>
                <p className={styles.description}>{dict.description}</p>

                <div className={styles.grid}>
                    {dict.items.map((room, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.cardContent}>
                                <h3>{room.name}</h3>
                                <p>{room.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
