export default function AboutPage() {
  return (
    <main className="pt-32">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 mb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="text-primary font-bold tracking-widest uppercase text-xs">A Human Approach to Healing</span>
            <h1 className="text-5xl md:text-6xl font-serif text-on-background leading-tight">Finding Your Roots in a Restless World.</h1>
            <p className="text-lg text-on-surface-variant leading-relaxed max-w-xl">
              At Grounded Sanctuary, we believe psychiatry should feel less like a clinical transaction and more like a return to oneself. Our space is built on the pillars of empathy, evidence, and environmental calm.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-secondary-container/30 rounded-full blur-3xl"></div>
            <img
              className="relative w-full h-[500px] object-cover rounded-xl shadow-lg"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnV7t8ZDOeCDtpWakRlNNqUMNVgywhZGeTAQP8NR33ohUeegDif3y-earJ2v9UGRnTQPjBjAQUk25RL8_oVusof_Hsuw6osElQhh-LfOzsG9GFTe-Hun2WvzWXoMPBkZbg1mlYQ4oa6m9gSZEWd3EFz7za6cf9XZVF-iM83LTYSUQrWTrPbomfaXlwIMNnXLdzp9U3Oy2QJ628vUNQR9Nm49l2bNE25C8zz0yFMzstJKxMv2SaqDVPLlc0dBPijnrKxxTpxXzmT1E"
              alt="Interior of a modern therapist office with soft linen seating and natural sunlight"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="bg-surface-container py-32 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4">Our Mission &amp; Vision</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">We are redefining the psychiatric experience by prioritizing the intersection of clinical excellence and soulful care.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Mission Card */}
            <div className="md:col-span-2 bg-surface-container-lowest p-12 rounded-xl border border-outline-variant/10 shadow-sm flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-tertiary-container text-4xl mb-6">psychology</span>
                <h3 className="text-3xl font-serif mb-6">The Restorative Path</h3>
                <p className="text-on-surface-variant leading-relaxed text-lg">
                  Our mission is to provide a sanctuary where mental health is treated with the same reverence as physical health. We move beyond symptoms to see the whole person, integrating modern medicine with holistic wellness practices.
                </p>
              </div>
              <div className="mt-12 flex gap-4 overflow-hidden">
                <img
                  className="w-1/3 h-32 object-cover rounded-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWd6fJvVrj4y_eJLUJvbMtQoBAa5Liznvw2rPQHiKvv_Jv9pg2cbAxJGLbArWly3ixYEvGyR1ffDNAUpqEwtphL5pkezgm0Z3emy8ApRVqfDHuNmovxZWve17yfLsgGmaGfh8OplSBGDYrU1Lrqqax525d157T5Y-OObwVfXeZzMC2hn0fWCkbICnE68S0XIOuX3Ldcy_4Y6I-AQAiSPZmr1A-ShRBugsfLzjqYJOBstOR6GNh9_ATmFS4Jx3YmBcf6MM8sf2OrV4"
                  alt="Close up of hands holding a warm cup of herbal tea"
                />
                <img
                  className="w-2/3 h-32 object-cover rounded-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeKup3zuOvUjUw_ewSOFoHLaMqmJkszKPVlanQmbKaanwZKt9JXteSvzB_2KZ_ZQSjV70_LGE-9aXbackIJ584C11bGK56jp8DSWIr-u4O73CnPhVDFRChw7mi_l8WZfLXVttiHD_fpmBd2idMd74kqr6pVYOtBqbTe8K7aRTnk384juITVWFtc1I5t4n1iLf6HOLciXGO8vUYP7mzxOa_c8YxygcC-7FCr9nZD_jcmYvumt9sq7Ip9MRXTJ3Os6Ga1cXxHqKyIYM"
                  alt="Person meditating in a sunlit room"
                />
              </div>
            </div>

            {/* Vision Card */}
            <div className="bg-primary text-on-primary p-12 rounded-xl flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-serif mb-6">Our Vision</h3>
                <p className="opacity-90 leading-relaxed">
                  A world where seeking mental health support is as natural and restorative as a walk through a quiet forest. We envision a healthcare system built on transparency, safety, and deep human connection.
                </p>
              </div>
              <div className="absolute -bottom-10 -right-10 opacity-20">
                <span className="material-symbols-outlined text-[12rem]">eco</span>
              </div>
            </div>

            {/* Value Card 1 — Radical Empathy */}
            <div className="bg-surface-container-low p-8 rounded-xl hover:bg-surface-container-lowest transition-colors group">
              <h4 className="font-serif text-xl mb-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">auto_awesome</span>
                Radical Empathy
              </h4>
              <p className="text-sm text-on-surface-variant">We listen not just to diagnose, but to understand the lived experience behind every story.</p>
            </div>

            {/* Value Card 2 — Evidence Based */}
            <div className="bg-surface-container-low p-8 rounded-xl hover:bg-surface-container-lowest transition-colors group">
              <h4 className="font-serif text-xl mb-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">balance</span>
                Evidence Based
              </h4>
              <p className="text-sm text-on-surface-variant">Compassion is grounded in clinical rigor and the latest psychiatric research.</p>
            </div>

            {/* Value Card 3 — Nature Integrated */}
            <div className="bg-surface-container-low p-8 rounded-xl hover:bg-surface-container-lowest transition-colors group">
              <h4 className="font-serif text-xl mb-3 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">filter_vintage</span>
                Nature Integrated
              </h4>
              <p className="text-sm text-on-surface-variant">Our environments and treatment plans respect the biological rhythm of the natural world.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Meet the Team Section */}
      <section className="max-w-7xl mx-auto px-8 py-32">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl font-serif mb-6">Guided by Experts, Led by Heart.</h2>
            <p className="text-on-surface-variant">Meet the clinicians who call Grounded Sanctuary home. Each practitioner is selected for their exceptional credentials and their commitment to compassionate care.</p>
          </div>
          <div className="flex gap-2">
            <button aria-label="Previous provider" className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">west</span>
            </button>
            <button aria-label="Next provider" className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">east</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">

          {/* Provider 1 — Dr. Elena Thorne */}
          <div className="group">
            <div className="relative mb-6 overflow-hidden" style={{ borderRadius: '1rem 1rem 1rem 0' }}>
              <img
                className="w-full h-[450px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf0Ts9kw-FOKfM9VLIg-7-PBhFjLJ71772oIOUThwcMpFcRsxxtg39tq5w_Ey7ZSzwCEQzEd-Sv5rQQ-Ne7bAqDgf2F9x850SyAG9l_mlnwXPDOS2D4CzDDTL5xXqpPVpKAiz-mHOmZNUV3M_v5s3YQDrgapIiIV1ZfNQx2_lkjnByufm9MfXKfswgBxXUdJZYwrp2UrBxqPO680odrM5ZJ4gmZL3HbQtbddaXFlbUD7vzFMxiu30FVj3nveTdHC7CMtFqEcczng4"
                alt="Dr. Elena Thorne"
              />
              <div className="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-primary">Founding Partner</div>
            </div>
            <h3 className="text-2xl font-serif">Dr. Elena Thorne, MD</h3>
            <p className="text-primary font-medium mb-4">Adult &amp; Holistic Psychiatry</p>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Specializing in anxiety and burnout, Dr. Thorne integrates nutritional psychiatry with traditional psychotherapy to restore balance.</p>
            <a className="text-sm font-bold border-b-2 border-secondary-container pb-1 hover:text-secondary transition-colors inline-block" href="#">View Full Bio</a>
          </div>

          {/* Provider 2 — Julian Aris */}
          <div className="group mt-12 md:mt-0">
            <div className="relative mb-6 overflow-hidden" style={{ borderRadius: '1rem 1rem 1rem 0' }}>
              <img
                className="w-full h-[450px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw4ABZlb8mhBb2YOZWZ539VSwkjrTArDz1PmVY3hcCsmE81lmg0Rck-mfYTlq72Ehg8FesnTiRtO4eijdr4TrL2IZXWLIveNiyVwOuOv0WX0aZf_Vc65uMvnT_1y5f-4k6Onsnp4NDAfL7x8oeEw2k-3zkAbm9j_ljoYYE6TIdjQ-_ROfG2Nf_xahw-MMw4bP9D_28iHo7sM7-zDvPmxHcyUw7WrLo3mjijH1zTJf24Kbys2pDA0Bjr6IiRKVzCMxPQKVvGDxlJCU"
                alt="Julian Aris, PMHNP"
              />
              <div className="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-primary">Senior Clinician</div>
            </div>
            <h3 className="text-2xl font-serif">Julian Aris, PMHNP</h3>
            <p className="text-primary font-medium mb-4">Adolescent Care &amp; ADHD</p>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Julian focuses on neurodiversity-affirming care, helping young adults navigate life&apos;s transitions with confidence and clarity.</p>
            <a className="text-sm font-bold border-b-2 border-secondary-container pb-1 hover:text-secondary transition-colors inline-block" href="#">View Full Bio</a>
          </div>

          {/* Provider 3 — Sarah Jenlow */}
          <div className="group mt-12 lg:mt-0">
            <div className="relative mb-6 overflow-hidden" style={{ borderRadius: '1rem 1rem 1rem 0' }}>
              <img
                className="w-full h-[450px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgxExAraTSlrcHvq7OIZHMM-gxMBXb97QrFy3DAHjx31hJx75UG7YCNhGS9DaV29dJ5zWTOdgUCMpU-Xc7l2o__crCseCWhVxd1Tevp1XuM63-cwnmqC7UTZ0UpB6Tpu1eB1hnPXDDEezrU9dReLo0RG1N32hPxBY0u2Wy1Avp8Cudv5Ip_xybEtXdqFJZ2jCkQQej4gJh-3-_JvyrIU4S_jKtHqbG4lXPLP8_3jUN47-HrV45bs5CCsZr0tZceMt7QBdC8kJPg3s"
                alt="Sarah Jenlow, LCSW"
              />
              <div className="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest text-primary">Director of Wellness</div>
            </div>
            <h3 className="text-2xl font-serif">Sarah Jenlow, LCSW</h3>
            <p className="text-primary font-medium mb-4">Somatic Therapy &amp; Trauma</p>
            <p className="text-on-surface-variant text-sm leading-relaxed mb-6">Sarah&apos;s work bridges the gap between the mind and body, using somatic experiencing to help patients heal from deep-seated trauma.</p>
            <a className="text-sm font-bold border-b-2 border-secondary-container pb-1 hover:text-secondary transition-colors inline-block" href="#">View Full Bio</a>
          </div>

        </div>
      </section>

      {/* The Space Section */}
      <section className="bg-surface-container-low py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 space-y-6">
              <h2 className="text-4xl font-serif">A Space Designed for Stillness.</h2>
              <p className="text-on-surface-variant">We believe your environment is the first step in your treatment. Our office uses tactile materials, intentional lighting, and acoustic softening to create immediate relief upon entry.</p>
              <div className="pt-8 grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-surface-container-lowest rounded-xl">
                  <span className="block text-2xl font-serif text-primary">12</span>
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant">Therapy Suites</span>
                </div>
                <div className="text-center p-4 bg-surface-container-lowest rounded-xl">
                  <span className="block text-2xl font-serif text-primary">2</span>
                  <span className="text-xs uppercase tracking-widest text-on-surface-variant">Outdoor Patios</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 gap-4">
              <img
                className="w-full h-80 object-cover rounded-xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmfvruaLKHKZ-PKHrrDRMCuOUF5jaiwUUq-8n_Wd0YrlZ-pIOC3UW5kbQaMFxt84NK9WZTt-Msihrwfgadiqcb_aLaE9s3pIXeJPdDNtqbt3tIduv0WdqeAAwCItlngPOCw6Zr0RCq7qUWUWpei8hJAdG8Uh5iIQFKb0SMCWxziqSJzuvuF3J8VNk2Tved30Aq6co84Nw1tilmnHrYW2_MFET8G0XBK-486Has5KrNVyCnWiGfZMLpPYyUge-Kvc53BQlY5-6nXg4"
                alt="Light-filled waiting area"
              />
              <img
                className="w-full h-80 object-cover rounded-xl mt-12"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp70J6p9Xxm46-eh_RDED6CrkoRobiR60N-2XM1kIsDbLjsnMiO_PqB2sqZVHPYLHD8FxE3Km5D-rzTSmt22iIjnzyChjs2SRt7Eynq_cdO6Am3qOuBM0vM7aCLntn7G9N--5F-wgmjMTZuXWiNsTIHCPKTgBQzBbR06Zsn8R30c5jA7cULQhKAuRQ4cHpjV3Te_68zN_xXvIvwQDR1iQaif5QKSj1pZUhxwvUiRk1CrbzBDKphVRtF8ueiAa3Gs7izf5xQvZWhHo"
                alt="Natural stone textures and soft linen"
              />
              <img
                className="w-full h-80 object-cover rounded-xl -mt-12"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuARJheqPD166wCK79oo1Rt7UtiuDSdmNG4aOlJAD3Dxhj7DIHQyJZcQhs-rBQrb_-jHwLHL_mzU_tZ_ux9cGWe2szQRB3N58sqT8cF4XxKcva57w2DdbHdTVC4j7_tl2Aoqus1FM078q2ZA14eXV1J2sjbtEWR-8SqeIOyzcbV459yRF-X428Zc7GRDamyZYalFL5dIWCJXqhm8891pFdl-Gug3H9uRIXuZH3l7RbdXu4fYNEnHMHCh-qWaC_x6sWGzM7_r_sGsTss"
                alt="Cozy library area with armchair"
              />
              <img
                className="w-full h-80 object-cover rounded-xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf4Xt-DX3Xf8uQ7GjEps_o99tDWYFRBXdsJGyJ3W0AkwAW94bc42qs95CEQIGxrqZKxi2zdrb9MwJkPDFBpLXhvj7-C_gK0wX94ZCih8PF2vIztAGu59VHvXlwYjE0QXAOgCtvZC1-6UHKaWV6Qz1HFUqt5_plJhr-8SYokyhDRsGVAuqHRygf7tf--NXdPLUKKaUvQtuSTiWu43jbc7y77m0w1NKxyU8IMIhKQOc4VPf26A3hVRMnjUQ-0s1KMbonafRTbePIkJA"
                alt="Zen garden view from floor-to-ceiling window"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 text-center max-w-4xl mx-auto px-8">
        <h2 className="text-4xl font-serif mb-8">Begin Your Journey to Higher Ground.</h2>
        <p className="text-lg text-on-surface-variant mb-12 leading-relaxed">Whether you&apos;re looking for support for yourself or a loved one, our doors are open. We offer in-person consultations in our serene Portland office and telehealth for all Oregon residents.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/contact" className="bg-primary text-on-primary px-10 py-4 rounded-full font-medium shadow-lg hover:shadow-xl transition-all">Schedule an Intake</a>
          <a href="/contact" className="bg-surface-container-high text-primary px-10 py-4 rounded-full font-medium hover:bg-surface-variant transition-colors">Our Office Location</a>
        </div>
      </section>

    </main>
  )
}
