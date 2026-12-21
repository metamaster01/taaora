// import { resend } from './resend'
// import { formatRupees } from './format'

// type OrderItemInput = {
//   productName: string
//   quantity: number
//   unitPricePaise: number
// }

// type ShippingAddress = {
//   line1: string
//   line2?: string
//   city: string
//   state: string
//   pincode: string
// }

// export type OrderEmailInput = {
//   orderNumber: string
//   customerName: string
//   customerEmail: string
//   customerPhone: string
//   shippingAddress: ShippingAddress
//   items: OrderItemInput[]
//   subtotalPaise: number
//   shippingPaise: number
//   totalPaise: number
//   paymentMethod: 'online' | 'cod'
// }

// function renderItemsRows(items: OrderItemInput[]) {
//   return items
//     .map(
//       (i) => `
//         <tr>
//           <td style="padding:8px 0;">${i.productName} × ${i.quantity}</td>
//           <td style="padding:8px 0; text-align:right;">${formatRupees(i.unitPricePaise * i.quantity)}</td>
//         </tr>`,
//     )
//     .join('')
// }

// function renderAddress(a: ShippingAddress) {
//   return `${a.line1}${a.line2 ? ', ' + a.line2 : ''}, ${a.city}, ${a.state} ${a.pincode}`
// }

// // Sent to the customer once an order is confirmed — from the webhook for
// // online payments, or directly from the checkout route for COD.
// export async function sendCustomerConfirmationEmail(order: OrderEmailInput) {
//   try {
//     await resend.emails.send({
//       from: process.env.RESEND_FROM_EMAIL!,
//       to: order.customerEmail,
//       subject: `Your Taaora order ${order.orderNumber} is confirmed`,
//       html: `
//         <div style="font-family: Georgia, serif; max-width:520px; margin:0 auto; color:#161310;">
//           <h1 style="font-size:22px; font-style:italic; font-weight:normal;">Thank you for your order.</h1>
//           <p>Hi ${order.customerName}, your order <strong>${order.orderNumber}</strong> is confirmed.</p>
//           <table style="width:100%; border-collapse:collapse; margin-top:16px;">
//             ${renderItemsRows(order.items)}
//             <tr>
//               <td style="padding-top:8px;">Delivery</td>
//               <td style="text-align:right; padding-top:8px;">
//                 ${order.shippingPaise === 0 ? 'Free' : formatRupees(order.shippingPaise)}
//               </td>
//             </tr>
//             <tr>
//               <td style="padding-top:8px; font-weight:bold; border-top:1px solid #E8E3DA;">Total</td>
//               <td style="text-align:right; padding-top:8px; font-weight:bold; border-top:1px solid #E8E3DA;">
//                 ${formatRupees(order.totalPaise)}
//               </td>
//             </tr>
//           </table>
//           <p style="margin-top:24px;"><strong>Shipping to:</strong><br/>${renderAddress(order.shippingAddress)}</p>
//           <p style="margin-top:16px;">
//             ${
//               order.paymentMethod === 'cod'
//                 ? 'Please keep the amount ready for cash on delivery.'
//                 : "Payment received — we're getting your order ready."
//             }
//           </p>
//           <p style="margin-top:24px; color:#6B6459; font-size:13px;">
//             Questions? Reply to this email or WhatsApp us at +91 75585 66189.
//           </p>
//           <p style="margin-top:24px; font-style:italic;">Taaora — Wear Your Presence.</p>
//         </div>
//       `,
//     })
//   } catch (err) {
//     // Never let an email failure break the order flow — just log it.
//     console.error('Failed to send customer confirmation email:', err)
//   }
// }

// // Sent to you whenever a new order comes in, from the same two trigger points.
// export async function sendAdminNotificationEmail(order: OrderEmailInput) {
//   try {
//     await resend.emails.send({
//       from: process.env.RESEND_FROM_EMAIL!,
//       to: process.env.ADMIN_EMAIL!,
//       subject: `New order ${order.orderNumber} — ${formatRupees(order.totalPaise)} (${order.paymentMethod === 'cod' ? 'COD' : 'Paid online'})`,
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width:520px; margin:0 auto; color:#161310;">
//           <h2>New order received</h2>
//           <p>
//             <strong>Order:</strong> ${order.orderNumber}<br/>
//             <strong>Payment:</strong> ${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid online'}
//           </p>
//           <table style="width:100%; border-collapse:collapse; margin-top:12px;">
//             ${renderItemsRows(order.items)}
//             <tr>
//               <td style="padding-top:8px; font-weight:bold;">Total</td>
//               <td style="text-align:right; padding-top:8px; font-weight:bold;">${formatRupees(order.totalPaise)}</td>
//             </tr>
//           </table>
//           <p style="margin-top:16px;">
//             <strong>Customer:</strong> ${order.customerName}<br/>
//             <strong>Phone:</strong> ${order.customerPhone}<br/>
//             <strong>Email:</strong> ${order.customerEmail}
//           </p>
//           <p><strong>Ship to:</strong><br/>${renderAddress(order.shippingAddress)}</p>
//         </div>
//       `,
//     })
//   } catch (err) {
//     console.error('Failed to send admin notification email:', err)
//   }
// }






// import { resend } from './resend'
// import { formatRupees } from './format'

// type OrderItemInput = {
//   productName: string
//   quantity: number
//   unitPricePaise: number
// }

// type ShippingAddress = {
//   line1: string
//   line2?: string
//   city: string
//   state: string
//   pincode: string
// }

// export type OrderEmailInput = {
//   orderNumber: string
//   customerName: string
//   customerEmail: string
//   customerPhone: string
//   shippingAddress: ShippingAddress
//   items: OrderItemInput[]
//   subtotalPaise: number
//   shippingPaise: number
//   codFeePaise?: number
//   totalPaise: number
//   paymentMethod: 'online' | 'cod'
// }

// function renderItemsRows(items: OrderItemInput[]) {
//   return items
//     .map(
//       (i) => `
//         <tr>
//           <td style="padding:8px 0;">${i.productName} × ${i.quantity}</td>
//           <td style="padding:8px 0; text-align:right;">${formatRupees(i.unitPricePaise * i.quantity)}</td>
//         </tr>`,
//     )
//     .join('')
// }

// function renderAddress(a: ShippingAddress) {
//   return `${a.line1}${a.line2 ? ', ' + a.line2 : ''}, ${a.city}, ${a.state} ${a.pincode}`
// }

// // Sent to the customer once an order is confirmed — from the webhook for
// // online payments, or directly from the checkout route for COD.
// export async function sendCustomerConfirmationEmail(order: OrderEmailInput) {
//   try {
//     await resend.emails.send({
//       from: process.env.RESEND_FROM_EMAIL!,
//       to: order.customerEmail,
//       subject: `Your Taaora order ${order.orderNumber} is confirmed`,
//       html: `
//         <div style="font-family: Georgia, serif; max-width:520px; margin:0 auto; color:#161310;">
//           <h1 style="font-size:22px; font-style:italic; font-weight:normal;">Thank you for your order.</h1>
//           <p>Hi ${order.customerName}, your order <strong>${order.orderNumber}</strong> is confirmed.</p>
//           <table style="width:100%; border-collapse:collapse; margin-top:16px;">
//             ${renderItemsRows(order.items)}
//             <tr>
//               <td style="padding-top:8px;">Delivery</td>
//               <td style="text-align:right; padding-top:8px;">
//                 ${order.shippingPaise === 0 ? 'Free' : formatRupees(order.shippingPaise)}
//               </td>
//             </tr>
//             ${
//               order.codFeePaise && order.codFeePaise > 0
//                 ? `<tr>
//                     <td style="padding-top:8px;">COD handling fee</td>
//                     <td style="text-align:right; padding-top:8px;">${formatRupees(order.codFeePaise)}</td>
//                   </tr>`
//                 : ''
//             }
//             <tr>
//               <td style="padding-top:8px; font-weight:bold; border-top:1px solid #E8E3DA;">Total</td>
//               <td style="text-align:right; padding-top:8px; font-weight:bold; border-top:1px solid #E8E3DA;">
//                 ${formatRupees(order.totalPaise)}
//               </td>
//             </tr>
//           </table>
//           <p style="margin-top:24px;"><strong>Shipping to:</strong><br/>${renderAddress(order.shippingAddress)}</p>
//           <p style="margin-top:16px;">
//             ${
//               order.paymentMethod === 'cod'
//                 ? 'Please keep the amount ready for cash on delivery.'
//                 : "Payment received — we're getting your order ready."
//             }
//           </p>
//           <p style="margin-top:24px; color:#6B6459; font-size:13px;">
//             Questions? Reply to this email or WhatsApp us at +91 75585 66189.
//           </p>
//           <p style="margin-top:24px; font-style:italic;">Taaora — Wear Your Presence.</p>
//         </div>
//       `,
//     })
//   } catch (err) {
//     // Never let an email failure break the order flow — just log it.
//     console.error('Failed to send customer confirmation email:', err)
//   }
// }

// // Sent to you whenever a new order comes in, from the same two trigger points.
// export async function sendAdminNotificationEmail(order: OrderEmailInput) {
//   try {
//     await resend.emails.send({
//       from: process.env.RESEND_FROM_EMAIL!,
//       to: process.env.ADMIN_EMAIL!,
//       subject: `New order ${order.orderNumber} — ${formatRupees(order.totalPaise)} (${order.paymentMethod === 'cod' ? 'COD' : 'Paid online'})`,
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width:520px; margin:0 auto; color:#161310;">
//           <h2>New order received</h2>
//           <p>
//             <strong>Order:</strong> ${order.orderNumber}<br/>
//             <strong>Payment:</strong> ${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid online'}
//           </p>
//           <table style="width:100%; border-collapse:collapse; margin-top:12px;">
//             ${renderItemsRows(order.items)}
//             ${
//               order.codFeePaise && order.codFeePaise > 0
//                 ? `<tr>
//                     <td style="padding-top:8px;">COD handling fee</td>
//                     <td style="text-align:right; padding-top:8px;">${formatRupees(order.codFeePaise)}</td>
//                   </tr>`
//                 : ''
//             }
//             <tr>
//               <td style="padding-top:8px; font-weight:bold;">Total</td>
//               <td style="text-align:right; padding-top:8px; font-weight:bold;">${formatRupees(order.totalPaise)}</td>
//             </tr>
//           </table>
//           <p style="margin-top:16px;">
//             <strong>Customer:</strong> ${order.customerName}<br/>
//             <strong>Phone:</strong> ${order.customerPhone}<br/>
//             <strong>Email:</strong> ${order.customerEmail}
//           </p>
//           <p><strong>Ship to:</strong><br/>${renderAddress(order.shippingAddress)}</p>
//         </div>
//       `,
//     })
//   } catch (err) {
//     console.error('Failed to send admin notification email:', err)
//   }
// }





//updated line

// import { resend } from './resend'
// import { formatRupees } from './format'

// type OrderItemInput = {
//   productName: string
//   quantity: number
//   unitPricePaise: number
// }

// type ShippingAddress = {
//   line1: string
//   line2?: string
//   city: string
//   state: string
//   pincode: string
// }

// export type OrderEmailInput = {
//   orderNumber: string
//   customerName: string
//   customerEmail: string
//   customerPhone: string
//   shippingAddress: ShippingAddress
//   items: OrderItemInput[]
//   subtotalPaise: number
//   shippingPaise: number
//   codFeePaise?: number
//   codAdvancePaise?: number
//   codDuePaise?: number
//   stockShortfall?: boolean
//   totalPaise: number
//   paymentMethod: 'online' | 'cod'
// }

// function escapeHtml(value: string) {
//   return value
//     .replace(/&/g, '&amp;')
//     .replace(/</g, '&lt;')
//     .replace(/>/g, '&gt;')
//     .replace(/"/g, '&quot;')
// }

// function renderItemsRows(items: OrderItemInput[]) {
//   return items
//     .map(
//       (i) => `
//         <tr>
//           <td style="padding:8px 0;">${i.productName} × ${i.quantity}</td>
//           <td style="padding:8px 0; text-align:right;">${formatRupees(i.unitPricePaise * i.quantity)}</td>
//         </tr>`,
//     )
//     .join('')
// }

// function renderAddress(a: ShippingAddress) {
//   return escapeHtml(`${a.line1}${a.line2 ? ', ' + a.line2 : ''}, ${a.city}, ${a.state} ${a.pincode}`)
// }

// // Sent to the customer once an order is confirmed — from the Razorpay webhook,
// // after the full payment (online) or the upfront amount (COD) is captured.
// export async function sendCustomerConfirmationEmail(order: OrderEmailInput) {
//   try {
//     await resend.emails.send({
//       from: process.env.RESEND_FROM_EMAIL!,
//       to: order.customerEmail,
//       subject: `Your Taaora order ${order.orderNumber} is confirmed`,
//       html: `
//         <div style="font-family: Georgia, serif; max-width:520px; margin:0 auto; color:#161310;">
//           <h1 style="font-size:22px; font-style:italic; font-weight:normal;">Thank you for your order.</h1>
//           <p>Hi ${escapeHtml(order.customerName)}, your order <strong>${order.orderNumber}</strong> is confirmed.</p>
//           <table style="width:100%; border-collapse:collapse; margin-top:16px;">
//             ${renderItemsRows(order.items)}
//             <tr>
//               <td style="padding-top:8px;">Delivery</td>
//               <td style="text-align:right; padding-top:8px;">
//                 ${order.shippingPaise === 0 ? 'Free' : formatRupees(order.shippingPaise)}
//               </td>
//             </tr>
//             ${
//               order.codFeePaise && order.codFeePaise > 0
//                 ? `<tr>
//                     <td style="padding-top:8px;">COD handling fee</td>
//                     <td style="text-align:right; padding-top:8px;">${formatRupees(order.codFeePaise)}</td>
//                   </tr>`
//                 : ''
//             }
//             <tr>
//               <td style="padding-top:8px; font-weight:bold; border-top:1px solid #E8E3DA;">Total</td>
//               <td style="text-align:right; padding-top:8px; font-weight:bold; border-top:1px solid #E8E3DA;">
//                 ${formatRupees(order.totalPaise)}
//               </td>
//             </tr>
//           </table>
//           <p style="margin-top:24px;"><strong>Shipping to:</strong><br/>${renderAddress(order.shippingAddress)}</p>
//           <p style="margin-top:16px;">
//             ${
//               order.paymentMethod === 'cod'
//                 ? `We've received ${formatRupees(order.codAdvancePaise ?? 0)}. Please keep <strong>${formatRupees(order.codDuePaise ?? order.totalPaise)}</strong> ready to pay on delivery.`
//                 : "Payment received — we're getting your order ready."
//             }
//           </p>
//           <p style="margin-top:24px; color:#6B6459; font-size:13px;">
//             Questions? Reply to this email or WhatsApp us at +91 75585 66189.
//           </p>
//           <p style="margin-top:24px; font-style:italic;">Taaora — Wear Your Presence.</p>
//         </div>
//       `,
//     })
//   } catch (err) {
//     // Never let an email failure break the order flow — just log it.
//     console.error('Failed to send customer confirmation email:', err)
//   }
// }

// // Sent to you whenever a new order comes in, from the same two trigger points.
// export async function sendAdminNotificationEmail(order: OrderEmailInput) {
//   try {
//     await resend.emails.send({
//       from: process.env.RESEND_FROM_EMAIL!,
//       to: process.env.ADMIN_EMAIL!,
//       subject: `${order.stockShortfall ? '[STOCK SHORTFALL] ' : ''}New order ${order.orderNumber} — ${formatRupees(order.totalPaise)} (${order.paymentMethod === 'cod' ? `COD, collect ${formatRupees(order.codDuePaise ?? order.totalPaise)}` : 'Paid online'})`,
//       html: `
//         <div style="font-family: Arial, sans-serif; max-width:520px; margin:0 auto; color:#161310;">
//           <h2>New order received</h2>
//           <p>
//             <strong>Order:</strong> ${order.orderNumber}<br/>
//             <strong>Payment:</strong> ${order.paymentMethod === 'cod' ? `Cash on Delivery: ${formatRupees(order.codAdvancePaise ?? 0)} paid upfront, <strong>collect ${formatRupees(order.codDuePaise ?? order.totalPaise)} on delivery</strong>` : 'Paid online'}
//           </p>
//           ${order.stockShortfall ? '<p style="color:#b91c1c;"><strong>Payment received but stock ran out. Refund or contact the customer. No confirmation was sent to them.</strong></p>' : ''}
//           <table style="width:100%; border-collapse:collapse; margin-top:12px;">
//             ${renderItemsRows(order.items)}
//             ${
//               order.codFeePaise && order.codFeePaise > 0
//                 ? `<tr>
//                     <td style="padding-top:8px;">COD handling fee</td>
//                     <td style="text-align:right; padding-top:8px;">${formatRupees(order.codFeePaise)}</td>
//                   </tr>`
//                 : ''
//             }
//             <tr>
//               <td style="padding-top:8px; font-weight:bold;">Total</td>
//               <td style="text-align:right; padding-top:8px; font-weight:bold;">${formatRupees(order.totalPaise)}</td>
//             </tr>
//           </table>
//           <p style="margin-top:16px;">
//             <strong>Customer:</strong> ${escapeHtml(order.customerName)}<br/>
//             <strong>Phone:</strong> ${escapeHtml(order.customerPhone)}<br/>
//             <strong>Email:</strong> ${escapeHtml(order.customerEmail)}
//           </p>
//           <p><strong>Ship to:</strong><br/>${renderAddress(order.shippingAddress)}</p>
//         </div>
//       `,
//     })
//   } catch (err) {
//     console.error('Failed to send admin notification email:', err)
//   }
// }



// updated line with proper wording and formatting



import { resend } from './resend'
import { formatRupees } from './format'

type OrderItemInput = {
  productName: string
  quantity: number
  unitPricePaise: number
}

type ShippingAddress = {
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
}

export type OrderEmailInput = {
  orderNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: ShippingAddress
  items: OrderItemInput[]
  subtotalPaise: number
  shippingPaise: number
  codFeePaise?: number
  codAdvancePaise?: number
  codDuePaise?: number
  stockShortfall?: boolean
  totalPaise: number
  paymentMethod: 'online' | 'cod'
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderAddress(a: ShippingAddress) {
  return escapeHtml(`${a.line1}${a.line2 ? ', ' + a.line2 : ''}, ${a.city}, ${a.state} ${a.pincode}`)
}

function row(label: string, value: string, style = '') {
  return `
    <tr>
      <td style="padding:6px 0; ${style}">${label}</td>
      <td style="padding:6px 0; text-align:right; white-space:nowrap; ${style}">${value}</td>
    </tr>`
}

function amounts(order: OrderEmailInput) {
  const paid = order.codAdvancePaise ?? 0
  return { paid, due: order.codDuePaise ?? order.totalPaise - paid }
}

function renderBadge(order: OrderEmailInput) {
  const isCod = order.paymentMethod === 'cod'
  return `<span style="display:inline-block; padding:5px 12px; font-family:Arial,sans-serif; font-size:11px; font-weight:bold; letter-spacing:1.5px; ${
    isCod ? 'background:#F3EBDD; color:#7A5428;' : 'background:#E7F3EA; color:#1E5631;'
  }">${isCod ? 'CASH ON DELIVERY' : 'PREPAID'}</span>`
}

// Same bill in the customer and the admin email, so both always show the same numbers.
function renderBill(order: OrderEmailInput, audience: 'customer' | 'admin') {
  const isCod = order.paymentMethod === 'cod'
  const { paid, due } = amounts(order)
  const line = 'border-top:1px solid #E8E3DA;'

  const items = order.items
    .map((i) => row(`${escapeHtml(i.productName)} × ${i.quantity}`, formatRupees(i.unitPricePaise * i.quantity)))
    .join('')

  const delivery = row('Delivery', order.shippingPaise === 0 ? 'Free' : formatRupees(order.shippingPaise))
  const fee = order.codFeePaise ? row('COD charge', `+ ${formatRupees(order.codFeePaise)}`) : ''
  const total = row('Order total', formatRupees(order.totalPaise), `font-weight:bold; ${line}`)

  const settlement = isCod
    ? (paid > 0 ? row('Already paid online', `− ${formatRupees(paid)}`, 'color:#1E5631;') : '')
    : row('Paid online', `− ${formatRupees(order.totalPaise)}`, 'color:#1E5631;')

  const finalLabel = !isCod
    ? 'Amount to pay on delivery'
    : audience === 'admin'
      ? 'Collect on delivery'
      : 'Amount to pay on delivery'

  return `
    <table role="presentation" style="width:100%; border-collapse:collapse; margin-top:16px; font-size:15px;">
      ${items}${delivery}${fee}${total}${settlement}
    </table>
    <table role="presentation" style="width:100%; border-collapse:collapse; margin-top:12px; background:${isCod ? '#F3EBDD' : '#E7F3EA'};">
      <tr>
        <td style="padding:14px; font-size:15px; font-weight:bold;">${finalLabel}</td>
        <td style="padding:14px; text-align:right; font-size:22px; font-weight:bold; white-space:nowrap;">${formatRupees(isCod ? due : 0)}</td>
      </tr>
    </table>`
}

// Sent from the Razorpay webhook, after the full payment (prepaid)
// or the upfront amount (COD) is captured.
export async function sendCustomerConfirmationEmail(order: OrderEmailInput) {
  const isCod = order.paymentMethod === 'cod'
  const { paid, due } = amounts(order)

  const message = isCod
    ? `You chose <strong>Cash on Delivery</strong>. Your order total is ${formatRupees(order.totalPaise)}${
        paid > 0 ? `, and you have already paid ${formatRupees(paid)} online` : ''
      }. Please keep <strong>${formatRupees(due)}</strong> ready to pay when your order arrives.`
    : `We've received your full payment of <strong>${formatRupees(order.totalPaise)}</strong>. There is nothing to pay on delivery.`

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: order.customerEmail,
      subject: isCod
        ? `COD order ${order.orderNumber} confirmed: ${formatRupees(due)} to pay on delivery`
        : `Prepaid order ${order.orderNumber} confirmed: payment received`,
      html: `
        <div style="font-family: Georgia, serif; max-width:520px; margin:0 auto; color:#161310;">
          ${renderBadge(order)}
          <h1 style="font-size:22px; font-style:italic; font-weight:normal; margin:16px 0 0;">${
            isCod ? 'Your Cash on Delivery order is confirmed.' : 'Your prepaid order is confirmed.'
          }</h1>
          <p style="margin-top:16px;">Hi ${escapeHtml(order.customerName)}, thank you for your order <strong>${order.orderNumber}</strong>.</p>
          <p style="line-height:1.6;">${message}</p>
          ${renderBill(order, 'customer')}
          <p style="margin-top:24px;"><strong>Shipping to:</strong><br/>${renderAddress(order.shippingAddress)}</p>
          <p style="margin-top:24px; color:#6B6459; font-size:13px;">
            Questions? Reply to this email or WhatsApp us at +91 75585 66189.
          </p>
          <p style="margin-top:24px; font-style:italic;">Taaora — Wear Your Presence.</p>
        </div>
      `,
    })
  } catch (err) {
    // Never let an email failure break the order flow — just log it.
    console.error('Failed to send customer confirmation email:', err)
  }
}

// Sent to you whenever a new paid / COD-confirmed order comes in.
export async function sendAdminNotificationEmail(order: OrderEmailInput) {
  const isCod = order.paymentMethod === 'cod'
  const { due } = amounts(order)

  try {
    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: process.env.ADMIN_EMAIL!,
      subject: `${order.stockShortfall ? '[STOCK SHORTFALL] ' : ''}New ${isCod ? 'COD' : 'PREPAID'} order ${order.orderNumber} — ${
        isCod ? `collect ${formatRupees(due)}` : `${formatRupees(order.totalPaise)} paid`
      }`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width:520px; margin:0 auto; color:#161310;">
          ${renderBadge(order)}
          <h2 style="margin:16px 0 0;">New ${isCod ? 'Cash on Delivery' : 'prepaid'} order: ${order.orderNumber}</h2>
          ${order.stockShortfall ? '<p style="color:#b91c1c;"><strong>Payment received but stock ran out. Do not ship. Refund or contact the customer. No confirmation was sent to them.</strong></p>' : ''}
          ${renderBill(order, 'admin')}
          <p style="margin-top:20px;">
            <strong>Customer:</strong> ${escapeHtml(order.customerName)}<br/>
            <strong>Phone:</strong> ${escapeHtml(order.customerPhone)}<br/>
            <strong>Email:</strong> ${escapeHtml(order.customerEmail)}
          </p>
          <p><strong>Ship to:</strong><br/>${renderAddress(order.shippingAddress)}</p>
        </div>
      `,
    })
  } catch (err) {
    console.error('Failed to send admin notification email:', err)
  }
}