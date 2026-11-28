import { useId } from "react";

export function BrandLogo() {
  const filterId = useId();

  return (
    <a className="ct-brand-logo" href="#top">
      <svg className="ct-brand-mark" viewBox="727 -4 1511 451" aria-hidden="true" focusable="false">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            {/* Gold has more red than blue. Neutral pixels become transparent. */}
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  12 0 -12 0 0" />
          </filter>
        </defs>
        <image href="/brand/djc-projects-logo.png" width="2965" height="976" filter={`url(#${filterId})`} />
      </svg>
      <span className="ct-brand-text">
        <span className="ct-brand-name">DJC-PROJECTS DOO</span>
        <span className="ct-brand-tagline">Integrated Building Systems</span>
      </span>
    </a>
  );
}
