// Vercel Serverless Function for fetching sponsors
export default async function handler(req, res) {
  // Allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // TODO: Replace with actual database query
    // Options: Vercel Postgres, MongoDB, Supabase, etc.
    
    // Example: Fetch from database (uncomment and configure):
    /*
    const { createClient } = require('@vercel/postgres')
    const client = createClient()
    const { rows } = await client.query(
      'SELECT * FROM sponsors WHERE active = $1 ORDER BY tier, name ASC',
      [true]
    )
    */

    // For now, return mock data structure (replace with database query)
    const sponsors = [
      {
        id: 1,
        name: 'Sponsor A',
        logo: '/sponsors/sponsor-a.png',
        website: 'https://example.com',
        tier: 'gold',
        description: 'Our amazing gold sponsor'
      },
      {
        id: 2,
        name: 'Sponsor B',
        logo: '/sponsors/sponsor-b.png',
        website: 'https://example.com',
        tier: 'silver',
        description: 'Our fantastic silver sponsor'
      },
      {
        id: 3,
        name: 'Sponsor C',
        logo: '/sponsors/sponsor-c.png',
        website: 'https://example.com',
        tier: 'bronze',
        description: 'Our wonderful bronze sponsor'
      },
    ]

    // Set cache headers (optional - cache for 1 hour)
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=7200')

    return res.status(200).json({ 
      success: true, 
      sponsors 
    })

  } catch (error) {
    console.error('Sponsors fetch error:', error)
    return res.status(500).json({ 
      error: 'Failed to fetch sponsors. Please try again later.' 
    })
  }
}

