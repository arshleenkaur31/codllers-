import React, { useState, useEffect } from 'react'
import PageWrapper from '../components/PageWrapper'
import '../App.css'
import { fetchSponsors } from '../utils/api'

const SponsorsPage = () => {
  const [sponsors, setSponsors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadSponsors = async () => {
      try {
        setLoading(true)
        const response = await fetchSponsors()
        if (response.success && response.sponsors) {
          setSponsors(response.sponsors)
        } else {
          // Fallback to placeholder if API fails
          setSponsors([
            { id: 1, name: 'Sponsor A', tier: 'gold' },
            { id: 2, name: 'Sponsor B', tier: 'silver' },
            { id: 3, name: 'Sponsor C', tier: 'bronze' },
            { id: 4, name: 'Sponsor D', tier: 'bronze' },
          ])
        }
      } catch (err) {
        console.error('Failed to load sponsors:', err)
        setError('Failed to load sponsors')
        // Fallback to placeholder
        setSponsors([
          { id: 1, name: 'Sponsor A', tier: 'gold' },
          { id: 2, name: 'Sponsor B', tier: 'silver' },
          { id: 3, name: 'Sponsor C', tier: 'bronze' },
          { id: 4, name: 'Sponsor D', tier: 'bronze' },
        ])
      } finally {
        setLoading(false)
      }
    }

    loadSponsors()
  }, [])

  return (
    <PageWrapper>
      <section className="page-section sponsors-page pt-12">
        <div className="container">
          <center><h2 className="glow-text" style={{ fontFamily: 'Mokoto' , fontSize: 50}}>Our Sponsors</h2></center>
          <div style={{ textAlign: 'center' }}>
            <p className="lead glow-text" style={{ fontFamily: 'Mokoto' }}>We'd like to thank the organizations that support Codllers. Below are our current sponsors and partners.</p>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <p>Loading sponsors...</p>
            </div>
          ) : (
            <div className="page-panel-techverse">
              {error && (
                <div style={{ 
                  textAlign: 'center', 
                  padding: '1rem', 
                  color: '#ef4444',
                  marginBottom: '1rem'
                }}>
                  {error}
                </div>
              )}
              
              <div className="sponsors-grid">
                {sponsors.length === 0 ? (
                  <p style={{ textAlign: 'center', gridColumn: '1 / -1' }}>
                    No sponsors at the moment. Interested in sponsoring? Contact us!
                  </p>
                ) : (
                  sponsors.map((sponsor) => (
                    <div 
                      key={sponsor.id} 
                      className="sponsor-card"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1.5rem'
                      }}
                    >
                      {sponsor.logo ? (
                        <img 
                          src={sponsor.logo} 
                          alt={sponsor.name}
                          style={{ maxWidth: '200px', maxHeight: '100px', objectFit: 'contain' }}
                        />
                      ) : (
                        <div style={{ 
                          fontSize: '1.5rem', 
                          fontWeight: 'bold',
                          color: sponsor.tier === 'gold' ? '#ffd700' : 
                                 sponsor.tier === 'silver' ? '#c0c0c0' : '#cd7f32'
                        }}>
                          {sponsor.name}
                        </div>
                      )}
                      {sponsor.website && (
                        <a 
                          href={sponsor.website} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          style={{ color: '#ff0000', textDecoration: 'none' }}
                        >
                          Visit Website →
                        </a>
                      )}
                      {sponsor.description && (
                        <p style={{ textAlign: 'center', fontSize: '0.9rem', color: '#666' }}>
                          {sponsor.description}
                        </p>
                      )}
                      {sponsor.tier && (
                        <span style={{ 
                          fontSize: '0.75rem',
                          textTransform: 'uppercase',
                          fontWeight: 'bold',
                          color: sponsor.tier === 'gold' ? '#ffd700' : 
                                 sponsor.tier === 'silver' ? '#c0c0c0' : '#cd7f32'
                        }}>
                          {sponsor.tier} Sponsor
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  )
}

export default SponsorsPage
