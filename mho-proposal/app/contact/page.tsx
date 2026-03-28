export default function ContactPage() {
  return (
    <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto">

      {/* Section 1 — Hero header */}
      <header className="mb-16 max-w-2xl">
        <h1 className="font-headline text-5xl md:text-6xl text-primary font-bold tracking-tight mb-6">
          Contact &amp; Support
        </h1>
        <p className="text-on-surface-variant text-lg leading-relaxed">
          Whether you&apos;re ready to begin your journey or simply have a few questions, we are here to provide a safe space for your inquiry.
        </p>
      </header>

      {/* Section 2 — 988 Crisis Lifeline banner */}
      <div className="bg-secondary-container rounded-xl p-8 md:p-10 mb-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="material-symbols-outlined text-on-secondary-fixed"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              emergency_home
            </span>
            <span className="font-label font-bold uppercase tracking-widest text-xs text-on-secondary-fixed">
              Immediate Support
            </span>
          </div>
          <h2 className="font-headline text-3xl text-on-secondary-fixed font-bold mb-4">
            988 Suicide &amp; Crisis Lifeline
          </h2>
          <p className="text-on-secondary-fixed-variant max-w-xl">
            If you or someone you know is in emotional distress or a suicidal crisis, please call or text 988 anytime in the US and Canada. Help is available 24/7.
          </p>
        </div>
        <div className="flex-shrink-0">
          <a
            href="tel:988"
            className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-lg"
          >
            <span className="material-symbols-outlined">call</span>
            Call 988
          </a>
        </div>
      </div>

      {/* Section 3 — Contact bento grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* Left column — Inquiry form */}
        <div className="lg:col-span-7 bg-surface-container-low rounded-[2rem] p-8 md:p-12">
          <h2 className="font-headline text-2xl text-primary font-bold mb-8">
            Secure Inquiry Form
          </h2>

          <form className="space-y-6">
            {/* Row 1 — Full Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Jane Doe"
                  className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 text-on-surface"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="jane@example.com"
                  className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 text-on-surface"
                />
              </div>
            </div>

            {/* Row 2 — Phone Number + Subject */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="(555) 123-4567"
                  className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 text-on-surface"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                  Subject
                </label>
                <select className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 text-on-surface appearance-none">
                  <option>New Patient Inquiry</option>
                  <option>Billing Question</option>
                  <option>General Support</option>
                  <option>Provider Referral</option>
                </select>
              </div>
            </div>

            {/* Row 3 — Message */}
            <div>
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2 block">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="How can we help you today?"
                className="w-full bg-surface-container-high border-none rounded-xl p-4 focus:ring-2 focus:ring-primary/40 text-on-surface resize-none"
              />
            </div>

            <button
              type="button"
              className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary px-12 py-4 rounded-full font-bold text-lg"
            >
              Send Secure Message
            </button>

            <p className="text-xs text-on-surface-variant text-center md:text-left mt-4">
              This form is HIPAA-compliant. However, please do not include highly sensitive medical data. We will follow up via a secure portal link.
            </p>
          </form>
        </div>

        {/* Right column — Office Details sidebar */}
        <div className="lg:col-span-5 space-y-8">

          {/* Office Details card */}
          <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-[2rem] p-8 shadow-sm">
            <h2 className="font-headline text-2xl text-primary font-bold mb-6">
              Office Details
            </h2>

            <div className="space-y-6">

              {/* Row 1 — Physical Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                    Physical Address
                  </p>
                  <p className="text-on-surface text-base">
                    1200 Willow Creek Rd, Suite 400, Sedona, AZ 86336
                  </p>
                </div>
              </div>

              {/* Row 2 — Communication */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-secondary text-xl">phone_in_talk</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                    Communication
                  </p>
                  <p className="text-on-surface text-base">Phone: (928) 555-0123</p>
                  <p className="text-on-surface text-base">Fax: (928) 555-0124</p>
                  <p className="text-on-surface text-base">Email: care@groundedsanctuary.com</p>
                </div>
              </div>

              {/* Row 3 — Office Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-tertiary/10 flex items-center justify-center flex-shrink-0">
                  <span className="material-symbols-outlined text-tertiary text-xl">schedule</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">
                    Office Hours
                  </p>
                  <p className="text-on-surface text-base">Mon - Thu: 8:00 AM - 5:00 PM</p>
                  <p className="text-on-surface text-base">Fri: 8:00 AM - 1:00 PM</p>
                  <p className="text-on-surface text-base">Closed Sat &amp; Sun</p>
                </div>
              </div>

            </div>
          </div>

          {/* Map placeholder */}
          <div className="bg-surface-container-high rounded-[2rem] overflow-hidden h-64 relative group">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAovrYc5pw-yBBglzmsSMNgfwVXgGQtjgE1siMe-Lk9Rz0rz8fDqtAt1cFVXkRp15pSBRKkMX18FeCsIiI780tczI9wMNJwJF4qgHWvmw802ZkKesCxUuomyyvwVuZ_WhQzcLxFc8qlLb8b6JDLqwX-Yuq8OLEr5P5PeNOS4h2XGWcyOUwo_WtgXmYx-oFjOOs-ueR4SrGkCBPL7zB3F1MECAE0Nnrq_YSHD4Jy2Of51pSoK3Vkv-1zBgHlQa0mQK1XWAcelOjNA9o"
              alt="Office location map"
              className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            />
            <div className="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 text-sm font-bold">
              <span className="material-symbols-outlined text-primary text-base">pin_drop</span>
              View on Google Maps
            </div>
          </div>

        </div>
      </div>

    </main>
  )
}
