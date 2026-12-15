
const architecture = [
  {
    label: "01",
    title: "Request",
    detail: "A user, agent, game, or SaaS client requests a paid resource.",
    accent: "text-orchid",
  },
  {
    label: "02",
    title: "Policy",
    detail:
      "Limits, allowlists, approvals, and replay checks decide what can proceed.",
    accent: "text-lilac",
  },
  {
    label: "03",
    title: "Settlement",
    detail:
      "Circle wallets and USDC settle the payment across supported networks.",
    accent: "text-orchid",
  },
  {
    label: "04",
    title: "Evidence",
    detail:
      "Receipts, notifications, and reconciliation make the result auditable.",
    accent: "text-lilac",
  },
];

const useCases = [
  [
    "SaaS & paid APIs",
    "Protect reports, analysis, subscriptions, and premium endpoints with HTTP 402.",
  ],
  [
    "Games & digital goods",
    "Handle season passes, unlocks, creator rooms, and other USDC entitlements.",
  ],
  [
    "Agent commerce",
    "Give autonomous agents a controlled path to discover and pay for services.",
  ],
  [
    "USDC applications",
    "Add settlement, receipts, escrow, and treasury routing without rebuilding the payment layer.",
  ],
];

export default function NexoraCaseStudy() {
  return (
    <div>
      <div className="mb-10 max-w-3xl">
        <p className="font-mono text-xs text-lilac">
          Arc-first payment infrastructure
        </p>
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          A control layer for paid software and autonomous commerce.
        </h3>
        <p className="mt-4 leading-relaxed text-mist">
          Nexora combines managed wallets, spending policies, x402 middleware,
          USDC settlement, receipts, and reconciliation. The
          <code className="mx-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-sm text-lilac">
            @nexorafi/x402
          </code>
          SDK lets Express and Next.js applications charge for services while
          keeping product entitlements and accounting in the application layer.
        </p>
      </div>

      <div className="panel overflow-hidden p-5 sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-orchid">payment lifecycle</span>
          <span className="font-mono text-xs text-mist">
            x402 v1/v2 · USDC · Arc-first
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          {architecture.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="h-full rounded-lg border border-[var(--line)] bg-black/20 p-4">
                <div className={`font-mono text-xs ${step.accent}`}>
                  {step.label}
                </div>
                <h4 className="mt-3 font-mono font-semibold text-white">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-mist">
                  {step.detail}
                </p>
              </div>
              {i < architecture.length - 1 && (
                <span className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-lilac md:block">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 panel p-5 sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-orchid">x402 request flow</span>
          <span className="font-mono text-xs text-mist">
            paid API · game · SaaS resource
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-5 md:items-stretch">
          {[
            ["client", "Requests a protected resource"],
            ["API", "Returns HTTP 402 + requirements"],
            ["wallet", "Signs the USDC authorization"],
            ["Nexora", "Verifies, settles, and records"],
            ["resource", "Returns the paid result + receipt"],
          ].map(([label, detail], i) => (
            <div key={label} className="relative">
              <div className="h-full rounded-lg border border-violet/30 bg-violet/[0.06] p-4">
                <div className="font-mono text-xs text-lilac">{label}</div>
                <p className="mt-2 text-sm leading-relaxed text-fg/85">
                  {detail}
                </p>
              </div>
              {i < 4 && (
                <span className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-lilac md:block">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {useCases.map(([title, detail]) => (
          <div key={title} className="panel panel-hover p-5">
            <h4 className="font-mono font-semibold text-orchid">{title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-mist">{detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs">
        <a
          href="https://nexorafi.app/docs/api"
          target="_blank"
          rel="noopener noreferrer"
          className="chip !px-3 !py-2 text-lilac transition-colors hover:text-fg"
        >
          API docs →
        </a>
        <a
          href="https://www.npmjs.com/package/@nexorafi/x402"
          target="_blank"
          rel="noopener noreferrer"
          className="chip !px-3 !py-2 text-lilac transition-colors hover:text-fg"
        >
          npm package →
        </a>
        <a
          href="https://github.com/fawazdevx/Nexora/tree/master/sdk/x402"
          target="_blank"
          rel="noopener noreferrer"
          className="chip !px-3 !py-2 text-lilac transition-colors hover:text-fg"
        >
          SDK source →
        </a>
      </div>
    </div>
  );
}
