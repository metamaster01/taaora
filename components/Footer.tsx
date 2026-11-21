// import Image from 'next/image'
// import Link from 'next/link'

// const shopLinks = [
//   { href: '/', label: 'Home' },
//   { href: '/products/imperial-wood', label: 'Shop Imperial Wood' },
//   { href: '/#story', label: 'About' },
// ]

// const policyLinks = [
//   { href: '/policies/privacy', label: 'Privacy Policy' },
//   { href: '/policies/terms', label: 'Terms & Conditions' },
//   { href: '/policies/refund', label: 'Refund Policy' },
//   { href: '/policies/shipping', label: 'Shipping Policy' },
// ]

// export default function Footer() {
//   return (
//     <footer className="border-t border-hair bg-paper text-ink">
//       <div className="mx-auto max-w-6xl px-6 py-16">
//         <div className="grid grid-cols-1 gap-12 sm:grid-cols-4">
//           <div className="sm:col-span-2">
//             <Image
//               src="/logo-removebg.png"
//               alt="Taaora"
//               width={160}
//               height={140}
//               className="h-24 w-28 object-contain"
//             />
//             <p className="mt-4 font-display text-lg italic">Taaora — Wear Your Presence.</p>
//             <p className="mt-4 max-w-xs text-sm text-muted">
//               {/* TODO: replace with your real business address */}
//               Nagpur, Maharashtra, India
//             </p>
//           </div>

//           <div>
//             <p className="text-xs uppercase tracking-[0.15em] text-muted">Shop</p>
//             <ul className="mt-4 space-y-3 text-sm">
//               {shopLinks.map((l) => (
//                 <li key={l.href}>
//                   <Link href={l.href} className="hover:text-bronze transition-colors">
//                     {l.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           <div>
//             <p className="text-xs uppercase tracking-[0.15em] text-muted">Contact</p>
//             <ul className="mt-4 space-y-3 text-sm">
//               <li>
//                 <a
//                   href="https://wa.me/917558566189"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="hover:text-bronze transition-colors"
//                 >
//                   WhatsApp: +91 75585 66189
//                 </a>
//               </li>
//               <li>
//                 <a href="mailto:taaoraperfumes@gmail.com" className="hover:text-bronze transition-colors">
//                   taaoraperfumes@gmail.com
//                 </a>
//               </li>

              
//             </ul>
//           </div>
//         </div>

//         <div className="mt-14 flex flex-col gap-4 border-t border-hair pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
//           <p>© {new Date().getFullYear()} <a href="https://metamaster.in" target="_blank" rel="noopener noreferrer" className="hover:text-ink transition-colors">MetaMaster</a> . All rights reserved | Taaora Wellness Private Limited</p>
//           <div className="flex flex-wrap gap-x-6 gap-y-2">
//             {policyLinks.map((l) => (
//               <Link key={l.href} href={l.href} className="hover:text-ink transition-colors">
//                 {l.label}
//               </Link>
//             ))}
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }






import Image from 'next/image'
import Link from 'next/link'

const shopLinks = [
  { href: '/', label: 'Home' },
  { href: '/products/imperial-wood', label: 'Shop Imperial Wood' },
  { href: '/track', label: 'Track Order' },
  { href: '/#story', label: 'About' },
]

const policyLinks = [
  { href: '/policies/privacy', label: 'Privacy Policy' },
  { href: '/policies/terms', label: 'Terms & Conditions' },
  { href: '/policies/refund', label: 'Refund Policy' },
  { href: '/policies/shipping', label: 'Shipping Policy' },
]

export default function Footer() {
  return (
    <footer className="border-t border-hair bg-paper text-ink">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-4">
          <div className="sm:col-span-2">
            <Image
              src="/logo-removebg.png"
              alt="Taaora"
              width={160}
              height={140}
              className="h-24 w-28 object-contain"
            />
            <p className="mt-2 font-display text-lg italic">Taaora — Wear Your Presence.</p>
            <p className="mt-2 max-w-xs text-sm text-muted">
              {/* TODO: replace with your real business address */}
              Nagpur, Maharashtra, India
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3" aria-label="Social media">
              <a href="https://www.instagram.com/taaora_perfumes?cnvx=MXA2OXI4enA4ZXA4ZA==" aria-label="Instagram" className="rounded-full p-2 text-gray-500 transition-colors hover:text-[#E4405F]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="https://www.facebook.com/share/16VacyXYhTw/" aria-label="Facebook" className="rounded-full p-2 text-gray-500 transition-colors hover:text-[#1877F2]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z" />
                </svg>
              </a>
              <a href="https://in.pinterest.com/taaoraperfumes/" aria-label="Pinterest" className="rounded-full p-2 text-gray-500 transition-colors hover:text-[#E60023]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.3 1 .5 1.8 1.5 1.8 1.8 0 3-2.3 3-5 0-2.1-1.4-3.7-4-3.7-2.9 0-4.7 2.2-4.7 4.6 0 .8.2 1.4.6 1.9.2.2.2.3.1.6l-.2.8c-.1.3-.3.4-.6.3-1.3-.5-1.9-1.9-1.9-3.5 0-2.6 2.2-5.8 6.7-5.8 3.6 0 6 2.6 6 5.4 0 3.7-2.1 6.5-5.2 6.5-1 0-2-.6-2.3-1.2l-.7 2.7c-.2 1-.8 1.9-1.2 2.6A10 10 0 1 0 12 2Z" />
                </svg>
              </a>
              <a href="https://www.youtube.com/@Taaoraofficial" aria-label="YouTube" className="rounded-full p-2 text-gray-500 transition-colors hover:text-[#FF0000]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-muted">Shop</p>
            <ul className="mt-4 space-y-3 text-sm">
              {shopLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-bronze transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.15em] text-muted">Contact</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="https://wa.me/917558566189"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bronze transition-colors"
                >
                  WhatsApp: +91 75585 66189
                </a>
              </li>
              <li>
                <a href="mailto:taaoraperfumes@gmail.com" className="hover:text-bronze transition-colors">
                  taaoraperfumes@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-hair pt-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Taaora Wellness Private Limited. All rights reserved.
            {' '}Made with care by{' '}
            <a
              href="https://www.metamaster.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bronze transition-colors"
            >
              MetaMaster
            </a>
            .
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {policyLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-ink transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}