// import { useCallback, useEffect, useRef, useState } from "react";

// const strings = [
//     { key: "A", note: "E", frequency: 82.41 },
//     { key: "S", note: "A", frequency: 110 },
//     { key: "D", note: "D", frequency: 146.83 },
//     { key: "F", note: "G", frequency: 196 },
//     { key: "G", note: "B", frequency: 246.94 },
//     { key: "H", note: "E", frequency: 329.63 },
// ];

// const fretOptions = [null, 0, 1, 2, 3];

// const chordRounds = [
//     { name: "C Major", shape: [null, 3, 2, 0, 1, 0] },
//     { name: "G Major", shape: [3, 2, 0, 0, 0, 3] },
//     { name: "D Major", shape: [null, null, 0, 2, 3, 2] },
//     { name: "E Minor", shape: [0, 2, 2, 0, 0, 0] },
// ];

// function getEmptyChord() {
//     return strings.map(() => 0);
// }

// export default function Games() {
//     const [gameStarted, setGameStarted] = useState(false);
//     const [gameFinished, setGameFinished] = useState(false);
//     const [roundIndex, setRoundIndex] = useState(0);
//     const [score, setScore] = useState(0);
//     const [roundComplete, setRoundComplete] = useState(false);
//     const [selectedFrets, setSelectedFrets] = useState(getEmptyChord);
//     const [pressedKey, setPressedKey] = useState("");
//     const [feedback, setFeedback] = useState("");

//     const audioContextRef = useRef(null);
//     const currentChord = chordRounds[roundIndex];

//     const playNote = useCallback((frequency, delay = 0) => {
//         const AudioContextClass =
//             window.AudioContext || window.webkitAudioContext;

//         if (!AudioContextClass) {
//             setFeedback("このブラウザーでは音を再生できません。");
//             return;
//         }

//         if (!audioContextRef.current) {
//             audioContextRef.current = new AudioContextClass();
//         }

//         const audio = audioContextRef.current;

//         if (audio.state === "suspended") {
//             audio.resume();
//         }

//         const oscillator = audio.createOscillator();
//         const volume = audio.createGain();
//         const startTime = audio.currentTime + delay;
//         const noteLength = 0.7;

//         oscillator.type = "triangle";
//         oscillator.frequency.value = frequency;

//         volume.gain.setValueAtTime(0.2, startTime);
//         volume.gain.exponentialRampToValueAtTime(
//             0.001,
//             startTime + noteLength
//         );

//         oscillator.connect(volume);
//         volume.connect(audio.destination);

//         oscillator.start(startTime);
//         oscillator.stop(startTime + noteLength);
//     }, []);

//     function playChord() {
//         selectedFrets.forEach((fret, index) => {
//             // X means the string is muted.
//             if (fret === null) return;

//             const openStringFrequency = strings[index].frequency;
//             const frettedFrequency =
//                 openStringFrequency * Math.pow(2, fret / 12);

//             // A short delay makes the notes play like a strum.
//             playNote(frettedFrequency, index * 0.045);
//         });
//     }

//     useEffect(() => {
//         if (!gameStarted || gameFinished) return;

//         function handleKeyDown(event) {
//             if (event.repeat || roundComplete) return;

//             const key = event.key.toLowerCase();
//             const stringIndex = strings.findIndex(
//                 (string) => string.key.toLowerCase() === key
//             );

//             if (stringIndex === -1) return;

//             setPressedKey(key);

//             const fret = selectedFrets[stringIndex];

//             // X means the string is muted.
//             if (fret === null) return;

//             const openStringFrequency = strings[stringIndex].frequency;
//             const frettedFrequency =
//                 openStringFrequency * Math.pow(2, fret / 12);

//             playNote(frettedFrequency);
//         }

//         function handleKeyUp(event) {
//             const key = event.key.toLowerCase();

//             if (strings.some((string) => string.key.toLowerCase() === key)) {
//                 setPressedKey("");
//             }
//         }

//         window.addEventListener("keydown", handleKeyDown);
//         window.addEventListener("keyup", handleKeyUp);

//         return () => {
//             window.removeEventListener("keydown", handleKeyDown);
//             window.removeEventListener("keyup", handleKeyUp);
//         };
//     }, [
//         gameStarted,
//         gameFinished,
//         roundComplete,
//         selectedFrets,
//         playNote,
//     ]);

//     useEffect(() => {
//         return () => {
//             audioContextRef.current?.close();
//         };
//     }, []);

//     function startGame() {
//         setRoundIndex(0);
//         setScore(0);
//         setRoundComplete(false);
//         setSelectedFrets(getEmptyChord());
//         setPressedKey("");
//         setFeedback("");
//         setGameFinished(false);
//         setGameStarted(true);
//     }

//     function chooseFret(stringIndex, fret) {
//         if (roundComplete) return;

//         setSelectedFrets((currentFrets) =>
//             currentFrets.map((currentFret, index) =>
//                 index === stringIndex ? fret : currentFret
//             )
//         );

//         setFeedback("");
//     }

//     function checkChord() {
//         if (roundComplete) return;

//         const isCorrect = selectedFrets.every(
//             (fret, index) => fret === currentChord.shape[index]
//         );

//         if (isCorrect) {
//             setFeedback("正解！次のコードへ進もう。");
//             setScore((currentScore) => currentScore + 1);
//             setRoundComplete(true);
//         } else {
//             setFeedback("もう一度確認してみよう。Xはミュート、0は開放弦です。");
//         }
//     }

//     function nextRound() {
//         if (roundIndex === chordRounds.length - 1) {
//             setGameFinished(true);
//             return;
//         }

//         setRoundIndex((currentRound) => currentRound + 1);
//         setSelectedFrets(getEmptyChord());
//         setPressedKey("");
//         setRoundComplete(false);
//         setFeedback("");
//     }

//     return (
//         <main className="games">
//             {!gameStarted ? (
//                 <section className="games__intro">
//                     <p className="games__label">GUITAR WORLD — CHORD STAGE</p>

//                     <h1>
//                         Play the chord.
//                         <br />
//                         <span>Keep the song alive.</span>
//                     </h1>

//                     <p className="games__description">
//                         Follow the chord name and choose a fret for each string.
//                         Use your keyboard to hear the notes, then check your
//                         chord.
//                     </p>

//                     <button
//                         className="games__start"
//                         type="button"
//                         onClick={startGame}
//                     >
//                         Start the game <span aria-hidden="true">→</span>
//                     </button>

//                     <p className="games__hint">
//                         A S D F G H · Six strings · No guitar needed
//                     </p>
//                 </section>
//             ) : gameFinished ? (
//                 <section className="games__play">
//                     <p className="games__label">PERFORMANCE COMPLETE</p>
//                     <h1>Nice playing.</h1>

//                     <p className="games__score">
//                         Your score: {score} / {chordRounds.length}
//                     </p>

//                     <button
//                         className="games__start"
//                         type="button"
//                         onClick={startGame}
//                     >
//                         Play again
//                     </button>
//                 </section>
//             ) : (
//                 <section className="games__play">
//                     <p className="games__label">
//                         ROUND {roundIndex + 1} / {chordRounds.length}
//                     </p>

//                     <h1>Play {currentChord.name}</h1>

//                     <p className="games__description">
//                         Choose a fret for each string. Press its keyboard key
//                         to hear that string, then check your chord.
//                     </p>

//                     <div
//                         className="games__fretboard"
//                         role="group"
//                         aria-label="Choose fret positions"
//                     >
//                         {strings.map((string, stringIndex) => (
//                             <div
//                                 className="games__fret-row"
//                                 key={string.key}
//                             >
//                                 <div className="games__string-info">
//                                     <span>{string.note}</span>
//                                     <kbd
//                                         className={
//                                             pressedKey ===
//                                                 string.key.toLowerCase()
//                                                 ? "is-pressed"
//                                                 : ""
//                                         }
//                                     >
//                                         {string.key}
//                                     </kbd>
//                                 </div>

//                                 <div className="games__fret-options">
//                                     {fretOptions.map((fret) => {
//                                         const isSelected =
//                                             selectedFrets[stringIndex] === fret;

//                                         return (
//                                             <button
//                                                 className={[
//                                                     "games__fret-option",
//                                                     isSelected
//                                                         ? "is-selected"
//                                                         : "",
//                                                 ]
//                                                     .filter(Boolean)
//                                                     .join(" ")}
//                                                 type="button"
//                                                 key={
//                                                     fret === null
//                                                         ? "muted"
//                                                         : fret
//                                                 }
//                                                 aria-label={
//                                                     fret === null
//                                                         ? `${string.note} string muted`
//                                                         : `${string.note} string fret ${fret}`
//                                                 }
//                                                 aria-pressed={isSelected}
//                                                 disabled={roundComplete}
//                                                 onClick={() =>
//                                                     chooseFret(stringIndex, fret)
//                                                 }
//                                             >
//                                                 {fret === null ? "X" : fret}
//                                             </button>
//                                         );
//                                     })}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>

//                     <p className="games__key-help">
//                         Select X to mute a string, or 0 to play it open. Keys
//                         A–H play the selected string notes.
//                     </p>

//                     <div className="games__actions">
//                         <button
//                             className="games__start"
//                             type="button"
//                             onClick={playChord}
//                         >
//                             Strum chord
//                         </button>

//                         <button
//                             className="games__start"
//                             type="button"
//                             onClick={checkChord}
//                             disabled={roundComplete}
//                         >
//                             Check chord <span aria-hidden="true">→</span>
//                         </button>

//                         {roundComplete && (
//                             <button
//                                 className="games__start"
//                                 type="button"
//                                 onClick={nextRound}
//                             >
//                                 {roundIndex === chordRounds.length - 1
//                                     ? "See result"
//                                     : "Next chord"}
//                             </button>
//                         )}
//                     </div>

//                     <p className="games__feedback" role="status">
//                         {feedback}
//                     </p>
//                 </section>
//             )}
//         </main>
//     );
// }