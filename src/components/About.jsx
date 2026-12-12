import SectionHeading from "./SectionHeading";

export default function About({ profile }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 lg:scroll-mt-20"
    >
      <SectionHeading id="about" title="About" />
      <div className="mt-5 space-y-5">
        {profile.bio.map((paragraph, index) => (
          <p
            key={index}
            className={
              index === 0
                ? "text-lg leading-8 text-stone-200"
                : "leading-8 text-stone-400"
            }
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
