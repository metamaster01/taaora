// // 'use client'

// // import Link from 'next/link'
// // import Image from 'next/image'
// // import { motion } from 'framer-motion'
// // import CursorMist from './CursorMist'
// // import type { Product } from '@/types/product'

// // export default function Hero({ product }: { product: Product }) {
// //   const notes = (product.scent_profile ?? []).slice(0, 3)

// //   return (
// //     <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0A0908] text-[#F4F1EA]">
// //       <Image
// //         src="/images/product/bottle-studio.webp"
// //         alt={product.name}
// //         fill
// //         priority
// //         className="object-cover opacity-60"
// //       />
// //       <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/70 to-[#0A0908]/20" />
// //       <CursorMist />

// //       <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
// //         <motion.p
// //           initial={{ opacity: 0, y: 10 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.8 }}
// //           className="text-sm uppercase tracking-[0.2em] text-bronze"
// //         >
// //           Eau de Parfum
// //         </motion.p>

// //         <motion.h1
// //           initial={{ opacity: 0, y: 24 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.9, delay: 0.1 }}
// //           className="mt-5 max-w-2xl font-display text-5xl italic leading-tight sm:text-6xl"
// //         >
// //           Wear a fragrance that becomes your presence.
// //         </motion.h1>

// //         <motion.p
// //           initial={{ opacity: 0 }}
// //           animate={{ opacity: 1 }}
// //           transition={{ duration: 0.9, delay: 0.3 }}
// //           className="mt-6 max-w-md text-[#C9C2B4]"
// //         >
// //           {product.tagline} {product.size_ml}ml · {product.concentration_pct}% concentration.
// //         </motion.p>

// //         <motion.div
// //           initial={{ opacity: 0 }}
// //           animate={{ opacity: 1 }}
// //           transition={{ duration: 0.9, delay: 0.5 }}
// //           className="mt-8"
// //         >
// //           <Link
// //             href={`/products/${product.slug}`}
// //             className="inline-block bg-[#F4F1EA] px-8 py-4 text-sm text-[#0A0908] transition-opacity hover:opacity-90"
// //           >
// //             Shop now
// //           </Link>
// //         </motion.div>
// //       </div>

// //       {notes.length > 0 && (
// //         <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-black/20 backdrop-blur-sm">
// //           <div className="mx-auto flex max-w-6xl gap-12 px-6 py-4 text-sm text-[#C9C2B4] sm:gap-16">
// //             {notes.map((note) => (
// //               <span key={note}>{note}</span>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //     </section>
// //   )
// // }




// 'use client'

// import Link from 'next/link'
// import Image from 'next/image'
// import { motion } from 'framer-motion'
// import CursorGlow from './CursorGlow'
// import type { Product } from '@/types/product'

// export default function Hero({ product }: { product: Product }) {
//   const notes = (product.scent_profile ?? []).slice(0, 3)

//   return (
//     <section className="relative flex min-h-screen items-center overflow-hidden bg-[#0A0908] text-[#F4F1EA]">
//       <Image
//         src="/image-poster-2.png"
//         alt={product.name}
//         fill
//         priority
//         className="object-cover opacity-60"
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/70 to-[#0A0908]/20" />
//       <CursorGlow />

//       <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
//         <motion.p
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="text-sm uppercase tracking-[0.2em] text-bronze"
//         >
//           Eau de Parfum
//         </motion.p>

//         <motion.h1
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.9, delay: 0.1 }}
//           className="mt-5 max-w-2xl font-display text-5xl italic leading-tight sm:text-6xl"
//         >
//           Wear a fragrance that becomes your presence.
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.9, delay: 0.3 }}
//           className="mt-6 max-w-md text-[#C9C2B4]"
//         >
//           {product.tagline} {product.size_ml}ml · {product.concentration_pct}% concentration.
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.9, delay: 0.5 }}
//           className="mt-8"
//         >
//           <Link
//             href={`/products/${product.slug}`}
//             className="inline-block bg-[#F4F1EA] px-8 py-4 text-sm text-[#0A0908] transition-opacity hover:opacity-90"
//           >
//             Shop now
//           </Link>
//         </motion.div>
//       </div>

//       {notes.length > 0 && (
//         <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-black/20 backdrop-blur-sm">
//           <div className="mx-auto flex max-w-6xl gap-12 px-6 py-4 text-sm text-[#C9C2B4] sm:gap-16">
//             {notes.map((note) => (
//               <span key={note}>{note}</span>
//             ))}
//           </div>
//         </div>
//       )}
//     </section>
//   )
// }




// 'use client'

// import Link from 'next/link'
// import Image from 'next/image'
// import { useEffect, useRef } from 'react'
// import { motion } from 'framer-motion'
// import CursorGlow from './CursorGlow'
// import type { Product } from '@/types/product'

// export default function Hero({ product }: { product: Product }) {
//   const videoRef = useRef<HTMLVideoElement>(null)
//   const notes = (product.scent_profile ?? []).slice(0, 3)

//   const stripItems = notes.map((label, i) => ({
//     label,
//     image:
//       i === 0
//         ? '/hero-image-1.jpg'
//         : i === notes.length - 1
//           ? '/image-2.webp'
//           : null,
//   }))

//   useEffect(() => {
//     const video = videoRef.current
//     if (!video) return
//     // Don't autoplay for people who've asked for reduced motion — the poster
//     // frame (a still from the bottle shoot) stands in as a static hero instead.
//     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
//       video.pause()
//       return
//     }
//     video.play().catch(() => {
//       // Autoplay can be blocked by the browser — the poster frame covers this case.
//     })
//   }, [])

//   return (
//     <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#0A0908] text-[#F4F1EA]">
//       <video
//         ref={videoRef}
//         muted
//         loop
//         playsInline
//         poster="/image-poster-2.png"
//         className="absolute inset-0 h-full w-full object-cover"
//       >
//         <source src="/hero-video.mp4" type="video/mp4" />
//       </video>
//       <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/65 to-[#0A0908]/25" />
//       <CursorGlow />

//       <div className="relative z-10 flex flex-1 items-center">
//         <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 pt-24 lg:grid-cols-[1.5fr_1fr] lg:items-start lg:pt-0">
//           <motion.h1
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.9 }}
//             className="max-w-2xl font-display text-5xl font-medium leading-[1.1] sm:text-6xl lg:text-7xl"
//           >
//             Wear a fragrance that becomes your presence.
//           </motion.h1>

//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.9, delay: 0.2 }}
//             className="max-w-xs lg:pt-3"
//           >
//             {product.tagline && (
//               <div className="flex items-start gap-3">
//                 <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
//                 <p className="font-display text-2xl italic leading-snug sm:text-3xl">
//                   {product.tagline}
//                 </p>
//               </div>
//             )}
//             <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-[#C9C2B4]">{product.description}</p>
//             <Link
//               href={`/products/${product.slug}`}
//               className="mt-6 inline-block rounded-full bg-[#F4F1EA] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#0A0908] transition-all duration-300 hover:scale-105 hover:opacity-90"
//             >
//               Shop now
//             </Link>
//           </motion.div>
//         </div>
//       </div>

//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 0.8 }}
//         className="relative z-10 hidden justify-center pb-4 lg:flex"
//         aria-hidden="true"
//       >
//         <div className="flex flex-col items-center gap-2">
//           <span className="h-10 w-px bg-white/20" />
//           <motion.span
//             animate={{ opacity: [0.3, 1, 0.3] }}
//             transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
//             className="h-1.5 w-1.5 rounded-full bg-bronze"
//           />
//         </div>
//       </motion.div>

//       {stripItems.length > 0 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.9, delay: 0.4 }}
//           className="relative z-10 mt-auto px-6 pb-10 sm:pb-14"
//         >
//           <div className="mx-auto flex max-w-6xl items-end">
//             {stripItems.map((item, i) => (
//               <div key={item.label} className="contents">
//                 <div className="flex items-end gap-3">
//                   {item.image && (
//                     <div className="h-24 w-20 overflow-hidden rounded-xl sm:h-28 sm:w-24">
//                       <Image
//                         src={item.image}
//                         alt=""
//                         width={96}
//                         height={112}
//                         className="h-full w-full object-cover"
//                       />
//                     </div>
//                   )}
//                   <span className="pb-2 font-display text-base sm:text-lg">{item.label}</span>
//                 </div>
//                 {i < stripItems.length - 1 && (
//                   <span className="mx-4 mb-3 h-px flex-1 self-center bg-white/30 sm:mb-4" />
//                 )}
//               </div>
//             ))}
//           </div>
//         </motion.div>
//       )}
//     </section>
//   )
// }





// 'use client'

// import Link from 'next/link'
// import Image from 'next/image'
// import { useEffect, useRef } from 'react'
// import { motion } from 'framer-motion'
// // import CursorGlow from './CursorGlow'
// // import SplashCursor from './SplashCursor'
// import type { Product } from '@/types/product'

// export default function Hero({ product }: { product: Product }) {
//   const videoRef = useRef<HTMLVideoElement>(null)
//   const notes = (product.scent_profile ?? []).slice(0, 3)

//   const stripItems = notes.map((label, i) => ({
//     label,
//     image:
//       i === 0
//         ? '/hero-image-3.jpeg'
//         : i === notes.length - 1
//           ? '/image-2.webp'
//           : null,
//   }))

//   useEffect(() => {
//     const video = videoRef.current
//     if (!video) return
//     // Don't autoplay for people who've asked for reduced motion — the poster
//     // frame (a still from the bottle shoot) stands in as a static hero instead.
//     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
//       video.pause()
//       return
//     }
//     video.play().catch(() => {
//       // Autoplay can be blocked by the browser — the poster frame covers this case.
//     })
//   }, [])

//   return (
//     <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#0A0908] text-[#F4F1EA]">
//       <video
//         ref={videoRef}
//         muted
//         loop
//         playsInline
//         poster="/image-poster-2.png"
//         className="absolute inset-0 h-full w-full object-cover"
//       >
//         <source src="/hero-video-2.mp4" type="video/mp4" />
//       </video>
//       <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/65 to-[#0A0908]/25" />
//       {/* <CursorGlow /> */}
//       {/* <SplashCursor /> */}    
//       {/* <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden [&_canvas]:!absolute [&_canvas]:!inset-0 [&_canvas]:!h-full [&_canvas]:!w-full [&_canvas]:!max-w-full [&_canvas]:!max-h-full [&_canvas]:!pointer-events-none">
//         <SplashCursor
//           DENSITY_DISSIPATION={3.5}
//           VELOCITY_DISSIPATION={2}
//           PRESSURE={0.1}
//           CURL={3}
//           SPLAT_RADIUS={0.2}
//           SPLAT_FORCE={6000}
//           COLOR_UPDATE_SPEED={10}
//           SHADING
//           RAINBOW_MODE={false}
//           COLOR="#D4AF37"
//         />
//       </div> */}

//       <div className="relative z-10 flex flex-1 items-center">
//         <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-14 px-6 pt-24 lg:grid-cols-[1.75fr_1fr] lg:items-start lg:pt-0">
//           <motion.h1
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.9 }}
//             className="max-w-2xl font-display text-[2.5rem] font-medium leading-[1.08] tracking-tight sm:text-3xl lg:text-7xl"
//           >
//             <span className="block sm:inline">Wear a fragrance</span>{" "}
//             <span className="block sm:inline">that becomes your</span>{" "}
//             <span className="block sm:inline">presence.</span>
//           </motion.h1>

//           {/* Desktop-only tagline/description/CTA column — untouched from before */}
//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.9, delay: 0.2 }}
//             className="hidden max-w-xs lg:block lg:pt-3"
//           >
//             {/* {product.tagline && (
//               <div className="flex items-start gap-3">
//                 <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
//                 <p className="font-display text-2xl  leading-snug sm:text-3xl">
//                   {product.tagline}
//                 </p>
//               </div>
//             )} */}
//             <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
//               Special Winter offer
//             </p>
//             <p className="mt-3 font-display text-2xl leading-snug text-[#F4F1EA]">
//               Make Imperial Wood your signature.
//             </p>
//             <p className="mt-3 text-sm leading-relaxed text-[#C9C2B4]">
//               Get 40% off a bold, lasting fragrance. Now <strong>₹899</strong>, down from <s>₹1,499</s>.
//             </p>
//             <Link
//               href={`/products/${product.slug}`}
//               className="mt-6 inline-block rounded-full bg-[#F4F1EA] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#0A0908] transition-all duration-300 hover:scale-105 hover:opacity-90"
//             >
//               Discover Imperial Wood
//             </Link>
//           </motion.div>
//         </div>
//       </div>

//       {/* Mobile-only compact corner block — small, tucked bottom-left, replaces the
//           desktop column above. Desktop layout above is completely unaffected. */}
//       <motion.div
//         initial={{ opacity: 0, y: 12 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.9, delay: 0.3 }}
//         className="relative z-10 mt-auto px-6 pb-24 lg:hidden"
//       >
//         <div className="max-w-[340px]">
//           {/* {product.tagline && (
//             <div className="flex items-start gap-2">
//               <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bronze" />
//               <p className="font-display text-xl  leading-snug">{product.tagline}</p>
//             </div>
//           )} */}
//           <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
//             Special Diwali offer
//           </p>
//           <p className="mt-2 text-[14px] leading-relaxed text-[#C9C2B4]">
//             Get 40% off Imperial Wood.<br />
//             Now <strong>₹899</strong> instead of <s>₹1,499</s>.<br />
//             Bold, lasting fragrance.
//           </p>
//           <Link
//             href={`/products/${product.slug}`}
//             className="mt-4 inline-block rounded-full bg-[#F4F1EA] px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.15em] text-[#0A0908] transition-all duration-300 hover:scale-105 hover:opacity-90"
//           >
//             Shop now
//           </Link>
//         </div>
//       </motion.div>

//       {/* <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 0.8 }}
//         className="relative z-10 hidden justify-center pb-4 lg:flex"
//         aria-hidden="true"
//       >
//         <div className="flex flex-col items-center gap-2">
//           <span className="h-10 w-px bg-white/20" />
//           <motion.span
//             animate={{ opacity: [0.3, 1, 0.3] }}
//             transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
//             className="h-1.5 w-1.5 rounded-full bg-bronze"
//           />
//         </div>
//       </motion.div> */}

//       {/* Notes strip — desktop only (hidden below lg), and the connecting line is
//           now bottom-aligned with a fixed offset so it runs through the text's
//           vertical center instead of floating above it. */}
//       {/* {stripItems.length > 0 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.9, delay: 0.4 }}
//           className="relative z-10 mt-auto hidden px-6 pb-10 sm:pb-14 lg:block"
//         >
//           <div className="mx-auto flex max-w-6xl items-end">
//             {stripItems.map((item, i) => {
//               const isLast = i === stripItems.length - 1
//               return (
//                 <div key={item.label} className="contents">
//                   <div className={`flex items-end gap-3 ${isLast ? 'flex-row-reverse' : ''}`}>
//                     {item.image && (
//                       <div className="h-24 w-20 overflow-hidden rounded-xl sm:h-28 sm:w-24">
//                         <Image
//                           src={item.image}
//                           alt=""
//                           width={96}
//                           height={112}
//                           className="h-full w-full object-cover"
//                         />
//                       </div>
//                     )}
//                     <span className="pb-2 font-display text-base sm:text-lg">{item.label}</span>
//                   </div>
//                   {i < stripItems.length - 1 && (
//                     <span className="mx-4 mb-4 h-px flex-1 bg-white/30" />
//                   )}
//                 </div>
//               )
//             })}
//           </div>
//         </motion.div>
//       )} */}
//     </section>
//   )
// }





//special edition  - winter updte
// 'use client'

// import Link from 'next/link'
// import Image from 'next/image'
// import { useEffect, useRef } from 'react'
// import { motion, useReducedMotion } from 'framer-motion'
// // import CursorGlow from './CursorGlow'
// // import SplashCursor from './SplashCursor'
// import type { Product } from '@/types/product'

// /*
//   WINTER DECOR
//   Assets live in /public/winter:
//     winter-6.png  snow ledge with icicles  -> hangs from the bottom edge of the nav
//     winter-7.png  hanging ornament         -> swings from the snow ledge, top-right
//     winter-8.png  snow dots                -> two parallax falling-snow layers (whole hero)
//     winter-9.png  christmas tree           -> bottom-left, desktop only

//   If the icicles don't line up with the bottom of your nav, tweak ONLY these two
//   values (distance from the top of the hero to the bottom of the nav bar):
// */
// const NAV_OFFSET = 'top-[48px] lg:top-[107px]'

// export default function Hero({ product }: { product: Product }) {
//   const videoRef = useRef<HTMLVideoElement>(null)
//   const reduceMotion = useReducedMotion()
//   const notes = (product.scent_profile ?? []).slice(0, 3)

//   const stripItems = notes.map((label, i) => ({
//     label,
//     image:
//       i === 0
//         ? '/hero-image-3.jpeg'
//         : i === notes.length - 1
//           ? '/image-2.webp'
//           : null,
//   }))

//   useEffect(() => {
//     const video = videoRef.current
//     if (!video) return
//     // Don't autoplay for people who've asked for reduced motion — the poster
//     // frame (a still from the bottle shoot) stands in as a static hero instead.
//     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
//       video.pause()
//       return
//     }
//     video.play().catch(() => {
//       // Autoplay can be blocked by the browser — the poster frame covers this case.
//     })
//   }, [])

//   return (
//     <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#0A0908] text-[#F4F1EA]">
//       {/* Falling-snow keyframes + layers (scoped with a tw- prefix) */}
//       <style>{`
//         .tw-snow {
//           position: absolute;
//           inset: 0;
//           z-index: 1;
//           pointer-events: none;
//           background-image: url('/winter/winter-8.png');
//           background-repeat: repeat;
//           background-size: var(--w) auto;
//           opacity: 0.55;
//           animation: tw-fall var(--dur) linear infinite;
//           --w: 1400px;
//           --dur: 48s;
//           --tile: calc(var(--w) * 0.45466); /* tile height = width * 1113/2448 -> seamless loop */
//           /* fade the snow out toward the bottom so the text / button area stays clean */
//           -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 35%, transparent 80%);
//           mask-image: linear-gradient(to bottom, #000 0%, #000 35%, transparent 80%);
//         }
//         @media (max-width: 1023px) {
//           .tw-snow { --w: 800px; --dur: 40s; }
//         }
//         @keyframes tw-fall {
//           from { background-position-y: 0; }
//           to   { background-position-y: var(--tile); }
//         }
//         @media (prefers-reduced-motion: reduce) {
//           .tw-snow { animation: none; }
//         }
//       `}</style>

//       <video
//         ref={videoRef}
//         muted
//         loop
//         playsInline
//         poster="/image-poster-2.png"
//         className="absolute inset-0 h-full w-full object-cover"
//       >
//         <source src="/hero-video-2.mp4" type="video/mp4" />
//       </video>
//       <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/65 to-[#0A0908]/25" />

//       {/* ❄ Falling snow — single, slow, sparse layer that fades out toward the bottom */}
//       <div aria-hidden="true" className="tw-snow" />

//       {/* ❄ Snow ledge + icicles, hanging from the bottom of the nav.
//           Three copies (middle one mirrored) side by side so it spans any screen width
//           without stretching the artwork, and the seams stay symmetrical. */}
//       <div
//         aria-hidden="true"
//         className={`pointer-events-none absolute inset-x-0 ${NAV_OFFSET} z-[2] flex justify-center overflow-hidden`}
//       >
//         {[false, true, false].map((flip, i) => (
//           <Image
//             key={i}
//             src="/winter/winter-6.png"
//             alt=""
//             width={4062}
//             height={550}
//             sizes="(max-width: 1024px) 480px, 1000px"
//             className={`h-[clamp(64px,6.8vw,130px)] w-auto max-w-none flex-none ${flip ? '-scale-x-100' : ''}`}
//           />
//         ))}
//       </div>

//       {/* 🎄 Hanging ornament — strung from the snow ledge, top-right, gently swinging */}
//       <motion.div
//         aria-hidden="true"
//         initial={{ opacity: 0, y: -30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1.1, delay: 0.5 }}
//         className={`pointer-events-none absolute right-3 ${NAV_OFFSET} z-[3] w-[clamp(88px,10vw,190px)] sm:right-[5%]`}
//       >
//         <motion.div
//           style={{ transformOrigin: '50% 0%' }}
//           animate={reduceMotion ? undefined : { rotate: [-3.5, 3.5] }}
//           transition={{ duration: 4.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
//         >
//           <Image
//             src="/winter/winter-7.png"
//             alt=""
//             width={1317}
//             height={1975}
//             sizes="(max-width: 1024px) 100px, 190px"
//             className="h-auto w-full drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
//           />
//         </motion.div>
//       </motion.div>

//       {/* 🎄 Christmas tree — bottom-left, DESKTOP ONLY (on mobile it would collide with the offer block) */}
//       <motion.div
//         aria-hidden="true"
//         initial={{ opacity: 0, y: 40 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.7 }}
//         className="pointer-events-none absolute bottom-0 left-[3%] z-[2] hidden lg:block"
//       >
//         {/* warm gold glow behind the tree, matches the brand accent */}
//         <div className="absolute -inset-x-16 -inset-y-10 bg-[radial-gradient(closest-side,rgba(212,175,55,0.20),transparent)]" />
//         <Image
//           src="/winter/winter-9.png"
//           alt=""
//           width={564}
//           height={1057}
//           sizes="200px"
//           className="relative h-[clamp(170px,27vh,300px)] w-auto drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
//         />
//       </motion.div>

//       {/* ❄ winter-11 — bottom-right, faded so it never fights the text/button. Desktop only. */}
//       <motion.div
//         aria-hidden="true"
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1, delay: 0.9 }}
//         className="pointer-events-none absolute bottom-0 right-[3%] z-[2] hidden w-[clamp(120px,14vw,260px)] lg:block"
//       >
//         <Image
//           src="/winter/winter-1.png"
//           alt=""
//           width={600}
//           height={600}
//           sizes="260px"
//           className="h-auto w-full"
//         />
//       </motion.div>

//       {/* <CursorGlow /> */}
//       {/* <SplashCursor /> */}    
//       {/* <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden [&_canvas]:!absolute [&_canvas]:!inset-0 [&_canvas]:!h-full [&_canvas]:!w-full [&_canvas]:!max-w-full [&_canvas]:!max-h-full [&_canvas]:!pointer-events-none">
//         <SplashCursor
//           DENSITY_DISSIPATION={3.5}
//           VELOCITY_DISSIPATION={2}
//           PRESSURE={0.1}
//           CURL={3}
//           SPLAT_RADIUS={0.2}
//           SPLAT_FORCE={6000}
//           COLOR_UPDATE_SPEED={10}
//           SHADING
//           RAINBOW_MODE={false}
//           COLOR="#D4AF37"
//         />
//       </div> */}

//       <div className="relative z-10 flex flex-1 items-center">
//         <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-14 px-6 pt-24 lg:grid-cols-[1.75fr_1fr] lg:items-start lg:pt-0">
//           <motion.h1
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.9 }}
//             className="max-w-2xl font-display text-[2.5rem] font-medium leading-[1.08] tracking-tight sm:text-3xl lg:text-7xl"
//           >
//             <span className="block sm:inline">Wear a fragrance</span>{" "}
//             <span className="block sm:inline">that becomes your</span>{" "}
//             <span className="block sm:inline">presence.</span>
//           </motion.h1>

//           {/* Desktop-only tagline/description/CTA column — untouched from before */}
//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.9, delay: 0.2 }}
//             className="hidden max-w-xs lg:block lg:pt-3"
//           >
//             {/* {product.tagline && (
//               <div className="flex items-start gap-3">
//                 <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
//                 <p className="font-display text-2xl  leading-snug sm:text-3xl">
//                   {product.tagline}
//                 </p>
//               </div>
//             )} */}
//             <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
//               Special Winter offer
//             </p>
//             <p className="mt-3 font-display text-2xl leading-snug text-[#F4F1EA]">
//               Make Imperial Wood your signature.
//             </p>
//             <p className="mt-3 text-sm leading-relaxed text-[#C9C2B4]">
//               Get 40% off a bold, lasting fragrance. Now <strong>₹899</strong>, down from <s>₹1,499</s>.
//             </p>
//             <Link
//               href={`/products/${product.slug}`}
//               className="mt-6 inline-block rounded-full bg-[#F4F1EA] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#0A0908] transition-all duration-300 hover:scale-105 hover:opacity-90"
//             >
//               Discover Imperial Wood
//             </Link>
//           </motion.div>
//         </div>
//       </div>

//       {/* Mobile-only compact corner block — small, tucked bottom-left, replaces the
//           desktop column above. Desktop layout above is completely unaffected. */}
//       <motion.div
//         initial={{ opacity: 0, y: 12 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.9, delay: 0.3 }}
//         className="relative z-10 mt-auto px-6 pb-24 lg:hidden"
//       >
//         <div className="max-w-[340px]">
//           {/* {product.tagline && (
//             <div className="flex items-start gap-2">
//               <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bronze" />
//               <p className="font-display text-xl  leading-snug">{product.tagline}</p>
//             </div>
//           )} */}
//           <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
//             Special Winter offer
//           </p>
//           <p className="mt-2 text-[14px] leading-relaxed text-[#C9C2B4]">
//             Get 40% off Imperial Wood.<br />
//             Now <strong>₹899</strong> instead of <s>₹1,499</s>.<br />
//             Bold, lasting fragrance.
//           </p>
//           <Link
//             href={`/products/${product.slug}`}
//             className="mt-4 inline-block rounded-full bg-[#F4F1EA] px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.15em] text-[#0A0908] transition-all duration-300 hover:scale-105 hover:opacity-90"
//           >
//             Shop now
//           </Link>
//         </div>
//       </motion.div>

//       {/* <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1, delay: 0.8 }}
//         className="relative z-10 hidden justify-center pb-4 lg:flex"
//         aria-hidden="true"
//       >
//         <div className="flex flex-col items-center gap-2">
//           <span className="h-10 w-px bg-white/20" />
//           <motion.span
//             animate={{ opacity: [0.3, 1, 0.3] }}
//             transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
//             className="h-1.5 w-1.5 rounded-full bg-bronze"
//           />
//         </div>
//       </motion.div> */}

//       {/* Notes strip — desktop only (hidden below lg), and the connecting line is
//           now bottom-aligned with a fixed offset so it runs through the text's
//           vertical center instead of floating above it. */}
//       {/* {stripItems.length > 0 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.9, delay: 0.4 }}
//           className="relative z-10 mt-auto hidden px-6 pb-10 sm:pb-14 lg:block"
//         >
//           <div className="mx-auto flex max-w-6xl items-end">
//             {stripItems.map((item, i) => {
//               const isLast = i === stripItems.length - 1
//               return (
//                 <div key={item.label} className="contents">
//                   <div className={`flex items-end gap-3 ${isLast ? 'flex-row-reverse' : ''}`}>
//                     {item.image && (
//                       <div className="h-24 w-20 overflow-hidden rounded-xl sm:h-28 sm:w-24">
//                         <Image
//                           src={item.image}
//                           alt=""
//                           width={96}
//                           height={112}
//                           className="h-full w-full object-cover"
//                         />
//                       </div>
//                     )}
//                     <span className="pb-2 font-display text-base sm:text-lg">{item.label}</span>
//                   </div>
//                   {i < stripItems.length - 1 && (
//                     <span className="mx-4 mb-4 h-px flex-1 bg-white/30" />
//                   )}
//                 </div>
//               )
//             })}
//           </div>
//         </motion.div>
//       )} */}
//     </section>
//   )
// }



//edition -2 : improve mobile view 

'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
// import CursorGlow from './CursorGlow'
// import SplashCursor from './SplashCursor'
import type { Product } from '@/types/product'

/*
  WINTER DECOR
  Assets live in /public/winter:
    winter-6.png  snow ledge with icicles  -> hangs from the bottom edge of the nav
    winter-7.png  hanging ornament         -> swings from the snow ledge, top-right
    winter-8.png  snow dots                -> two parallax falling-snow layers (whole hero)
    winter-9.png  christmas tree           -> bottom-left on desktop, bottom-right on mobile

  If the icicles don't line up with the bottom of your nav, tweak ONLY these two
  values (distance from the top of the hero to the bottom of the nav bar):
*/
const NAV_OFFSET = 'top-[90px] lg:top-[107px]'

export default function Hero({ product }: { product: Product }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const reduceMotion = useReducedMotion()
  const notes = (product.scent_profile ?? []).slice(0, 3)

  const stripItems = notes.map((label, i) => ({
    label,
    image:
      i === 0
        ? '/hero-image-3.jpeg'
        : i === notes.length - 1
          ? '/image-2.webp'
          : null,
  }))

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // Don't autoplay for people who've asked for reduced motion — the poster
    // frame (a still from the bottle shoot) stands in as a static hero instead.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      return
    }
    video.play().catch(() => {
      // Autoplay can be blocked by the browser — the poster frame covers this case.
    })
  }, [])

  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-[#0A0908] text-[#F4F1EA]">
      {/* Falling-snow keyframes + layers (scoped with a tw- prefix) */}
      <style>{`
        .tw-snow {
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background-image: url('/winter/winter-8.png');
          background-repeat: repeat;
          background-size: var(--w) auto;
          opacity: 0.55;
          animation: tw-fall var(--dur) linear infinite;
          --w: 1400px;
          --dur: 48s;
          --tile: calc(var(--w) * 0.45466); /* tile height = width * 1113/2448 -> seamless loop */
          /* fade the snow out toward the bottom so the text / button area stays clean */
          -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 35%, transparent 80%);
          mask-image: linear-gradient(to bottom, #000 0%, #000 35%, transparent 80%);
        }
        @media (max-width: 1023px) {
          .tw-snow { --w: 800px; --dur: 40s; }
        }
        @keyframes tw-fall {
          from { background-position-y: 0; }
          to   { background-position-y: var(--tile); }
        }
        @media (prefers-reduced-motion: reduce) {
          .tw-snow { animation: none; }
        }
      `}</style>

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        poster="/image-poster-2.png"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/hero-video-2.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/90 via-[#0A0908]/50 to-[#0A0908]/15" />

      {/* ❄ Falling snow — single, slow, sparse layer that fades out toward the bottom */}
      <div aria-hidden="true" className="tw-snow" />

      {/* ❄ Snow ledge + icicles, hanging from the bottom of the nav.
          Three copies (middle one mirrored) side by side so it spans any screen width
          without stretching the artwork, and the seams stay symmetrical. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 ${NAV_OFFSET} z-[2] flex justify-center overflow-hidden`}
      >
        {[false, true, false].map((flip, i) => (
          <Image
            key={i}
            src="/winter/winter-6.png"
            alt=""
            width={4062}
            height={550}
            sizes="(max-width: 1024px) 480px, 1000px"
            className={`h-[clamp(48px,4vw,82px)] w-auto max-w-none flex-none opacity-70 ${flip ? '-scale-x-100' : ''}`}
            unoptimized
          />
        ))}
      </div>

      {/* 🎄 Hanging ornament — strung from the snow ledge, top-right, gently swinging */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.5 }}
        className={`pointer-events-none absolute right-3 ${NAV_OFFSET} z-[3] w-[clamp(104px,10vw,190px)] sm:right-[5%]`}
      >
        <motion.div
          style={{ transformOrigin: '50% 0%' }}
          animate={reduceMotion ? undefined : { rotate: [-3.5, 3.5] }}
          transition={{ duration: 4.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        >
          <Image
            src="/winter/winter-7.png"
            alt=""
            width={1317}
            height={1975}
            sizes="(max-width: 1024px) 110px, 190px"
            className="h-auto w-full drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
            unoptimized
          />
        </motion.div>
      </motion.div>

      {/* 🎄 Christmas tree — bottom-left on desktop; on mobile a smaller one sits bottom-right,
          clear of the offer text on the left */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="pointer-events-none absolute bottom-0 right-4 z-[2] sm:right-[5%] lg:left-[3%] lg:right-auto"
      >
        {/* warm gold glow behind the tree, matches the brand accent */}
        <div className="absolute -inset-x-10 -inset-y-6 bg-[radial-gradient(closest-side,rgba(212,175,55,0.20),transparent)] lg:-inset-x-16 lg:-inset-y-10" />
        <Image
          src="/winter/winter-9.png"
          alt=""
          width={564}
          height={1057}
          sizes="200px"
          className="relative h-[clamp(120px,19vh,150px)] w-auto opacity-90 drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] lg:h-[clamp(170px,27vh,300px)] lg:opacity-100"
          unoptimized
        />
      </motion.div>

      {/* ❄ winter-11 — bottom-right, faded so it never fights the text/button. Desktop only. */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="pointer-events-none absolute bottom-0 right-[3%] z-[2] hidden w-[clamp(120px,14vw,260px)] lg:block"
      >
        <Image
          src="/winter/winter-1.png"
          alt=""
          width={600}
          height={600}
          sizes="260px"
          className="h-auto w-full"
          unoptimized
        />
      </motion.div>

      {/* <CursorGlow /> */}
      {/* <SplashCursor /> */}    
      {/* <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden [&_canvas]:!absolute [&_canvas]:!inset-0 [&_canvas]:!h-full [&_canvas]:!w-full [&_canvas]:!max-w-full [&_canvas]:!max-h-full [&_canvas]:!pointer-events-none">
        <SplashCursor
          DENSITY_DISSIPATION={3.5}
          VELOCITY_DISSIPATION={2}
          PRESSURE={0.1}
          CURL={3}
          SPLAT_RADIUS={0.2}
          SPLAT_FORCE={6000}
          COLOR_UPDATE_SPEED={10}
          SHADING
          RAINBOW_MODE={false}
          COLOR="#D4AF37"
        />
      </div> */}

      <div className="relative z-10 flex flex-1 items-center">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-14 px-6 pt-24 lg:grid-cols-[1.75fr_1fr] lg:items-start lg:pt-0">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-2xl font-display text-[2.5rem] font-medium leading-[1.08] tracking-tight sm:text-3xl lg:text-7xl"
          >
            {/* <span className="block sm:inline">Wear a fragrance</span>{" "}
            <span className="block sm:inline">that becomes your</span>{" "}
            <span className="block sm:inline">presence.</span> */}


            <span className="block sm:inline">The perfect Gift</span>{" "}{" "}
            <span className="block sm:inline">One scent.</span>{" "}{" "}{" "}
            <span className="block sm:inline">Endless compliments.</span>


          </motion.h1>

          {/* Desktop-only tagline/description/CTA column — untouched from before */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="hidden max-w-xs lg:block lg:pt-3"
          >
            {/* {product.tagline && (
              <div className="flex items-start gap-3">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                <p className="font-display text-2xl  leading-snug sm:text-3xl">
                  {product.tagline}
                </p>
              </div>
            )} */}
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
              Special Winter offer
            </p>
            <p className="mt-3 font-display text-2xl leading-snug text-[#F4F1EA]">
              Celebrate the season in signature scent.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#C9C2B4]">
              Discover Taaora's festive collection of bold, long-lasting fragrances, perfect for gifting yourself and the ones you love at 40% off - Now <strong>₹899</strong>, down from <s>₹1,499</s>.
            </p>
            <Link
              href={`/products/${product.slug}`}
              className="mt-6 inline-block rounded-full bg-[#F4F1EA] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#0A0908] transition-all duration-300 hover:scale-105 hover:opacity-90"
            >
              Discover Imperial Wood
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Mobile-only compact corner block — small, tucked bottom-left, replaces the
          desktop column above. Desktop layout above is completely unaffected. */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3 }}
        className="relative z-10 mt-auto px-6 pb-24 lg:hidden"
      >
        <div className="max-w-[340px]">
          {/* {product.tagline && (
            <div className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bronze" />
              <p className="font-display text-xl  leading-snug">{product.tagline}</p>
            </div>
          )} */}
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
            Special Winter offer
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-[#C9C2B4]">
            Get 40% off Imperial Wood.<br />
            Now <strong>₹899</strong> instead of <s>₹1,499</s>.<br />
            Bold, lasting fragrance.
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="mt-4 inline-block rounded-full bg-[#F4F1EA] px-6 py-2.5 text-[10px] font-medium uppercase tracking-[0.15em] text-[#0A0908] transition-all duration-300 hover:scale-105 hover:opacity-90"
          >
            Shop now
          </Link>
        </div>
      </motion.div>

      {/* <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="relative z-10 hidden justify-center pb-4 lg:flex"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="h-10 w-px bg-white/20" />
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-bronze"
          />
        </div>
      </motion.div> */}

      {/* Notes strip — desktop only (hidden below lg), and the connecting line is
          now bottom-aligned with a fixed offset so it runs through the text's
          vertical center instead of floating above it. */}
      {/* {stripItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="relative z-10 mt-auto hidden px-6 pb-10 sm:pb-14 lg:block"
        >
          <div className="mx-auto flex max-w-6xl items-end">
            {stripItems.map((item, i) => {
              const isLast = i === stripItems.length - 1
              return (
                <div key={item.label} className="contents">
                  <div className={`flex items-end gap-3 ${isLast ? 'flex-row-reverse' : ''}`}>
                    {item.image && (
                      <div className="h-24 w-20 overflow-hidden rounded-xl sm:h-28 sm:w-24">
                        <Image
                          src={item.image}
                          alt=""
                          width={96}
                          height={112}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <span className="pb-2 font-display text-base sm:text-lg">{item.label}</span>
                  </div>
                  {i < stripItems.length - 1 && (
                    <span className="mx-4 mb-4 h-px flex-1 bg-white/30" />
                  )}
                </div>
              )
            })}
          </div>
        </motion.div>
      )} */}
    </section>
  )
}