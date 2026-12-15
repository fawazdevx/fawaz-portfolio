import { MessageSquareQuote } from "lucide-react";
import { profile, reviews } from "@/data/portfolio";

const reviewHref = `mailto:${profile.email}?subject=${encodeURIComponent("Review for your portfolio")}&body=${encodeURIComponent(
  "Name:\nRole / company:\nProject we worked on:\n\nReview:\n",
)}`;

export default function Reviews() {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4" data-layer="Reviews header">
        <div>
          <p className="eyebrow">Reviews</p>
          <h3 className="mt-2 text-2xl font-semibold">
            What people <span className="accent">say.</span>
          </h3>
        </div>
        <a href={reviewHref} className="btn btn-ghost !py-2.5 text-sm">
          Write a review
        </a>
      </div>

      {reviews.length === 0 ? (
        <div className="panel flex flex-col items-center gap-3 p-10 text-center" data-layer="Review invite">
          <MessageSquareQuote size={28} className="text-lilac" />
          <p className="font-semibold">Worked with me on something?</p>
          <p className="max-w-md text-sm text-mist">
            Reviews from clients and teammates will appear here. If we&apos;ve built something together, I&apos;d love to hear how it went.
          </p>
        </div>
      ) : (
        <ul className="grid gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <li key={r.name} className="panel flex flex-col p-6" data-layer={`Review · ${r.name}`}>
              <p className="accent text-2xl leading-snug">“{r.quote}”</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{r.body}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {r.tags.map((t) => (
                  <span key={t} className="chip !py-0.5 !text-[11px]">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet to-orchid font-semibold">
                  {r.name[0]}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{r.name}</span>
                  <span className="block text-xs text-mist">{r.role}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
