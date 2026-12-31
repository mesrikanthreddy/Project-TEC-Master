document.getElementById("app").innerHTML = `
  <nav class="navbar">
    <div class="nav-inner">
      <a href="#top" class="brand">
        <span class="brand-mark">YT</span>
        <span>YTT GLOBAL <span class="brand-divider">/</span> Project-TEC</span>
      </a>
      <div class="nav-links">
        <a href="./theory/index.html">01. Field Manual</a>
        <a href="./story/index.html">02. Case Lab</a>
        <a href="https://ytt.global" target="_blank" rel="noopener" class="nav-pill">YTT.GLOBAL &#8599;</a>
      </div>
    </div>
  </nav>

  <header class="hero" id="top">
    <div class="eyebrow"><span class="dot"></span> PROJECT-TEC // PRACTICAL CYBERSECURITY TRAINING</div>
    <h1>TEC-Trace: <span>Digital Forensics &amp; Incident Response</span></h1>
    <p class="hero-sub">
      Built around real operational workflows. Master evidence preservation, volatile memory rules, and cryptographic integrity&mdash;then apply them in a live breach simulation.
    </p>
    <div class="hero-actions">
      <a href="./theory/index.html" class="btn-primary">Start Phase 01: Field Manual &rarr;</a>
      <a href="./story/index.html" class="btn-secondary">Launch Case #042 Simulation</a>
    </div>
  </header>

  <section class="process-strip">
    <div class="process-grid">
      <div class="process-step">
        <div class="step-code">01 // ACQUIRE</div>
        <h3>Preserve Evidence Integrity</h3>
        <p>Understand Order of Volatility (RFC 3227), write-blocking, and bit-stream imaging before touching live systems.</p>
      </div>
      <div class="process-step">
        <div class="step-code">02 // ANALYZE</div>
        <h3>Inspect System &amp; Memory Artifacts</h3>
        <p>Trace unauthorized execution across RAM dumps, file headers, and system logs without altering timestamps.</p>
      </div>
      <div class="process-step">
        <div class="step-code">03 // VERIFY</div>
        <h3>Prove Chain of Custody</h3>
        <p>Generate cryptographic SHA-256 fingerprints and document findings that hold up under enterprise audit.</p>
      </div>
    </div>
  </section>

  <main class="modules-section">
    <div class="section-header">
      <h2>Course Architecture</h2>
      <p>Two structured tracks taking you from foundational forensic standards to hands-on incident investigation.</p>
    </div>

    <div class="tracks">
      <article class="card">
        <div>
          <span class="card-badge">PHASE 01 // THEORY &amp; STANDARDS</span>
          <h3>Forensic Field Manual</h3>
          <p>Interactive reference modules covering the core methodologies required before examining compromised enterprise infrastructure.</p>
          <ul class="outcomes">
            <li><span>&rarr;</span> Order of Volatility interactive pyramid</li>
            <li><span>&rarr;</span> Cryptographic hashing &amp; bit-level integrity</li>
            <li><span>&rarr;</span> Write-blocking &amp; chain of custody protocols</li>
          </ul>
        </div>
        <a href="./theory/index.html" class="card-link">Open Field Manual &rarr;</a>
      </article>

      <article class="card simulation">
        <div>
          <span class="card-badge">PHASE 02 // APPLIED SIMULATION</span>
          <h3>Case #042: The Midnight Exfiltration</h3>
          <p>Step into an active incident response scenario. Execute real forensic checks in an interactive browser terminal to uncover how the breach occurred.</p>
          <ul class="outcomes">
            <li><span>&rarr;</span> Scroll-driven enterprise breach investigation</li>
            <li><span>&rarr;</span> Live browser-native SHA-256 hash verification</li>
            <li><span>&rarr;</span> Command-line artifact triage &amp; clue tracking</li>
          </ul>
        </div>
        <a href="./story/index.html" class="card-link">Enter Case Simulation &rarr;</a>
      </article>
    </div>
  </main>

  <footer>
    <div class="footer-inner">
      <div>&copy; 2026 <strong>YTT Global</strong> &bull; Project-TEC: Training people on real problems.</div>
      <div><a href="https://ytt.global" target="_blank" rel="noopener">ytt.global</a></div>
    </div>
  </footer>
`;
