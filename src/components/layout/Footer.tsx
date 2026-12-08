import Link from "next/link";
import { business } from "@/lib/business";

interface Props {
  onContactClick: () => void;
}

export default function Footer({ onContactClick }: Props) {
  return (
    <footer className="bg-brown text-white">
      <div className="section-padding py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div>
            <p className="font-heading text-2xl mb-4">Benji Restoration</p>
            <p className="font-body text-sm text-white/50 leading-relaxed max-w-xs">
              Thoughtful construction &amp; restoration rooted in craft, character, and a deep
              respect for the past.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="font-body text-[11px] tracking-[2px] uppercase text-slate-blue mb-5">
              Navigation
            </p>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/#home" },
                { label: "The Benji House", href: "/#benji-house" },
                { label: "Services", href: "/#services" },
                { label: "Projects", href: "/projects" },
                { label: "About", href: "/#about" },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-body text-[11px] tracking-[2px] uppercase text-slate-blue mb-5">
              Contact
            </p>
            <ul className="space-y-3 font-body text-sm text-white/60">
              <li>
                <span className="text-white/40 text-xs uppercase tracking-wider">Phone</span>
                <br />
                <a href={business.phoneHref} className="hover:text-white transition-colors">
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="text-white/40 text-xs uppercase tracking-wider">Email</span>
                <br />
                <a href={`mailto:${business.email}`} className="hover:text-white transition-colors">
                  {business.email}
                </a>
              </li>
              <li>
                <span className="text-white/40 text-xs uppercase tracking-wider">Location</span>
                <br />
                McKinney, Texas
              </li>
            </ul>
            <button
              onClick={onContactClick}
              className="mt-6 font-body text-[11px] tracking-[2px] uppercase text-slate-blue hover:text-slate-blue-light transition-colors"
            >
              Start a Project →
            </button>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">
            © {new Date().getFullYear()} Benji Restoration. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/30">McKinney, Texas</p>
        </div>
      </div>
    </footer>
  );
}
