'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { formatRupees } from '@/lib/format'
import type { Product } from '@/types/product'

export default function PromoBanner({ product }: { product: Product }) {
  const [imageError, setImageError] = useState(false)

  const savingsPaise = product.regular_price_paise - product.sale_price_paise
  const percentOff = Math.round((savingsPaise / product.regular_price_paise) * 100)

  return (
    <section className="relative flex h-80 items-center overflow-hidden bg-white text-[#F4F1EA] my-24 py-8 sm:h-96">
      {!imageError && (
        <motion.div
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 8, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <picture>
            <source media="(max-width: 639px)" srcSet="/winter-banner-mobile.png" />
            <Image
              src="/winter-banner-website.png"
              alt=""
              fill
              onError={() => setImageError(true)}
              className="object-cover"
              unoptimized
            />
          </picture>
        </motion.div>
      )}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 mx-auto h-full w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="flex h-full flex-col items-center text-center"
        >
          {/* Keep the promotional copy off small screens so the call to action stays clear. */}
          {/* <div className="hidden sm:block">
            <p className="text-xs uppercase tracking-[0.2em] text-bronze">Limited time</p>
            <p className="mt-2 font-display text-3xl sm:text-4xl">
              Save {formatRupees(savingsPaise)} on Imperial Wood
            </p>
            <p className="mt-2 text-sm text-[#C9C2B4]">
              {percentOff}% off — {formatRupees(product.sale_price_paise)} instead of{' '}
              {formatRupees(product.regular_price_paise)}.
            </p>
          </div> */}

          <Link
            href={`/products/${product.slug}`}
            className="mt-auto mb-2 inline-block shrink-0 rounded-full bg-[#F4F1EA] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#0A0908] transition-all duration-300 hover:scale-105 hover:opacity-90"
          >
            Shop now
          </Link>
        </motion.div>
      </div>
    </section>
  )
}