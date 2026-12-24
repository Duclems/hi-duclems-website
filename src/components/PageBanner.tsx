const base = import.meta.env.BASE_URL

export function PageBanner() {
  return (
    <div className="page-banner">
      <picture>
        <source type="image/webp" srcSet={`${base}nav-bar.webp`} />
        <img
          className="page-banner-art"
          src={`${base}nav-bar.jpg`}
          width={1920}
          height={200}
          alt=""
          decoding="async"
        />
      </picture>
    </div>
  )
}
