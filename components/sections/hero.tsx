import Image from "next/image";
import type { Profile } from "@/db/schema";
import { HashLink } from "@/components/ui/hash-link";
import { homeCopy } from "@/lib/site-copy";

/** The first screen says what kind of engineer this is, and what to do next. */
export function Hero({ profile }: { profile: Profile }) {
  return (
    <section className="site-field">
      <div className="site-container pb-14 pt-10 md:pb-20 md:pt-14">
        <div className="flex items-center gap-3">
          {profile.avatarUrl && (
            <Image
              src={profile.avatarUrl}
              alt=""
              width={56}
              height={56}
              priority
              className="size-14 rounded-full bg-background object-cover"
            />
          )}
          <p className="leading-snug">
            <span className="block font-bold">{profile.name}</span>
            {profile.role}
            {profile.location && `, ${profile.location}`}
          </p>
        </div>
        <h1 className="site-display mt-6 max-w-[16ch] text-hero">
          {homeCopy.headline}
        </h1>
        <div className="mt-6 grid gap-x-10 gap-y-7 md:grid-cols-[3fr_2fr] md:items-end">
          <p className="max-w-[56ch] text-lead">{homeCopy.lead}</p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <HashLink href="/#contact" className="site-btn site-btn-solid">
              Get in touch
            </HashLink>
            <a
              href="/api/resume"
              download
              className="site-btn site-btn-outline"
            >
              Download resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
