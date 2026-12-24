import React from 'react'
import Perks from '../components/Perks'
import PageWrapper from '../components/PageWrapper'
import '../App.css'

const PerksPage = () => {
  return (
    <PageWrapper className="page perks-page">
      <header className="page-header">
      </header>
      <section className="page-content">
        <Perks />
      </section>
    </PageWrapper>
  )
}

export default PerksPage
