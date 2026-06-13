import { useState } from 'react'
import { FaPlus } from 'react-icons/fa'
import useReveal from '../hooks/useReveal'

const faqData = [
  {
    question: 'Do you use fresh ingredients every day?',
    answer:
      'Yes! We source our produce daily from local farms and markets. Nothing sits in a freezer — everything is prepared fresh each morning before we open.',
  },
  {
    question: 'Do you offer vegetarian or vegan options?',
    answer:
      'Absolutely. A large portion of our menu is vegetarian, and we are continuously expanding our vegan selection. Just ask your server or check the menu tags.',
  },
  {
    question: 'Can I place a bulk / catering order?',
    answer:
      'Yes, we love catering events! Please call us at least 48 hours in advance and we\'ll work with you to create a custom menu for your occasion.',
  },
  {
    question: 'What are your opening hours?',
    answer:
      'We are open Monday–Saturday from 8 AM to 10 PM, and Sunday from 9 AM to 8 PM. Holiday hours may vary — check our social pages for updates.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const headerRef = useReveal()

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div ref={headerRef} className="text-center mb-12 reveal">
          <span className="text-brand font-semibold text-sm tracking-widest uppercase">Got Questions?</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-dark mt-3">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-1">
          {faqData.map((item, i) => (
            <FAQItem
              key={i}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              delay={i * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQItem({ item, isOpen, onToggle, delay }) {
  const ref = useReveal(delay)

  return (
    <div ref={ref} className="reveal" style={{ transitionDelay: `${delay}s` }}>
      <div className={`faq-item ${isOpen ? 'open' : ''}`}>
        <button
          className="w-full flex items-center justify-between py-5 text-left cursor-pointer bg-transparent border-none"
          onClick={onToggle}
        >
          <span className="font-semibold text-dark text-base md:text-lg">{item.question}</span>
          <span
            className="faq-icon text-brand text-xl ml-4 flex-shrink-0 transition-transform duration-300"
            style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
          >
            <FaPlus />
          </span>
        </button>
        <div className={`faq-answer ${isOpen ? 'open' : ''}`}>
          <p className="text-dark/60 pb-5 leading-relaxed">{item.answer}</p>
        </div>
      </div>
    </div>
  )
}
