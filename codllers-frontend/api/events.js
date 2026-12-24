// Vercel Serverless Function for fetching events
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
      'SELECT * FROM events WHERE status = $1 ORDER BY date ASC',
      ['upcoming']
    )
    */

    // For now, return mock data (replace with database query)
    const events = [
      { 
        id: 1, 
        title: 'Will be Announced Soon', 
        date: '2025', 
        desc: 'Stay tuned for exciting events coming your way!',
        status: 'upcoming',
        location: 'TBA'
      },
      { 
        id: 2, 
        title: 'Will be Announced Soon', 
        date: '2025', 
        desc: 'More amazing events are in the pipeline.',
        status: 'upcoming',
        location: 'TBA'
      },
      { 
        id: 3, 
        title: 'Will be Announced Soon', 
        date: '2025', 
        desc: 'Keep an eye out for announcements!',
        status: 'upcoming',
        location: 'TBA'
      },
    ]

    // Set cache headers (optional - cache for 5 minutes)
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600')

    return res.status(200).json({ 
      success: true, 
      events 
    })

  } catch (error) {
    console.error('Events fetch error:', error)
    return res.status(500).json({ 
      error: 'Failed to fetch events. Please try again later.' 
    })
  }
}

