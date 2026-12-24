import React from 'react'
import Events from '../components/Events'
import PageWrapper from '../components/PageWrapper'
import '../App.css'

const EventsPage = () => {
  return (
    <PageWrapper className="page events-page">
      <header className="page-header">
      </header>
      <section className="page-content">
        <Events />
      </section>
    </PageWrapper>
  )
}

export default EventsPage
