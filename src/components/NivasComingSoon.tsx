import Image from "next/image";
import { siteConfig } from "@/config/site-config";
import { ChristmasStage } from "./ChristmasStage";
import { InstagramCTA } from "./InstagramCTA";

function Logo({ decorative = false }: { decorative?: boolean }) {
  return (
    <Image
      src="/brand/nivas-logo-transparent.webp"
      width={951}
      height={697}
      alt={decorative ? "" : siteConfig.brandName}
      unoptimized
      preload
    />
  );
}

function BrandLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="lockup">
        <div className="sunrise"><Logo decorative /></div>
        <div className="wordmark"><Logo decorative /></div>
        <div className="prelude">
          <div className="thread"><i /></div>
          <p>{siteConfig.loader.label}</p>
        </div>
      </div>
    </div>
  );
}

function Sprig() {
  return (
    <svg aria-hidden="true" viewBox="0 0 82 26" fill="currentColor">
      <path d="M0 17Q46 21 81 5Q52 21 0 17M64 12Q62 6 68 2Q69 8 64 12M54 15Q50 8 55 4Q58 9 54 15M45 17Q40 15 39 9Q46 10 45 17M60 14Q67 12 73 15Q69 19 60 14M49 16Q56 16 61 23Q54 23 49 16M37 18Q43 18 46 24Q40 24 37 18" />
      <circle cx="76" cy="10.5" r="1.65" />
      <circle cx="60" cy="5.5" r="1.5" />
      <circle cx="34" cy="13.5" r="1.45" />
    </svg>
  );
}

function SaleRibbon() {
  return (
    <div className="sale">
      <div className="ribbon">
        <svg viewBox="0 0 120 171" aria-hidden="true" className="stitch">
          <path d="M5 0V162L60 142L115 162V0" />
          <path d="M9 0V156L60 138L111 156V0" strokeDasharray="1 3" />
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} transform={`rotate(${60 * i} 60 33)`}
              d="M60 33V16m-5 4 5 5 5-5m-9 6 4 4 4-4" />
          ))}
          <path d="M37 126H55L60 123L65 126H83M55 126L60 129L65 126" />
        </svg>
        <p><span>The NIVAS</span> <em>Christmas</em> <strong>Sale</strong></p>
      </div>
    </div>
  );
}

export function NivasComingSoon() {
  return (
    <ChristmasStage>
      <div className="message">
        <div className="brand"><Logo /></div>
        <h1>
          <span className="opening">We Will Be</span>{" "}
          <em className="announcement">
            <span>Live</span>{" "}<span>Soon.</span>
          </em>
        </h1>
        <p className="promise">Something beautiful is coming home.</p>
        <div className="greeting">
          <h2><Sprig />Merry Christmas<Sprig /></h2>
          <p>From our home to yours, may this festive season bring warmth, love and beautiful moments to your family.</p>
          <p className="signature">With love, <span>NIVAS by MB Furnishing.</span></p>
        </div>
        <div className="action">
          <InstagramCTA href={siteConfig.instagramUrl} />
        </div>
      </div>
      <SaleRibbon />
      <BrandLoader />
    </ChristmasStage>
  );
}
