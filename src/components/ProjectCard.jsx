export default function ProjectCard({ project }) {
  return (
    <article className="py-8 first:pt-0 last:pb-0">
      {project.image ? (
        <img
          src={project.image}
          alt={project.imageAlt ?? ""}
          loading="lazy"
          className="mb-6 aspect-[16/9] w-full rounded-lg border border-stone-800 object-cover object-top"
        />
      ) : null}

      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-medium text-stone-100">{project.title}</h3>
        {project.language ? (
          <span className="font-mono text-xs text-stone-500">
            {project.language}
          </span>
        ) : null}
      </div>

      <p className="mt-3 max-w-prose leading-relaxed text-stone-400">
        {project.description}
      </p>

      {project.tags?.length ? (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-stone-700 px-2.5 py-1 font-mono text-xs text-stone-400"
            >
              {tag}
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} source code on GitHub`}
            className="text-stone-300 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
          >
            Source code
          </a>
        ) : null}
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} live demo`}
            className="text-stone-300 underline decoration-stone-600 underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
          >
            Live demo
          </a>
        ) : null}
      </div>
    </article>
  );
}
