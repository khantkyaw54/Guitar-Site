import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const links = [
    { label: "ホーム", href: "home" },
    { label: "ギターの種類", href: "types" },
    { label: "歴史", href: "history" },
    { label: "ギタリスト", href: "guitarists" },
    { label: "ゲーム", href: "games" }
];

export default function Header({ onNavigate }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const headerRef = useRef(null);
    const navRef = useRef(null);
    const menuTimeline = useRef(null);

    useGSAP(() => {
        const items = gsap.utils.toArray(".nav a", headerRef.current);
        const menuButton = headerRef.current.querySelector(".header__menu-button");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        gsap.set(navRef.current, {
            autoAlpha: 0,
            xPercent: 100,
            clipPath: "inset(0 0 0 100%)",
        });

        gsap.set(items, {
            y: 24,
            x: 96,
            scale: 0.86,
            rotateX: -10,
            autoAlpha: 0,
            transformOrigin: "left center",
        });

        const timeline = gsap.timeline({ paused: true });

        timeline
            .to(navRef.current, {
                xPercent: 0,
                clipPath: "inset(0 0 0 0%)",
                autoAlpha: 1,
                duration: reduceMotion ? 0.01 : 0.9,
                ease: reduceMotion ? "none" : "power4.out",
            }, 0)
            .to(menuButton, {
                rotate: 270,
                scale: 0.72,
                duration: reduceMotion ? 0.01 : 0.28,
                ease: "power2.in",
            }, 0)
            .to(menuButton, {
                rotate: 360,
                scale: 1,
                duration: reduceMotion ? 0.01 : 0.5,
                ease: "elastic.out(1, 0.45)",
            }, reduceMotion ? 0 : 0.14)
            .to(
                items,
                {
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotateX: 0,
                    autoAlpha: 1,
                    duration: reduceMotion ? 0.01 : 0.7,
                    stagger: reduceMotion ? 0 : 0.16,
                    ease: reduceMotion ? "none" : "back.out(1.8)",
                },
                reduceMotion ? 0 : "-=0.18"
            );

        menuTimeline.current = timeline;

        return () => {
            menuTimeline.current = null;
        };
    }, { scope: headerRef });

    useEffect(() => {
        if (!menuTimeline.current) return;

        if (menuOpen) {
            menuTimeline.current.timeScale(1).play();
        } else {
            menuTimeline.current.timeScale(1.6).reverse();
        }
    }, [menuOpen]);

    function navigateTo(href) {
        onNavigate?.(href);
        setMenuOpen(false);
    }

    return (
        <header className="header" ref={headerRef}>
            <div className="header__inner">
                <a className="logo" href="#home" onClick={() => navigateTo("home")}>
                    GUITAR <span>WORLD</span>
                </a>

                <button
                    className="header__menu-button"
                    type="button"
                    aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <img
                        src={menuOpen ? "/images/open-case.svg" : "/images/close-case.svg"}
                        alt=""
                        aria-hidden="true"
                    />
                </button>

                <nav
                    ref={navRef}
                    id="main-navigation"
                    className="nav"
                    aria-label="メインナビゲーション"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={`#${link.href}`}
                            onClick={() => navigateTo(link.href)}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
}
