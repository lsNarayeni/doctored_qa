
import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })

import crypto from 'node:crypto'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
    })
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET

  if (!keySecret) {
    return res.status(500).json({
      success: false,
      message: 'Payment verification configuration is missing',
    })
  }

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body || {}

  if (
    !razorpay_order_id ||
    !razorpay_payment_id ||
    !razorpay_signature
  ) {
    return res.status(400).json({
      success: false,
      message: 'Required payment details are missing',
    })
  }

  try {
    const generatedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    const received = Buffer.from(razorpay_signature, 'hex')
    const generated = Buffer.from(generatedSignature, 'hex')

    const signatureValid =
      received.length === generated.length &&
      crypto.timingSafeEqual(received, generated)

    if (!signatureValid) {
      return res.status(400).json({
        success: false,
        message: 'Payment signature verification failed',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Payment signature verified successfully',
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
    })

  } catch (error) {
    console.error('Payment verification error:', error.message)

    return res.status(500).json({
      success: false,
      message: 'Unable to verify payment',
    })
  }
}
