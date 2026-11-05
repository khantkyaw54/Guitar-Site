export default function Home() {
    return (
        <main>
            <section className="mainvisual">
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
                    <h2>ギターの歴史、音、そして魅力を知ろう。</h2>
                    <p>
                        ギターの種類や歴史、世界のギタリストを紹介します。
                        それぞれの音やスタイルの違いを見つけてみましょう。
                    </p>
                </div>
            </section>
            <section className="guitar-types" id="types">
                <div className="guitar-types__inner">
                    <p className="guitar-types__label"></p>
                    <h2 className="guitar-types__title">ギターの種類</h2>
                    <p >形や音の違いを知って、自分のお気に入りを見つけよう。</p>
                    <div className="guitar-types__cards">
                        <article>
                            <h3>アコースティックギター</h3>
                            <p>豊かな生音が魅力。弾き語りやポップスで親しまれています。</p>
                        </article>
                        <article>
                            <h3>エレキギター</h3>
                            <p>アンプにつないで、多彩な音を楽しめます。</p>
                        </article>
                        <article>
                            <h3>クラシックギター</h3>
                            <p>ナイロン弦の柔らかな音色が特徴です。</p>
                        </article>
                    </div>
                </div>
            </section>

            <section className="history-preview" id="history">
                <div className="history-preview__inner">
                    <p>HISTORY</p>
                    <h2>ギターの歩み</h2>
                    <p>長い時間をかけて、ギターは今の形へと進化してきました。</p>
                    <ul>
                        <li><strong>ルネサンス期</strong> — ギターに似た弦楽器が広まりました。</li>
                        <li><strong>19世紀</strong> — 現代のクラシックギターに近い形が発展しました。</li>
                        <li><strong>20世紀</strong> — エレキギターが登場し、音楽の表現が広がりました。</li>
                    </ul>
                </div>
            </section>

            <section className="guitarists-preview" id="guitarists">
                <div className="guitarists-preview__inner">
                    <p> GUITARISTS</p>
                    <h2>世界のギタリスト</h2>
                    <p>ジャンルの異なるギタリストと、その演奏の魅力を紹介します。</p>
                    <div className="guitarists-preview__cards">
                        <article>
                            <h3>ジミ・ヘンドリックス</h3>
                            <p>エレキギターの表現を広げたロックギタリスト。</p>
                        </article>
                        <article>
                            <h3>アンドレス・セゴビア</h3>
                            <p>クラシックギターを広く知らしめた演奏家。</p>
                        </article>
                        <article>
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