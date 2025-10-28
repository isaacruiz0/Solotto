'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import './home.css';
import { 
  formatToDollars, 
  fetchLiveStats, 
  getWeeklyVolume, 
  calculatePrizePool, 
  calculateCountdown 
} from './utils';

export default function Home() {
  // State for live stats
  const [marketCap, setMarketCap] = useState<number>(0);
  const [volume24h, setVolume24h] = useState<number>(0);
  const [prizePool, setPrizePool] = useState<number>(0);
  
  // State for countdown
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  // State for calculator
  const [holdAmount, setHoldAmount] = useState<string>('');
  const [needToTrade, setNeedToTrade] = useState<string>('');

  const tokenAddress = 'HJSnJaQv3u4ZyvPXiQPTyBsYJpggWsZvVH8yedjBpump';
  const poolAddress = '2CqSCmGSa3V7mdbHSFftSVJJ9qpLyPK5TSSNSRCQWJte';

  // Fetch live stats on component mount
  useEffect(() => {
    const loadLiveStats = async () => {
      const stats = await fetchLiveStats(tokenAddress);
      if (stats) {
        setMarketCap(stats.marketCap);
        setVolume24h(stats.volume24h);
      }
    };
    
    loadLiveStats();
  }, []);

  // Calculate prize pool when market cap changes
  useEffect(() => {
    const loadPrizePool = async () => {
      if (marketCap > 0) {
        const weeklyVolume = await getWeeklyVolume(poolAddress);
        if (weeklyVolume) {
          const calculatedPrizePool = calculatePrizePool(weeklyVolume, marketCap);
          setPrizePool(calculatedPrizePool);
        }
      }
    };
    
    loadPrizePool();
  }, [marketCap]);

  // Update countdown every second
  useEffect(() => {
    const updateCountdown = () => {
      const countdownData = calculateCountdown();
      setCountdown(countdownData);
    };

    // Update immediately
    updateCountdown();
    
    // Then update every second
    const interval = setInterval(updateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, []);

  // Handle calculator input change
  const handleCalculatorChange = (value: string) => {
    setHoldAmount(value);
    const hold = parseFloat(value || '0');
    const pct = 50 / 100;
    const need = hold * pct;    
    setNeedToTrade(need.toLocaleString());
  };

  // Handle calculator button click
  const handleCalculate = () => {
    handleCalculatorChange(holdAmount);
  };
  return (
    <>
      <header>
        <nav>
          <div className="brand"><span className="gradient">SOLOTTO</span> <span className="gradient"> ($LOTTO)</span></div>
          <ul>
            <li><a href="#how">How it works</a></li>
            <li><a href="#raffle">Weekly raffle</a></li>
            <li><a href="#stats">Live stats</a></li>
            <li><a href="#rules">Rules</a></li>
            <li><a href="#calc">Turnover Calculator</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><Link href="/legal">Legal</Link></li>
            <li><Link href="/whitepaper">Whitepaper</Link></li>
            <li>
              <a
                href="https://solotto-lottery-dapp-frontend.vercel.app/"
                target="_blank"
                rel="noopener"
              >
                Lottery dApp
              </a>
            </li>
            <li>
              <a
                href="https://solotto-lottery-dapp-frontend.vercel.app/dashboard/history"
                target="_blank"
                rel="noopener"
              >
                Lottery History
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <main className="container">
        {/* HERO */}
        <section className="hero">
          <div>
            <h1><span className="gradient">Trade. Hold. Win.</span> Every Week.</h1>
            <p><b>Your wallet. Your trades. Your shot.</b> <span className="pill">Every trade is a ticket</span></p>
            <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", margin: "18px 0"}}>
              <div className="card stat" id="counter">
                <div className="label">Next Raffle In</div>
                <div className="value">
                  {`${countdown.days.toString().padStart(2, '0')}d ${countdown.hours.toString().padStart(2, '0')}h ${countdown.minutes.toString().padStart(2, '0')}m ${countdown.seconds.toString().padStart(2, '0')}s`}
                </div>
                <div style={{marginTop: "20px"}} className="card stat">
                  <div className="label">This Week's Prize Pool</div>
                  <div className="value">{formatToDollars(prizePool)}</div>
                </div>
                <div className="row">
                  <a className="btn" href="https://x.com/solottoonsol?s=21" target="_blank" rel="noopener">Follow on X</a>
                  <a className="btn" href="https://www.tiktok.com/@solottoonsol?_t=ZP-8zgJOjULk9X&_r=1" target="_blank" rel="noopener">Follow on tiktok</a>
                  <a className="btn" href="https://www.instagram.com/solottoonsol?igsh=bnY0YTFjbGxhdHQy&utm_source=qr" target="_blank" rel="noopener">Follow on instagram</a>
                  <a className="btn ghost" href="#rules">Read the Rules</a>
                </div>
              </div>
            </div>
          </div>
          <div className='card'>
            <Image className='w-[100%]' src='/supply_lock.webp' alt='10% supply lock' width={1024} height={1024}/>
            <p className='break-all'>CA: HJSnJaQv3u4ZyvPXiQPTyBsYJpggWsZvVH8yedjBpump</p>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="section">
          <h2 className="gradient">How it works</h2>
          <div className="grid three">
            <div className="card">
              <div className="pill">1</div>
              <h3>Buy $LOTTO</h3>
              <p className="label break-all">Grab your bag on Solana - CA: HJSnJaQv3u4ZyvPXiQPTyBsYJpggWsZvVH8yedjBpump</p>
            </div>
            <div className="card">
              <div className="pill">2</div>
              <h3>Trade to qualify</h3>
              <div style={{marginTop: "12px"}}>
                <div style={{marginBottom: "12px", display: "flex", alignItems: "flex-start"}}>
                  <span className="pill" style={{background: "rgba(20,241,149,.15)", color: "var(--accent)", marginRight: "8px", fontSize: "12px", minWidth: "20px", textAlign: "center"}}>•</span>
                  <span className="label" style={{lineHeight: "1.4"}}>Snapshot every Sunday – you must be holding at the time of the weekly snapshot.</span>
                </div>
                <div style={{marginBottom: "12px", display: "flex", alignItems: "flex-start"}}>
                  <span className="pill" style={{background: "rgba(20,241,149,.15)", color: "var(--accent)", marginRight: "8px", fontSize: "12px", minWidth: "20px", textAlign: "center"}}>•</span>
                  <span className="label" style={{lineHeight: "1.4"}}>To stay eligible, you need to trade ≥50% of your holdings during each raffle cycle (Mon–Sun).</span>
                </div>
                <div style={{display: "flex", alignItems: "flex-start"}}>
                  <span className="pill" style={{background: "rgba(20,241,149,.15)", color: "var(--accent)", marginRight: "8px", fontSize: "12px", minWidth: "20px", textAlign: "center"}}>•</span>
                  <span className="label" style={{lineHeight: "1.4"}}>If you enter a new week with the same holdings as last week, you still need to meet the 50% turnover requirement to qualify for the next raffle.</span>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="pill">3</div>
              <h3>Win the raffle</h3>
              <p className="label">Winners drawn live every Monday on X</p>
            </div>
          </div>
        </section>

        {/* WEEKLY RAFFLE */}
        <section id="raffle" className="section">
          <h2 className="gradient">Weekly raffle</h2>
          <div className="grid two">
            <div className="card">
              <h3>Timeline</h3>
              <ul>
                <li><span className="pill">Mon–Sun</span> Trade window open</li>
                <li><span className="pill">Sun</span> Snapshot of eligible wallets ( Approximately 5 P.M PST )</li>
                <li><span className="pill">Mon</span> Winners drawn live on X</li>
                <li><span className="pill">Tue</span> Prize payouts on-chain</li>
              </ul>
            </div>
            <div>
              <h3>Tiered prizes</h3>
              <div className="grid four" style={{marginTop: "16px"}}>
                <div className="card tier-card" style={{borderLeft: "4px solid #FFD700", position: "relative", overflow: "hidden"}}>
                  <div className="pill" style={{background: "rgba(255,215,0,.15)", color: "#FFD700", marginBottom: "12px"}}>Tier 1</div>
                  <div style={{fontSize: "14px", color: "var(--muted)", marginBottom: "8px"}}>Top 5%</div>
                  <div style={{fontSize: "18px", fontWeight: "900", marginBottom: "12px"}}>40% of pool</div>
                </div>

                <div className="card tier-card" style={{borderLeft: "4px solid #C0C0C0", position: "relative", overflow: "hidden"}}>
                  <div className="pill" style={{background: "rgba(192,192,192,.15)", color: "#C0C0C0", marginBottom: "12px"}}>Tier 2</div>
                  <div className='whitespace-nowrap' style={{fontSize: "14px", color: "var(--muted)", marginBottom: "8px"}}>Next 15%</div>
                  <div style={{fontSize: "18px", fontWeight: "900", marginBottom: "12px"}}>30% of pool</div>
                </div>

                <div className="card tier-card" style={{borderLeft: "4px solid #CD7F32", position: "relative", overflow: "hidden"}}>
                  <div className="pill" style={{background: "rgba(205,127,50,.15)", color: "#CD7F32", marginBottom: "12px"}}>Tier 3</div>
                  <div className='whitespace-nowrap' style={{fontSize: "14px", color: "var(--muted)", marginBottom: "8px"}}>Next 30%</div>
                  <div style={{fontSize: "18px", fontWeight: "900", marginBottom: "12px"}}>20% of pool</div>
                </div>

                <div className="card tier-card" style={{borderLeft: "4px solid var(--accent)", position: "relative", overflow: "hidden"}}>
                  <div className="pill" style={{background: "rgba(20,241,149,.15)", color: "var(--accent)", marginBottom: "12px"}}>Tier 4</div>
                  <div className='whitespace-nowrap' style={{fontSize: "14px", color: "var(--muted)", marginBottom: "8px"}}>Next 50%</div>
                  <div style={{fontSize: "18px", fontWeight: "900", marginBottom: "12px"}}>10% of pool</div>
                </div>
              </div>
              
            </div>
          </div>
        </section>

        {/* MINIMUM HOLDING REQUIREMENT */}
        <section className="section">
          <div className="container">
            <div className="card" style={{textAlign: "center", maxWidth: "800px", margin: "0 auto"}}>
              <h3 style={{fontSize: "20px", fontWeight: "700", marginBottom: "16px"}}>Minimum Holding Requirement</h3>
              <p style={{fontSize: "16px", lineHeight: "1.6", color: "var(--muted)"}}>
                To qualify for weekly drawings, each wallet must hold at least $50 USD worth of $LOTTO at the time of the snapshot. This threshold removes inactive "dust" wallets, keeping the drawing pool fair and giving engaged holders better odds of winning.
              </p>
            </div>
          </div>
        </section>

        {/* LIVE STATS */}
        <section id="stats" className="section">
          <h2 className="gradient">Live stats</h2>
          <div className="grid four">
            <div className="card center">
              <div className="label">Market Cap</div>
              <div className="value">{marketCap > 0 ? formatToDollars(marketCap) : 'Fetching...'}</div>
            </div>
            <div className="card center">
              <div className="label">24h Volume</div>
              <div className="value">{volume24h > 0 ? formatToDollars(volume24h) : 'Fetching...'}</div>
            </div>
            <div className="card center">
              <div className="label">Raffle Pool (est.)</div>
              <div className="value">{formatToDollars(prizePool)}</div>
            </div>
            {/* Removing this for now */}
            {/* <div className="card center"><div className="label">Winners Last Week</div><div className="value">4</div></div> */}
          </div>
        </section>

        {/* RULES */}
        <section id="rules" className="section">
          <h2 className="gradient">Rules (short)</h2>
          <div className="card">
            <ol>
              <li>Hold ≥ 0.025% of MC (T4 has a flat $50 minimum; dust wallets excluded)</li>
              <li>Trade ≥ 50% of your holdings within the cycle</li>
              <li>Be in the snapshot at week's end ( Approximately 5 P.M PST )</li>
              <li>Winners: 1 per tier (4 total)</li>
            </ol>
            <p className="label">Full rules in the whitepaper. Growth & Infrastructure wallet is public on Solscan.</p>
          </div>
        </section>

        {/* TURNOVER CALCULATOR */}
        <section id="calc" className="section">
          <h2 className="gradient">Turnover Calculator (what is 50% of your holdings?)</h2>
          <div className="card">
            <div className="row" style={{display: "flex", alignItems: "flex-end"}}>
              <div className="field" style={{flex: "1 1"}}>
                <label htmlFor="hold">Your current $LOTTO position</label>
                <input 
                  id="hold" 
                  type="number" 
                  min="0" 
                  step="0.01" 
                  placeholder="e.g., 400" 
                  value={holdAmount}
                  onChange={(e) => handleCalculatorChange(e.target.value)}
                />
              </div>
              <div className="field">
                <button className="btn" type="button" onClick={handleCalculate}>Calculate</button>
              </div>
            </div>
            <div className="grid three" style={{marginTop: "16px"}}>
              <div className="kpi card">
                <div className="label">You need to trade at least</div>
                <div className="v">{needToTrade ? `${needToTrade} tokens` : null}</div>
              </div>
              <div className="kpi card">
                <div className="label">Remember</div>
                <div className="v" style={{fontSize: "16px"}}>50% turnover meets eligibility.</div>
              </div>
            </div>
            <p className="label" style={{marginTop: "10px"}}>Note: Calculator is for guidance only; eligibility is verified on-chain
              at snapshot.</p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section">
          <h2 className="gradient">FAQ</h2>
          <div className="card"><b>Is this financial advice?</b><br /><span className="label">Solotto is a fun and safe way to sharpen your trading skills — while giving you a weekly chance to win the raffle. Trading and raffles carry risk.</span></div>
          <div className="card"><b>How are prizes funded?</b><br /><span className="label">From Pump.fun creator fees only. 70% →
              Raffle pool, 30% → Growth & Infra wallet.</span></div>
          <div className="card"><b>How is eligibility verified?</b><br /><span className="label">On-chain data checks ≥50% turnover
              <a href="https://solscan.io/"> solscan</a>. Reports posted weekly.</span></div>
          <div className="card"><b>Where do I see the treasury?</b><br /><span className="label">We'll publish the Growth & Infra
              wallet on Solscan at launch.</span></div>
          <div className="card">
            <b>How are winners selected?</b><br />
            <span className="label">
              <div style={{marginTop: "8px"}}>
                <strong>1. Wallet Extraction:</strong> All eligible wallets are pulled from Solscan.
              </div>
              <div style={{marginTop: "8px"}}>
                <strong>2. Filtering:</strong> Ineligible wallets (developer wallets, locked supply, and dust wallets) are removed.
              </div>
              <div style={{marginTop: "8px"}}>
                <strong>3. Tier Categorization:</strong> Remaining wallets are sorted into their respective tiers.
              </div>
              <div style={{marginTop: "8px"}}>
                <strong>4. Random Selection:</strong> One winner and two backup winners are chosen at random from each tier.
              </div>
              <div style={{marginTop: "8px"}}>
                <strong>5. Eligibility Check:</strong> The selected winner's wallet is reviewed to confirm:
                <ul style={{marginTop: "4px", paddingLeft: "20px"}}>
                  <li>It meets the 50% holding turnover requirement during the lottery period.</li>
                  <li>It held the correct amount of $LOTTO to qualify for its tier.</li>
                  <li>If either condition fails, the winner is disqualified and the next backup wallet is selected.</li>
                </ul>
              </div>
              <div style={{marginTop: "8px"}}>
                <strong>6. Announcement & Prize:</strong> Once verified, the winner is announced on X and their prize is sent.
              </div>
            </span>
          </div>
        </section>
      </main>

      <footer className="container">
        <div className="row" style={{color: "var(--muted)"}}>
          <div>© 2025 Solotto</div>
          <div>·</div>
          <Link href="/whitepaper">Whitepaper</Link>
          <div>·</div>
          <a href="#">Rules</a>
          <div>·</div>
          <a href="/legal">Legal</a>
          <div>·</div>
          <a href="https://x.com/solottoonsol?s=21" target="_blank" rel="noopener">Follow on X</a>
          <div>·</div>
          <a href="mailto:SolottoOnSol@gmail.com">Contact</a>
        </div>
      </footer>
    </>
  );
}
