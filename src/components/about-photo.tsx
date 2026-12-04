import Image from "next/image";

type AboutPhotoProps = {
  path: string;
  alt: string;
  available: boolean;
};

export function AboutPhoto({ path, alt, available }: AboutPhotoProps) {
  return (
    <figure className="about-photo">
      {available ? (
        <Image
          className="about-photo__image"
          src={path}
          alt={alt}
          width={768}
          height={1024}
          priority
        />
      ) : (
        <div
          className="about-photo__placeholder"
          role="img"
          aria-label={`${alt}; photograph not yet added`}
        >
          <span className="about-photo__monogram">AC</span>
          <span className="about-photo__note">
            Photograph
            <br />
            to be added
          </span>
        </div>
      )}
      <figcaption className="about-photo__caption">
        Portrait / {path.replace("/figures/", "")}
      </figcaption>
    </figure>
  );
}
