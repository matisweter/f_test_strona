type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="flex max-w-2xl flex-col gap-4">
      <div className="w-fit max-w-full">
        <div className="mb-4 flex items-center gap-4">
          <span
            className="h-4 min-w-0 flex-1 rounded-[0.375rem_0_0.375rem_0] bg-gradient-to-l from-accent/60 to-accent/1"
            aria-hidden="true"
          />
          <p className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            {eyebrow}
          </p>
        </div>
        <h1 className="text-4xl text-white sm:text-5xl">{title}</h1>
      </div>
      <p className="text-base leading-normal text-white/75 sm:text-lg">{description}</p>
    </header>
  );
}