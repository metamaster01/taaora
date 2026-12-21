// 'use client'

// import Image from 'next/image'
// import Link from 'next/link'
// import { motion } from 'framer-motion'
// import { formatRupees } from '@/lib/format'
// import type { Product } from '@/types/product'

// export default function ProductShowcase({ product }: { product: Product }) {
//   const hasDiscount = product.regular_price_paise > product.sale_price_paise
//   const discountPercentage = hasDiscount
//     ? Math.round(((product.regular_price_paise - product.sale_price_paise) / product.regular_price_paise) * 100)
//     : 0

//   return (
//     <section id="story" className="bg-paper py-24 text-ink">
//       <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.97 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           viewport={{ once: true, margin: '-100px' }}
//           transition={{ duration: 0.8 }}
//           className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F3EE]"
//         >
//           <Image
//             src="/image-1.webp"
//             alt={product.name}
//             fill
//             className="object-cover"
//           />
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: '-100px' }}
//           transition={{ duration: 0.8, delay: 0.1 }}
//         >
//           <p className="font-display text-3xl  text-ink">{product.name}</p>
//           {product.description && (
//             <p className="mt-4 max-w-md text-muted leading-relaxed">{product.description}</p>
//           )}

//           <div className="mt-6 flex items-baseline gap-3">
//             <span className="font-display text-2xl">{formatRupees(product.sale_price_paise)}</span>
//             {hasDiscount && (
//               <>
//                 <span className="text-muted line-through">{formatRupees(product.regular_price_paise)}</span>
//                 <span className="rounded-full bg-[#9C3F24] px-3 py-1 text-xs font-semibold tracking-wide text-white">
//                   {discountPercentage}% OFF
//                 </span>
//               </>
//             )}
//           </div>

//           {hasDiscount && (
//             <div className="mt-5 max-w-md border-l-2 border-[#C66A3D] bg-[#F7EDE3] px-4 py-3">
//               <p className="text-sm font-semibold tracking-wide text-[#74351F]">Winter Sale Offer</p>
//               <p className="mt-1 text-sm leading-relaxed text-[#754D3B]">
//                 Enjoy {discountPercentage}% off for the festive season. Shop now while this offer lasts.
//               </p>
//             </div>
//           )}

//           <Link
//             href={`/products/${product.slug}`}
//             className="mt-8 inline-block border border-ink px-8 py-4 text-sm transition-colors hover:bg-ink hover:text-paper"
//           >
//             {hasDiscount ? 'Shop Now • Diwali offer' : 'View product'}
//           </Link>
//         </motion.div>
//       </div>
//     </section>
//   )
// }




//special -winter edition 

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { formatRupees } from '@/lib/format'
import type { Product } from '@/types/product'

/*
  WINTER STRIP  (/public/winter/winter-12.png)
  - Wide screens (>=1340px): one strip in each empty side gutter, left and right
    (right one mirrored). Width = the free gutter space, capped at 170px.
  - Smaller screens: the strips rotate 90deg and become a horizontal band along the
    TOP and BOTTOM of the section instead.
  Everything is absolutely positioned outside the content container, so the existing
  layout is never squeezed.
*/
const STRIP_CSS = `
  .tw-strip {
    position: absolute;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
    opacity: 0.95;
    /* soft fade where the strip is cropped, so it never ends in a hard edge */
    -webkit-mask-image: linear-gradient(to bottom, #000 88%, transparent);
    mask-image: linear-gradient(to bottom, #000 88%, transparent);
    /* default (mobile / tablet): pre-rotation box is 40px wide and as tall as the screen is wide */
    width: 40px;
    height: 100vw;
    left: 0;
    transform-origin: 0 0;
  }
  .tw-strip-top    { top: 0;    transform: translateX(100vw) rotate(90deg); }
  .tw-strip-bottom { top: 100%; transform: rotate(-90deg); }

  @media (min-width: 1340px) {
    .tw-strip {
      top: 0;
      bottom: 0;
      height: auto;
      transform: none;
      /* the free space beside the 72rem content column, minus a little breathing room */
      width: clamp(0px, calc((100% - 72rem) / 2 - 24px), 170px);
    }
    .tw-strip-top    { left: 8px;  right: auto; }
    .tw-strip-bottom { left: auto; right: 8px;  }
    .tw-strip-bottom img { transform: scaleX(-1); }
  }
`

function Strip({ position }: { position: 'top' | 'bottom' }) {
  return (
    <div aria-hidden="true" className={`tw-strip tw-strip-${position}`}>
      <Image
        src="/winter/winter-12.png"
        alt=""
        fill
        sizes="170px"
        className="object-cover object-top"
        unoptimized
      />
    </div>
  )
}

export default function ProductShowcase({ product }: { product: Product }) {
  const hasDiscount = product.regular_price_paise > product.sale_price_paise
  const discountPercentage = hasDiscount
    ? Math.round(((product.regular_price_paise - product.sale_price_paise) / product.regular_price_paise) * 100)
    : 0

  return (
    <section id="story" className="relative overflow-hidden bg-paper py-24 text-ink">
      <style>{STRIP_CSS}</style>
      {/* top/bottom on small screens, left/right on wide screens */}
      <Strip position="top" />
      <Strip position="bottom" />

      <div className="relative z-[1] mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5F3EE]"
        >
          <Image
            src="/image-1.webp"
            alt={product.name}
            fill
            className="object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="font-display text-3xl  text-ink">{product.name}</p>
          {product.description && (
            <p className="mt-4 max-w-md text-muted leading-relaxed">{product.description}</p>
          )}

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-2xl">{formatRupees(product.sale_price_paise)}</span>
            {hasDiscount && (
              <>
                <span className="text-muted line-through">{formatRupees(product.regular_price_paise)}</span>
                <span className="rounded-full bg-[#9C3F24] px-3 py-1 text-xs font-semibold tracking-wide text-white">
                  {discountPercentage}% OFF
                </span>
              </>
            )}
          </div>

          {hasDiscount && (
            <div className="mt-5 max-w-md border-l-2 border-[#C66A3D] bg-[#F7EDE3] px-4 py-3">
              <p className="text-sm font-semibold tracking-wide text-[#74351F]">Winter Sale Offer</p>
              <p className="mt-1 text-sm leading-relaxed text-[#754D3B]">
                Enjoy {discountPercentage}% off for the festive season. Shop now while this offer lasts.
              </p>
            </div>
          )}

          <Link
            href={`/products/${product.slug}`}
            className="mt-8 inline-block border border-ink px-8 py-4 text-sm transition-colors hover:bg-ink hover:text-paper"
          >
            {hasDiscount ? 'Shop Now • Winter offer' : 'View product'}
          </Link>
        </motion.div>
      </div>
    </section>
  )
}