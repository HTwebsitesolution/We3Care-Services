import { brand, type BrandId } from "../lib/brand";

type Props = {
  id: BrandId;
  priority?: boolean;
  sizes?: string;
  className?: string;
  crop?: string;
};

export function BrandFigure({ id, priority = false, sizes = "100vw", className, crop }: Props) {
  const image = brand[id];
  return (
    <figure className={className}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        style={crop ? { objectPosition: crop } : undefined}
      />
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}
