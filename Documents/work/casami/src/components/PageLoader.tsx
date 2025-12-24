"use client";

import { useEffect, useState } from "react";
import styles from "./PageLoader.module.css";

export default function PageLoader() {
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(true);

    useEffect(() => {
        const handleLoad = () => {
            // Small delay to ensure smooth visual transition even if fast
            setTimeout(() => {
                setLoading(false);
                // Remove from DOM after transition completes
                setTimeout(() => setMounted(false), 500);
            }, 500);
        };

        if (document.readyState === "complete") {
            handleLoad();
        } else {
            window.addEventListener("load", handleLoad);
        }

        return () => window.removeEventListener("load", handleLoad);
    }, []);

    if (!mounted) return null;

    return (
        <div className={`${styles.loader} ${!loading ? styles.hidden : ""}`}>
            <div className={styles.content}>
                <span className={styles.logo}>Casamì</span>
                <div className={styles.spinner}></div>
            </div>
        </div>
    );
}
