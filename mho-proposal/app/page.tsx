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

      {/* Services Section */}
    </main>
  )
}
