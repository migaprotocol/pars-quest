import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Vote, Coins, Users, Lock, Zap } from 'lucide-react'

const stats = [
  { label: 'Total Staked', value: '$0', change: '—' },
  { label: 'vePARS Holders', value: '0', change: '—' },
  { label: 'Active Proposals', value: '0', change: '—' },
  { label: 'DAOs Live', value: '10', change: 'All active' },
]

const features = [
  {
    icon: Lock,
    title: 'Vote-Escrow Staking',
    description: 'Lock PARS + MIGA together to earn vePARS governance power. Longer locks = more influence.',
  },
  {
    icon: Vote,
    title: 'DAO Governance',
    description: 'Direct your vePARS to vote on proposals across 10 specialized DAOs serving the diaspora.',
  },
  {
    icon: Coins,
    title: 'Multi-Chain',
    description: 'PARS lives on Ethereum, Arbitrum, Base, Polygon, and Lux Network. One token, many chains.',
  },
  {
    icon: Shield,
    title: 'Privacy-Preserving',
    description: 'Shielded voting on Lux T-Chain. Your vote counts, your identity stays private.',
  },
  {
    icon: Users,
    title: 'Chapter Gauges',
    description: 'Community chapters earn PARS emissions based on their vePARS weight and activity.',
  },
  {
    icon: Zap,
    title: 'Real Utility',
    description: 'PARS powers humanitarian aid, cultural preservation, and civic infrastructure.',
  },
]

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pars-gold/10 border border-pars-gold/20 mb-8">
            <span className="text-pars-gold text-sm font-medium">MIGA Protocol Governance</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">پارس</span>
            <br />
            <span className="text-white">Stake. Vote. Build.</span>
          </h1>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
            PARS is the governance token of the MIGA Protocol. Lock PARS with MIGA to earn vePARS
            and shape the future of Persian civic infrastructure.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/stake"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Start Staking
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/governance"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/5 transition-colors"
            >
              View Proposals
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
                <p className="text-pars-gold text-xs mt-1">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* vePARS Formula */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="glass-card p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
              The vePARS Formula
            </h2>
            <div className="bg-pars-deep/50 rounded-lg p-6 font-mono text-center mb-6">
              <p className="text-xl md:text-2xl text-pars-gold">
                vePARS = min(PARS, MIGA) × √(lock_duration / max_duration)
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-pars-gold font-semibold mb-2">Balance Requirement</p>
                <p className="text-white/70 text-sm">
                  Need both PARS and MIGA—whales without MIGA cannot dominate.
                </p>
              </div>
              <div>
                <p className="text-pars-gold font-semibold mb-2">Time Commitment</p>
                <p className="text-white/70 text-sm">
                  Longer locks earn more power. Maximum 4-year lock.
                </p>
              </div>
              <div>
                <p className="text-pars-gold font-semibold mb-2">Diminishing Returns</p>
                <p className="text-white/70 text-sm">
                  Square root prevents any single entity from capturing governance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Why PARS?</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card p-6">
                <feature.icon className="w-10 h-10 text-pars-gold mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to participate?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Connect your wallet, stake PARS + MIGA, and join thousands of Persians
            building the future.
          </p>
          <Link
            to="/stake"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity glow-gold"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
