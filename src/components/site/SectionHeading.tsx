export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  centered = false,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  centered?: boolean;
  dark?: boolean;
}) {
  return (
    <div className={`mb-10 md:mb-12 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      <div
        className={`inline-flex items-center gap-3 text-xs md:text-sm font-semibold uppercase tracking-[0.2em] ${
          dark ? "text-primary-glow" : "text-primary"
        } ${centered ? "justify-center" : ""}`}
      >
        <span
          className={`h-[1.5px] w-7 rounded-full inline-block ${
            dark ? "bg-primary-glow/70" : "bg-primary/80"
          }`}
          aria-hidden="true"
        />
        <span>{eyebrow}</span>
        {centered && (
          <span
            className={`h-[1.5px] w-7 rounded-full inline-block ${
              dark ? "bg-primary-glow/70" : "bg-primary/80"
            }`}
            aria-hidden="true"
          />
        )}
      </div>

      <h2
        className={`mt-3.5 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-medium leading-[1.14] tracking-tight ${
          dark ? "text-ink-foreground" : "text-foreground"
        }`}
      >
        {title}
        {accent && (
          <>
            {" "}
            <span className={`italic font-serif ${dark ? "text-primary-glow" : "text-primary"}`}>
              {accent}
            </span>
          </>
        )}
      </h2>

      {description && (
        <p
          className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
            dark ? "text-ink-foreground/75" : "text-muted-foreground"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}