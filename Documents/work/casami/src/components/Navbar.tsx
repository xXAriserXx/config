"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

// Basic dictionary interface for the menu
type MenuDict = {
    about: string;
    rooms: string;
    location: string;
    gallery: string;
};

export default function Navbar({
    lang,
    menu,
    btnText,
}: {
    lang: string;
    menu: MenuDict;
    btnText: string;
}) {
    const pathname = usePathname();

    // Simple logic to switch language based on current path
    // Assumes path starts with /en or /it
    const toggleLang = lang === "en" ? "it" : "en";
    const newPath = pathname.replace(`/${lang}`, `/${toggleLang}`);

    // Sticky header state
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const controlNavbar = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > 100) {
                setIsScrolled(true);
                if (currentScrollY > lastScrollY) {
                    // Scrolling down
                    setIsVisible(false);
                } else {
                    // Scrolling up
                    setIsVisible(true);
                }
            } else {
                // At top
                setIsScrolled(false);
                setIsVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', controlNavbar);
        return () => window.removeEventListener('scroll', controlNavbar);
    }, [lastScrollY]); // Dependency on lastScrollY to re-evaluate controlNavbar if needed, though often an empty array is used for scroll listeners if state updates are handled internally.


    const navClasses = `${styles.nav} ${!isVisible ? styles.hidden : ''} ${isScrolled ? styles.scrolled : ''}`;

    return (
        <nav className={navClasses}>
            <div className={`container ${styles.container}`}>
                <Link href={`/${lang}`} className={styles.logo}>
                    Casamì
                </Link>
                <div className={styles.links}>
                    <a href="#about">{menu.about}</a>
                    <a href="#rooms">{menu.rooms}</a>
                    <a href="#location">{menu.location}</a>
                    <a href="#gallery">{menu.gallery}</a>
                </div>
                <div className={styles.actions}>
                    <a href="#" className={styles.bookBtn}>{btnText}</a>
                    <Link href={newPath} className={styles.langSwitch}>
                        {toggleLang.toUpperCase()}
                    </Link>
                </div>
            </div>
        </nav>
    );
}

