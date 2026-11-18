import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";


gsap.registerPlugin(useGSAP, ScrollTrigger);
export default function Home() {

    const pageRef = useRef(null);

    useGSAP(() => {
        const motion = gsap.matchMedia();

        motion.add("(prefers-reduced-motion: no-preference)", () => {
            [".guitar-types", ".history-preview", ".guitarists-preview"].forEach((section) => {
                const items = gsap.utils.toArray(`${section} [data-reveal]`, pageRef.current);
                gsap.fromTo(items,
                    { y: 32, autoAlpha: 0 },
                    {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.75,
                        ease: "power3.out",
                        stagger: 0.12,
                        scrollTrigger: { trigger: section, start: "top 78%", once: true },
                    }
                );
            });
        });

        return () => motion.revert();
    }, { scope: pageRef });
    return (
        <main ref={pageRef}>
            <section className="mainvisual" id="home">
                <div className="mainvisual__inner">
                    <h1>
                        <img
                            className="mainvisual__typo"
                            src="/images/guitar-typo.png"
                            alt="GuitarWorld"
                        />
                    </h1>
                    <img
                        className="mainvisual__guitar"
                        src="/images/main-guitar.png"
                        alt="Guitar"
                    />
                    <img
                        className="mainvisual__poster"
                        src="/images/main-poster.png"
                        alt="Guitarist performing on stage"
                    />
                </div>
            </section>

            <section className="intro ">
                <div className="intro__inner">
                    <p className="intro__label">WELCOME TO GUITARWORLD</p>

                    <h2 className="intro__title">
                        <span>ギターの魅力を知ろう。</span>
                    </h2>

                    <p className="intro__text">
                        ギターの種類や歴史、世界のギタリストを紹介します。
                        それぞれの音やスタイルの違いを見つけてみましょう。
                    </p>
                </div>
            </section>
            <section className="guitar-types" id="types">
                <div className="guitar-types__inner">
                    <p className="guitar-types__label" data-reveal>THE INSTRUMENT</p>
                    <h2 className="guitar-types__title" data-reveal>ギターの種類</h2>
                    <p className="guitar-types__text" data-reveal>
                        形や音の違いを知って、自分のお気に入りを見つけよう。
                    </p>

                    <div className="guitar-types__list">
                        <article className="guitar-types__item" data-reveal>

                            <div>
                                <h3>アコースティックギター</h3>
                                <p>豊かな生音が魅力。弾き語りやポップスで親しまれています。</p>
                            </div>

                        </article>

                        <article className="guitar-types__item" data-reveal>

                            <div>
                                <h3>エレキギター</h3>
                                <p>アンプにつないで、多彩な音を楽しめます。</p>
                            </div>

                        </article>

                        <article className="guitar-types__item" data-reveal>

                            <div>
                                <h3>クラシックギター</h3>
                                <p>ナイロン弦の柔らかな音色が特徴です。</p>
                            </div>

                        </article>
                    </div>
                </div>
            </section>

            <section className="history-preview" id="history">
                <div className="history-preview__inner">
                    <p className="history-preview__label" data-reveal>HISTORY</p>
                    <h2 className="history-preview__title" data-reveal>ギターの歩み</h2>
                    <p className="history-preview__text" data-reveal>
                        長い時間をかけて、ギターは今の形へと進化してきました。
                    </p>

                    <ol className="history-preview__list">
                        <li data-reveal>
                            <span className="history-preview__date">ルネサンス期</span>
                            <p>ギターに似た弦楽器が広まりました。</p>
                        </li>
                        <li data-reveal>
                            <span className="history-preview__date">19世紀</span>
                            <p>現代のクラシックギターに近い形が発展しました。</p>
                        </li>
                        <li data-reveal>
                            <span className="history-preview__date">20世紀</span>
                            <p>エレキギターが登場し、音楽の表現が広がりました。</p>
                        </li>
                    </ol>
                </div>
            </section>

            <section className="guitarists-preview" id="guitarists">
                <div className="guitarists-preview__inner">
                    <p className="guitarists-preview__label" data-reveal>GUITARISTS</p>
                    <h2 className="guitarists-preview__title" data-reveal>世界のギタリスト</h2>
                    <p className="guitarists-preview__text" data-reveal>ジャンルの異なるギタリストと、その演奏の魅力を紹介します。</p>
                    <div className="guitarists-preview__cards">
                        <article data-reveal>
                            <span className="guitarists-preview__number"> ROCK</span>
                            <h3>ジミ・ヘンドリックス</h3>
                            <p>エレキギターの表現を広げたロックギタリスト。</p>
                        </article>
                        <article data-reveal>
                            <span className="guitarists-preview__number"> CLASSICAL</span>
                            <h3>アンドレス・セゴビア</h3>
                            <p>クラシックギターを広く知らしめた演奏家。</p>
                        </article>
                        <article data-reveal>
                            <span className="guitarists-preview__number"> ACOUSTIC</span>
                            <h3>トミー・エマニュエル</h3>
                            <p>アコースティックギターの演奏で知られるギタリスト。</p>
                        </article>
                    </div>
                </div>
            </section>
            {/* footer */}
            <section className="footer">
                <div className="footer__inner">
                    <p>© GuitarWorld</p>
                </div>
            </section>
        </main>
    );
}
