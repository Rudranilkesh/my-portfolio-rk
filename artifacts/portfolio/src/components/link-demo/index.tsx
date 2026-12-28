import { Check, Copy, Link2, Scissors } from "lucide-react";
import { Stage } from "./kit/stage";
import { Window } from "./kit/window";
import type { Act } from "./kit/act";
import "./form.css";

const address = "rudranildev.vercel.app/#projects";
const rest = { wide: { x: 500, y: 365 }, compact: { x: 306, y: 355 } };
const initial = { url: "", focused: false, busy: false, ready: false, copied: false };
const poster = { ...initial, url: address, ready: true, copied: true };

async function shorten(a: Act<typeof initial>) {
  await a.wait(550);
  a.mark("destination");
  await a.click({ at: "address", x: .92, y: .5 });
  a.put({ focused: true });
  await a.wait(280);
  await a.type("url", address, { interval: 48 });
  await a.wait(680);
  a.mark("shorten");
  await a.click({ at: "shorten", x: .8, y: .5 });
  a.put({ focused: false, busy: true });
  await a.wait(750);
  a.put({ busy: false, ready: true });
  a.mark("result");
  await a.wait(1250);
  await a.click("copy");
  a.put({ copied: true });
  a.mark("copied");
  await a.move({ at: "copy", x: -.55, y: .75 });
  await a.wait(2200);
  await a.move(rest);
  await a.snap(initial);
}

export default function LinkDemo() {
  return (
    <Stage width={560} height={400} compact={{ below: 560, width: 358, height: 386 }}
      initial={initial} poster={poster} script={shorten} play="loop"
      cursor={{ at: rest, idle: 900 }}
      accent="#23654b" className="link-film">
      {(s) => (
        <Window url="url-shortner-46zy.onrender.com" className="link-window">
          <div className="link-paper">
            <div className="link-title">Shorten a <i>link</i></div>
            <div className="link-label">Destination URL</div>
            <div className="link-field" data-target="address" data-cursor="text" data-active={s.focused}>
              <Link2 size={16} />
              <span>{s.url || (!s.focused && "Paste your link here")}</span>
            </div>
            <div className="link-action" data-target="shorten" data-cursor="pointer">
              <Scissors size={16} /> Shorten link
              <span className="link-progress" data-active={s.busy} />
            </div>
            <div className="link-result" data-active={s.ready}>
              <span>ryl.link/work</span>
              <div className="link-copy" data-target="copy" data-cursor="pointer" data-active={s.copied}>
                <span><Copy size={14}/> Copy</span>
                <span><Check size={16}/> Copied</span>
              </div>
            </div>
          </div>
        </Window>
      )}
    </Stage>
  );
}
