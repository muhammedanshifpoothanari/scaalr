"use client"

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">
              About SCAALR
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Engineering the Inevitable
            </h2>
            <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
              <p>
                SCAALR was founded by Adhin — a 3rd standard student with an extraordinary vision. 
                While others his age play with toys, Adhin is engineering them. And not just any 
                toys — machines designed to become the blueprint for tomorrow&apos;s transportation.
              </p>
              <p>
                What started as a passion for RC cars and drones has evolved into something much bigger: 
                a mission to build the future standard for how humanity moves. Adhin believes that great 
                ideas have no age limit, and that starting young means thinking without boundaries.
              </p>
              <p>
                &ldquo;Adults design what they know. I design what I imagine.&rdquo; This philosophy drives 
                SCAALR&apos;s radical approach — starting with RC vehicles and drones, perfecting every 
                detail, then scaling to full-size vehicles when the world is ready.
              </p>
            </div>

            {/* Adhin Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-foreground">8</div>
                <div className="mt-1 text-sm text-muted-foreground">Years Old</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground">1</div>
                <div className="mt-1 text-sm text-muted-foreground">Big Dream</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-foreground text-balance">2030</div>
                <div className="mt-1 text-sm text-muted-foreground">Full Scale Goal</div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative">
            <div className="aspect-square rounded-lg bg-secondary overflow-hidden">
              {/* Geometric pattern representing innovation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-3/4 h-3/4">
                  {/* Outer ring */}
                  <div className="absolute inset-0 border-2 border-foreground/10 rounded-full" />
                  {/* Middle ring */}
                  <div className="absolute inset-[15%] border-2 border-foreground/20 rounded-full" />
                  {/* Inner ring */}
                  <div className="absolute inset-[30%] border-2 border-foreground/30 rounded-full" />
                  {/* Core */}
                  <div className="absolute inset-[42%] bg-foreground/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold tracking-[0.2em] text-foreground/60">SCAALR</span>
                  </div>
                  {/* Cross lines */}
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-foreground/10" />
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-foreground/10" />
                </div>
              </div>
            </div>
            
            {/* Quote */}
            <div className="mt-8 p-6 border border-border rounded-lg bg-card">
              <blockquote className="text-foreground italic">
                &ldquo;Everyone says I&apos;m too young to build a car company. 
                I say I have more time than anyone to get it right.&rdquo;
              </blockquote>
              <cite className="mt-4 block text-sm text-muted-foreground not-italic">
                — Adhin, Founder & CEO
              </cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
