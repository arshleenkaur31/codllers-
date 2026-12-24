import React from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import "../App.css"

const QuestionIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#ff0000' }}>
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm.5 15h-1v-1h1v1zm1.07-7.75c-.9.45-1.57 1.17-1.57 2.25h-1.5c0-1.44.9-2.57 2.29-3.22.78-.36 1.21-.75 1.21-1.53 0-.83-.67-1.5-1.5-1.5S11.5 4.92 11.5 5.75H10c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5c0 1.02-.56 1.53-1.43 1.98z" stroke="currentColor" strokeWidth="0" fill="currentColor" />
    </svg>
)

const FAQItem = ({ question, answer, isOpen, onToggle }) => {
    const reduce = useReducedMotion()

    return (
        <motion.div className={`faq-item ${isOpen ? 'open' : ''}`} layout>
            <motion.button
                className="faq-question"
                onClick={onToggle}
                initial={false}
                aria-expanded={isOpen}
                whileHover={reduce ? {} : { scale: 1.01 }}
                whileTap={reduce ? {} : { scale: 0.995 }}
            >
                <motion.span className="faq-toggle-icon" aria-hidden animate={{ rotate: isOpen ? 90 : 0 }} transition={{ type: 'spring', stiffness: 300 }}>
                    {isOpen ? '−' : '+'}
                </motion.span>

                <span className="faq-question-text">{question}</span>

                <motion.span className="faq-icon" aria-hidden animate={{ scale: isOpen ? 1.06 : 1 }} transition={{ type: 'spring', stiffness: 300 }}>
                    <QuestionIcon />
                </motion.span>
            </motion.button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="content"
                        className="faq-answer"
                        layout
                        initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.32 }}
                    >
                        <div className="faq-answer-inner">{answer}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

const FAQ = () => {
    const [openIndex, setOpenIndex] = React.useState(null)
    const [query, setQuery] = React.useState('')

    const faqs = React.useMemo(() => [
        {
            question: 'What is Codllers?',
            answer:
                'Coddlers is a community-driven tech organization that hosts hackathons, workshops, and innovation events for creators, developers, and designers. It’s where ideas turn into real-world solutions.'
        },
        {
            question: 'When and Where will Codllers take place?',
            answer:
                'Coddlers organizes events both online and offline across various campuses and tech hubs. Stay tuned to our official website and socials for upcoming event dates and locations.'
        },
        {
            question: 'Who Can Participate in Codllers?',
            answer:
                'Anyone passionate about technology, creativity, or innovation can join — whether you’re a student, designer, coder, or startup enthusiast.'
        },
        {
            question: 'How do I Register for Codllers?',
            answer:
                'Visit our official registration page (linked on our website and socials). Fill in your details, choose your event, and you’re all set to start building with us!'
        },
        {
            question: 'Is there a Registration Fee?',
            answer:
                'Participation in Codllers events is generally free, but some specialized workshops might have a nominal fee to cover materials. Check each event’s details.'
        }
    ], [])

    const filtered = React.useMemo(() => {
        if (!query) return faqs
        const q = query.toLowerCase()
        return faqs.filter((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
    }, [faqs, query])

    const handleToggle = (index) => setOpenIndex(openIndex === index ? null : index)

    return (
        <section id="faq" className="faq-section-techverse">
            <motion.div 
              className="faq-main-wrapper"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6 }}
            >
                <div className="faq-heading-area">
                    <h2 className="faq-main-heading glow-text">Frequently<br />asked<br />questions</h2>
                    <div className="faq-search">
                        <input
                            aria-label="Search FAQs"
                            placeholder="Search questions..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                </div>

                <div className="faq-items-area">
                    {filtered.length === 0 && <p style={{ color: '#fff' }}>No results.</p>}
                    {filtered.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onToggle={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </motion.div>
        </section>
    )
}

export default FAQ