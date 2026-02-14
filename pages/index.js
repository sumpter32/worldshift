import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>WorldShift - Coming Soon</title>
        <meta name="description" content="Fix broken worlds. Find your way home." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#00ff88" />
      </Head>
      <main className="container">
        <div className="glow"></div>
        <div className="content">
          <h1 className="title">
            WORLD<span className="accent">SHIFT</span>
          </h1>
          <p className="tagline">Fix broken worlds. Find your way home.</p>
          
          <div className="portal">
            <div className="ring ring1"></div>
            <div className="ring ring2"></div>
            <div className="ring ring3"></div>
            <div className="core"></div>
          </div>
          
          <div className="features">
            <div className="feature">
              <span className="emoji">🌍</span>
              <span>Location-Based Adventure</span>
            </div>
            <div className="feature">
              <span className="emoji">🤖</span>
              <span>AI-Driven Narrative</span>
            </div>
            <div className="feature">
              <span className="emoji">⚡</span>
              <span>Quantum Leap Mechanics</span>
            </div>
          </div>
          
          <p className="coming">Coming 2026</p>
          
          <div className="echo">
            <p className="echo-text">
              "There are worlds that need you. Realities where one choice 
              can change everything. Are you ready to shift?"
            </p>
            <p className="echo-sig">— Echo</p>
          </div>
        </div>
      </main>
    </>
  )
}
