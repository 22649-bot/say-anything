import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Say Anything — anonymous messages" },
      { name: "description", content: "Write anything. It arrives anonymously." },
    ],
  }),
  component: Index,
});

const ENDPOINT = "https://formsubmit.co/ajax/janehoper0011@gmail.com";

function Index() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const message = text.trim();
    if (!message) return;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          message: message.slice(0, 5000),
          _subject: "New anonymous message",
          _template: "box",
          _captcha: "false",
        }),
      });
      if (!res.ok) throw new Error();
      setText("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5 py-16">
      <div className="w-full max-w-xl">
        <h1 className="font-serif text-5xl italic tracking-tight text-foreground sm:text-6xl">
          Say anything.
        </h1>
        <p className="mt-3 text-muted-foreground">No name, no email. Just words.</p>
        <form onSubmit={onSubmit} className="mt-8">
          <label htmlFor="msg" className="sr-only">Your message</label>
          <textarea
            id="msg"
            value={text}
            onChange={(e) => { setText(e.target.value); if (status !== "sending") setStatus("idle"); }}
            maxLength={5000}
            rows={8}
            placeholder="Type here…"
            className="w-full resize-none rounded-2xl border-2 border-foreground bg-card p-5 text-lg text-foreground shadow-[6px_6px_0_0_var(--primary)] outline-hidden placeholder:text-muted-foreground focus:shadow-[8px_8px_0_0_var(--primary)] transition-shadow"
          />
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              {status === "sent" && "Sent. Thank you."}
              {status === "error" && "Couldn't send. Please try again."}
            </p>
            <button
              type="submit"
              disabled={status === "sending" || !text.trim()}
              className="rounded-full bg-primary px-8 py-3 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-40"
            >
              {status === "sending" ? "Sending…" : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
