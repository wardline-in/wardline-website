import aboutLarge from "@/assets/photography/about-1440.webp.asset.json";
import aboutSmall from "@/assets/photography/about-720.webp.asset.json";
import solutionsLarge from "@/assets/photography/solutions-1440.webp.asset.json";
import solutionsSmall from "@/assets/photography/solutions-720.webp.asset.json";

const photos = {
  about: {
    small: aboutSmall.url,
    large: aboutLarge.url,
    alt: "Bright hospital corridor with clean architectural lines and glass-fronted rooms",
    credit: "Enrique Silva",
    source: "https://www.pexels.com/photo/a-corridor-of-a-hospital-5203594/",
  },
  solutions: {
    small: solutionsSmall.url,
    large: solutionsLarge.url,
    alt: "Doctors and clinical colleagues discussing their work in a hospital corridor",
    credit: "RDNE Stock project",
    source: "https://www.pexels.com/photo/medical-practitioners-having-a-discussion-6129646/",
  },
};

export function HeroPhoto({ page }: { page: keyof typeof photos }) {
  const photo = photos[page];

  return (
    <figure className="animate-rise-in mx-auto w-full max-w-xl lg:justify-self-end">
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <img
          src={photo.small}
          srcSet={`${photo.small} 720w, ${photo.large} 1440w`}
          sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, (min-width: 640px) 576px, calc(100vw - 48px)"
          width={1440}
          height={960}
          alt={photo.alt}
          fetchPriority="high"
          decoding="async"
          className="aspect-[5/4] w-full object-cover"
        />
      </div>
      <figcaption className="mt-3 text-right text-xs text-muted-foreground">
        Photo: {photo.credit} /{" "}
        <a
          href={photo.source}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-sm underline decoration-border underline-offset-4 hover:text-primary-dark focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          aria-label={`View photo by ${photo.credit} on Pexels (opens in a new tab)`}
        >
          Pexels
        </a>
      </figcaption>
    </figure>
  );
}
