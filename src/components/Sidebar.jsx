import SocialLinks from "./SocialLinks";

export default function Sidebar({ profile, sections, socials }) {
  return (
    <header className="border-b border-stone-800 px-6 py-10 sm:px-10 lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-10 lg:py-14 xl:px-12">
      <div>
        {profile.avatarUrl ? (
          <img
            src={profile.avatarUrl}
            alt={profile.avatarAlt ?? profile.name}
            width={80}
            height={80}
            className="h-20 w-20 rounded-full object-cover ring-1 ring-stone-700"
          />
        ) : null}

        <h1
          className={`${
            profile.avatarUrl ? "mt-6 " : ""
          }text-4xl font-semibold tracking-tight text-stone-50`}
        >
          {profile.name}
        </h1>

        <p className="mt-3 max-w-sm leading-relaxed text-stone-400">
          {profile.role}
        </p>

        <div className="mt-5 space-y-1.5 font-mono text-xs text-stone-500">
          <p>{profile.location}</p>
          <p className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-brass"
            />
            {profile.status}
          </p>
        </div>
      </div>

      <nav aria-label="Primary" className="mt-10 lg:mt-14">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:flex-nowrap lg:gap-y-2.5">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="font-mono text-sm text-stone-400 transition-colors hover:text-stone-100"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-10 lg:mt-auto lg:pt-14">
        <SocialLinks socials={socials} />
      </div>
    </header>
  );
}
