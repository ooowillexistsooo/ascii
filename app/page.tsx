"use client";

import { FormEvent, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitting(true);
    setStatus("Adding your RSVP...");

    try {
      const response = await fetch("/api/rsvp", {
        method: "POST",
        body: new FormData(form),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to add your RSVP. Please try again.");
      }

      form.reset();
      setStatus(data.message || "RSVP confirmed!");
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Could not reach the RSVP service. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page">
      <div className="warning container">
        <pre className="warn">
          {"            _\n            /!\\"}
        </pre>
        <p />
        <p>
          warning: this is a draft ysws. there is no definite chance that this
          will happen, sadly. if you are a hack club gappie and interested in
          sponsoring this, please dm{" "}
          <a
            className="warn"
            href="https://hackclub.enterprise.slack.com/team/U09EJ8Q3EVB"
          >
            @jolly sylveon
          </a>
        </p>
      </div>

      <pre>{`+==========================+
|  HACK CLUB          _  _ |
|   _ _   ___    ___ (_)(_)|
| /'_` + "`" + ` )/',__) /'___)| || ||
|( (_| |\\__, ( (___ | || ||
|\\` + "`" + `__,_)(____/\\` + "`" + `____)(_)(_)|
+==========================+`}</pre>
      <p>by sylveon, readsack, and will!</p>

      <div className="marquee" aria-label="make a site with ascii art instead of images, get cool stuff!">
        <span>make a site with ascii art instead of images, get cool stuff!</span>
      </div>
      <br />
      <br />

      <form id="rsvp-form" onSubmit={handleRsvp}>
        <input
          type="email"
          name="email"
          required
          className="rsvp"
          placeholder="me@coolsite.com"
        />
        <button type="submit" className="rsvp" disabled={submitting}>
          rsvp!
        </button>
      </form>
      <p id="rsvp-status" role="status" aria-live="polite">
        {status}
      </p>
      <p>opening soon...</p>
      <p>
        <a href="/docs.html">docs</a> ●{" "}
        <a href="/editor/index.html">try out our ascii editor!</a> ●{" "}
        <a href="/prizes.html">prizes</a> ●{" "}
        <a href="https://hackclub.enterprise.slack.com/archives/C0CPR7PDNRJ">
          slack
        </a>{" "}
        ●{" "}
        <a href="/api/auth/login" className="staff-login">
          staff sign in
        </a>
      </p>

      <h3>faq</h3>
      <div className="container faq">
        <div className="box">
          <p>
            <strong>what is this?</strong>
          </p>
          <p>
            this is an ysws (you ship we ship)! what that means is that you make
            something and ship it to the world, and then we send you cool stuff!
          </p>
          <pre>{`    _  _
 __(_\\/_)__
|____||____|
|    ||    |
     |____||____|  ldb`}</pre>
          <a href="https://asciiart.website/art/5640">credits</a>
        </div>
        <div className="box">
          <p>
            <strong>when will it be happening?</strong>
          </p>
          <p>
            this ysws is not &quot;sponsored&quot; yet (which means we dont have
            a hack club gappie to help run our event), so when we get a sponsor,
            the ysws will happen soon after!
          </p>
          <pre>{[
            "        _____",
            "     _.'_____`._",
            "   .'.-'  12 `-.`.",
            "  /,' 11      1 `.",
            " // 10      /   2 \\\\",
            ";;         /       ::",
            "|| 9  ----O      3 ||",
            "::                 ;;",
            " \\\\ 8           4 //",
            "  \\\\`. 7       5 ,'/",
            "   '.`-.__6__.-'.'",
            "    ((-._____.-))",
            "    _))       ((_",
            "   '--'SSt    '--'",
          ].join("\n")}</pre>
          <a href="https://asciiart.website/art/2862">credits</a>
        </div>
        <div className="box">
          <p>
            <strong>why is this called &quot;ascii&quot;?</strong>
          </p>
          <p>
            there is this thing called ascii art, and basically, it means that
            its art made with characters found with computer characters. like
            this!
          </p>
          <pre>{` ,_     _
|\\\\_,-~/
        / _  _ |    ,--.
        (  @  @ )   / ,-'
        \\  _T_/-._( (
        /         \`. \\
        |         _  \\ |
        \\ \\ ,  /      |
        || |-_\\__   /
        ((_/` + "`" + `(____,-'
        Erik Andersson 
            `}</pre>
          <a href="https://asciiart.website/art/6237">credits :)</a>
          <p>
            so, in this ysws, you have to use ascii art instead of images! no
            images allowed.
          </p>
        </div>
      </div>
      <br />
      <p>
        this site uses the{" "}
        <a href="https://catppuccin.com/">catppuccin</a> mocha theme!
      </p>
    </main>
  );
}
