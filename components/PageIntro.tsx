interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="mb-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-basil-700">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-normal text-steel-900 sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-steel-500">
        {description}
      </p>
    </section>
  );
}
