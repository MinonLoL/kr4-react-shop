const DEFAULT_SIZES = '(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw';

/**
 * Адаптивное изображение через <picture> с форматами AVIF → WebP → JPEG.
 */
export function ResponsivePicture({
  imageName,
  alt,
  pictureClassName = 'product-card__picture',
  imgClassName = 'product-card__image',
  widths = [400, 800],
  defaultWidth = 400,
  width = 400,
  height = 260,
  sizes = DEFAULT_SIZES,
  loading = 'lazy',
  fetchPriority,
}) {
  const base = `${import.meta.env.BASE_URL}images/${imageName}`;
  const buildSrcSet = (ext) => widths.map((w) => `${base}-${w}.${ext} ${w}w`).join(', ');

  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={buildSrcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={buildSrcSet('webp')} sizes={sizes} />
      <img
        className={imgClassName}
        src={`${base}-${defaultWidth}.jpg`}
        srcSet={buildSrcSet('jpg')}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
      />
    </picture>
  );
}
