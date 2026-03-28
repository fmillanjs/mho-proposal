export default function ServicesPage() {
  return (
    <main className="pt-32 pb-20">
      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-8 mb-24">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 leading-tight">
            Comprehensive Care for the Mind and Spirit
          </h1>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            We offer a holistic approach to mental wellness, combining clinical precision with a gentle,
            supportive environment. Our services are designed to meet you wherever you are on your journey.
          </p>
        </div>
      </header>

      {/* Services Bento Grid */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card A — Psychiatric Evaluations (8-col) */}
          <div className="md:col-span-8 bg-surface-container-low rounded-[2rem] p-10 flex flex-col justify-between min-h-[400px] relative overflow-hidden group">
            <div className="relative z-10">
              <span className="material-symbols-outlined text-primary text-4xl mb-6">clinical_notes</span>
              <h2 className="text-3xl font-bold text-on-surface mb-4">Psychiatric Evaluations</h2>
              <p className="text-on-surface-variant max-w-md leading-relaxed">
                A deep-dive assessment into your history, symptoms, and lifestyle to create a foundational
                understanding of your unique mental health landscape.
              </p>
            </div>
            <div className="mt-8 relative z-10">
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-sm text-on-surface-variant">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Diagnostic Clarity
                </li>
                <li className="flex items-center gap-3 text-sm text-on-surface-variant">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> Personalized Care Mapping
                </li>
              </ul>
              <button className="text-primary font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            {/* Decorative Background Image */}
            <div className="absolute right-0 top-0 h-full w-1/3 opacity-20 hidden lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCS8Reh5eCKQUc524QtGb1fRX30Srgm8SiJp-nRZjVi3otCJRNKBlPkWsSGnWiUjwr13Vo5FyB6oXSrfQ1VMUflnbHDa0G87NfSiosu-gNk7Bw_CJIVcEPwyzwfkUL-rvsR_uOwN3amtFtmqXfJQragKMuaC9_SbKiE_v5KSTbrS-w5DM7kSpfvN-Kn6TNEwLD3Dq0C2_4vK_WJYg2fCl-dVbfU9MuhHj8KDB-17RdP1biZBZ1bJ6-xstRK13arIz2DECEZBMn8DuI"
                alt=""
              />
            </div>
          </div>

          {/* Card B — Medication Management (4-col) */}
          <div className="md:col-span-4 bg-primary-container text-on-primary-container rounded-[2rem] p-10 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-primary-fixed text-4xl mb-6">prescriptions</span>
              <h2 className="text-2xl font-bold mb-4">Medication Management</h2>
              <p className="text-on-primary-container/80 text-sm leading-relaxed">
                Evidence-based pharmacological support tailored to your biological needs, with a focus on
                safety and minimal effective dosing.
              </p>
            </div>
            <div className="bg-surface-container-lowest/10 p-6 rounded-xl mt-6">
              <p className="text-xs font-medium uppercase tracking-widest opacity-70 mb-2">Focus Areas</p>
              <p className="text-sm italic">Optimizing relief while prioritizing long-term health and clarity.</p>
            </div>
          </div>

          {/* Card C — Integrative Therapy (4-col) */}
          <div className="md:col-span-4 bg-secondary-container rounded-[2rem] p-10 flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined text-secondary text-4xl mb-6">psychology_alt</span>
              <h2 className="text-2xl font-bold text-on-secondary-container mb-4">Integrative Therapy</h2>
              <p className="text-on-secondary-container/80 text-sm leading-relaxed">
                A safe space for processing, growth, and developing the tools necessary to navigate
                life&apos;s complexities with resilience.
              </p>
            </div>
            <button className="w-full bg-on-secondary-fixed text-on-secondary px-4 py-3 rounded-xl text-sm font-medium mt-8">
              Explore Modalities
            </button>
          </div>

          {/* Card D — Conditions We Treat (8-col) */}
          <div className="md:col-span-8 bg-surface-container-high rounded-[2rem] p-10">
            <h2 className="text-3xl font-bold text-on-surface mb-8">Conditions We Treat</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 gap-x-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">air</span>
                <span className="text-sm font-medium">Anxiety Disorders</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">cloud</span>
                <span className="text-sm font-medium">Depression</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">bolt</span>
                <span className="text-sm font-medium">ADHD &amp; Focus</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">waves</span>
                <span className="text-sm font-medium">Bipolar Disorder</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">nightlight</span>
                <span className="text-sm font-medium">PTSD &amp; Trauma</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">bedtime</span>
                <span className="text-sm font-medium">Sleep Disorders</span>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-outline-variant/30 flex justify-between items-center">
              <p className="text-sm text-on-surface-variant italic">
                Don&apos;t see your condition listed? Contact us for a brief screening.
              </p>
              <span className="material-symbols-outlined text-primary cursor-pointer">help_outline</span>
            </div>
          </div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="bg-surface-container py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left column — Image */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBETD73WPf649iXz5DWyLgd1c08Bl9is1QQkZPezWv8xK7z7qVARMa2bm_HBR2rqFg2RhwNjsbQmKfuCy2Mv65b8XMJwTGYDS7yZxFyLsyyxZtS1dQIVlYI_1c8CJto0uy1RxEKg2rG9VLxr4w_dTktczN-8l-6xIMrAUljJVPDh3SxbNCn30tiJ6XTSfyEWF4W4-QDIi66a5bRk_WkwtZNc88MHepdl2OgIGicz7f6fLIBUeQ5-Nif1X3V_3lAMbjsCbk5l19xGJQ"
                  alt="Serene clinical office"
                />
              </div>
              {/* Decorative blurs */}
              <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-tertiary-fixed rounded-full -z-0 opacity-50 blur-3xl"></div>
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary-fixed rounded-full -z-0 opacity-40 blur-3xl"></div>
            </div>

            {/* Right column — Steps */}
            <div>
              <h2 className="text-4xl font-bold text-primary mb-10">What to Expect</h2>
              <div className="space-y-12">
                {/* Step 1 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center font-serif text-xl font-bold text-primary">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">The Intake Process</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm">
                      Before we meet, you&apos;ll complete a secure HIPAA-compliant digital intake form.
                      This allows our time together to focus on your story rather than paperwork.
                    </p>
                  </div>
                </div>
                {/* Step 2 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center font-serif text-xl font-bold text-primary">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Initial Consultation</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm">
                      A 60-90 minute comprehensive session where we explore your history, current
                      challenges, and goals for care in a calm, non-judgmental space.
                    </p>
                  </div>
                </div>
                {/* Step 3 */}
                <div className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center font-serif text-xl font-bold text-primary">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Collaborative Planning</h3>
                    <p className="text-on-surface-variant leading-relaxed text-sm">
                      We conclude by outlining a clear, holistic treatment roadmap—which may include
                      therapy, lifestyle shifts, or medication management.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-5xl mx-auto px-8 py-32 text-center">
        <h2 className="text-4xl font-bold text-primary mb-6">Begin Your Journey to Clarity</h2>
        <p className="text-lg text-on-surface-variant mb-10 max-w-2xl mx-auto">
          We are currently accepting new patients for both in-person and telehealth consultations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-10 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transition-all"
          >
            Schedule First Visit
          </a>
          <a
            href="/contact"
            className="bg-secondary-fixed text-on-secondary-fixed px-10 py-4 rounded-full text-lg font-bold hover:opacity-90 transition-all"
          >
            View Insurance Info
          </a>
        </div>
      </section>
    </main>
  )
}
