import { useEffect, useMemo, useRef, useState } from 'react';

const THEME_KEY = 'dns-theme';
const WORDS_PER_MINUTE = 200;

const PLACEHOLDER_ARTICLES = [
  {
    headline: 'Global markets steady as central banks hold rates',
    category: 'Markets',
    source: 'Reuters',
    time: '12m ago',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=60',
    url: 'https://www.reuters.com/markets/',
  },
  {
    headline: 'Researchers unveil breakthrough in battery longevity',
    category: 'Technology',
    source: 'Ars Technica',
    time: '38m ago',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=60',
    url: 'https://arstechnica.com/science/',
  },
  {
    headline: 'Coastal cities accelerate flood-defense spending',
    category: 'Climate',
    source: 'The Guardian',
    time: '1h ago',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&q=60',
    url: 'https://www.theguardian.com/environment/climate-crisis',
  },
  {
    headline: 'Season opener draws record streaming audience',
    category: 'Sports',
    source: 'ESPN',
    time: '2h ago',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=60',
    url: 'https://www.espn.com/',
  },
  {
    headline: 'New study links sleep patterns to long-term focus',
    category: 'Health',
    source: 'NPR Health',
    time: '3h ago',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&q=60',
    url: 'https://www.npr.org/sections/health-shots/',
  },
  {
    headline: 'Regional airline network expands low-cost routes',
    category: 'Business',
    source: 'Bloomberg',
    time: '4h ago',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=60',
    url: 'https://www.bloomberg.com/industries/transportation',
  },
];

const TOPICS = ['All', 'Markets', 'Technology', 'Climate', 'Sports', 'Health', 'Business'];

const SAMPLE_ARTICLES = {
  Technology:
    'A team of engineers has unveiled a new class of solid-state battery that charges to eighty percent capacity in under ten minutes while lasting more than twice as many cycles as current lithium-ion cells. The design replaces the liquid electrolyte with a ceramic layer, which the team says eliminates the fire risk associated with older battery chemistries. Early prototypes have already been tested in small electric vehicles, and the company expects to begin limited production within two years, pending further safety certification and a scale-up of manufacturing capacity.',
  Markets:
    'Stock indices closed mostly flat on Wednesday after the central bank held interest rates steady for a third consecutive meeting, matching analyst expectations. Officials signaled that further cuts remain possible later in the year if inflation continues to ease, but stopped short of committing to a timeline. Bond yields dipped slightly following the announcement, while the currency held its ground against a basket of major peers. Traders are now turning their attention to upcoming corporate earnings for clearer signals on consumer spending.',
  Sports:
    'The home team completed a dramatic late comeback on Tuesday night, scoring twice in the final ten minutes to overturn a two-goal deficit and secure a place in the semifinals. The turnaround was sparked by a substitution at halftime that shifted the team\'s shape and gave its forwards more room to operate. Fans who had begun filing toward the exits rushed back to their seats as the equalizer went in, and the winning goal arrived just three minutes later amid scenes of wild celebration.',
  Health:
    'A large multi-year study has found a consistent link between irregular sleep schedules and reduced attention span, even when total sleep duration stays the same. Researchers tracked several thousand adults using wearable sensors and found that those who went to bed at inconsistent times scored measurably lower on focus tests than participants with steady routines. The authors say the findings suggest that sleep consistency, not just quantity, deserves more attention in public health guidance, though they caution that more work is needed to establish cause and effect.',
  Climate:
    'Several coastal cities have announced expanded budgets for flood barriers and drainage upgrades after a review found that current infrastructure would struggle to cope with projected sea-level rise over the next three decades. The plans include raising key roads, restoring wetlands that act as natural buffers, and installing pumps in low-lying neighborhoods most prone to flooding. Officials acknowledged the projects will take years to complete and said funding will be phased in gradually, with the most vulnerable areas prioritized first.',
  Business:
    'A regional airline has announced plans to add a dozen new low-cost routes over the next year, betting on continued demand for budget travel between mid-sized cities that larger carriers have overlooked. The expansion will require the airline to lease several additional aircraft and hire hundreds of new staff. Analysts note that fuel costs and airport fees remain a risk to the strategy, but the company says its smaller-plane model keeps operating costs low enough to stay profitable even on routes with modest passenger volumes.',
};

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  const saved = window.localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function NewsSummarizer() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTopic, setActiveTopic] = useState('All');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [articleText, setArticleText] = useState(SAMPLE_ARTICLES.Technology);
  const [inputStats, setInputStats] = useState('0 words · 0 characters · ~0 min read');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [displayedSummary, setDisplayedSummary] = useState('');
  const [copyDisabled, setCopyDisabled] = useState(true);
  const [error, setError] = useState('');
  const [refreshStatus, setRefreshStatus] = useState('Last updated just now');
  const canvasRef = useRef(null);
  const outputBodyRef = useRef(null);
  const revealTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (!menuOpen) return;
      const mobileNav = document.getElementById('mobileNav');
      const menuToggle = document.getElementById('menuToggle');
      if (!mobileNav || !menuToggle) return;
      if (mobileNav.contains(event.target) || menuToggle.contains(event.target)) return;
      setMenuOpen(false);
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [menuOpen]);

  useEffect(() => {
    const text = articleText.trim();
    const words = text.length ? text.split(/\s+/).length : 0;
    const chars = articleText.length;
    const minutes = Math.max(1, Math.round(words / WORDS_PER_MINUTE)) || 0;
    setInputStats(
      text.length
        ? `${words} words · ${chars} characters · ~${minutes} min read`
        : '0 words · 0 characters · ~0 min read'
    );
  }, [articleText]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId = null;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    };

    const initParticles = () => {
      const count = Math.min(70, Math.floor(canvas.offsetWidth / 18));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
      }));
    };

    const getAccentColor = () => (theme === 'light' ? '30,111,224' : '94,200,242');

    const drawFrame = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);
      const rgb = getAccentColor();

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(${rgb},${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        ctx.fillStyle = `rgba(${rgb},0.75)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = window.requestAnimationFrame(drawFrame);
    };

    const startWireField = () => {
      resizeCanvas();
      initParticles();
      if (animId) window.cancelAnimationFrame(animId);
      if (!reduceMotion) drawFrame();
      else drawFrame();
    };

    const handleResize = () => {
      resizeCanvas();
      initParticles();
    };

    startWireField();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [theme]);

  useEffect(() => {
    if (!summary) return undefined;

    setDisplayedSummary('');
    setCopyDisabled(true);
    let index = 0;
    const speed = summary.length > 400 ? 4 : 12;

    const tick = () => {
      if (index < summary.length) {
        setDisplayedSummary((current) => current + summary.charAt(index));
        index += 1;
        if (outputBodyRef.current) {
          outputBodyRef.current.scrollTop = outputBodyRef.current.scrollHeight;
        }
        revealTimerRef.current = window.setTimeout(tick, speed);
      } else {
        setCopyDisabled(false);
      }
    };

    tick();

    return () => {
      if (revealTimerRef.current) {
        window.clearTimeout(revealTimerRef.current);
      }
    };
  }, [summary]);

  const visibleArticles = useMemo(() => {
    if (activeTopic === 'All') return PLACEHOLDER_ARTICLES;
    return PLACEHOLDER_ARTICLES.filter((article) => article.category === activeTopic);
  }, [activeTopic]);

  const handleThemeToggle = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  const handleMenuToggle = () => {
    setMenuOpen((current) => !current);
  };

  const handleRefreshFeed = () => {
    setRefreshStatus(`Last updated at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
  };

  const handleTrendingTopicClick = (topic) => {
    setActiveTopic(topic);
  };

  const handleSummaryTopicClick = (topic) => {
    setSelectedTopic(topic);
    setArticleText(SAMPLE_ARTICLES[topic]);
    setError('');
    setSummary('');
    setDisplayedSummary('');
    setCopyDisabled(true);
  };

  const handleArticleChange = (event) => {
    setArticleText(event.target.value);
    setError('');
    setSummary('');
    setDisplayedSummary('');
    setCopyDisabled(true);
  };

  const handleSummarize = async () => {
    if (!articleText.trim()) {
      setError('Please enter some news text to summarize.');
      return;
    }

    setLoading(true);
    setError('');
    setSummary('');
    setDisplayedSummary('');
    setCopyDisabled(true);

    try {
      const endpoint = import.meta.env.VITE_API_BASE_URL
        ? `${import.meta.env.VITE_API_BASE_URL}/summarize`
        : '/summarize';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: articleText }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to summarize this article.');
      }
      setSummary(data.summary || '');
    } catch (err) {
      setError(err.message || 'Unable to summarize this article.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setArticleText('');
    setError('');
    setSummary('');
    setDisplayedSummary('');
    setCopyDisabled(true);
  };

  const handleCopy = async () => {
    if (!summary && !displayedSummary) return;
    try {
      await navigator.clipboard.writeText(summary || displayedSummary);
    } catch {
      // Ignore clipboard errors.
    }
  };

  return (
    <>
      <header className="masthead" id="masthead">
        <div className="masthead__inner">
          <a href="#top" className="masthead__brand">
            <span className="masthead__mark">📰</span>
            <span className="masthead__name">Daily News Summarizer</span>
          </a>

          <nav className="masthead__nav" aria-label="Primary">
            <a href="#top">Home</a>
            <a href="#trending">Trending</a>
            <a href="#summarize">Summarize</a>
            <a href="#about">About</a>
          </nav>

          <div className="masthead__actions">
            <button
              id="menuToggle"
              className="menu-toggle"
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobileNav"
              onClick={handleMenuToggle}
            >
              <svg className="icon icon-menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
              <svg className="icon icon-close" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <button
              id="themeToggle"
              className="theme-toggle"
              type="button"
              aria-label="Toggle dark and light mode"
              aria-pressed={theme === 'light'}
              onClick={handleThemeToggle}
            >
              <span className="theme-toggle__icon" aria-hidden="true">
                <svg className="icon icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="4.2" />
                  <path d="M12 2.5v2.4M12 19.1v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7" />
                </svg>
                <svg className="icon icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" />
                </svg>
              </span>
            </button>
          </div>
        </div>
        <div className="masthead__wire" aria-hidden="true" />

        <nav className={`mobile-nav${menuOpen ? ' is-open' : ''}`} id="mobileNav" aria-label="Mobile">
          <a href="#top" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#trending" onClick={() => setMenuOpen(false)}>
            Trending
          </a>
          <a href="#summarize" onClick={() => setMenuOpen(false)}>
            Summarize
          </a>
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
          <div className="hero__scrim" aria-hidden="true" />

          <div className="hero__content">
            <p className="hero__eyebrow">
              <span className="pulse-dot" aria-hidden="true" />
              LIVE WIRE — AI DESK ONLINE
            </p>
            <h1 className="hero__title">
              Daily News
              <br />
              <em>Summarizer</em>
            </h1>
            <p className="hero__subtitle">
              Summarize the world&rsquo;s latest news into clear, concise insights using AI.
            </p>
            <div className="hero__cta">
              <a href="#summarize" className="btn btn--primary">
                Start Summarizing
                <svg className="btn__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a href="#trending" className="btn btn--ghost">
                See what&rsquo;s trending
              </a>
            </div>
          </div>

          <div className="hero__ticker" aria-hidden="true">
            <div className="hero__ticker-track">
              {visibleArticles.map((article, index) => (
                <span key={`${article.headline}-${index}`}>
                  ●{article.headline}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="trending" id="trending">
          <div className="section-inner">
            <div className="section-head">
              <p className="section-head__eyebrow">🔥 On the wire right now</p>
              <h2 className="section-head__title">Trending News</h2>
              <p className="section-head__desc">A running feed of what the world is reading. Updates automatically.</p>
            </div>

            <div className="topic-chips" role="group" aria-label="Filter trending news by topic">
              {TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className={`topic-chip${topic === activeTopic ? ' is-active' : ''}`}
                  onClick={() => handleTrendingTopicClick(topic)}
                >
                  {topic}
                </button>
              ))}
            </div>

            <div className="trending__grid" aria-live="polite">
              {visibleArticles.map((article, index) => (
                <article key={`${article.headline}-${index}`} className="news-card" style={{ animationDelay: `${index * 70}ms` }}>
                  <div className="news-card__image" style={{ backgroundImage: `url('${article.image}')` }}>
                    <span className="news-card__category">{article.category}</span>
                  </div>
                  <div className="news-card__body">
                    <h3 className="news-card__headline">{article.headline}</h3>
                    <a className="news-card__read" href={article.url} target="_blank" rel="noopener noreferrer">
                      Read more
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                    <div className="news-card__meta">
                      <span>{article.source}</span>
                      <span>{article.time}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="trending__meta">
              <span>{refreshStatus}</span>
              <button type="button" className="link-btn" onClick={handleRefreshFeed}>
                Refresh feed
              </button>
            </p>
          </div>
        </section>

        <section className="summarizer" id="summarize">
          <div className="section-inner">
            <div className="section-head">
              <p className="section-head__eyebrow">The AI Desk</p>
              <h2 className="section-head__title">Turn any article into a dispatch</h2>
              <p className="section-head__desc">Paste the full text of an article below. Our model reads it and files a clean, concise summary.</p>
            </div>

            <div className="desk">
              <div className="desk__panel desk__panel--input glass">
                <div className="desk__panel-head">
                  <span className="desk__label">Source article</span>
                  <span className="desk__stats">{inputStats}</span>
                </div>

                <div className="topic-chips topic-chips--desk" role="group" aria-label="Pick a topic to try a sample article">
                  {Object.keys(SAMPLE_ARTICLES).map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`topic-chip${topic === selectedTopic ? ' is-active' : ''}`}
                      onClick={() => handleSummaryTopicClick(topic)}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                <textarea
                  className="desk__textarea"
                  placeholder="Paste your news article here..."
                  spellCheck="false"
                  value={articleText}
                  onChange={handleArticleChange}
                />

                <div className="desk__actions">
                  <button className={`btn btn--primary btn--block${loading ? ' is-loading' : ''}`} type="button" onClick={handleSummarize} disabled={loading}>
                    <span className="btn__label">✨ Summarize</span>
                    <span className="btn__spinner" aria-hidden="true" />
                  </button>
                  <button className="btn btn--ghost" type="button" onClick={handleClear}>
                    🗑 Clear
                  </button>
                </div>
                <p className="desk__error" role="alert" hidden={!error}>
                  {error}
                </p>
              </div>

              <div className="desk__panel desk__panel--output glass" id="outputPanel">
                <div className="desk__panel-head">
                  <span className="desk__label">Dispatch</span>
                  <span className="desk__stamp">{summary ? 'Summary ready' : 'Awaiting input'}</span>
                </div>

                <div ref={outputBodyRef} className={`desk__output${displayedSummary ? ' is-dispatch' : ''}`}>
                  {displayedSummary ? (
                    <>
                      {displayedSummary}
                      {loading ? <span className="cursor" /> : null}
                    </>
                  ) : (
                    <p className="desk__placeholder">Your AI-generated summary will appear here, printed fresh off the wire.</p>
                  )}
                </div>

                <div className="desk__actions">
                  <button className="btn btn--ghost" type="button" onClick={handleCopy} disabled={copyDisabled}>
                    📋 Copy Summary
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="section-inner about__inner">
            <div className="section-head">
              <p className="section-head__eyebrow">About the desk</p>
              <h2 className="section-head__title">Fewer words. Same story.</h2>
              <p className="section-head__desc">
                Daily News Summarizer runs a fine-tuned language model on your own hardware to distill long-form
                reporting into a few clear sentences — no cloud subscription, no tracking, just a faster way to
                stay informed.
              </p>
            </div>
            <div className="about__grid">
              <div className="about__card">
                <span className="about__card-icon">⚡</span>
                <h3>Fast</h3>
                <p>Summaries typically file in a few seconds, straight from a locally-run model.</p>
              </div>
              <div className="about__card">
                <span className="about__card-icon">🎯</span>
                <h3>Concise</h3>
                <p>Tuned to keep the facts and cut the filler — the lede, not the length.</p>
              </div>
              <div className="about__card">
                <span className="about__card-icon">🔒</span>
                <h3>Private</h3>
                <p>Articles are processed on-device through the local model. Nothing is stored.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-inner footer__inner">
          <div className="footer__brand">
            <span className="masthead__mark">📰</span>
            <span>Daily News Summarizer</span>
          </div>
          <p className="footer__powered">
            Powered by <strong>Flask</strong> · <strong>Ollama</strong> · <strong>Qwen2.5</strong> · <strong>LoRA</strong>
          </p>
          <p className="footer__copy">&copy; {new Date().getFullYear()} Daily News Summarizer. All summaries generated by AI.</p>
        </div>
      </footer>
    </>
  );
}

export default NewsSummarizer;
