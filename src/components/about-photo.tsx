type AboutPhotoProps = {
  path: string;
  alt: string;
  available: boolean;
};

export function AboutPhoto({ path, alt, available }: AboutPhotoProps) {
  return (
    <figure className="about-photo">
      <div
        className="about-photo__placeholder"
        role={available ? undefined : "img"}
        aria-label={available ? undefined : `${alt}; photograph not yet added`}
      >
        <span className="about-photo__monogram">AC</span>
        <span className="about-photo__note">
          {available ? (
            "Photograph"
          ) : (
            <>
              Photograph
              <br />
              to be added
            </>
          )}
        </span>
      </div>
      <figcaption className="about-photo__caption">
        Portrait / {path.replace("/figures/", "")}
      </figcaption>
    </figure>
  );
}
