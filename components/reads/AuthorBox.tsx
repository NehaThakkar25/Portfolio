import Link from "next/link";
import Image from "next/image";
import { profile } from "@/lib/content";

// End-of-post author card: photo, name, short bio, and links to the homepage
// and LinkedIn. Reads from the shared profile so it stays editable in one place.
export default function AuthorBox() {
  const linkedIn = profile.socials.find((s) => s.label === "LinkedIn")?.href;

  return (
    <aside className="mt-16 rounded-2xl border border-white/10 bg-white/[0.02] p-7">
      <div className="flex items-start gap-5">
        <Image
          src="/neha-profile.avif"
          alt={profile.name}
          width={64}
          height={64}
          sizes="64px"
          className="h-16 w-16 flex-shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-rouge-soft">
            Written by
          </p>
          <h3 className="mt-1.5 font-serif text-[22px] font-normal text-ink">
            <Link href="/" className="transition-colors hover:text-rouge">
              {profile.name}
            </Link>
          </h3>
          <p className="mt-2 max-w-[60ch] text-[14px] leading-relaxed text-ink/60">
            {profile.bio}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-sans text-[11px] uppercase tracking-[0.16em] text-ink/55">
            <Link href="/" className="transition-colors hover:text-rouge">
              More about me
            </Link>
            {linkedIn && (
              <a
                href={linkedIn}
                target="_blank"
                rel="me noopener noreferrer"
                className="transition-colors hover:text-rouge"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
