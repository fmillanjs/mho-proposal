export default function SmokeTest() {
  return (
    <main className="min-h-screen bg-background p-12">
      <h1 className="font-headline text-5xl font-bold text-primary italic mb-4">
        Grounded Sanctuary
      </h1>
      <p className="font-body text-base text-on-surface mb-6">
        This body copy uses Manrope 400. Design system tokens are loading correctly.
      </p>
      <div className="flex items-center gap-2 text-tertiary">
        <span className="material-symbols-outlined">favorite</span>
        <span className="font-label text-sm font-semibold tracking-widest uppercase">
          Material Symbols Active
        </span>
      </div>
      <div className="mt-8 px-6 py-4 bg-primary text-on-primary rounded-full inline-block font-label text-sm font-semibold">
        Primary Button Token
      </div>
    </main>
  )
}
