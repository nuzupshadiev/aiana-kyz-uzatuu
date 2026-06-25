type InvitePhotoProps = {
  src: string;
  alt: string;
  className?: string;
};

export function InvitePhoto({ src, alt, className = "" }: InvitePhotoProps) {
  return (
    <img src={src} alt={alt} className={className} decoding="async" />
  );
}