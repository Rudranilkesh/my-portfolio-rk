import { ArrowRight, CalendarDays, Check, Clock3, Link2, Send } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { Stage } from "./kit/stage";
import { Window } from "./kit/window";
import type { Act } from "./kit/act";
import "./form.css";
import "./social.css";

const prompt = "Share my new portfolio";
const caption = "My portfolio is live! See how I built a URL shortener and an AI publishing tool.";
type Step = keyof typeof scenes;
const rest = { wide: { x: 90, y: 280 }, compact: { x: 50, y: 250 } };
const initial = { step: "connect" as Step, idea: "", focused: false, leaving: false };
const poster: typeof initial = { ...initial, idea: prompt, step: "published" };

async function publish(a: Act<typeof initial>) {
  async function transition(step: Step) {
    a.put({ leaving: true });
    await a.wait(145);
    a.mark(step);
    a.put({ step, focused: false, leaving: false });
  }
  async function advance(step: Step, delay = 950) {
    await a.wait(delay);
    await a.click({ at: "action", x: .84, y: .58 });
    await transition(step);
  }
  await advance("authorize");
  await advance("connected", 1250);
  await advance("compose");
  await a.wait(400);
  await a.click({ at: "prompt", x: .87, y: .6 });
  a.put({ focused: true });
  await a.type("idea", prompt, { interval: 55 });
  await advance("generating", 350);
  await a.wait(850);
  await transition("draft");
  await advance("schedule", 1750);
  await a.wait(450);
  await a.click({ at: "time", x: .8, y: .5 });
  a.put({ step: "selected" });
  await advance("queued", 600);
  await a.move({ at: "account", x: .6, y: .65 });
  await a.wait(1600);
  await transition("published");
  await a.wait(2400);
  await a.move(rest);
  await a.snap(initial);
}

const scenes = {
  connect: ["Social accounts", "Choose where SocialSync AI can publish your posts.", "Connect LinkedIn"],
  authorize: ["Link your profile", "Allow SocialSync AI to publish posts on your behalf?", "Allow access"],
  connected: ["Account connected", "Your LinkedIn profile is ready. Start with a post idea.", "Open AI Composer"],
  compose: ["AI Composer", "", "Generate"],
  generating: ["AI Composer", "", "Writing…"],
  draft: ["Generated post", "", "Schedule"],
  schedule: ["Schedule post", "", "Schedule post"],
  selected: ["Schedule post", "", "Schedule post"],
  queued: ["Post scheduled", "", "Today at 10:00 AM"],
  published: ["Published on LinkedIn", "", "Published automatically"],
};

export default function SocialDemo() {
  return (
    <Stage width={560} height={420} compact={{ below: 560, width: 358, height: 425 }}
      initial={initial} poster={poster} script={publish} play="loop"
      cursor={{ at: rest, idle: 900 }}
      accent="#7a2e2a" className="link-film">
      {({ step, idea, focused, leaving }, _, layout) => {
        const [heading, hint, action] = scenes[step];
        const linked = step !== "connect" && step !== "authorize";
        const writing = step === "compose" || step === "generating";
        const scheduling = step === "schedule" || step === "selected";
        const done = step === "queued" || step === "published";
        const live = step === "published";
        const Icon = live ? Check : done ? Clock3 : !linked ? Link2 : scheduling ? Send : ArrowRight;
        const content = (
            <div className="sync-paper" data-leaving={leaving}>
              <div className="sync-account" data-target="account">
                <FaLinkedin size={21} color="#0a66c2" />
                {step === "connect" ? "LinkedIn" : "Rudranil Kesh"}
                {linked && <small><Check size={14}/> Connected</small>}
              </div>
              <div className="sync-scene">
                <div className="sync-heading">{heading}</div>
                {hint && <div className="sync-hint">{hint}</div>}
                {writing && <textarea className="sync-prompt" data-target="prompt" data-focused={focused}
                  tabIndex={-1} readOnly value={idea + (focused ? "│" : "")} placeholder="What’s your post about?" />}
                {scheduling && <div className="sync-when">
                  <div><CalendarDays size={16}/> Today</div>
                  <div data-target="time" data-cursor="pointer" data-focused={step === "selected"}>
                    <Clock3 size={16}/> <span>{step === "selected" ? "10:00 AM" : "Set time"}</span>
                  </div>
                </div>}
                {(done || step === "draft") && <div className="sync-caption">
                  {caption} <span>rudranildev.vercel.app</span>
                </div>}
              </div>
              <div className="sync-action" data-target="action" data-cursor={done ? "default" : "pointer"}
                data-step={step} data-muted={step === "schedule" || (writing && !idea)}>
                <span><Icon size={16}/>{action}</span>
              </div>
              <div className="sync-progress">
                {["Connect", "Compose", "Schedule"].map((label, i) =>
                  <span key={label} data-on={i <= (scheduling || done ? 2 : writing || step === "draft" ? 1 : 0)}>{label}</span>
                )}
              </div>
            </div>
        );
        return layout === "compact"
          ? <div className="sync-mobile"><div className="sync-brand">SocialSync AI</div>{content}</div>
          : <Window title="SocialSync AI" className="link-window">{content}</Window>;
      }}
    </Stage>
  );
}
