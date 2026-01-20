import { Shield, Wallet, Scale, Heart, BookOpen, Microscope, Building, Mail, Landmark, BarChart3 } from 'lucide-react'

const daos = [
  {
    symbol: 'KHAZ',
    persian: 'خزانه',
    name: 'Treasury',
    icon: Wallet,
    allocation: '25%',
    description: 'Manages diversified reserves and protocol revenue distribution.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'WAQF',
    persian: 'وقف',
    name: 'Endowment',
    icon: Landmark,
    allocation: '15%',
    description: 'Long-horizon venture investments and multi-generational wealth.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'SAL',
    persian: 'سلامت',
    name: 'Health',
    icon: Heart,
    allocation: '10%',
    description: 'Medical aid, mental health support, and healthcare infrastructure.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'DAN',
    persian: 'دانش',
    name: 'Research',
    icon: Microscope,
    allocation: '10%',
    description: 'Academic grants, research funding, and knowledge preservation.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'SAZ',
    persian: 'سازندگی',
    name: 'Infrastructure',
    icon: Building,
    allocation: '10%',
    description: 'Technical infrastructure, procurement, and development.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'FARH',
    persian: 'فرهنگ',
    name: 'Culture',
    icon: BookOpen,
    allocation: '7%',
    description: 'Arts grants, cultural preservation, and heritage programs.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'AMN',
    persian: 'امنیّت',
    name: 'Security',
    icon: Shield,
    allocation: '5%',
    description: 'Security audits, protection protocols, and emergency response.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'DAD',
    persian: 'داد',
    name: 'Governance',
    icon: Scale,
    allocation: '5%',
    description: 'Governance tooling, voting infrastructure, and coordination.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'MIZ',
    persian: 'میزان',
    name: 'Integrity',
    icon: BarChart3,
    allocation: '5%',
    description: 'Impact audits, transparency reports, and accountability.',
    tvl: '$0',
    members: 0,
  },
  {
    symbol: 'PAY',
    persian: 'پیام',
    name: 'Consular',
    icon: Mail,
    allocation: '3%',
    description: 'Chapter coordination, legal aid, and diaspora services.',
    tvl: '$0',
    members: 0,
  },
]

export function DAOs() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">The Ten DAOs</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              Each DAO operates as an ERC-4626 vault on EVM chains, with specialized focus
              and transparent allocation from protocol revenue.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {daos.map((dao) => (
              <div key={dao.symbol} className="glass-card p-6 hover:border-pars-gold/30 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pars-gold/20 to-pars-bronze/20 flex items-center justify-center flex-shrink-0">
                    <dao.icon className="w-6 h-6 text-pars-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-lg">{dao.symbol}</h3>
                      <span className="text-pars-gold text-sm">{dao.persian}</span>
                      <span className="text-white/40 text-sm">({dao.name})</span>
                    </div>
                    <p className="text-white/60 text-sm mb-4">{dao.description}</p>
                    <div className="flex gap-4 text-sm">
                      <div>
                        <span className="text-white/40">Allocation: </span>
                        <span className="text-pars-gold font-semibold">{dao.allocation}</span>
                      </div>
                      <div>
                        <span className="text-white/40">TVL: </span>
                        <span className="font-semibold">{dao.tvl}</span>
                      </div>
                      <div>
                        <span className="text-white/40">Members: </span>
                        <span className="font-semibold">{dao.members}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Emergency Reserve */}
          <div className="mt-8 p-6 border border-pars-gold/20 rounded-lg bg-pars-gold/5">
            <div className="flex items-center gap-3 mb-2">
              <Shield className="w-6 h-6 text-pars-gold" />
              <h3 className="font-bold text-lg">Emergency Reserve</h3>
              <span className="text-pars-gold">5%</span>
            </div>
            <p className="text-white/60">
              Reserved for rapid humanitarian response. Can be deployed within 24 hours
              with multi-sig approval during declared emergencies.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
