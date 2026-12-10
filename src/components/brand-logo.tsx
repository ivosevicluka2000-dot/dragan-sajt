import { useId } from "react";

const artwork = {
  header: { src: "/brand/djc-header.jpg", height: 950, viewBox: "95 248 1420 473" },
  footer: { src: "/brand/djc-footer.jpg", height: 527, viewBox: "0 0 1600 527" },
};

export function BrandLogo({ placement }: { placement: keyof typeof artwork }) {
  const filterId = useId();
  const { src, height, viewBox } = artwork[placement];
  const isHeader = placement === "header";

  return (
    <a className={`ct-brand-logo ct-brand-logo-${placement}`} href="#top" aria-label="DJC-Projects DOO — Integrated Building Systems">
      <svg viewBox={viewBox} aria-hidden="true" focusable="false">
        {isHeader && (
          <defs>
            <filter id={filterId} colorInterpolationFilters="sRGB">
              {/* Use the gold artwork's red and blue difference to mask the black background. */}
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  12 0 -12 0 0" />
            </filter>
          </defs>
        )}
        <image href={src} width="1600" height={height} filter={isHeader ? `url(#${filterId})` : undefined} />
      </svg>
    </a>
  );
}
