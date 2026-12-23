import Link from "next/link";
import { withBasePath } from "@/lib/site";
import { DREAM_TITLE, DREAM_GIF, DREAM_STILL, DREAM_STILL_ALT } from "@/lib/dream-article";

export function DreamCover({ href }: { href?: string }) {
  // The animation plays just once (4 seconds). Reduced-motion visitors receive
  // the still instead, without a separate animation control in the article.
  const picture = (
    <picture className="block h-full w-full">
      <source media="(prefers-reduced-motion: no-preference)" srcSet={withBasePath(DREAM_GIF) + "?once=1"} />
      <img
        src={withBasePath(DREAM_STILL)}
        alt={DREAM_STILL_ALT}
        width={704}
        height={396}
        className={href ? "h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-[1.03]" : "h-full w-full object-cover"}
      />
    </picture>
  );
  return href ? (
    <Link href={href} aria-label={`Read ${DREAM_TITLE}`} className="absolute inset-0 block">{picture}</Link>
  ) : (
    <div className="relative mx-auto mt-12 aspect-video w-full max-w-[720px] overflow-hidden rounded-[18px] bg-[#aeb8c4]">
      {picture}
    </div>
  );
}
