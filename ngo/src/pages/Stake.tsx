import { useState } from 'react'
import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { Lock, Clock, TrendingUp, Info } from 'lucide-react'
import { calculateVePars, formatNumber } from '@/lib/utils'

const lockPeriods = [
  { days: 30, label: '1 Month', multiplier: 0.14 },
  { days: 90, label: '3 Months', multiplier: 0.25 },
  { days: 180, label: '6 Months', multiplier: 0.35 },
  { days: 365, label: '1 Year', multiplier: 0.50 },
  { days: 730, label: '2 Years', multiplier: 0.71 },
  { days: 1460, label: '4 Years', multiplier: 1.00 },
]

export function Stake() {
  const { isConnected } = useAccount()
  const [parsAmount, setParsAmount] = useState('')
  const [migaAmount, setMigaAmount] = useState('')
  const [selectedPeriod, setSelectedPeriod] = useState(lockPeriods[3]) // Default 1 year

  const parsNum = parseFloat(parsAmount) || 0
  const migaNum = parseFloat(migaAmount) || 0
  const vePars = calculateVePars(parsNum, migaNum, selectedPeriod.days)

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="gradient-text">Stake for vePARS</span>
          </h1>
          <p className="text-white/60 mb-8">
            Lock your PARS and MIGA tokens together to earn vePARS governance power.
          </p>

          {!isConnected ? (
            <div className="glass-card p-12 text-center">
              <Lock className="w-12 h-12 text-pars-gold mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-4">Connect Your Wallet</h2>
              <p className="text-white/60 mb-6">
                Connect your EVM wallet to start staking PARS + MIGA.
              </p>
              <ConnectButton />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Token Inputs */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-pars-gold" />
                  Token Amounts
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-white/60 mb-2">PARS Amount</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={parsAmount}
                        onChange={(e) => setParsAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-pars-deep border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-pars-gold"
                      />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-pars-gold text-sm hover:underline">
                        MAX
                      </button>
                    </div>
                    <p className="text-xs text-white/40 mt-1">Balance: 0.00 PARS</p>
                  </div>

                  <div>
                    <label className="block text-sm text-white/60 mb-2">MIGA Amount</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={migaAmount}
                        onChange={(e) => setMigaAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-pars-deep border border-white/10 rounded-lg px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-pars-gold"
                      />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-pars-gold text-sm hover:underline">
                        MAX
                      </button>
                    </div>
                    <p className="text-xs text-white/40 mt-1">Balance: 0.00 MIGA</p>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-pars-gold/10 rounded-lg flex items-start gap-2">
                  <Info className="w-4 h-4 text-pars-gold mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-white/70">
                    vePARS is calculated using the minimum of your PARS and MIGA balances.
                    For maximum power, stake equal amounts.
                  </p>
                </div>
              </div>

              {/* Lock Period */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-pars-gold" />
                  Lock Period
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {lockPeriods.map((period) => (
                    <button
                      key={period.days}
                      onClick={() => setSelectedPeriod(period)}
                      className={`p-4 rounded-lg border transition-all ${
                        selectedPeriod.days === period.days
                          ? 'border-pars-gold bg-pars-gold/10'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <p className="font-semibold">{period.label}</p>
                      <p className="text-sm text-white/60">{(period.multiplier * 100).toFixed(0)}% power</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview */}
              <div className="glass-card p-6">
                <h2 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-pars-gold" />
                  Staking Preview
                </h2>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-white/60">PARS to lock</span>
                    <span>{formatNumber(parsNum)} PARS</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">MIGA to lock</span>
                    <span>{formatNumber(migaNum)} MIGA</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Lock duration</span>
                    <span>{selectedPeriod.label}</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex justify-between">
                    <span className="text-white/60">vePARS received</span>
                    <span className="text-xl font-bold gradient-text">{formatNumber(vePars)}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={parsNum === 0 || migaNum === 0}
                className="w-full py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {parsNum === 0 || migaNum === 0 ? 'Enter Amounts' : 'Stake for vePARS'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
