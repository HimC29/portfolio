function displayHref(href) {
  return href
    .replace(/^mailto:/, "")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");
}

function linkProps(href) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noreferrer" }
    : {};
}

export default function SocialLinks({ socials, variant = "row" }) {
  if (variant === "list") {
    return (
      <ul className="divide-y divide-stone-800">
        {socials.map((social) => (
          <li key={social.id}>
            <a
              href={social.href}
              {...linkProps(social.href)}
              className="group flex items-baseline justify-between gap-4 py-3"
            >
              <span className="text-sm text-stone-200 transition-colors group-hover:text-brass">
                {social.label}
              </span>
              <span className="truncate font-mono text-xs text-stone-500">
                {displayHref(social.href)}
              </span>
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2">
      {socials.map((social) => (
        <li key={social.id}>
          <a
            href={social.href}
            {...linkProps(social.href)}
            className="font-mono text-sm text-stone-400 transition-colors hover:text-brass"
          >
            {social.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
