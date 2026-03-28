import FaqAccordion from './FaqAccordion'

export default function ResourcesPage() {
  return (
    <main className="pt-32 pb-20">

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-8 mb-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-on-surface mb-6 leading-tight">
          Resources &amp; Guidance
        </h1>
        <p className="text-on-surface-variant max-w-2xl mx-auto text-lg leading-relaxed">
          Tools, insights, and practical information to support your journey toward mental wellness and clinical clarity.
        </p>
      </header>

      {/* Practice Insights Bento Grid */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-2">Practice Insights</h2>
            <p className="text-on-surface-variant">Clinical updates and wellness strategies.</p>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Articles <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Large Featured Card (col-span-8) */}
          <article className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-lowest h-[500px] flex flex-col justify-end p-10">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDDIWTMglsofuxwmbymeo-PYag3IgbfucSq9obUOkuB6BrMz-iWrQ_Ead7PoYkPywi2Fk8BnUC5eV50NXrJLgdBHZeQyK2xO0ghECRW9SXLuI8_6IuJ6BesmgEDjQseEnJ6umcGxZPKXs1b9lJR2wofUG2fr0E4bDmNU8L5pJ0OZhQp9CoCG3I1u_Nm8zY9vVqaZX7tL8pifB51UkhQgaTLz4vmvQBsgdXVkkgxF8dR52vDkm2Je8DZhvH2rWFkQ3JdjmWJZ-rjfe0')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/20 to-transparent" />
            <div className="relative z-10 text-white">
              <span className="bg-secondary-container/20 backdrop-blur-md text-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">
                Wellness Tip
              </span>
              <h3 className="text-3xl font-bold mb-4 leading-tight">
                Understanding Somatic Grounding in Daily Life
              </h3>
              <p className="text-white/80 line-clamp-2 max-w-xl mb-6">
                Explore the neurological benefits of reconnecting with your physical environment to manage acute anxiety and stress responses.
              </p>
              <div className="flex items-center gap-4">
                <span className="text-sm opacity-80">8 min read</span>
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                <span className="text-sm opacity-80">By Dr. Elena Vance</span>
              </div>
            </div>
          </article>

          {/* Primary-bg card (col-span-4) */}
          <article className="md:col-span-4 bg-primary text-on-primary rounded-xl p-8 flex flex-col justify-between">
            <div>
              <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6 inline-block">
                Update
              </span>
              <h3 className="text-2xl font-bold mb-4 leading-snug">
                New Virtual Group Sessions Starting Fall 2024
              </h3>
              <p className="text-on-primary-container/80 text-sm leading-relaxed mb-8">
                Join our guided mindfulness circles from the comfort of your sanctuary. Limited slots available for new participants.
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-primary"
            >
              <span className="material-symbols-outlined">north_east</span>
            </a>
          </article>

          {/* Image card A (col-span-4) — Sleep Hygiene */}
          <article className="md:col-span-4 bg-surface-container-high rounded-xl p-8 hover:bg-surface-container-highest transition-colors flex flex-col group">
            <div className="w-full h-48 rounded-lg mb-6 overflow-hidden">
              <img
                alt="A peaceful room with a yoga mat, a singing bowl, and soft warm lighting"
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEumqANaL7tbitn_fIoSTv14zYpEzy4h6yU6_yMXccrjlmdb2q5XimjX5T3-ujFpi3b-GtRkUo27AbHfE5-mR_ZGh6bclx4-EK-uH-YoCp-IM9hj-HGyvsDF4MgdWLXtWJNN2OnaO6aLJMTdh-2EHvHHUz0J-T1F5yopRFBTLCVhAUw4cJP_KUEdKibFWLrxzdACsSdALeubtf7tk5SPzRaVrBVyXWHHC4GLcOPuOqkIBGqv76HQPI7_F8ZyCEhf8w68aGrscG2HM"
              />
            </div>
            <h3 className="text-xl font-bold mb-3 text-on-surface">The Science of Sleep Hygiene</h3>
            <p className="text-on-surface-variant text-sm mb-6 flex-grow">
              Practical steps to optimize your circadian rhythm and improve cognitive recovery during rest.
            </p>
            <span className="text-xs font-bold text-primary flex items-center gap-2">
              Read Article <span className="material-symbols-outlined text-sm">trending_flat</span>
            </span>
          </article>

          {/* Image card B (col-span-4) — Managing Digital Fatigue */}
          <article className="md:col-span-4 bg-surface-container-high rounded-xl p-8 hover:bg-surface-container-highest transition-colors flex flex-col group">
            <div className="w-full h-48 rounded-lg mb-6 overflow-hidden">
              <img
                alt="Person meditating in a quiet room with a window view of soft trees and morning light"
                className="w-full h-full object-cover transition-transform group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRMkh9wc1Kt4t51sGV1kaDHJ-wNL-h-KpN8vcCPgn_0y62LfOay40ElPuJAr78o1HCZzJCj6KYTlpTrsML6VCrBcPwwfunFf4h7SxAP0wp5Jqv0EZkGskdwcuAnV7Q45S8EmUYz0JidIpiaCHIROyIAXfl4DG7ZATMfX-1UW96uGSifqclZ2bg_y7S6_PLf1Ty6mUQ1hN8Pt8y6FU833SczlVZcjozuj2obEbnauTn6AnzCbgRg3mki4nXXecly97S4t2ZoK-wHBU"
              />
            </div>
            <h3 className="text-xl font-bold mb-3 text-on-surface">Managing Digital Fatigue</h3>
            <p className="text-on-surface-variant text-sm mb-6 flex-grow">
              How to set healthy boundaries with technology in an increasingly connected clinical world.
            </p>
            <span className="text-xs font-bold text-primary flex items-center gap-2">
              Read Article <span className="material-symbols-outlined text-sm">trending_flat</span>
            </span>
          </article>

          {/* Newsletter card (col-span-4) */}
          <article className="md:col-span-4 bg-secondary-container/30 border border-secondary-container/20 rounded-xl p-8 flex flex-col justify-center items-center text-center">
            <span className="material-symbols-outlined text-4xl text-secondary mb-4">auto_stories</span>
            <h3 className="text-2xl font-bold mb-2 text-on-secondary-fixed">Newsletter</h3>
            <p className="text-base text-on-secondary-fixed-variant mb-6">Monthly wisdom delivered to your inbox.</p>
            <div className="w-full flex flex-col gap-3">
              <input
                className="w-full bg-surface-container-high border-none rounded-lg text-sm px-4 py-3 focus:ring-2 focus:ring-secondary/40"
                placeholder="Email Address"
                type="email"
              />
              <button className="bg-secondary text-on-secondary px-6 py-3 rounded-lg text-sm font-bold w-full">
                Subscribe to Newsletter
              </button>
            </div>
          </article>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-surface-container-low py-32 rounded-[3rem]">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Common Inquiries</h2>
            <p className="text-on-surface-variant text-lg">
              Everything you need to know about starting your care at Grounded Sanctuary.
            </p>
          </div>
          <FaqAccordion />
          {/* Sub-CTA card below FAQ */}
          <div className="mt-12 bg-primary-container rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold text-on-primary-container mb-2">Still have questions?</h3>
            <p className="text-on-primary-container/80 mb-6">Our care coordinator is ready to help you navigate your first steps.</p>
            <a href="/contact" className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold inline-block">Contact Office</a>
          </div>
        </div>
      </section>

      {/* 988 Crisis Lifeline Block */}
      <section className="max-w-7xl mx-auto px-8 mt-20">
        <div className="bg-secondary-container rounded-[2rem] px-12 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
            <span
              className="material-symbols-outlined text-5xl text-on-secondary-fixed"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              emergency_home
            </span>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-on-secondary-fixed-variant mb-2 inline-block">
                Immediate Support
              </span>
              <h2 className="font-headline text-3xl text-on-secondary-fixed font-bold">
                988 Suicide &amp; Crisis Lifeline
              </h2>
              <p className="text-on-secondary-fixed-variant text-base mt-2">
                Free, confidential support 24/7. Call or text 988.
              </p>
            </div>
          </div>
          <a href="tel:988" className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold whitespace-nowrap">
            Call 988
          </a>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="max-w-7xl mx-auto px-8 mt-32 pb-20">
        <div className="relative rounded-[3rem] overflow-hidden bg-primary px-12 py-24 text-center">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}
          />
          <h2 className="relative text-4xl md:text-5xl font-bold text-on-primary mb-6 max-w-2xl mx-auto leading-tight">
            Ready to begin your transition to a more grounded life?
          </h2>
          <div className="relative flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity inline-block"
            >
              Schedule Consultation
            </a>
            <a
              href="#"
              className="border border-white/30 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors inline-block"
            >
              Download Patient Portal App
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
