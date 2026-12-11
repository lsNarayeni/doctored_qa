
import paymentConfig from '../config/payment-config'
import products from '../config/products'

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }

    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'

    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)

    document.body.appendChild(script)
  })
}

export async function initiatePayment(productId) {
  const product = products[productId]

  if (!product || !product.enabled) {
    throw new Error('Product is unavailable')
  }

  // Provider 1: Topmate
  if (paymentConfig.provider === 'topmate') {
    window.location.href = product.fallbackUrl
    return
  }

  // Provider 2: Razorpay
  if (paymentConfig.provider === 'razorpay') {
    const scriptLoaded = await loadRazorpayScript()

    if (!scriptLoaded) {
      throw new Error('Unable to load Razorpay Checkout')
    }

    // Create Razorpay order through backend
    const response = await fetch('/api/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        productId: product.id,
      }),
    })

    const order = await response.json()

    if (!response.ok || !order.success) {
      throw new Error(order.message || 'Unable to create payment order')
    }

    // Open Razorpay Checkout
    return new Promise((resolve, reject) => {
      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Doctored QA',
        description: product.name,
        order_id: order.orderId,

        handler: async function (paymentResponse) {
          try {
            // Payment verification endpoint will be implemented next
            const verification = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                ...paymentResponse,
                productId: product.id,
              }),
            })

            const result = await verification.json()

            if (!verification.ok || !result.success) {
              throw new Error(
                result.message || 'Payment verification failed'
              )
            }

            resolve(result)
          } catch (error) {
            reject(error)
          }
        },

        modal: {
          ondismiss: function () {
            reject(new Error('Payment window closed by user'))
          },
        },

        theme: {
          color: '#2563eb',
        },
      }

      const razorpayCheckout = new window.Razorpay(options)

      razorpayCheckout.on('payment.failed', function (response) {
        reject(
          new Error(
            response.error?.description || 'Payment failed'
          )
        )
      })

      razorpayCheckout.open()
    })
  }

  throw new Error('Unsupported payment provider')
}
