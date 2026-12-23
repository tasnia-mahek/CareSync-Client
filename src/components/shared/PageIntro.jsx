export function PageIntro({ eyebrow, title, description, children }) {
  return (
    <section className="bg-lilac-soft">
      <div className="site-container py-10 sm:py-14">
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
          <h1 className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-0.06em] text-ink">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
