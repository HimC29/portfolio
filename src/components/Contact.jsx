import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

export default function Contact({ profile, socials }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-stone-800 pt-12 lg:scroll-mt-20"
    >
      <SectionHeading id="contact" title="Contact" />
      <p className="mt-5 leading-relaxed text-stone-400">
        The fastest way to reach me is by email.
      </p>
      {profile.email ? (
        <p className="mt-4">
          <a
            href={`mailto:${profile.email}`}
            className="text-lg text-stone-100 underline decoration-brass decoration-1 underline-offset-4 transition-colors hover:text-brass"
          >
            {profile.email}
          </a>
        </p>
      ) : null}
      <div className="mt-8">
        <SocialLinks socials={socials} variant="list" />
      </div>
    </section>
  );
}
