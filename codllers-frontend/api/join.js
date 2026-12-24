// Vercel Serverless Function for "Join Codllers" form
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
    const { name, email, message, interest } = body

    // Validate required fields
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Valid email is required' })
    }

    if (!name || name.trim().length < 2) {
      return res.status(400).json({ error: 'Name is required (min 2 characters)' })
    }

    // TODO: Integrate with your backend service
    // Options: Save to database, send email notification, add to CRM, etc.
    
    // Example: Log to console (replace with actual service)
    console.log('New join request:', { name, email, message, interest })
    
    // Example: Send email notification (uncomment and configure):
    /*
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'noreply@codllers.com',
        to: 'admin@codllers.com',
        subject: `New Join Request from ${name}`,
        html: `
          <h2>New Join Request</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Interest:</strong> ${interest || 'Not specified'}</p>
          <p><strong>Message:</strong> ${message || 'No message'}</p>
        `
      })
    })
    */

    // Return success
    return res.status(200).json({ 
      success: true, 
      message: 'Thank you for your interest! We\'ll get back to you soon.' 
    })

  } catch (error) {
    console.error('Join request error:', error)
    return res.status(500).json({ 
      error: 'Failed to process request. Please try again later.' 
    })
  }
}

