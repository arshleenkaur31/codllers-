import React from 'react'
import BenefitsSection from '../components/BenefitsSection' // Import the component
import PageWrapper from '../components/PageWrapper'
import '../App.css'

const BenefitsPage = () => {
  return (
    <PageWrapper className="page benefits-page">
      <header className="page-header">
      </header>
      <section className="page-content pt-12">
        <div className="page-panel-techverse">
          {/* Renders the section and all 6 cards */}
          <BenefitsSection /> 
        </div>
      </section>
    </PageWrapper>
  )
}

export default BenefitsPage;