export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="grid items-center gap-8 pt-6 md:grid-cols-[1fr_minmax(0,420px)] md:gap-12 md:pt-12"
    >
      <img
        src="/images/photo-arnaud-840.webp"
        srcSet="/images/photo-arnaud-320.webp 320w, /images/photo-arnaud-840.webp 840w"
        sizes="(min-width: 768px) 420px, 160px"
        width={420}
        height={420}
        alt="Portrait d'Arnaud Bourgoin, souriant, en chemise blanche"
        fetchPriority="high"
        className="aspect-square w-40 rounded-full object-cover md:order-2 md:w-full md:max-w-[420px] md:justify-self-end"
      />

      <div>
        <p className="badge mb-5 text-accent">Développeur Web · Nancy</p>
        <h1
          id="hero-title"
          className="font-display text-[40px] leading-[1.05] font-bold tracking-tight text-balance md:text-[60px]"
        >
          Bonjour, moi c'est Arnaud.
        </h1>
        <p className="mt-5 max-w-[540px] text-[15px] leading-relaxed text-ink-soft md:text-lg">
          Développeur web full-stack chez All in Box, formé en alternance chez Orange et Tech4Gaia.
          Je conçois des applications web de bout en bout, du cadrage du besoin à la mise en ligne.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="btn btn-solid">
            Me contacter
          </a>
          <a href="#parcours" className="btn btn-outline">
            Voir mon parcours
          </a>
        </div>
      </div>
    </section>
  )
}
