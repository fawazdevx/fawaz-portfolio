import { profile } from "@/data/portfolio";
import { navLinks } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="wrap grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <p className="flex items-center gap-2.5 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet to-orchid text-sm font-bold">F</span>
            {profile.name}
          </p>
          <p className="mt-4 max-w-xs text-sm text-mist">
            Backend and Web3 developer building secure APIs, smart contracts and dApps.
          </p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow !text-mist">Navigate</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="text-fg/80 hover:text-lilac">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow !text-mist">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={`mailto:${profile.email}`} className="text-fg/80 hover:text-lilac">{profile.email}</a></li>
            <li><a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="text-fg/80 hover:text-lilac">GitHub</a></li>
            <li><a href={profile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-fg/80 hover:text-lilac">LinkedIn</a></li>
            <li className="text-mist">{profile.location}</li>
          </ul>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-2 border-t border-[var(--line)] pb-28 pt-6 text-xs text-mist">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <span className="font-mono">Built with Next.js · purple on purpose</span>
      </div>
    </footer>
  );
}
