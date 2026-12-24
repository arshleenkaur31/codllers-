// Vercel Serverless Function for email subscription
export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body
    const { email } = body

    // Validate email
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Valid email is required' })
    }

    // TODO: Integrate with your email service provider
    // Options: SendGrid, Mailchimp, Resend, AWS SES, etc.
    
    // Example: Log to console (replace with actual email service)
    console.log('New subscription:', email)
    
    // Example integration structure (uncomment and configure):
    /*
    const response = await fetch('https://api.your-email-service.com/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.EMAIL_SERVICE_API_KEY}`
      },
      body: JSON.stringify({ email })
    })
    
    if (!response.ok) {
      throw new Error('Email service error')
    }
    */

    // For now, return success (replace with actual service response)
    return res.status(200).json({ 
      success: true, 
      message: 'Successfully subscribed!' 
    })

  } catch (error) {
    console.error('Subscription error:', error)
    return res.status(500).json({ 
      error: 'Failed to process subscription. Please try again later.' 
    })
  }
}

