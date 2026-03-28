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
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl text-on-background mb-4">Summary of Services</h2>
            <p className="text-on-surface-variant max-w-xl mx-auto">Comprehensive mental healthcare tailored to your unique rhythm and life stage.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
            {/* Card 1 — Psychiatric Evaluations (8-col) */}
            <div className="md:col-span-8 bg-surface-container-high rounded-3xl p-10 flex flex-col justify-between overflow-hidden relative">
              <div>
                <span className="material-symbols-outlined text-primary text-5xl mb-6">psychology</span>
                <h3 className="font-headline text-3xl mb-4">Psychiatric Evaluations</h3>
                <p className="max-w-md text-on-surface-variant">In-depth diagnostic assessments that look beyond symptoms to understand the root causes of your mental well-being.</p>
              </div>
              <div className="flex justify-between items-end mt-12">
                <button className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
                  Learn More <span className="material-symbols-outlined">arrow_forward</span>
                </button>
                <div className="w-32 h-32 bg-primary/10 rounded-full blur-2xl absolute -right-10 -bottom-10"></div>
              </div>
            </div>
            {/* Card 2 — Medication Management (4-col) */}
            <div className="md:col-span-4 bg-secondary-container rounded-3xl p-10 flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-secondary text-5xl mb-6">medication</span>
                <h3 className="font-headline text-2xl mb-4">Medication Management</h3>
                <p className="text-on-secondary-container opacity-80 text-sm">Targeted pharmacological support with a focus on conservative and mindful prescribing.</p>
              </div>
              <button className="bg-surface text-on-surface px-6 py-3 rounded-full text-xs font-bold w-fit mt-8">View Details</button>
            </div>
            {/* Card 3 — Therapy & Coaching (4-col) */}
            <div className="md:col-span-4 bg-tertiary-container rounded-3xl p-10 flex flex-col justify-between text-on-tertiary-container">
              <div>
                <span className="material-symbols-outlined text-tertiary-fixed text-5xl mb-6">forum</span>
                <h3 className="font-headline text-2xl mb-4">Therapy &amp; Coaching</h3>
                <p className="opacity-80 text-sm">Integrated psychotherapy sessions to help you develop tools for sustainable growth and emotional agility.</p>
              </div>
              <span className="text-xs tracking-widest uppercase font-bold">Individual &amp; Couples</span>
            </div>
            {/* Card 4 — Holistic Add-ons (8-col) */}
            <div className="md:col-span-8 bg-surface-container-highest rounded-3xl p-10 flex items-center gap-10">
              <div className="hidden sm:block w-48 h-full rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEsP5CupXUr7vfaG6IZSjOJbPl85gCf55EA8BDUY9K35vxuMRcHH6zw22LqlfCrw-RXz6dc4htAt_fzx_GsJuqtfr8nHdKtDbcu-CW2pDcKhHBdq4HjCLi4pC2aILoPEHoAV2Uql1wXrJQoKAjOcBJeGZuBM8Ws2PNbvJJ8KScc5lbEr65HthGjfLn4K-j_Q03KTRzYUJ64t1RUacZScqEdPv7C8x1V-Rl8iO_d8KyugR_VAcDwUDv8akyzQjkiALwHXLB4VqBTIY" alt="Person meditating in a quiet room" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-headline text-2xl mb-3">Holistic Add-ons</h3>
                <p className="text-on-surface-variant text-sm mb-6">Wellness workshops, mindfulness coaching, and nutritional psychiatry consultations to support your whole self.</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface-container rounded-full text-[10px] font-bold">MINDFULNESS</span>
                  <span className="px-3 py-1 bg-surface-container rounded-full text-[10px] font-bold">NUTRITION</span>
                  <span className="px-3 py-1 bg-surface-container rounded-full text-[10px] font-bold">SLEEP HYGIENE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-6 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="font-headline text-4xl text-on-background">Kind Words</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Testimonial 1 — Sarah J. */}
            <div className="flex flex-col gap-6">
              <div className="text-tertiary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
              </div>
              <p className="font-body italic text-on-surface-variant leading-relaxed">&ldquo;The level of care I received at Grounded Sanctuary changed my perspective on psychiatry. I felt like a human being, not just a list of symptoms.&rdquo;</p>
              <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20">
                <div className="w-10 h-10 rounded-full bg-secondary-container"></div>
                <div>
                  <p className="text-xs font-bold text-on-surface">Sarah J.</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Patient since 2022</p>
                </div>
              </div>
            </div>
            {/* Testimonial 2 — Mark T. */}
            <div className="flex flex-col gap-6">
              <div className="text-primary">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
              </div>
              <p className="font-body italic text-on-surface-variant leading-relaxed">&ldquo;Practical, empathetic, and clinical expertise that I haven&rsquo;t found anywhere else. The environment itself is incredibly healing.&rdquo;</p>
              <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20">
                <div className="w-10 h-10 rounded-full bg-primary-fixed"></div>
                <div>
                  <p className="text-xs font-bold text-on-surface">Mark T.</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Patient since 2023</p>
                </div>
              </div>
            </div>
            {/* Testimonial 3 — Elena R. */}
            <div className="flex flex-col gap-6">
              <div className="text-on-secondary-fixed-variant">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
              </div>
              <p className="font-body italic text-on-surface-variant leading-relaxed">&ldquo;Medication management with heart. I feel supported in my choices and informed about every step of my treatment plan.&rdquo;</p>
              <div className="flex items-center gap-4 pt-4 border-t border-outline-variant/20">
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed"></div>
                <div>
                  <p className="text-xs font-bold text-on-surface">Elena R.</p>
                  <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Patient since 2021</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
