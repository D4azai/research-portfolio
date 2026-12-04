import Image from "next/image";

export function PortraitPlaceholder() {
  return (
    <div className="portrait-placeholder">
      <Image
        className="portrait-placeholder__image"
        src="/figures/aymane-portrait.jpg"
        alt="Portrait of Aymane Chellak"
        width={768}
        height={1024}
        priority
      />
    </div>
  );
}
