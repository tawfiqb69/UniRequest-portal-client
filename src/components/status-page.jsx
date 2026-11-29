// Shared layout for the 404 page and the error page
export default function StatusPage({ code, title, description, children }) {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:py-28">
      <svg
        viewBox="0 0 200 160"
        fill="none"
        aria-hidden="true"
        className="h-40 w-auto"
      >
        {/* Back sheet */}
        <rect
          x="46"
          y="22"
          width="92"
          height="116"
          rx="10"
          transform="rotate(-8 92 80)"
          className="fill-muted stroke-border"
          strokeWidth="2"
        />
        {/* Front sheet */}
        <rect
          x="62"
          y="16"
          width="92"
          height="116"
          rx="10"
          className="fill-card stroke-border"
          strokeWidth="2"
        />
        <rect x="78" y="38" width="44" height="6" rx="3" className="fill-muted-foreground/30" />
        <rect x="78" y="54" width="60" height="6" rx="3" className="fill-muted-foreground/20" />
        <rect x="78" y="70" width="52" height="6" rx="3" className="fill-muted-foreground/20" />
        {/* Question mark badge */}
        <circle cx="140" cy="114" r="24" className="fill-primary" />
        <text
          x="140"
          y="124"
          textAnchor="middle"
          fontSize="28"
          fontWeight="700"
          className="fill-primary-foreground"
        >
          ?
        </text>
      </svg>

      {code && (
        <p className="mt-6 text-sm font-semibold text-primary">{code}</p>
      )}
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">{description}</p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </main>
  );
}