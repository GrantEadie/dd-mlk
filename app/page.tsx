"use client";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Daddy Milk",
    alternateName: "DMILK",
    url: "https://daddymilk.io",
    logo: "https://daddymilk.io/logo.png",
    description: "The smoothest memecoin cryptocurrency with 0% tax, locked liquidity, and a strong community of 69K+ holders.",
    sameAs: [
      "https://twitter.com/DaddyMilkToken",
      "https://t.me/DaddyMilkOfficial",
      "https://discord.gg/daddymilk",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      availableLanguage: "English",
    },
  };

  const tokenData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Daddy Milk Token",
    alternateName: "$DMILK",
    description: "Daddy Milk ($DMILK) is a cryptocurrency token with 1 billion total supply, 0% buy and sell tax, 95% liquidity pool, and transparent tokenomics.",
    brand: {
      "@type": "Brand",
      name: "Daddy Milk",
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "69000",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tokenData) }}
      />

      <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900">
      {/* Animated background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/4 -top-1/4 h-96 w-96 animate-pulse rounded-full bg-purple-500/30 blur-3xl" />
        <div className="absolute -right-1/4 top-1/3 h-[32rem] w-[32rem] animate-pulse rounded-full bg-blue-500/30 blur-3xl animation-delay-2000" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 animate-pulse rounded-full bg-pink-500/30 blur-3xl animation-delay-4000" />
      </div>

      {/* Navbar with glass effect */}
      <nav className="relative z-10 border-b border-white/10 backdrop-blur-xl" role="navigation" aria-label="Main navigation">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-400 to-pink-400" role="img" aria-label="Daddy Milk logo">
                <span className="text-xl" aria-hidden="true">🥛</span>
              </div>
              <h1 className="bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-2xl font-bold text-transparent">
                DADDY MILK
              </h1>
            </div>
            <div className="flex gap-4">
              <button className="rounded-full border border-white/20 bg-white/10 px-6 py-2 font-medium text-white backdrop-blur-md transition-all hover:bg-white/20" aria-label="Connect your cryptocurrency wallet">
                Connect Wallet
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 py-20" role="main">
        <article className="flex flex-col items-center text-center">
          {/* Glass card for hero content */}
          <header className="rounded-3xl border border-white/20 bg-white/10 p-12 backdrop-blur-xl">
            <div className="mb-6 inline-block rounded-full border border-purple-300/30 bg-purple-500/20 px-6 py-2 backdrop-blur-md">
              <span className="bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-sm font-semibold text-transparent">
                THE NEXT BIG MEMECOIN
              </span>
            </div>

            <h2 className="mb-6 bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-7xl font-bold leading-tight text-transparent md:text-8xl">
              Welcome to
              <br />
              DADDY MILK
            </h2>

            <p className="mx-auto mb-10 max-w-2xl text-xl text-purple-100/90">
              The smoothest, creamiest crypto experience you&apos;ll ever have.
              Join the lactose-intolerant revolution and moon with Daddy Milk cryptocurrency token.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <button className="group relative overflow-hidden rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-lg font-bold text-white transition-all hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50" aria-label="Buy DMILK cryptocurrency token now">
                <span className="relative z-10">Buy $DMILK</span>
                <div className="absolute inset-0 -z-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 transition-opacity group-hover:opacity-100" />
              </button>

              <button className="rounded-full border border-white/30 bg-white/10 px-8 py-4 text-lg font-bold text-white backdrop-blur-xl transition-all hover:bg-white/20" aria-label="View Daddy Milk price chart">
                View Chart
              </button>
            </div>
          </header>

          {/* Stats Glass Cards */}
          <section className="mt-16 w-full" aria-labelledby="stats-heading">
            <h3 id="stats-heading" className="sr-only">Daddy Milk Statistics</h3>
            <div className="grid w-full gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl transition-all hover:bg-white/15">
                <div className="mb-2 text-4xl font-bold text-white">$420M</div>
                <div className="text-purple-200">Market Cap</div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl transition-all hover:bg-white/15">
                <div className="mb-2 text-4xl font-bold text-white">69K+</div>
                <div className="text-purple-200">Holders</div>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl transition-all hover:bg-white/15">
                <div className="mb-2 text-4xl font-bold text-white">1000X</div>
                <div className="text-purple-200">Potential</div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="mt-24 w-full" aria-labelledby="features-heading">
            <h2 id="features-heading" className="mb-12 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-5xl font-bold text-transparent">
              Why Choose Daddy Milk Cryptocurrency?
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                { emoji: "🔒", title: "100% Safe", desc: "Liquidity locked, contract renounced for maximum security" },
                { emoji: "🚀", title: "Moon Mission", desc: "Built for exponential gains and long-term growth" },
                { emoji: "👥", title: "Strong Community", desc: "Active holders worldwide supporting Daddy Milk" },
                { emoji: "💎", title: "Diamond Hands", desc: "Long-term value creation for committed investors" },
                { emoji: "🎯", title: "Utility Coming", desc: "NFTs, staking, DeFi integration and more utilities" },
                { emoji: "🌟", title: "Transparent", desc: "Regular updates, AMA sessions, and open communication" },
              ].map((feature, i) => (
                <article
                  key={i}
                  className="group rounded-2xl border border-white/20 bg-white/5 p-8 backdrop-blur-xl transition-all hover:bg-white/10 hover:shadow-2xl"
                >
                  <div className="mb-4 text-5xl" role="img" aria-label={feature.title}>{feature.emoji}</div>
                  <h3 className="mb-2 text-xl font-bold text-white">{feature.title}</h3>
                  <p className="text-purple-200/80">{feature.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Tokenomics Glass Section */}
          <section className="mt-24 w-full rounded-3xl border border-white/20 bg-white/10 p-12 backdrop-blur-xl" aria-labelledby="tokenomics-heading">
            <h2 id="tokenomics-heading" className="mb-12 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-5xl font-bold text-transparent">
              Daddy Milk Tokenomics
            </h2>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-md">
                <div className="mb-3 text-3xl font-bold text-white">1,000,000,000</div>
                <div className="text-lg text-purple-200">Total Supply</div>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-md">
                <div className="mb-3 text-3xl font-bold text-white">0% Tax</div>
                <div className="text-lg text-purple-200">Buy & Sell</div>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-md">
                <div className="mb-3 text-3xl font-bold text-white">95%</div>
                <div className="text-lg text-purple-200">Liquidity Pool</div>
              </div>

              <div className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-md">
                <div className="mb-3 text-3xl font-bold text-white">5%</div>
                <div className="text-lg text-purple-200">Marketing</div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mt-24 w-full rounded-3xl border border-white/20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-16 backdrop-blur-xl" aria-labelledby="cta-heading">
            <h2 id="cta-heading" className="mb-6 text-5xl font-bold text-white">
              Ready to Join the Daddy Milk Community?
            </h2>
            <p className="mb-8 text-xl text-purple-100">
              Don&apos;t miss out on the creamiest gains in crypto. Buy Daddy Milk token today!
            </p>
            <button className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 px-12 py-5 text-xl font-bold text-white shadow-2xl shadow-purple-500/50 transition-all hover:scale-105 hover:shadow-purple-500/70" aria-label="Purchase Daddy Milk cryptocurrency now">
              Buy $DMILK Now
            </button>
          </section>
        </article>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mt-24 border-t border-white/10 backdrop-blur-xl" role="contentinfo">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-purple-200/60">
              © 2024 Daddy Milk. All rights reserved.
            </div>
            <nav className="flex gap-6" aria-label="Social media links">
              <a href="https://twitter.com/DaddyMilkToken" className="text-purple-200/60 transition-colors hover:text-white" aria-label="Follow Daddy Milk on Twitter">Twitter</a>
              <a href="https://t.me/DaddyMilkOfficial" className="text-purple-200/60 transition-colors hover:text-white" aria-label="Join Daddy Milk Telegram community">Telegram</a>
              <a href="https://discord.gg/daddymilk" className="text-purple-200/60 transition-colors hover:text-white" aria-label="Join Daddy Milk Discord server">Discord</a>
            </nav>
          </div>
        </div>
      </footer>

      <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
      </div>
    </>
  );
}
