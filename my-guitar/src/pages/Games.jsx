import { useRef, useState } from "react";

const strings = [
    { name: "E", hz: 82.41 }, { name: "A", hz: 110 }, { name: "D", hz: 146.83 },
    { name: "G", hz: 196 }, { name: "B", hz: 246.94 }, { name: "E", hz: 329.63 },
];

const guitarTypes = {
    acoustic: { label: "Acoustic", wave: "triangle", volume: 0.055 },
    electric: { label: "Electric", wave: "sawtooth", volume: 0.024 },
    classical: { label: "Classical", wave: "sine", volume: 0.065 },
};

const chords = {
    C: { frets: ["x", 3, 2, 0, 1, 0] },
    G: { frets: [3, 2, 0, 0, 0, 3] },
    D: { frets: ["x", "x", 0, 2, 3, 2] },
    Em: { frets: [0, 2, 2, 0, 0, 0] },
    Am: { frets: ["x", 0, 2, 2, 1, 0] },
};

function playTone(audio, frequency, time, guitar, duration = 0.75) {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.type = guitar.wave;
    oscillator.frequency.setValueAtTime(frequency, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(guitar.volume, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(time);
    oscillator.stop(time + duration + 0.025);
}

function playFingering(audio, fingering, guitar) {
    const now = audio.currentTime + 0.025;
    fingering.forEach((fret, index) => {
        if (fret === null || fret === undefined || fret === "x") return;
        const frequency = strings[index].hz * 2 ** (Number(fret) / 12);
        playTone(audio, frequency, now + index * 0.025, guitar);
    });
}

function displayFret(fret) {
    if (fret === "x") return "×";
    return fret;
}

function stringLabel(index) {
    if (index === 0) return "low E";
    if (index === 5) return "high E";
    return strings[index].name;
}

export default function Games() {
    const [targetChord, setTargetChord] = useState("C");
    const [guitarType, setGuitarType] = useState("acoustic");
    const [windowStart, setWindowStart] = useState(1);
    const [fingering, setFingering] = useState(Array(6).fill(null));
    const [result, setResult] = useState(null);
    const audioRef = useRef(null);
    const guitar = guitarTypes[guitarType];
    const target = chords[targetChord].frets;
    const visibleFrets = [windowStart + 2, windowStart + 1, windowStart];

    function getAudio() {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return null;
        if (!audioRef.current) audioRef.current = new Audio();
        if (audioRef.current.state === "suspended") audioRef.current.resume();
        return audioRef.current;
    }

    function chooseChord(name) {
        setTargetChord(name);
        setFingering(Array(6).fill(null));
        setResult(null);
    }

    function placeFinger(stringIndex, fret) {
        setFingering((current) => current.map((value, index) => index === stringIndex ? fret : value));
        setResult(null);
    }

    function checkChord() {
        const correctStrings = target.reduce((count, expected, index) => {
            const answer = expected === "x" ? "x" : expected;
            return count + (fingering[index] === answer ? 1 : 0);
        }, 0);
        const percentage = Math.round((correctStrings / strings.length) * 100);
        setResult({ correctStrings, percentage });
        const audio = getAudio();
        if (audio) playFingering(audio, fingering, guitar);
    }

    function hearTarget() {
        const audio = getAudio();
        if (audio) playFingering(audio, target, guitar);
    }

    function clearFingers() {
        setFingering(Array(6).fill(null));
        setResult(null);
    }

    return (
        <main className="chord-game">
            <div className="chord-game__wrap">
                <header className="chord-game__header">
                    <div>
                        <p className="chord-game__eyebrow">GUITARWORLD / CHORD PRACTICE</p>
                        <h1>Build the chord.</h1>
                        <p>Place your fingers on the fretboard, then check what you played.</p>
                    </div>
                    <span className="chord-game__tag">TOUCH TO PLAY</span>
                </header>

                <section className="chord-game__setup" aria-label="Choose a chord and guitar sound">
                    <div className="chord-game__choice">
                        <h2><span>01</span> CHOOSE A CHORD</h2>
                        <div className="chord-game__chords" role="group" aria-label="Target chord">
                            {Object.keys(chords).map((name) => <button type="button" key={name} className={targetChord === name ? "is-selected" : ""} aria-pressed={targetChord === name} onClick={() => chooseChord(name)}>{name}</button>)}
                        </div>
                    </div>
                    <div className="chord-game__choice">
                        <h2><span>02</span> GUITAR SOUND</h2>
                        <div className="chord-game__sounds" role="group" aria-label="Guitar sound">
                            {Object.entries(guitarTypes).map(([id, type]) => <button type="button" key={id} className={guitarType === id ? "is-selected" : ""} aria-pressed={guitarType === id} onClick={() => setGuitarType(id)}>{type.label}</button>)}
                        </div>
                    </div>
                </section>

                <section className="chord-game__practice" aria-label="Chord practice">
                    <div className="chord-game__target">
                        <div className="chord-game__target-top">
                            <div><p className="chord-game__eyebrow">YOUR TARGET</p><h2>{targetChord} <span>major chord</span></h2></div>
                            <button type="button" className="chord-game__hear" onClick={hearTarget}><span aria-hidden="true">▶</span> Hear target</button>
                        </div>
                        <p className="chord-game__instruction">Use the diagram as your guide. Then place each string on the fretboard.</p>
                        <div className="chord-game__diagram" aria-label={`${targetChord} chord shape, strings low E to high E`}>
                            {target.map((fret, index) => <div className="chord-game__diagram-string" key={index}><span>{strings[index].name}</span><i className={typeof fret === "number" && fret > 0 ? "has-finger" : ""}>{displayFret(fret)}</i></div>)}
                        </div>
                        <p className="chord-game__legend"><span>× muted</span><span>0 open string</span><span>number = fret to press</span></p>
                    </div>

                    <div className="chord-game__board-panel">
                        <div className="chord-game__board-heading">
                            <div><p className="chord-game__eyebrow">PLACE YOUR FINGERS</p><h2>Fretboard</h2></div>
                            <button type="button" className="chord-game__clear" onClick={clearFingers}>Clear</button>
                        </div>
                        <div className="chord-game__fret-nav">
                            <button type="button" aria-label="Show higher frets" disabled={windowStart >= 10} onClick={() => setWindowStart((value) => Math.min(10, value + 1))}>←</button>
                            <span>FRETS <strong>{windowStart}–{windowStart + 2}</strong></span>
                            <button type="button" aria-label="Show lower frets" disabled={windowStart === 1} onClick={() => setWindowStart((value) => Math.max(1, value - 1))}>→</button>
                        </div>
                        <div className="chord-game__fretboard" role="group" aria-label={`Six-string fretboard, showing frets ${windowStart} through ${windowStart + 2}`}>
                            <div className="chord-game__fret-numbers"><span>STRING</span>{visibleFrets.map((fret) => <span key={fret}>{fret}</span>)}<span>OPEN</span></div>
                            {strings.map((string, stringIndex) => <div className="chord-game__string-row" key={`${string.name}-${stringIndex}`}>
                                <strong className="chord-game__string-name">{string.name}</strong>
                                {visibleFrets.map((fret) => <button type="button" key={fret} className={`chord-game__position${fingering[stringIndex] === fret ? " is-placed" : ""}${result && target[stringIndex] === fret ? " is-right" : ""}${result && fingering[stringIndex] === fret && target[stringIndex] !== fret ? " is-wrong" : ""}`} aria-label={`${stringLabel(stringIndex)} string, fret ${fret}`} aria-pressed={fingering[stringIndex] === fret} onClick={() => placeFinger(stringIndex, fret)}><span>{fingering[stringIndex] === fret ? "●" : ""}</span></button>)}
                                <button type="button" className={`chord-game__position chord-game__position--open${fingering[stringIndex] === 0 ? " is-placed" : ""}${result && (target[stringIndex] === 0) ? " is-right" : ""}${result && fingering[stringIndex] === 0 && target[stringIndex] !== 0 ? " is-wrong" : ""}`} aria-label={`${stringLabel(stringIndex)} string open`} aria-pressed={fingering[stringIndex] === 0} onClick={() => placeFinger(stringIndex, 0)}><span>0</span></button>
                            </div>)}
                            <div className="chord-game__mute-row"><span>STRING ACTION</span>{strings.map((string, index) => <button type="button" key={index} className={`${fingering[index] === "x" ? "is-placed" : ""}${result && target[index] === "x" ? " is-right" : ""}${result && fingering[index] === "x" && target[index] !== "x" ? " is-wrong" : ""}`} aria-label={`Mute ${stringLabel(index)} string`} aria-pressed={fingering[index] === "x"} onClick={() => placeFinger(index, "x")}>{fingering[index] === "x" ? "×" : "Mute"}</button>)}</div>
                        </div>
                        <p className="chord-game__board-note">Tap one position in each string row. Scroll the fretboard with the arrows to reach higher frets.</p>
                        <div className="chord-game__actions">
                            <button type="button" className="chord-game__check" onClick={checkChord}>Check &amp; play my chord <span aria-hidden="true">→</span></button>
                        </div>
                        {result && <div className={`chord-game__result${result.percentage === 100 ? " is-perfect" : ""}`} aria-live="polite">
                            <div className="chord-game__score"><strong>{result.percentage}%</strong><span>MATCH</span></div>
                            <div><h3>{result.percentage === 100 ? "That's the chord!" : result.percentage >= 67 ? "Almost there—listen and adjust." : "Keep trying—you'll find it."}</h3><p>{result.correctStrings} of 6 strings match. Your chord has been played.</p></div>
                        </div>}
                    </div>
                </section>
                <footer className="chord-game__footer"><span>GUITARWORLD <i>CHORD PRACTICE</i></span><span>Try a chord · Hear it · Make it yours</span></footer>
            </div>
        </main>
    );
}
