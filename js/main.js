/* ============================================================
   FINANCE MASTER — Shared JavaScript
   Navigation, scroll effects, animations, quiz engine
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initBackToTop();
  initTicker();
  if (document.getElementById('quiz-container')) initQuiz();
  if (document.getElementById('glossary-search')) initGlossarySearch();
});

/* ---------- Navbar ---------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.nav-toggle');
  const links  = document.querySelector('.nav-links');

  if (!navbar) return;

  // Scroll effect
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  // Mobile toggle
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    // Close on click
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.classList.remove('active');
      });
    });
  }

  // Active link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) {
      a.classList.add('active');
    } else if (path.startsWith('learn-') && href === 'learn.html') {
      a.classList.add('active'); // Keep "Learn" active on sub-pages
    }
  });
}

/* ---------- Scroll Reveal ---------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));
}

/* ---------- Back to Top ---------- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Ticker ---------- */
function initTicker() {
  const ticker = document.querySelector('.ticker');
  if (!ticker) return;
  // Duplicate content for seamless loop
  ticker.innerHTML += ticker.innerHTML;
}

/* ---------- Glossary Search ---------- */
function initGlossarySearch() {
  const input = document.getElementById('glossary-search');
  const items = document.querySelectorAll('.glossary-item');
  if (!input || !items.length) return;

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    items.forEach(item => {
      const term = item.querySelector('dt').textContent.toLowerCase();
      const def  = item.querySelector('dd').textContent.toLowerCase();
      item.style.display = (term.includes(q) || def.includes(q)) ? '' : 'none';
    });
  });
}

/* ---------- Quiz Engine ---------- */
const quizData = {
  beginner: [
    { q: 'What does "NSE" stand for?', options: ['National Stock Exchange', 'New Stock Exchange', 'National Securities Exchange', 'None of the above'], answer: 0 },
    { q: 'What is a share?', options: ['A type of loan', 'A unit of ownership in a company', 'A government bond', 'A mutual fund'], answer: 1 },
    { q: 'What is the primary index of BSE?', options: ['Nifty 50', 'Sensex', 'Bank Nifty', 'Nifty Next 50'], answer: 1 },
    { q: 'What does IPO stand for?', options: ['Initial Public Offering', 'Internal Profit Order', 'Investment Portfolio Option', 'Income Per Output'], answer: 0 },
    { q: 'What is a bull market?', options: ['A market that is declining', 'A market that is rising', 'A stable market', 'A closed market'], answer: 1 },
    { q: 'Who regulates the Indian stock market?', options: ['RBI', 'SEBI', 'IRDAI', 'NABARD'], answer: 1 },
    { q: 'What is the minimum lot size for an IPO in India?', options: ['1 share', 'Varies per IPO', '100 shares', '500 shares'], answer: 1 },
    { q: 'What does a "demat account" hold?', options: ['Cash only', 'Shares in electronic form', 'Property documents', 'Gold certificates'], answer: 1 },
    { q: 'What is the settlement cycle for equity trades in India?', options: ['T+0', 'T+1', 'T+3', 'T+5'], answer: 1 },
    { q: 'What is a dividend?', options: ['A fee charged by brokers', 'A share of profit paid to shareholders', 'A government tax', 'A type of stock split'], answer: 1 },
  ],
  intermediate: [
    { q: 'What does the P/E ratio measure?', options: ['Price relative to sales', 'Price relative to earnings', 'Profit relative to equity', 'Performance to efficiency'], answer: 1 },
    { q: 'Which indicator uses 14-period momentum by default?', options: ['MACD', 'Bollinger Bands', 'RSI', 'Moving Average'], answer: 2 },
    { q: 'What is a "stop loss" order?', options: ['An order to buy at a higher price', 'An order to limit losses', 'An order to sell at a fixed profit', 'A market order'], answer: 1 },
    { q: 'What does EPS stand for?', options: ['Earnings Per Share', 'Equity Per Stock', 'Expected Price Signal', 'Estimated Profit Share'], answer: 0 },
    { q: 'In candlestick charts, a "doji" indicates:', options: ['Strong buying pressure', 'Strong selling pressure', 'Market indecision', 'A trend reversal guaranteed'], answer: 2 },
    { q: 'What is the "Nifty Bank" index?', options: ['Top 50 companies', 'Top banking stocks', 'Mid-cap index', 'Small-cap index'], answer: 1 },
    { q: 'Resistance level in trading is:', options: ['A price floor', 'A price ceiling where selling pressure increases', 'A moving average crossover', 'A volume indicator'], answer: 1 },
    { q: 'What is swing trading?', options: ['Holding for years', 'Trading within seconds', 'Holding for days to weeks', 'Only buying, never selling'], answer: 2 },
    { q: 'What is a stock split?', options: ['A company divides existing shares into more shares', 'A merger of two companies', 'A buyback program', 'A bonus paid in cash'], answer: 0 },
    { q: 'Which financial statement shows cash inflows and outflows?', options: ['Balance Sheet', 'Income Statement', 'Cash Flow Statement', 'Shareholder Report'], answer: 2 },
  ],
  advanced: [
    { q: 'What does a MACD crossover signal?', options: ['Volume change', 'Potential trend change', 'Dividend announcement', 'Market close'], answer: 1 },
    { q: 'What is the Sharpe Ratio used for?', options: ['Measuring dividend yield', 'Risk-adjusted return', 'Company valuation', 'Debt ratio'], answer: 1 },
    { q: 'What is "mean reversion" in trading?', options: ['Prices tend to move to the average over time', 'Markets always go up', 'Stocks never fall below a threshold', 'Volume always increases'], answer: 0 },
    { q: 'In options trading, what does "theta" measure?', options: ['Price sensitivity', 'Time decay', 'Volatility', 'Interest rate risk'], answer: 1 },
    { q: 'What is the "cup and handle" pattern?', options: ['A bearish reversal', 'A bullish continuation pattern', 'A volume indicator', 'A support level'], answer: 1 },
    { q: 'What is the difference between SIP and lump sum investing?', options: ['SIP is only for equity', 'Lump sum is always better', 'SIP invests a fixed amount periodically', 'They are the same'], answer: 2 },
    { q: 'What is the "debt-to-equity ratio"?', options: ['Revenue / Expenses', 'Total Debt / Shareholder Equity', 'Profit / Assets', 'Market Cap / Revenue'], answer: 1 },
    { q: 'What is "alpha" in portfolio management?', options: ['Market return', 'Excess return over benchmark', 'Risk-free rate', 'Beta squared'], answer: 1 },
    { q: 'Bollinger Bands use which statistic?', options: ['Median', 'Mode', 'Standard deviation', 'Variance'], answer: 2 },
    { q: 'What is a "head and shoulders" pattern?', options: ['A bullish pattern', 'A bearish reversal pattern', 'A neutral pattern', 'A volume pattern'], answer: 1 },
  ]
};

let currentQuiz = [];
let currentIndex = 0;
let score = 0;
let selectedLevel = 'beginner';

function initQuiz() {
  const levelBtns = document.querySelectorAll('.quiz-level-btn');
  levelBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      levelBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedLevel = btn.dataset.level;
      startQuiz();
    });
  });
  startQuiz();
}

function startQuiz() {
  currentQuiz = [...quizData[selectedLevel]];
  currentIndex = 0;
  score = 0;
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  if (currentIndex >= currentQuiz.length) {
    renderResult();
    return;
  }

  const item = currentQuiz[currentIndex];
  const progress = ((currentIndex) / currentQuiz.length) * 100;

  container.innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${progress}%"></div></div>
      <span class="quiz-progress-text">${currentIndex + 1} / ${currentQuiz.length}</span>
    </div>
    <div class="quiz-question">
      <h3>${item.q}</h3>
      <div class="quiz-options">
        ${item.options.map((opt, i) => `<div class="quiz-option" data-index="${i}">${opt}</div>`).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('.quiz-option').forEach(opt => {
    opt.addEventListener('click', () => handleAnswer(parseInt(opt.dataset.index)));
  });
}

function handleAnswer(selected) {
  const item = currentQuiz[currentIndex];
  const options = document.querySelectorAll('.quiz-option');

  options.forEach(opt => {
    opt.classList.add('disabled');
    const idx = parseInt(opt.dataset.index);
    if (idx === item.answer) opt.classList.add('correct');
    if (idx === selected && selected !== item.answer) opt.classList.add('wrong');
  });

  if (selected === item.answer) score++;

  setTimeout(() => {
    currentIndex++;
    renderQuestion();
  }, 1000);
}

function renderResult() {
  const container = document.getElementById('quiz-container');
  const pct = Math.round((score / currentQuiz.length) * 100);
  let message = pct >= 80 ? 'Excellent! You\'re mastering this!' : pct >= 50 ? 'Good effort! Keep learning.' : 'Keep studying and try again!';

  container.innerHTML = `
    <div class="quiz-result card">
      <div class="score">${score} / ${currentQuiz.length}</div>
      <p style="font-size:1.25rem;margin:1rem 0;color:var(--clr-text-muted);">${pct}% Correct</p>
      <p style="margin-bottom:2rem;color:var(--clr-text-muted);">${message}</p>
      <button class="btn btn-primary" onclick="startQuiz()">Try Again</button>
    </div>
  `;
}

/* ---------- Market Status Helper ---------- */
function getMarketStatus() {
  // Get current time in IST (UTC+5:30)
  const now = new Date();
  const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
  const ist = new Date(utc + (3600000 * 5.5));

  const hours = ist.getHours();
  const minutes = ist.getMinutes();
  const day = ist.getDay();
  const time = hours * 60 + minutes;

  // Indian market: Mon-Fri 9:15 AM - 3:30 PM IST
  // 9:15 = 555 mins, 15:30 = 930 mins
  if (day >= 1 && day <= 5 && time >= 555 && time <= 930) {
    return { open: true, text: 'Market Open', class: 'badge-green' };
  }
  return { open: false, text: 'Market Closed', class: 'badge-red' };
}

// Set market status if element exists
const statusEl = document.getElementById('market-status');
if (statusEl) {
  const status = getMarketStatus();
  statusEl.textContent = status.text;
  statusEl.className = 'badge ' + status.class;
}
