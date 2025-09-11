export default function Legal() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
        Legal Disclaimer
      </h1>

      <div className="mt-8 space-y-6">
        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
            This program, referred to as "Solotto," does not constitute a lottery or gambling operation under applicable law. Participation in Solotto does not involve any direct payment or fee for the opportunity to win a prize. Rather, any rewards distributed to participants are derived from standard transaction fees incurred during the normal course of trading the associated token. These fees are not an entry cost for a chance-based event, but a routine aspect of token transactions.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
            The use of the name "Solotto" is intended purely as a branding technique, combining the reference to the Solana blockchain ("Sol") with a term that evokes the concept of a reward or distribution ("Lotto"). It does not imply that the program is a lottery in the legal sense, but rather serves as a shorthand to communicate the idea of community rewards.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <p className="text-sm md:text-base text-foreground/80 leading-relaxed">
            Accordingly, Solotto functions as a rewards or loyalty distribution model rather than a lottery. We recommend that all participants consult with their own legal counsel to ensure they understand the nature of this rewards system in the context of their local regulations.
          </p>
        </section>
      </div>
    </main>
  );
}
