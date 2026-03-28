import Image from 'next/image'

export default function HomePage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[921px] flex items-center pt-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div className="z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-widest uppercase mb-6">
              Psychiatry &amp; Wellness
            </span>
            <h1 className="font-headline text-5xl md:text-7xl text-on-background leading-tight mb-8">
              Compassionate Care for the{' '}
              <span className="italic text-primary">Modern Mind</span>.
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-lg mb-10 leading-relaxed">
              At Grounded Sanctuary, we blend clinical expertise with a gentle, holistic approach to help you find balance in an increasingly complex world.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-8 py-4 rounded-full text-base font-bold hover:shadow-lg transition-all active:scale-95">
                Start Your Journey
              </button>
              <button className="flex items-center gap-2 px-8 py-4 rounded-full text-primary font-bold hover:bg-surface-container transition-all">
                <span className="material-symbols-outlined">play_circle</span>
                Our Approach
              </button>
            </div>
          </div>

          {/* Right column */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl transform rotate-2">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZTXuBgehUW_UUZW0xL9L7deBNuT8Ap1vNlG20iebjhYp7Qc05vByYlnKQ5ufs4WwXzGsdK70mkwBeriPLaniNYkCHzsBVNJ6k72tNGyOyM-lwlkPYJABru2vsaXKlLqX7_wfDuX95kkwoLQqZgfkRf8Nyjc1F61Y3mz19Q-cgU3mrhEw7H_xR3oNY0GXHMu9YAEbEs5vzGSoEk7DEiR7fxexIxc2RCM7KRaHSLhtrPS3oYLJusNJM4zorv5L09dMv59yeqRliscM"
                alt="Interior of a calm, sun-drenched therapy room with organic textures"
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            {/* Decorative blur */}
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-tertiary-container/20 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
            {/* Left column */}
            <div className="md:col-span-2">
              <h2 className="font-headline text-4xl text-primary mb-8">Our Philosophy</h2>
              <p className="font-headline text-2xl leading-relaxed text-on-background mb-12">
                &ldquo;We believe mental health is not merely the absence of distress, but the presence of{' '}
                <span className="text-tertiary">inner resilience</span> and authentic connection to oneself.&rdquo;
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Card 1 — Grounded Presence */}
                <div className="p-8 bg-surface rounded-xl rounded-tr-none shadow-sm border border-outline-variant/10">
                  <span className="material-symbols-outlined text-tertiary text-4xl mb-4">energy_savings_leaf</span>
                  <h4 className="font-headline text-xl mb-2 text-on-background">Grounded Presence</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    We create a stable, non-judgmental space where you can feel heard and truly seen in your entirety.
                  </p>
                </div>
                {/* Card 2 — Evidence-Based */}
                <div className="p-8 bg-surface rounded-xl rounded-bl-none shadow-sm border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary text-4xl mb-4">clinical_notes</span>
                  <h4 className="font-headline text-xl mb-2 text-on-background">Evidence-Based</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    Our clinical decisions are rooted in the latest neuropsychiatric research and therapeutic standards.
                  </p>
                </div>
              </div>
            </div>

            {/* Right column — Sanctuary Promise */}
            <div className="flex flex-col justify-center bg-primary-container p-12 rounded-[2.5rem] text-on-primary-container">
              <h3 className="font-headline text-3xl mb-6">The Sanctuary Promise</h3>
              <p className="mb-8 opacity-90 leading-relaxed">
                You are never just a diagnosis. Our approach is deeply personalized, considering your biological, psychological, and social environment.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>60-minute initial evals</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>Direct provider access</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  <span>Collaborative care models</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
    </main>
  )
}
