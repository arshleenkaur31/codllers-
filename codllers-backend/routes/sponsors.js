const express = require('express');
const router = express.Router();

// GET /api/sponsors
router.get('/', (req, res) => {
  // Mock data matching the previous Vercel function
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
  ];

  res.json({ success: true, sponsors });
});

module.exports = router;
