import { useEffect, useId, useRef, useState } from "react";
import { AudioLines, Pause, Play } from "lucide-react";
import "./HeroVoiceIntro.css";

const clips = import.meta.glob<string>(
  "../assets/voice-intro.{mp3,wav,m4a,ogg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  },
);
const recording = Object.values(clips)[0];
const transcript =
  "Hi, I’m Rudranil Kesh, a B.C.A. student at Doctor B. C. Roy Academy of Professional Courses. I interned at Ramakrishna Mission Vidyamandira in Belur, where I helped build an Android app with React Native. I recently built SocialSync AI and a URL shortener. I’m interested in backend engineering and building AI tools that make everyday work easier. Thanks for stopping by!";
const flatLine = "M0 25H280";

export default function HeroVoiceIntro({ ready }: { ready: boolean }) {
  const waveId = useId();
  const audio = useRef<HTMLAudioElement>(null);
  const wave = useRef<SVGPathElement>(null);
  const context = useRef<AudioContext | null>(null);
  const analyser = useRef<AnalyserNode | null>(null);
  const speech = useRef<SpeechSynthesisUtterance | null>(null);
  const interacted = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [canPreview, setCanPreview] = useState(false);

  useEffect(() => {
    setCanPreview(
      "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
    );
    return () => {
      if (speech.current) {
        speech.current.onend = null;
        speech.current.onerror = null;
        window.speechSynthesis.cancel();
      }
      if (context.current) void context.current.close().catch(() => {});
    };
  }, []);

  useEffect(() => {
    if (ready && !interacted.current)
      void audio.current?.play().catch(() => {});
  }, [ready]);

  useEffect(() => {
    const path = wave.current;
    if (!playing || !path) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const samples = new Uint8Array(256);

    const draw = (time: number) => {
      if (motion.matches || document.hidden) {
        frame = 0;
        path.setAttribute("d", flatLine);
        return;
      }
      const source = analyser.current;
      const reactive = source && context.current?.state === "running";
      if (reactive) source.getByteTimeDomainData(samples);
      const points = Array.from({ length: 57 }, (_, i) => {
        const progress = i / 56;
        const envelope = Math.sin(progress * Math.PI);
        const amplitude = reactive
          ? (samples[64 + i * 2] - 128) * 0.24
          : Math.sin(i * 0.49 - time / 95) *
            (4 + 3 * Math.sin(time / 255 + i * 0.2));
        return [i * 5, 25 + envelope * amplitude];
      });
      path.setAttribute(
        "d",
        points
          .map(([x, y], i) => `${i ? "L" : "M"}${x} ${y.toFixed(1)}`)
          .join(""),
      );
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      path.setAttribute("d", flatLine);
      if (!motion.matches && !document.hidden)
        frame = requestAnimationFrame(draw);
    };
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      path.setAttribute("d", flatLine);
    };
  }, [playing]);

  async function toggle() {
    interacted.current = true;
    setError("");
    const element = audio.current;
    if (element) {
      if (!element.paused) {
        element.pause();
        return;
      }
      setPending(true);
      try {
        if (!context.current && "AudioContext" in window) {
          try {
            const graph = new AudioContext();
            context.current = graph;
            const meter = graph.createAnalyser();
            meter.fftSize = 256;
            graph.createMediaElementSource(element).connect(meter);
            meter.connect(graph.destination);
            analyser.current = meter;
          } catch {
            // Native audio playback remains available when Web Audio is unavailable.
          }
        }
        if (context.current?.state === "suspended") {
          void context.current.resume().catch(() => {});
        }
        await element.play();
      } catch {
        setError(
          "Couldn’t play the recording. You can read the transcript below.",
        );
      } finally {
        setPending(false);
      }
      return;
    }

    if (playing) {
      window.speechSynthesis.cancel();
      setPlaying(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(transcript);
    speech.current = utterance;
    utterance.lang = "en-IN";
    utterance.rate = 1.18;
    utterance.onend = () => setPlaying(false);
    utterance.onerror = (event) => {
      if (speech.current !== utterance) return;
      setPlaying(false);
      if (event.error !== "canceled" && event.error !== "interrupted") {
        setError(
          "Device voice unavailable. You can read the transcript below.",
        );
      }
    };
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  }

  const label = playing
    ? recording
      ? "Pause intro"
      : "Stop preview"
    : recording
      ? "Play voice intro"
      : "Play device preview";

  return (
    <div className="hero-voice" data-playing={playing}>
      <div className="hero-voice-player">
        <button
          type="button"
          className="hero-voice-play"
          onClick={() => void toggle()}
          disabled={pending || (!recording && !canPreview)}
          aria-label={label}
        >
          {playing ? (
            <Pause size={18} aria-hidden="true" />
          ) : (
            <Play size={18} aria-hidden="true" />
          )}
        </button>
        <div className="hero-voice-label">
          <strong>Voice introduction</strong>
          <small>{recording ? label : "Device voice preview"}</small>
        </div>
        <div className="hero-voice-wave" aria-hidden="true">
          <svg viewBox="0 0 280 50" preserveAspectRatio="none">
            <g className="hero-voice-trail">
              <use href={`#${waveId}`} transform="translate(2 5) skewX(-5)" />
              <use href={`#${waveId}`} transform="translate(4 9) skewX(-8)" />
            </g>
            <path id={waveId} ref={wave} d={flatLine} />
          </svg>
          <AudioLines size={16} />
        </div>
      </div>
      {recording && (
        <audio
          ref={audio}
          src={recording}
          preload="none"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
      )}
      <details className="hero-voice-transcript">
        <summary>Read transcript</summary>
        <p>{transcript}</p>
      </details>
      {error && (
        <p className="hero-voice-error" role="status">
          {error}
        </p>
      )}
    </div>
  );
}
