export default function Footer() {
  return (
    <footer className="w-full rounded-t-[2rem] mt-20 bg-surface-container-low">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-12 py-16 max-w-7xl mx-auto">

        {/* Column 1 — Branding */}
        <div className="flex flex-col gap-6">
          <div className="font-headline text-lg text-primary">Grounded Sanctuary</div>
          <p className="font-label text-xs tracking-wide text-on-surface-variant leading-loose">
            Redefining psychiatric care through empathy, science, and grounded presence. A modern
            sanctuary for your mental well-being.
          </p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-primary cursor-pointer">public</span>
            <span className="material-symbols-outlined text-primary cursor-pointer">mail</span>
          </div>
        </div>

        {/* Column 2 — Contact Details */}
        <div className="flex flex-col gap-4">
          <h4 className="font-headline text-lg text-primary">Contact Details</h4>
          <div className="flex flex-col gap-2 font-label text-xs tracking-wide text-on-surface-variant">
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">call</span>
              (555) 123-4567
            </p>
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">mail</span>
              hello@groundedsanctuary.com
            </p>
            <a
              className="text-primary underline underline-offset-4 mt-2"
              href="#"
            >
              HIPAA Intake
            </a>
          </div>
        </div>

        {/* Column 3 — Office Hours */}
        <div className="flex flex-col gap-4">
          <h4 className="font-headline text-lg text-primary">Office Hours</h4>
          <div className="flex flex-col gap-2 font-label text-xs tracking-wide text-on-surface-variant">
            <p>Mon - Thu: 9:00 AM - 5:00 PM</p>
            <p>Friday: 9:00 AM - 1:00 PM</p>
            <p>Sat - Sun: Closed</p>
          </div>
        </div>

        {/* Column 4 — Location */}
        <div className="flex flex-col gap-4">
          <h4 className="font-headline text-lg text-primary">Location</h4>
          <div className="flex flex-col gap-4">
            <div className="rounded-xl overflow-hidden h-32 bg-surface-container-highest grayscale contrast-125 opacity-70">
              <img
                alt="Map showing office location"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbhxlmVO_-cKUF8uUDRrS1wvY1xggzsXyyvtRsBCyL4-5NubTMDVztyY9lEfA3v0A88I8ZhB9PLmldbfRh4g6crdW428WbDN3HtqiFy776Y9TTfGFrVV8dtbYaXLr4iZAJcX_Rorh-uyRRt-HeqC3BvfaAhWDyS3VQCcvOd4I_mwrNYDTv9NKxwSutj5fGJ28jF3TqNTGFtexLx1NP_P--XY7YFiv7jJ3P3ifNlFl6oMon0ga-34eiZR0J9z8SDB4lmjF2GMcuAyU"
              />
            </div>
            <p className="font-label text-xs tracking-wide text-on-surface-variant">
              1200 Healing Way, Suite 400<br />
              Austin, TX 78701
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-outline-variant/10 max-w-7xl mx-auto px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant/60">
          &copy; 2024 Grounded Sanctuary Psychiatry. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a
            href="#"
            className="text-[10px] tracking-widest uppercase text-primary font-bold hover:opacity-70 transition-colors"
          >
            988 Crisis Lifeline
          </a>
          <a
            href="#"
            className="text-[10px] tracking-widest uppercase text-primary font-bold hover:opacity-70 transition-colors"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}
