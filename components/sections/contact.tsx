import type { Profile } from "@/db/schema";
import { ContactForm } from "@/components/sections/contact-form";

export function ContactSection({ profile }: { profile: Profile }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="site-field site-section"
    >
      <div className="site-container grid gap-x-16 gap-y-10 md:grid-cols-[2fr_3fr]">
        <div>
          <h2 id="contact-heading" className="site-display text-section">
            Tell me what you’re building.
          </h2>
          <p className="mt-5">
            Use the form, or write to{" "}
            <a
              href={`mailto:${profile.email}`}
              className="site-link [overflow-wrap:anywhere]"
            >
              {profile.email}
            </a>
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
