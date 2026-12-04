type PageIntroProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <div className="max-w-2xl space-y-4">
      {eyebrow ? (
        <p className="text-sm font-medium uppercase tracking-widest text-slate-500">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h1>
      <p className="text-lg leading-8 text-slate-600">{description}</p>
    </div>
  );
}
