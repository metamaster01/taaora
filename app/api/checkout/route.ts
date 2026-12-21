// import { NextRequest, NextResponse } from 'next/server'
// import { supabaseAdmin } from '@/lib/supabase'
// import { razorpay } from '@/lib/razorpay'

// const PRODUCT_SLUG = 'imperial-wood'

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json()
//     const { name, email, phone, address, quantity = 1 } = body

//     if (
//       !name || !email || !phone ||
//       !address?.line1 || !address?.city || !address?.state || !address?.pincode
//     ) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
//     }
//     if (quantity < 1 || quantity > 5) {
//       return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 })
//     }

//     // 1. Fetch current product price + stock — never trust a price sent from the client
//     const { data: product, error: productError } = await supabaseAdmin
//       .from('products')
//       .select('id, sale_price_paise, stock_count, is_active, name')
//       .eq('slug', PRODUCT_SLUG)
//       .single()

//     if (productError || !product || !product.is_active) {
//       return NextResponse.json({ error: 'Product unavailable' }, { status: 404 })
//     }

//     // Soft check only — the real, race-safe guarantee happens in the webhook via decrement_stock()
//     if (product.stock_count < quantity) {
//       return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//     }

//     const subtotalPaise = product.sale_price_paise * quantity
//     const shippingPaise = 0 // set this if/when you charge shipping
//     const totalPaise = subtotalPaise + shippingPaise

//     // 2. Human-friendly order number (TAAORA-000123)
//     const { data: orderNumber } = await supabaseAdmin.rpc('generate_order_number')

//     // 3. Create the Razorpay order — its id is what the frontend checkout widget needs
//     const razorpayOrder = await razorpay.orders.create({
//       amount: totalPaise,
//       currency: 'INR',
//       receipt: orderNumber as string,
//       notes: { order_number: orderNumber as string },
//     })

//     // 4. Insert our order as 'pending' — ONLY the webhook flips this to 'paid'
//     const { data: order, error: orderError } = await supabaseAdmin
//       .from('orders')
//       .insert({
//         order_number: orderNumber,
//         customer_name: name,
//         customer_email: email,
//         customer_phone: phone,
//         shipping_address: address,
//         subtotal_paise: subtotalPaise,
//         shipping_paise: shippingPaise,
//         total_paise: totalPaise,
//         razorpay_order_id: razorpayOrder.id,
//         payment_status: 'pending',
//         order_status: 'pending',
//       })
//       .select('id')
//       .single()

//     if (orderError || !order) {
//       console.error('Order insert failed:', orderError)
//       return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//     }

//     // 5. Snapshot the line item (name/price at time of purchase)
//     await supabaseAdmin.from('order_items').insert({
//       order_id: order.id,
//       product_id: product.id,
//       product_name: product.name,
//       unit_price_paise: product.sale_price_paise,
//       quantity,
//       line_total_paise: subtotalPaise,
//     })

//     // 6. Everything the frontend needs to open Razorpay Checkout
//     return NextResponse.json({
//       razorpayOrderId: razorpayOrder.id,
//       amount: totalPaise,
//       currency: 'INR',
//       keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
//       orderNumber,
//     })
//   } catch (err) {
//     console.error('Checkout error:', err)
//     return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
//   }
// }






// import { NextRequest, NextResponse } from 'next/server'
// import { supabaseAdmin } from '@/lib/supabase'
// import { razorpay } from '@/lib/razorpay'
// import { sendCustomerConfirmationEmail, sendAdminNotificationEmail } from '@/lib/notifications'

// const PRODUCT_SLUG = 'imperial-wood'

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json()
//     const { name, email, phone, address, quantity = 1, paymentMethod } = body

//     if (
//       !name || !email || !phone ||
//       !address?.line1 || !address?.city || !address?.state || !address?.pincode
//     ) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
//     }
//     // if (quantity < 1 || quantity > 5) {
//     //   return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 })
//     // }
//     if (paymentMethod !== 'online' && paymentMethod !== 'cod') {
//       return NextResponse.json({ error: 'Invalid payment method' }, { status: 400 })
//     }

//     const { data: product, error: productError } = await supabaseAdmin
//       .from('products')
//       .select('id, sale_price_paise, stock_count, is_active, name')
//       .eq('slug', PRODUCT_SLUG)
//       .single()

//     if (productError || !product || !product.is_active) {
//       return NextResponse.json({ error: 'Product unavailable' }, { status: 404 })
//     }

//     if (product.stock_count < quantity) {
//       return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//     }

//     const subtotalPaise = product.sale_price_paise * quantity
//     const shippingPaise = 0
//     const totalPaise = subtotalPaise + shippingPaise

//     const { data: orderNumber } = await supabaseAdmin.rpc('generate_order_number')

//     // ---------------------------------------------------------------------
//     // COD: there is no Razorpay order and no webhook will ever fire for this
//     // order, so this route is the ONLY place stock can be decremented. It
//     // must happen atomically, before the order is inserted, so we never
//     // oversell — if two people COD-order the last bottle at once, only one
//     // succeeds here.
//     // ---------------------------------------------------------------------
//     if (paymentMethod === 'cod') {
//       const { data: decremented } = await supabaseAdmin.rpc('decrement_stock', {
//         p_product_id: product.id,
//         p_quantity: quantity,
//       })
//       if (!decremented) {
//         return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//       }

//       const { data: order, error: orderError } = await supabaseAdmin
//         .from('orders')
//         .insert({
//           order_number: orderNumber,
//           customer_name: name,
//           customer_email: email,
//           customer_phone: phone,
//           shipping_address: address,
//           subtotal_paise: subtotalPaise,
//           shipping_paise: shippingPaise,
//           total_paise: totalPaise,
//           payment_method: 'cod',
//           payment_status: 'pending', // cash is collected at delivery
//           order_status: 'confirmed', // no online payment gate to wait on
//         })
//         .select('id')
//         .single()

//       if (orderError || !order) {
//         console.error('COD order insert failed:', orderError)
//         return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//       }

//       await supabaseAdmin.from('order_items').insert({
//         order_id: order.id,
//         product_id: product.id,
//         product_name: product.name,
//         unit_price_paise: product.sale_price_paise,
//         quantity,
//         line_total_paise: subtotalPaise,
//       })

//       const emailInput = {
//         orderNumber: orderNumber as string,
//         customerName: name,
//         customerEmail: email,
//         customerPhone: phone,
//         shippingAddress: address,
//         items: [{ productName: product.name, quantity, unitPricePaise: product.sale_price_paise }],
//         subtotalPaise,
//         shippingPaise,
//         totalPaise,
//         paymentMethod: 'cod' as const,
//       }
//       await Promise.all([
//         sendCustomerConfirmationEmail(emailInput),
//         sendAdminNotificationEmail(emailInput),
//       ])

//       return NextResponse.json({ method: 'cod', orderNumber })
//     }

//     // ---------------------------------------------------------------------
//     // Online payment: unchanged from before — create the Razorpay order,
//     // insert as 'pending', and let the webhook confirm + decrement stock.
//     // ---------------------------------------------------------------------
//     const razorpayOrder = await razorpay.orders.create({
//       amount: totalPaise,
//       currency: 'INR',
//       receipt: orderNumber as string,
//       notes: { order_number: orderNumber as string },
//     })

//     const { data: order, error: orderError } = await supabaseAdmin
//       .from('orders')
//       .insert({
//         order_number: orderNumber,
//         customer_name: name,
//         customer_email: email,
//         customer_phone: phone,
//         shipping_address: address,
//         subtotal_paise: subtotalPaise,
//         shipping_paise: shippingPaise,
//         total_paise: totalPaise,
//         razorpay_order_id: razorpayOrder.id,
//         payment_method: 'online',
//         payment_status: 'pending',
//         order_status: 'pending',
//       })
//       .select('id')
//       .single()

//     if (orderError || !order) {
//       console.error('Order insert failed:', orderError)
//       return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//     }

//     await supabaseAdmin.from('order_items').insert({
//       order_id: order.id,
//       product_id: product.id,
//       product_name: product.name,
//       unit_price_paise: product.sale_price_paise,
//       quantity,
//       line_total_paise: subtotalPaise,
//     })

//     return NextResponse.json({
//       razorpayOrderId: razorpayOrder.id,
//       amount: totalPaise,
//       currency: 'INR',
//       keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
//       orderNumber,
//     })
//   } catch (err) {
//     console.error('Checkout error:', err)
//     return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
//   }
// }






// import { NextRequest, NextResponse } from 'next/server'
// import { supabaseAdmin } from '@/lib/supabase'
// import { razorpay } from '@/lib/razorpay'
// import { sendCustomerConfirmationEmail, sendAdminNotificationEmail } from '@/lib/notifications'

// const PRODUCT_SLUG = 'imperial-wood'

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json()
//     const { name, email, phone, address, quantity = 1, paymentMethod } = body

//     if (
//       !name || !email || !phone ||
//       !address?.line1 || !address?.city || !address?.state || !address?.pincode
//     ) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
//     }
//     if (quantity < 1 || quantity > 5) {
//       return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 })
//     }
//     if (paymentMethod !== 'online' && paymentMethod !== 'cod') {
//       return NextResponse.json({ error: 'Invalid payment method' }, { status: 400 })
//     }

//     const { data: product, error: productError } = await supabaseAdmin
//       .from('products')
//       .select('id, sale_price_paise, stock_count, is_active, name')
//       .eq('slug', PRODUCT_SLUG)
//       .single()

//     if (productError || !product || !product.is_active) {
//       return NextResponse.json({ error: 'Product unavailable' }, { status: 404 })
//     }

//     if (product.stock_count < quantity) {
//       return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//     }

//     const subtotalPaise = product.sale_price_paise * quantity
//     const shippingPaise = 0
//     const totalPaise = subtotalPaise + shippingPaise

//     const { data: orderNumber } = await supabaseAdmin.rpc('generate_order_number')

//     // ---------------------------------------------------------------------
//     // COD: there is no Razorpay order and no webhook will ever fire for this
//     // order, so this route is the ONLY place stock can be decremented. It
//     // must happen atomically, before the order is inserted, so we never
//     // oversell — if two people COD-order the last bottle at once, only one
//     // succeeds here.
//     // ---------------------------------------------------------------------
//     if (paymentMethod === 'cod') {
//       const { data: decremented } = await supabaseAdmin.rpc('decrement_stock', {
//         p_product_id: product.id,
//         p_quantity: quantity,
//       })
//       if (!decremented) {
//         return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//       }

//       const { data: order, error: orderError } = await supabaseAdmin
//         .from('orders')
//         .insert({
//           order_number: orderNumber,
//           customer_name: name,
//           customer_email: email,
//           customer_phone: phone,
//           shipping_address: address,
//           subtotal_paise: subtotalPaise,
//           shipping_paise: shippingPaise,
//           total_paise: totalPaise,
//           payment_method: 'cod',
//           payment_status: 'pending', // cash is collected at delivery
//           order_status: 'confirmed', // no online payment gate to wait on
//         })
//         .select('id')
//         .single()

//       if (orderError || !order) {
//         console.error('COD order insert failed:', orderError)
//         return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//       }

//       await supabaseAdmin.from('order_items').insert({
//         order_id: order.id,
//         product_id: product.id,
//         product_name: product.name,
//         unit_price_paise: product.sale_price_paise,
//         quantity,
//         line_total_paise: subtotalPaise,
//       })

//       const emailInput = {
//         orderNumber: orderNumber as string,
//         customerName: name,
//         customerEmail: email,
//         customerPhone: phone,
//         shippingAddress: address,
//         items: [{ productName: product.name, quantity, unitPricePaise: product.sale_price_paise }],
//         subtotalPaise,
//         shippingPaise,
//         totalPaise,
//         paymentMethod: 'cod' as const,
//       }
//       await Promise.all([
//         sendCustomerConfirmationEmail(emailInput),
//         sendAdminNotificationEmail(emailInput),
//       ])

//       return NextResponse.json({ method: 'cod', orderNumber })
//     }

//     // ---------------------------------------------------------------------
//     // Online payment: unchanged from before — create the Razorpay order,
//     // insert as 'pending', and let the webhook confirm + decrement stock.
//     // ---------------------------------------------------------------------
//     const razorpayOrder = await razorpay.orders.create({
//       amount: totalPaise,
//       currency: 'INR',
//       receipt: orderNumber as string,
//       notes: { order_number: orderNumber as string },
//     })

//     const { data: order, error: orderError } = await supabaseAdmin
//       .from('orders')
//       .insert({
//         order_number: orderNumber,
//         customer_name: name,
//         customer_email: email,
//         customer_phone: phone,
//         shipping_address: address,
//         subtotal_paise: subtotalPaise,
//         shipping_paise: shippingPaise,
//         total_paise: totalPaise,
//         razorpay_order_id: razorpayOrder.id,
//         payment_method: 'online',
//         payment_status: 'pending',
//         order_status: 'pending',
//       })
//       .select('id')
//       .single()

//     if (orderError || !order) {
//       console.error('Order insert failed:', orderError)
//       return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//     }

//     await supabaseAdmin.from('order_items').insert({
//       order_id: order.id,
//       product_id: product.id,
//       product_name: product.name,
//       unit_price_paise: product.sale_price_paise,
//       quantity,
//       line_total_paise: subtotalPaise,
//     })

//     return NextResponse.json({
//       razorpayOrderId: razorpayOrder.id,
//       amount: totalPaise,
//       currency: 'INR',
//       keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
//       orderNumber,
//     })
//   } catch (err) {
//     console.error('Checkout error:', err)
//     return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
//   }
// }






// import { NextRequest, NextResponse } from 'next/server'
// import { supabaseAdmin } from '@/lib/supabase'
// import { razorpay } from '@/lib/razorpay'
// import { sendCustomerConfirmationEmail, sendAdminNotificationEmail } from '@/lib/notifications'
// import { COD_ENABLED } from '@/lib/config'

// const PRODUCT_SLUG = 'imperial-wood'

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json()
//     const { name, email, phone, address, quantity = 1, paymentMethod } = body

//     if (
//       !name || !email || !phone ||
//       !address?.line1 || !address?.city || !address?.state || !address?.pincode
//     ) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
//     }
//     if (quantity < 1 || quantity > 5) {
//       return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 })
//     }
//     if (paymentMethod !== 'online' && paymentMethod !== 'cod') {
//       return NextResponse.json({ error: 'Invalid payment method' }, { status: 400 })
//     }
//     if (paymentMethod === 'cod' && !COD_ENABLED) {
//       // Blocks this even if someone bypasses the UI and calls the API directly.
//       return NextResponse.json({ error: 'Cash on Delivery is currently unavailable' }, { status: 400 })
//     }

//     const { data: product, error: productError } = await supabaseAdmin
//       .from('products')
//       .select('id, sale_price_paise, stock_count, is_active, name')
//       .eq('slug', PRODUCT_SLUG)
//       .single()

//     if (productError || !product || !product.is_active) {
//       return NextResponse.json({ error: 'Product unavailable' }, { status: 404 })
//     }

//     if (product.stock_count < quantity) {
//       return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//     }

//     const subtotalPaise = product.sale_price_paise * quantity
//     const shippingPaise = 0
//     const totalPaise = subtotalPaise + shippingPaise

//     const { data: orderNumber } = await supabaseAdmin.rpc('generate_order_number')

//     // ---------------------------------------------------------------------
//     // COD: there is no Razorpay order and no webhook will ever fire for this
//     // order, so this route is the ONLY place stock can be decremented. It
//     // must happen atomically, before the order is inserted, so we never
//     // oversell — if two people COD-order the last bottle at once, only one
//     // succeeds here.
//     // ---------------------------------------------------------------------
//     if (paymentMethod === 'cod') {
//       const { data: decremented } = await supabaseAdmin.rpc('decrement_stock', {
//         p_product_id: product.id,
//         p_quantity: quantity,
//       })
//       if (!decremented) {
//         return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//       }

//       const { data: order, error: orderError } = await supabaseAdmin
//         .from('orders')
//         .insert({
//           order_number: orderNumber,
//           customer_name: name,
//           customer_email: email,
//           customer_phone: phone,
//           shipping_address: address,
//           subtotal_paise: subtotalPaise,
//           shipping_paise: shippingPaise,
//           total_paise: totalPaise,
//           payment_method: 'cod',
//           payment_status: 'pending', // cash is collected at delivery
//           order_status: 'confirmed', // no online payment gate to wait on
//         })
//         .select('id')
//         .single()

//       if (orderError || !order) {
//         console.error('COD order insert failed:', orderError)
//         return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//       }

//       await supabaseAdmin.from('order_items').insert({
//         order_id: order.id,
//         product_id: product.id,
//         product_name: product.name,
//         unit_price_paise: product.sale_price_paise,
//         quantity,
//         line_total_paise: subtotalPaise,
//       })

//       const emailInput = {
//         orderNumber: orderNumber as string,
//         customerName: name,
//         customerEmail: email,
//         customerPhone: phone,
//         shippingAddress: address,
//         items: [{ productName: product.name, quantity, unitPricePaise: product.sale_price_paise }],
//         subtotalPaise,
//         shippingPaise,
//         totalPaise,
//         paymentMethod: 'cod' as const,
//       }
//       await Promise.all([
//         sendCustomerConfirmationEmail(emailInput),
//         sendAdminNotificationEmail(emailInput),
//       ])

//       return NextResponse.json({ method: 'cod', orderNumber })
//     }

//     // ---------------------------------------------------------------------
//     // Online payment: unchanged from before — create the Razorpay order,
//     // insert as 'pending', and let the webhook confirm + decrement stock.
//     // ---------------------------------------------------------------------
//     const razorpayOrder = await razorpay.orders.create({
//       amount: totalPaise,
//       currency: 'INR',
//       receipt: orderNumber as string,
//       notes: { order_number: orderNumber as string },
//     })

//     const { data: order, error: orderError } = await supabaseAdmin
//       .from('orders')
//       .insert({
//         order_number: orderNumber,
//         customer_name: name,
//         customer_email: email,
//         customer_phone: phone,
//         shipping_address: address,
//         subtotal_paise: subtotalPaise,
//         shipping_paise: shippingPaise,
//         total_paise: totalPaise,
//         razorpay_order_id: razorpayOrder.id,
//         payment_method: 'online',
//         payment_status: 'pending',
//         order_status: 'pending',
//       })
//       .select('id')
//       .single()

//     if (orderError || !order) {
//       console.error('Order insert failed:', orderError)
//       return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//     }

//     await supabaseAdmin.from('order_items').insert({
//       order_id: order.id,
//       product_id: product.id,
//       product_name: product.name,
//       unit_price_paise: product.sale_price_paise,
//       quantity,
//       line_total_paise: subtotalPaise,
//     })

//     return NextResponse.json({
//       razorpayOrderId: razorpayOrder.id,
//       amount: totalPaise,
//       currency: 'INR',
//       keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
//       orderNumber,
//     })
//   } catch (err) {
//     console.error('Checkout error:', err)
//     return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
//   }
// }






// import { NextRequest, NextResponse } from 'next/server'
// import { supabaseAdmin } from '@/lib/supabase'
// import { razorpay } from '@/lib/razorpay'
// import { formatRupees } from '@/lib/format'
// import { sendCustomerConfirmationEmail, sendAdminNotificationEmail } from '@/lib/notifications'
// import { sendWhatsAppConfirmation } from '@/lib/whatsapp'
// import { COD_ENABLED, COD_HANDLING_FEE_PAISE } from '@/lib/config'

// const PRODUCT_SLUG = 'imperial-wood'

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json()
//     const { name, email, phone, address, quantity = 1, paymentMethod } = body

//     if (
//       !name || !email || !phone ||
//       !address?.line1 || !address?.city || !address?.state || !address?.pincode
//     ) {
//       return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
//     }
//     if (quantity < 1 || quantity > 5) {
//       return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 })
//     }
//     if (paymentMethod !== 'online' && paymentMethod !== 'cod') {
//       return NextResponse.json({ error: 'Invalid payment method' }, { status: 400 })
//     }
//     if (paymentMethod === 'cod' && !COD_ENABLED) {
//       return NextResponse.json({ error: 'Cash on Delivery is currently unavailable' }, { status: 400 })
//     }

//     const { data: product, error: productError } = await supabaseAdmin
//       .from('products')
//       .select('id, sale_price_paise, stock_count, is_active, name')
//       .eq('slug', PRODUCT_SLUG)
//       .single()

//     if (productError || !product || !product.is_active) {
//       return NextResponse.json({ error: 'Product unavailable' }, { status: 404 })
//     }

//     if (product.stock_count < quantity) {
//       return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//     }

//     const subtotalPaise = product.sale_price_paise * quantity
//     const shippingPaise = 0
//     const totalPaise = subtotalPaise + shippingPaise

//     const { data: orderNumber } = await supabaseAdmin.rpc('generate_order_number')

//     // ---------------------------------------------------------------------
//     // COD: same atomic stock decrement as before, plus the ₹50 handling fee
//     // added on top of the base total. The fee is COD-only — totalPaise for
//     // the online branch below is never touched by it.
//     // ---------------------------------------------------------------------
//     if (paymentMethod === 'cod') {
//       const { data: decremented } = await supabaseAdmin.rpc('decrement_stock', {
//         p_product_id: product.id,
//         p_quantity: quantity,
//       })
//       if (!decremented) {
//         return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
//       }

//       const codFeePaise = COD_HANDLING_FEE_PAISE
//       const codTotalPaise = totalPaise + codFeePaise

//       const { data: order, error: orderError } = await supabaseAdmin
//         .from('orders')
//         .insert({
//           order_number: orderNumber,
//           customer_name: name,
//           customer_email: email,
//           customer_phone: phone,
//           shipping_address: address,
//           subtotal_paise: subtotalPaise,
//           shipping_paise: shippingPaise,
//           cod_fee_paise: codFeePaise,
//           total_paise: codTotalPaise,
//           payment_method: 'cod',
//           payment_status: 'pending', // cash is collected at delivery
//           order_status: 'confirmed', // no online payment gate to wait on
//         })
//         .select('id')
//         .single()

//       if (orderError || !order) {
//         console.error('COD order insert failed:', orderError)
//         return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//       }

//       await supabaseAdmin.from('order_items').insert({
//         order_id: order.id,
//         product_id: product.id,
//         product_name: product.name,
//         unit_price_paise: product.sale_price_paise,
//         quantity,
//         line_total_paise: subtotalPaise,
//       })

//       const emailInput = {
//         orderNumber: orderNumber as string,
//         customerName: name,
//         customerEmail: email,
//         customerPhone: phone,
//         shippingAddress: address,
//         items: [{ productName: product.name, quantity, unitPricePaise: product.sale_price_paise }],
//         subtotalPaise,
//         shippingPaise,
//         codFeePaise,
//         totalPaise: codTotalPaise,
//         paymentMethod: 'cod' as const,
//       }
//       await Promise.all([
//         sendCustomerConfirmationEmail(emailInput),
//         sendAdminNotificationEmail(emailInput),
//         sendWhatsAppConfirmation({
//           customerName: name,
//           customerPhone: phone,
//           orderNumber: orderNumber as string,
//           items: [{ productName: product.name, quantity }],
//           totalFormatted: formatRupees(codTotalPaise),
//           shippingAddress: address,
//         }),
//       ])

//       return NextResponse.json({ method: 'cod', orderNumber, totalPaise: codTotalPaise })
//     }

//     // ---------------------------------------------------------------------
//     // Online payment: unchanged — no COD fee applies here.
//     // ---------------------------------------------------------------------
//     const razorpayOrder = await razorpay.orders.create({
//       amount: totalPaise,
//       currency: 'INR',
//       receipt: orderNumber as string,
//       notes: { order_number: orderNumber as string },
//     })

//     const { data: order, error: orderError } = await supabaseAdmin
//       .from('orders')
//       .insert({
//         order_number: orderNumber,
//         customer_name: name,
//         customer_email: email,
//         customer_phone: phone,
//         shipping_address: address,
//         subtotal_paise: subtotalPaise,
//         shipping_paise: shippingPaise,
//         cod_fee_paise: 0,
//         total_paise: totalPaise,
//         razorpay_order_id: razorpayOrder.id,
//         payment_method: 'online',
//         payment_status: 'pending',
//         order_status: 'pending',
//       })
//       .select('id')
//       .single()

//     if (orderError || !order) {
//       console.error('Order insert failed:', orderError)
//       return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
//     }

//     await supabaseAdmin.from('order_items').insert({
//       order_id: order.id,
//       product_id: product.id,
//       product_name: product.name,
//       unit_price_paise: product.sale_price_paise,
//       quantity,
//       line_total_paise: subtotalPaise,
//     })

//     return NextResponse.json({
//       razorpayOrderId: razorpayOrder.id,
//       amount: totalPaise,
//       currency: 'INR',
//       keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
//       orderNumber,
//     })
//   } catch (err) {
//     console.error('Checkout error:', err)
//     return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
//   }
// }








//new changes wit prepaid of 99 extra for COD order 

import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { razorpay } from '@/lib/razorpay'
import { COD_ENABLED, COD_HANDLING_FEE_PAISE } from '@/lib/config'

const PRODUCT_SLUG = 'imperial-wood'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, address, quantity = 1, paymentMethod } = body

    if (
      !name || !email || !phone ||
      !address?.line1 || !address?.city || !address?.state || !address?.pincode
    ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
      return NextResponse.json({ error: 'Invalid quantity' }, { status: 400 })
    }
    if (paymentMethod !== 'online' && paymentMethod !== 'cod') {
      return NextResponse.json({ error: 'Invalid payment method' }, { status: 400 })
    }
    if (paymentMethod === 'cod' && !COD_ENABLED) {
      return NextResponse.json({ error: 'Cash on Delivery is currently unavailable' }, { status: 400 })
    }

    // Price and stock always come from the DB, never from the client.
    const { data: product, error: productError } = await supabaseAdmin
      .from('products')
      .select('id, sale_price_paise, stock_count, is_active, name')
      .eq('slug', PRODUCT_SLUG)
      .single()

    if (productError || !product || !product.is_active) {
      return NextResponse.json({ error: 'Product unavailable' }, { status: 404 })
    }

    // Soft check. Stock is actually reduced in the webhook, after money is received.
    if (product.stock_count < quantity) {
      return NextResponse.json({ error: 'Out of stock' }, { status: 409 })
    }

    const isCod = paymentMethod === 'cod'
    const subtotalPaise = product.sale_price_paise * quantity
    const shippingPaise = 0
    const codFeePaise = isCod ? COD_HANDLING_FEE_PAISE : 0
    const totalPaise = subtotalPaise + shippingPaise + codFeePaise

    // COD: only the fee is charged now, the rest is collected at the door.
    // Online: the full amount is charged now.
    const payNowPaise = isCod ? codFeePaise : totalPaise
    const dueOnDeliveryPaise = totalPaise - payNowPaise

    const { data: orderNumber, error: numberError } = await supabaseAdmin.rpc('generate_order_number')
    if (numberError || !orderNumber) {
      console.error('Order number generation failed:', numberError)
      return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
    }

    const razorpayOrder = await razorpay.orders.create({
      amount: payNowPaise,
      currency: 'INR',
      receipt: orderNumber as string,
      notes: { order_number: orderNumber as string, payment_method: paymentMethod },
    })

    // Both methods start as 'pending'. Only the webhook confirms the order.
    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .insert({
        order_number: orderNumber,
        customer_name: name,
        customer_email: email,
        customer_phone: phone,
        shipping_address: address,
        subtotal_paise: subtotalPaise,
        shipping_paise: shippingPaise,
        cod_fee_paise: codFeePaise,
        cod_advance_paise: isCod ? payNowPaise : 0,
        cod_due_paise: dueOnDeliveryPaise,
        total_paise: totalPaise,
        razorpay_order_id: razorpayOrder.id,
        payment_method: paymentMethod,
        payment_status: 'pending',
        order_status: 'pending',
      })
      .select('id')
      .single()

    if (orderError || !order) {
      console.error('Order insert failed:', orderError)
      return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
    }

    const { error: itemError } = await supabaseAdmin.from('order_items').insert({
      order_id: order.id,
      product_id: product.id,
      product_name: product.name,
      unit_price_paise: product.sale_price_paise,
      quantity,
      line_total_paise: subtotalPaise,
    })

    // Without items the webhook would have no stock to reduce, so don't take payment.
    if (itemError) {
      console.error('Order item insert failed:', itemError)
      await supabaseAdmin.from('orders').delete().eq('id', order.id)
      return NextResponse.json({ error: 'Could not create order' }, { status: 500 })
    }

    return NextResponse.json({
      razorpayOrderId: razorpayOrder.id,
      amount: payNowPaise,
      currency: 'INR',
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      orderNumber,
      totalPaise,
      dueOnDeliveryPaise,
    })
  } catch (err) {
    console.error('Checkout error:', err)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}