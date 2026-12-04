type ResearchFigureProps = {
  src: string;
  alt: string;
  caption: string;
  source?: string;
};

export function ResearchFigure({
  src,
  alt,
  caption,
  source,
}: ResearchFigureProps) {
  return (
    <figure className="research-figure">
      {/* Repository-hosted figures remain external until the source assets are archived locally. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="eager" decoding="async" />
      <figcaption>
        <span>{caption}</span>
        {source ? (
          <span className="research-figure__source">Source: {source}</span>
        ) : null}
      </figcaption>
    </figure>
  );
}
