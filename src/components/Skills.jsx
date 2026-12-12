import SectionHeading from "./SectionHeading";

export default function Skills({ skillGroups }) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-16 border-t border-stone-800 pt-12 lg:scroll-mt-20"
    >
      <SectionHeading id="skills" title="Skills" />
      <dl className="mt-8 divide-y divide-stone-800">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="grid gap-2 py-5 first:pt-0 last:pb-0 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-6"
          >
            <dt className="font-mono text-sm text-stone-500">{group.label}</dt>
            <dd className="leading-relaxed text-stone-300">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
