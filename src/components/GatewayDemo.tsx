"use client";

import { useState } from "react";
import { gatewayDemo, type DemoRequest } from "@/content/profile";

type Entry = DemoRequest & { id: number };

const verdictStyle: Record<DemoRequest["verdict"], string> = {
  forwarded: "border-accent/40 bg-accent/10 text-accent",
  stripped: "border-gold/40 bg-gold/10 text-gold",
  blocked: "border-danger/40 bg-danger/10 text-danger",
};

const verdictLabel: Record<DemoRequest["verdict"], string> = {
  forwarded: "forwarded",
  stripped: "token swapped",
  blocked: "blocked",
};

// A simulation of the gateway's rules: the visitor picks what the agent tries, and the log shows what the gateway did.
export function GatewayDemo() {
  const [log, setLog] = useState<Entry[]>([]);
  const [count, setCount] = useState(0);
  const latest = log[0];

  function send(request: DemoRequest) {
    setCount((n) => n + 1);
    setLog((entries) => [{ ...request, id: count }, ...entries].slice(0, 4));
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
        <p className="font-semibold">Try the gateway</p>
        <p className="font-mono text-xs text-muted">simulation</p>
      </div>

      <div className="p-5">
        <p className="text-sm text-muted">Pick what the agent tries to do from inside the sandbox.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {gatewayDemo.map((request) => (
            <button
              key={request.label}
              type="button"
              onClick={() => send(request)}
              className="btn btn-small bg-raised hover:border-accent hover:text-accent"
            >
              {request.label}
            </button>
          ))}
        </div>

        <div className="mt-5 min-h-[13.5rem] rounded-2xl border border-line bg-bg p-4 font-mono text-[0.78rem]">
          {log.length === 0 ? (
            <p className="text-muted">$ waiting for the agent&apos;s first request…</p>
          ) : (
            <ol className="space-y-2.5" aria-live="polite">
              {log.map((entry) => (
                <li key={entry.id} className="log-in flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="w-14 text-muted">{entry.method}</span>
                  <span className="min-w-0 break-all">
                    {entry.host}
                    <span className="text-muted">{entry.path}</span>
                  </span>
                  <span className={`ml-auto rounded-md border px-2 py-0.5 ${verdictStyle[entry.verdict]}`}>
                    {entry.status} {verdictLabel[entry.verdict]}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
        <p className="mt-4 min-h-[3rem] text-sm leading-relaxed text-muted">
          {latest ? latest.note : "Every request goes through the gateway. The sandbox has no other way out."}
        </p>
      </div>
    </div>
  );
}
