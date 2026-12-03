import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const timeline = [
    {
        date: "14–16世紀",
        period: "ルネサンス",
        title: "ギターの記録が残りはじめる",
        text: "ヨーロッパでは、ギターやリュートなどの撥弦楽器が演奏されていました。当時のギターは、現在より小さく、4組の複弦を持つものがありました。",
        note: "4コースの弦",
    },
    {
        date: "1600年ごろ〜",
        period: "バロック",
        title: "5コースのギターが広まる",
        text: "弦の組み合わせや楽器の形が変化し、5コースのバロックギターが人気を集めます。歌の伴奏や舞曲にも使われました。",
        note: "5コースへ",
    },
    {
        date: "19世紀",
        period: "近代",
        title: "6本の弦と、コンサート向けの形へ",
        text: "6本の単弦を持つギターが主流になり、音量や響きを高める工夫が進みます。スペインの製作家アントニオ・デ・トーレスは、現代のクラシックギターにつながる設計を広めました。",
        note: "6本の単弦",
    },
    {
        date: "1930年代",
        period: "エレキギターの登場",
        title: "電気で音を大きくする",
        text: "ピックアップで弦の振動を電気信号に変える技術が進み、バンドの中でも音が届くエレキギターが登場。ギターは伴奏だけでなく、メロディを演奏する楽器としても存在感を高めます。",
        note: "ピックアップの発明",
    },
    {
        date: "現在",
        period: "世界の音楽へ",
        title: "音楽に合わせて広がり続ける",
        text: "アコースティック、クラシック、エレキ。それぞれのギターが、ロックやポップス、ジャズ、クラシックなど幅広い音楽で使われています。素材や技術も進化し、表現の幅は今も広がっています。",
        note: "多彩な音と表現",
    },
];

export default function History({ onNavigate }) {
    const pageRef = useRef(null);

    useGSAP(() => {
        const motion = gsap.matchMedia();

        motion.add("(prefers-reduced-motion: no-preference)", () => {
            gsap.timeline()
                .fromTo(".history-hero__label", { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, ease: "power2.out" })
                .fromTo(".history-hero__title", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, ease: "power3.out" }, "-=0.18")
                .fromTo(".history-hero__text", { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" }, "-=0.28");

            const entries = gsap.utils.toArray(".history-entry", pageRef.current);
            entries.forEach((entry) => {
                gsap.fromTo(entry,
                    { y: 24, autoAlpha: 0 },
                    {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.65,
                        ease: "power2.out",
                        scrollTrigger: { trigger: entry, start: "top 84%", once: true },
                    }
                );
            });

            gsap.fromTo(".history-timeline__progress",
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: ".history-timeline",
                        start: "top 70%",
                        end: "bottom 65%",
                        scrub: true,
                    },
                }
            );
        });

        return () => motion.revert();
    }, { scope: pageRef });

    return (
        <main className="history-page" ref={pageRef}>
            <section className="history-hero">
                <div className="history-hero__inner">
                    <p className="history-hero__label"><span /> A SHORT HISTORY</p>
                    <h1 className="history-hero__title">
                        ギターの歩みを、
                        <br />
                        <em>時代とともに。</em>
                    </h1>
                    <p className="history-hero__text">
                        小さな弦楽器から、世界中の音楽を彩る楽器へ。
                        <br className="history-desktop-break" />
                        ギターがたどってきた変化を見てみましょう。
                    </p>
                    <span className="history-hero__caption">FROM EARLY STRING INSTRUMENTS TO TODAY</span>
                </div>
            </section>

            <section className="history-overview">
                <div className="history-overview__inner">
                    <div>
                        <span>THEN</span>
                        <strong>4–5</strong>
                        <small>弦のコース</small>
                    </div>
                    <span className="history-overview__arrow" aria-hidden="true">→</span>
                    <div>
                        <span>NOW</span>
                        <strong>6</strong>
                        <small>本の弦が基本</small>
                    </div>
                    <p>弦の数も、音の出し方も、時代とともに変わってきました。</p>
                </div>
            </section>

            <section className="history-timeline" aria-label="ギターの歴史年表">
                <div className="history-timeline__inner">
                    <div className="history-timeline__heading">
                        <p>THE TIMELINE</p>
                        <h2>ギターの変化をたどる</h2>
                    </div>
                    <div className="history-timeline__track" aria-hidden="true">
                        <span className="history-timeline__progress" />
                    </div>

                    <div className="history-timeline__entries">
                        {timeline.map((item, index) => (
                            <article className="history-entry" key={item.date}>
                                <div className="history-entry__marker">
                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                </div>
                                <div className="history-entry__date">
                                    <span>{item.period}</span>
                                    <strong>{item.date}</strong>
                                </div>
                                <div className="history-entry__content">
                                    <h3>{item.title}</h3>
                                    <p>{item.text}</p>
                                </div>
                                <span className="history-entry__note">{item.note}</span>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="history-sources">
                <div className="history-sources__inner">
                    <div>
                        <p>LEARN MORE</p>
                        <h2>もっと詳しく知りたい人へ</h2>
                    </div>
                    <a href="https://www.metmuseum.org/essays/the-spanish-guitar" target="_blank" rel="noreferrer">
                        The Spanish Guitar — The Metropolitan Museum of Art <span aria-hidden="true">↗</span>
                    </a>
                    <a href="https://invention.si.edu/invention-stories/invention-electric-guitar" target="_blank" rel="noreferrer">
                        The Invention of the Electric Guitar — Smithsonian <span aria-hidden="true">↗</span>
                    </a>
                </div>
            </section>

            <section className="history-next">
                <p>時代ごとに変わってきたギターの音を、種類から見てみよう。</p>
                <button type="button" onClick={() => onNavigate?.("types")}>
                    ギターの種類へ <span aria-hidden="true">→</span>
                </button>
            </section>

            <footer className="history-footer">
                <button type="button" onClick={() => onNavigate?.("home")}>GUITAR <span>WORLD</span></button>
                <p>ギターの魅力を、知って・聴いて・楽しむ。</p>
            </footer>
        </main>
    );
}
