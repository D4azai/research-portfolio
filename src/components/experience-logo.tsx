import Image from "next/image";

type ExperienceLogoProps = {
  src?: string;
};

export function ExperienceLogo({ src }: ExperienceLogoProps) {
  if (!src) return null;

  return (
    <span className="experience-logo" aria-hidden="true">
      <Image
        src={src}
        alt=""
        fill
        sizes="84px"
        className="experience-logo__image"
      />
    </span>
  );
}
