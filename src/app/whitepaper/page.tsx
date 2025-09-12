export default function Whitepaper() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
        Solotto Whitepaper
      </h1>

      <div className="mt-8 space-y-10">
        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Overview</h2>
          <p className="mt-3 text-sm md:text-base text-foreground/80">
            Solotto is a raffle-based token protocol on the Solana blockchain. Instead of buying lottery tickets, you earn entries by trading, holding, and selling Solotto ($LOTTO). Each week, part of the trading volume funds a prize pool, and winners are chosen from eligible holders. This makes Solotto a gamified trading experience where traders can profit from swings and also have a chance at raffle prizes.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Fee Structure</h2>
          <p className="mt-3 text-sm md:text-base text-foreground/80">
            Pump.fun charges Creator, Protocol, and LP fees. Only the Creator fee funds Solotto’s raffle and infrastructure wallet. For example, at a $100k market cap, the Creator fee might be around 0.95%. This fee is used for the weekly prize pool and the growth wallet.
          </p>
          <p className="mt-3 text-sm md:text-base text-foreground/80">
          Note: Creator fees are dynamic and change based on the market cap of $LOTTO.
          For the full fee structure, visit: <a href="pump.fun/docs/fees">pump.fun/docs/fees</a>
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Prize Pool Formula</h2>
          <p className="mt-3 text-sm md:text-base text-foreground/80">
            The weekly prize pool is calculated as:
          </p>
          <p className="mt-2 rounded-lg border border-white/10 bg-white/5 p-4 font-mono text-sm">
            Weekly Prize Pool = (Weekly Trading Volume) × (Creator Fee %) × 70%
          </p>
          <p className="mt-2 text-xs md:text-sm text-foreground/70">
            (30% of the creator fee goes to the infrastructure wallet).
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Tier Prize Structure</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm md:text-base text-foreground/80">
            <li>Tier 1 (Top 5%): 40% of the prize pool.</li>
            <li>Tier 2 (Next 15%): 30% of the prize pool.</li>
            <li>Tier 3 (Next 30%): 20% of the prize pool.</li>
            <li>Tier 4 (Next 50%): 10% of the prize pool.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Roadmap and Future Plans</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm md:text-base text-foreground/80">
            <li>Phase 1: Launch with manual weekly raffles and gather feedback.</li>
            <li>Phase 2: Use the infrastructure wallet to grow and introduce more automation.</li>
            <li>Phase 3: Automate with smart contracts and keep the community involved in future expansions.</li>
          </ul>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Security and Fairness Measures</h2>
          <p className="mt-3 text-sm md:text-base text-foreground/80">
            We start with transparent, manual winner selection and plan to integrate on-chain randomness and smart contracts as we grow.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Community Involvement</h2>
          <p className="mt-3 text-sm md:text-base text-foreground/80">
            We’ll regularly seek community feedback and keep everyone involved in decisions about changes and new ideas.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Future Expansion</h2>
          <p className="mt-3 text-sm md:text-base text-foreground/80">
            We envision partnerships and new integrations with other Solana projects over time to expand the ecosystem.
          </p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-bold">Legal Disclaimer</h2>
          <p className="mt-3 text-sm md:text-base text-foreground/80">
            The name “Solotto” combines “Sol” and “lotto” for branding. This is not a traditional lottery. No tickets are sold; entries are earned via transaction activity. All rewards come from transaction fees, not lottery sales. We’ll remain transparent and communicate any changes through official channels.
          </p>
        </section>
      </div>
    </main>
  );
}