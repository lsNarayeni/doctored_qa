
const paymentConfig = {
    provider: import.meta.env.VITE_PAYMENT_PROVIDER || 'razorpay',
    environment: import.meta.env.VITE_RAZORPAY_MODE || 'test',
  
    providers: {
      razorpay: {
        enabled: true,
      },
      topmate: {
        enabled: true,
        fallbackUrl: 'https://topmate.io/lakshmi_narayeni/2451221',
      },
    },
  }
  
  export default paymentConfig
  