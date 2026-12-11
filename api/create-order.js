
import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

import Razorpay from 'razorpay'
import { randomUUID } from 'node:crypto'
import products from '../src/config/products.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    })
  }

  // Read central payment configuration
  const provider = process.env.PAYMENT_PROVIDER || 'razorpay'
  const mode = process.env.RAZORPAY_MODE || 'test'

  // Only Razorpay should create Razorpay orders
  if (provider !== 'razorpay') {
    return res.status(409).json({
      success: false,
      message: 'Razorpay is not the active payment provider',
    })
  }

  if (!['test', 'live'].includes(mode)) {
    return res.status(500).json({
      success: false,
      message: 'Invalid Razorpay environment configuration',
    })
  }

  // Get product from trusted backend catalogue
  const productId = req.body?.productId

  const product = Object.values(products).find(
    item => item.id === productId
  )

  if (!product || !product.enabled) {
    return res.status(400).json({
      success: false,
      message: 'Invalid or unavailable product',
    })
  }

  const keyId = process.env.RAZORPAY_KEY_ID
  const keySecret = process.env.RAZORPAY_KEY_SECRET

  if (!keyId || !keySecret) {
    return res.status(500).json({
      success: false,
      message: 'Payment configuration is missing',
    })
  }

  // Prevent accidental Test/Live credential mismatch
  const expectedPrefix = mode === 'test' ? 'rzp_test_' : 'rzp_live_'

  if (!keyId.startsWith(expectedPrefix)) {
    return res.status(500).json({
      success: false,
      message: 'Razorpay credentials do not match the selected environment',
    })
  }

  try {
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    })

    const order = await razorpay.orders.create({
      amount: product.amount,
      currency: product.currency,
      receipt: `dq_${randomUUID().replaceAll('-', '').slice(0, 20)}`,
      notes: {
        productId: product.id,
        product: product.name,
        platform: 'Doctored QA',
      },
    })

    return res.status(200).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
      productId: product.id,
      environment: mode,
    })

  } catch (error) {
    console.error('Razorpay order creation failed:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to create payment order',
    })
  }
}
