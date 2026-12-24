import React from 'react'
import PageWrapper from '../components/PageWrapper'
import { motion } from 'framer-motion'
import '../App.css'


const CodeOfConductPage = () => {
  return (
    <PageWrapper>
      <section className="page-section code-of-conduct pt-12 pb-20 relative overflow-hidden">
        
        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="glow-text text-4xl md:text-7xl font-bold mb-6 text-white text-center uppercase tracking-wider block w-full" style={{ fontFamily: 'Mokoto' }}>
              Code of <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800 drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">Conduct</span>
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto text-base md:text-xl leading-relaxed font-light mt-4 px-4">
              We are committed to providing a friendly, safe, and welcoming environment for all, regardless of gender, sexual orientation, ability, ethnicity, socioeconomic status, or religion.
            </p>
          </div>  
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-16">
            {/* Core & Admin Policies */}
            <PolicyGroup title="Guidelines" >
              <PolicyItem title="Ethical Behavior">Mandate honesty, integrity, and compliance with all laws.</PolicyItem>
              <PolicyItem title="Asset Protection">Responsible use of assets. Misuse is grounds for termination.</PolicyItem>
              <PolicyItem title="Confidentiality">Strict policy on protecting internal strategies and data.</PolicyItem>
            </PolicyGroup>

            {/* HR Policies */}
            <PolicyGroup title="Culture" >
                <PolicyItem title="Equal Opportunity">Commitment to non-discrimination in all actions.</PolicyItem>
                <PolicyItem title="Anti-Harassment">Zero-tolerance for misconduct. Clear investigation procedures.</PolicyItem>
                <PolicyItem title="Health & Safety">Procedures for event safety and a safe environment.</PolicyItem>
            </PolicyGroup>

            {/* Tech & Ops Policies */}
            <PolicyGroup title="Operations" >
                <PolicyItem title="Data Privacy">Protection of attendee data, contact lists, and code.</PolicyItem>
                <PolicyItem title="Social Media">Guidelines for official accounts. Personal views distinct.</PolicyItem>
                <PolicyItem title="Remote Work">Eligibility, core hours, and communication protocols.</PolicyItem>
            </PolicyGroup>

             {/* Legal & Other */}
             <PolicyGroup title="Governance" >
                <PolicyItem title="Conflict of Interest">Disclosure of outside activities or investments.</PolicyItem>
                <PolicyItem title="Whistleblower">Protection against retaliation for good-faith reporting.</PolicyItem>
                <PolicyItem title="IP Rights">All work products belong solely to Codllers.</PolicyItem>
            </PolicyGroup>
          </div>
            
        </div>
      </section>
    </PageWrapper>
  )
}

const PolicyGroup = ({ title, children }) => (
  <div className="w-full bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.1)] transition-all duration-500 group/container relative overflow-hidden">
    <div className="flex flex-row items-center gap-4 mb-8 border-b border-white/5 pb-4 relative">
        <h3 className="text-3xl md:text-5xl font-bold text-red-600 uppercase" style={{ fontFamily: 'Mokoto' }}>{title}</h3>
    </div>

    <div className="flex flex-col w-full divide-y divide-white/5">
        {children}
    </div>
  </div>
)

const PolicyItem = ({ title, children }) => (
    <div className="flex flex-col gap-2 py-6 first:pt-2 last:pb-2 group/item hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors duration-300">
        <div className="flex items-start gap-4">
            <div className="w-1 h-6 bg-red-600/30 rounded-full shrink-0 mt-1" />
            <h4 className="uppercase tracking-wide text-sm md:text-base text-gray-200 font-normal group-hover/item:text-red-500 transition-colors" style={{ fontFamily: 'Mokoto' }}>{title}</h4>
        </div>
        <div className="pl-5">
            <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light group-hover/item:text-gray-300 transition-colors">
                {children}
            </p>
        </div>
    </div>
)



export default CodeOfConductPage
