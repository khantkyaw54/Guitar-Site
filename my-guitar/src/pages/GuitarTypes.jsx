import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const guitarTypes = [
    {
        number: "01",
        name: "アコースティックギター",
        english: "ACOUSTIC GUITAR",
        summary: "ボディの空洞で音を響かせる、電気を使わずに音を出せるギター。弾き語りにもよく使われます。",
        strings: "スチール弦",
        amp: "基本的になし",
        genres: "弾き語り・フォーク・ポップス",
        image: "/images/guitar.png",
        alt: "アコースティックギター",
        className: "acoustic",
    },
    {
        number: "02",
        name: "エレキギター",
        english: "ELECTRIC GUITAR",
        summary: "ピックアップで弦の振動を電気信号に変え、アンプから音を出すギター。音色を幅広く変えられます。",
        strings: "スチール弦",
        amp: "アンプを使う",
        genres: "ロック・ジャズ・ポップス",
        image: "/images/guitar02.png",
        alt: "エレキギター",
        className: "electric",
    },
    {
        number: "03",
        name: "クラシックギター",
        english: "CLASSICAL GUITAR",
        summary: "ナイロン弦を指で弾く、やわらかな音色が特徴のギター。クラシック音楽やソロ演奏で親しまれています。",
        strings: "ナイロン弦",
        amp: "基本的になし",
        genres: "クラシック・ボサノヴァ・ソロ演奏",
        image: "/images/guitar.png",
        alt: "クラシックギター",
        className: "classical",
    },
];

export default function GuitarTypes({ onNavigate }) {
    const pageRef = useRef(null);

    useGSAP(() => {
        const motion = gsap.matchMedia();

        motion.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.timeline()
                .fromTo(".types-hero__label", { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: "power2.out" })
                .fromTo(".types-hero__title", { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, ease: "power3.out" }, "-=0.18")
                .fromTo(".types-hero__text, .types-hero__link", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }, "-=0.28")
                .fromTo(".types-hero__art", { x: 35, rotate: 4, autoAlpha: 0 }, { x: 0, rotate: 0, autoAlpha: 1, duration: 0.75, ease: "power3.out" }, "-=0.55");

            const cards = gsap.utils.toArray(".guitar-type", pageRef.current);
            const removeListeners = [];
            cards.forEach((card) => {
                gsap.fromTo(card,
                    { y: 28, autoAlpha: 0 },
                    {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.65,
                        ease: "power2.out",
                        scrollTrigger: { trigger: card, start: "top 84%", once: true },
                    }
                );

                const art = card.querySelector(".guitar-type__art img");
                const onEnter = () => gsap.to(art, { scale: 1.06, rotate: -3, duration: 0.3, ease: "power2.out" });
                const onLeave = () => gsap.to(art, { scale: 1, rotate: 0, duration: 0.35, ease: "power2.out" });
                card.addEventListener("mouseenter", onEnter);
                card.addEventListener("mouseleave", onLeave);
                card.addEventListener("focusin", onEnter);
                card.addEventListener("focusout", onLeave);

                removeListeners.push(() => {
                    card.removeEventListener("mouseenter", onEnter);
                    card.removeEventListener("mouseleave", onLeave);
                    card.removeEventListener("focusin", onEnter);
                    card.removeEventListener("focusout", onLeave);
                });
            });

            return () => removeListeners.forEach((remove) => remove());
        });

        return () => motion.revert();
    }, { scope: pageRef });

    return (
        <main className="guitar-types-page" ref={pageRef}>


            <footer className="types-footer">
                <button type="button" onClick={() => onNavigate?.("home")}>GUITAR <span>WORLD</span></button>
                <p>ギターの魅力を、知って・聴いて・楽しむ。</p>
            </footer>
        </main>
    );
}
