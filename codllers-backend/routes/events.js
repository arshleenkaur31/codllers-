const express = require('express');
const router = express.Router();

// GET /api/events
router.get('/', (req, res) => {
  // Mock data for now, can be replaced with DB call later
  const events = [
    { 
      id: 1, 
      title: 'Will be Announced Soon', 
      date: '2026', 
      desc: 'Stay tuned for exciting events coming your way!',
      status: 'upcoming',
      location: 'TBA'
    },
    { 
      id: 2, 
      title: 'Will be Announced Soon', 
      date: '2026', 
      desc: 'More amazing events are in the pipeline.',
      status: 'upcoming',
      location: 'TBA'
    },
    { 
      id: 3, 
      title: 'Will be Announced Soon', 
      date: '2026', 
      desc: 'Keep an eye out for announcements!',
      status: 'upcoming',
      location: 'TBA'
    },
  ];

  res.json({ success: true, events });
});

module.exports = router;
