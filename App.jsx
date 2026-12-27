import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  ArrowDownLeft, ArrowLeft, ArrowRight, Award, BookOpen, Check, ChevronDown,
  Crown, Flame, Gift, Plus, Search, Shuffle, Sparkles, Star, Ticket, UsersRound, X,
} from 'lucide-react'
import AppShell from './components/AppShell.jsx'
import DiscoverPage from './components/DiscoverPage.jsx'
import BookDetailPage from './components/BookDetailPage.jsx'
import AuthorPage from './components/AuthorPage.jsx'
import ReadingClubPage, { sampleFriends } from './components/ReadingClubPage.jsx'
import FriendStatsPage from './components/FriendStatsPage.jsx'
import DayStatsPage from './components/DayStatsPage.jsx'
import ProfilePage from './components/ProfilePage.jsx'
import SettingsPage from './components/SettingsPage.jsx'
import SideQuestPage from './components/SideQuestPage.jsx'
import TokenSilhouette from './components/TokenSilhouette.jsx'

const seed = {
  coins: 120, tokens: 3, currentStreak: 4, equippedPawn: 'Top Hat', equippedPet: 'Barnaby Owl',
  ownedPawns: ['Top Hat', 'Thimble', 'Scottish Terrier'], name: '', readingGoals: { books: 12, pages: 500 },
  onboardingComplete: false, activeClub: { id: 'chapter-chasers', name: 'The Chapter Chasers', tagline: 'Little reads, shared stories', memberCount: 4, focus: 'A cozy mix of genres' },
  currentDay: 8, pagesThisWeek: 18, lastLogged: null,
  pawnColor: '#A8B58A', pawnShape: 'Top Hat', pawnAccessory: 'Barnaby Owl',
  settings: { profileVisible: true, shareActivity: true, sessionLock: false },
  readingLog: Array.from({ length: 7 }, (_, index) => ({ day: index + 1, dateLabel: `Day ${index + 1}`, bookId: 1, title: 'The Little Prince', pages: [12, 8, 15, 10, 18, 7, 11][index], coins: 10 })),
  activeQuest: { title: 'The page turner', description: 'Read 40 pages across any books this week.', goal: 40, unit: 'pages', reward: 3, icon: '📖', progress: 18 },
  books: [
    { id: 1, title: 'The Little Prince', author: 'Antoine de Saint-Exupéry', language: 'EN', genre: 'Classics', status: 'Reading', pages: 36, total: 96, cover: 'little-prince', synopsis: 'A young traveler discovers that the most important things are seen with the heart.' },
    { id: 2, title: 'Kürk Mantolu Madonna', author: 'Sabahattin Ali', language: 'TR', genre: 'Fiction', status: 'Going to Read', pages: 0, total: 160, cover: 'madonna', synopsis: 'Berlin’de başlayan, yıllar sonra bir defterin sayfalarında yeniden bulunan sessiz bir aşk.' },
    { id: 3, title: 'Dune', author: 'Frank Herbert', language: 'EN', genre: 'Sci-Fi', status: 'Going to Read', pages: 0, total: 412, cover: 'dune', synopsis: 'On a desert planet, a young heir is drawn into a destiny that could reshape an empire.' },
    { id: 4, title: 'Meditations', author: 'Marcus Aurelius', language: 'EN', genre: 'Philosophy', status: 'Read', pages: 224, total: 224, cover: 'meditations', synopsis: 'Private reflections on finding clarity, courage, and a steady mind in a changing world.' },
    { id: 5, title: 'İnsan Ne ile Yaşar?', author: 'Lev Tolstoy', language: 'TR', genre: 'Classics', status: 'Read', pages: 104, total: 104, cover: 'tolstoy', synopsis: 'İnsanı yaşatanın ne olduğuna dair yalın, sıcak ve zamansız bir hikâye.' },
    { id: 6, title: 'Sapiens', author: 'Yuval Noah Harari', language: 'EN', genre: 'History', status: 'Wish List', pages: 0, total: 443, cover: 'sapiens', synopsis: 'A sweeping story of how shared ideas helped humans become the most influential species.' },
    { id: 7, title: 'The Midnight Library', author: 'Matt Haig', language: 'EN', genre: 'Fiction', status: 'Going to Read', pages: 0, total: 304, cover: 'midnight', synopsis: 'Between life and death, a library offers a chance to try the lives you might have lived.' },
    { id: 8, title: 'Dönüşüm', author: 'Franz Kafka', language: 'TR', genre: 'Classics', status: 'Wish List', pages: 0, total: 74, cover: 'metamorphosis', synopsis: 'Bir sabah uyandığında kendini bambaşka bir bedende bulan Gregor Samsa’nın öyküsü.' },
  ],
  tbr: [2, 3, 7], drawnBook: null,
}

const quests = [
  { title: 'A little philosophy', description: 'Read any Philosophy book this week.', goal: 30, unit: 'pages', reward: 2, icon: '☼' },
  { title: 'Pages in the park', description: 'Read outside for 20 minutes on three different days.', goal: 3, unit: 'days', reward: 2, icon: '🌿' },
  { title: 'The page turner', description: 'Read 40 pages across any books this week.', goal: 40, unit: 'pages', reward: 3, icon: '📖' },
]
const genreColors = { Philosophy: '#A9B7C6', Fiction: '#F7C8D3', 'Sci-Fi': '#A8B58A', History: '#E8DFC9', Classics: '#F0DEE0' }
const statusOptions = ['Reading', 'Going to Read', 'Read', 'Wish List']
const pawnColorMigrations = {
  '#1F6E5C': '#A8B58A',
  '#D64545': '#B46A72',
  '#D99B26': '#C5A654',
  '#6B5B95': '#A9B7C6',
}
const pawnNameMigrations = {
  Rocket: 'Racecar',
  Book: 'Open Book',
  Teacup: 'Thimble',
  Owl: 'Scottish Terrier',
  'Scottish Dog': 'Scottish Terrier',
  Dog: 'Scottish Terrier',
  Cat: 'Reading Cat',
  Crown: 'Battleship',
  Ship: 'Battleship',
  Leaf: 'Wheelbarrow',
  Train: 'Racecar',
  Bowler: 'Top Hat',
  Shoe: 'Boot',
}
const migratePawnName = (name) => pawnNameMigrations[name] || name

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('chapter-chance-state') || '{}')
    const savedPawns = Array.isArray(saved.ownedPawns) ? saved.ownedPawns : seed.ownedPawns
    const ownedPawns = [...new Set([...seed.ownedPawns, ...savedPawns.map(migratePawnName)])]
    const pawnShape = migratePawnName(saved.pawnShape || saved.equippedPawn || seed.pawnShape)
    return { ...seed, ...saved, equippedPawn: pawnShape, pawnShape, pawnColor: pawnColorMigrations[saved.pawnColor] || saved.pawnColor || seed.pawnColor, settings: { ...seed.settings, ...(saved.settings || {}) }, readingGoals: { ...seed.readingGoals, ...(saved.readingGoals || {}) }, ownedPawns, readingLog: saved.readingLog || seed.readingLog }
  }
  catch { return seed }
}

const AppDataContext = createContext(null)

function AppDataProvider({ children }) {
  const [data, setData] = useState(loadState)
  useEffect(() => { localStorage.setItem('chapter-chance-state', JSON.stringify(data)) }, [data])
  return <AppDataContext.Provider value={{ data, setData }}>{children}</AppDataContext.Provider>
}

function Cover({ book, small = false }) {
  const covers = {
    'little-prince': ['#f4cb69', '✦', 'THE LITTLE\nPRINCE'], madonna: ['#223c55', '◒', 'KÜRK MANTOLU\nMADONNA'],
    dune: ['#bf6d35', '☼', 'DUNE'], meditations: ['#596c57', '✺', 'MEDITATIONS'],
    tolstoy: ['#a24235', '✿', 'İNSAN NE İLE\nYAŞAR?'], sapiens: ['#304e71', '⌁', 'SAPIENS'],
    midnight: ['#363d72', '☾', 'THE MIDNIGHT\nLIBRARY'], metamorphosis: ['#31302d', '⌘', 'DÖNÜŞÜM'],
  }
  const [color, symbol, title] = covers[book.cover] || ['#41685c', '✦', book.title]
  return <div className={`book-cover ${small ? 'book-cover-small' : ''}`} style={{ '--cover': color }}><span className="cover-symbol">{symbol}</span><span className="cover-title">{title.split('\n').map((line) => <i key={line}>{line}</i>)}</span><span className="cover-author">{book.author.split(' ').slice(-1)[0]}</span></div>
}

function StatPill({ icon: Icon, value, label, tone }) {
  return <div className={`stat-pill ${tone || ''}`}><span className="stat-icon"><Icon size={15} strokeWidth={2.5} /></span><span className="stat-value">{value}</span><span className="stat-label">{label}</span></div>
}

function AppContent() {
  const { data, setData } = useContext(AppDataContext)
  const [screen, setScreen] = useState('welcome')
  const [navigationHistory, setNavigationHistory] = useState([])
  const [filter, setFilter] = useState('All Books')
  const [boardView, setBoardView] = useState('month')
  const [selectedBook, setSelectedBook] = useState('')
  const [detailBookId, setDetailBookId] = useState(null)
  const [selectedAuthor, setSelectedAuthor] = useState('')
  const [selectedFriend, setSelectedFriend] = useState(null)
  const [selectedDay, setSelectedDay] = useState(null)
  const [settingsSection, setSettingsSection] = useState('privacy')
  const [pages, setPages] = useState('')
  const [questFlipped, setQuestFlipped] = useState(false)
  const [questChoice, setQuestChoice] = useState(0)
  const [hatAnimating, setHatAnimating] = useState(false)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState('')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [entryError, setEntryError] = useState('')
  const [onboardingReturn, setOnboardingReturn] = useState('board')
  const [profileName, setProfileName] = useState(data.name || '')
  const [booksGoal, setBooksGoal] = useState(String(data.readingGoals?.books || 12))
  const [pagesGoal, setPagesGoal] = useState(String(data.readingGoals?.pages || 500))

  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 2600); return () => clearTimeout(timer) }, [toast])

  const readingBooks = data.books.filter((book) => book.status === 'Reading')
  const quest = quests[questChoice]
  const progress = data.activeQuest ? Math.min(data.activeQuest.progress || 0, data.activeQuest.goal) : 0
  const visibleBooks = useMemo(() => data.books.filter((book) => {
    const matchesFilter = filter === 'All Books' || (filter === 'Drawing Hat' ? data.tbr.includes(book.id) : filter === 'Going to Read' ? book.status === 'Going to Read' : book.status === filter)
    return matchesFilter && `${book.title} ${book.author} ${book.genre}`.toLowerCase().includes(search.toLowerCase())
  }), [data.books, data.tbr, filter, search])

  const rootScreens = ['board', 'discover', 'library', 'profile']
  const navTo = (target) => {
    if (target === screen) return
    if (rootScreens.includes(target)) { setNavigationHistory([]); setScreen(target); return }
    setNavigationHistory((history) => [...history, screen])
    setScreen(target)
  }
  const goBack = () => {
    const previousScreen = navigationHistory.at(-1)
    if (!previousScreen) { setScreen('board'); return }
    setNavigationHistory(navigationHistory.slice(0, -1))
    setScreen(previousScreen)
  }
  const logout = () => { setNavigationHistory([]); setScreen('welcome') }
  const beginOnboarding = (returnTo = 'board') => {
    setEntryError('')
    setOnboardingReturn(returnTo)
    setProfileName(data.name || '')
    setBooksGoal(String(data.readingGoals?.books || 12))
    setPagesGoal(String(data.readingGoals?.pages || 500))
    setScreen('onboarding')
  }
  const continueFromWelcome = () => {
    if (data.onboardingComplete) { setScreen('board'); return }
    beginOnboarding()
  }
  const finishOnboarding = (event) => {
    event.preventDefault()
    const bookTarget = Number(booksGoal), pageTarget = Number(pagesGoal)
    if (!profileName.trim() || !Number.isInteger(bookTarget) || bookTarget < 1 || !Number.isInteger(pageTarget) || pageTarget < 1) {
      setEntryError('Add your name and valid reading goals to continue.')
      return
    }
    setData((current) => ({ ...current, name: profileName.trim(), readingGoals: { books: bookTarget, pages: pageTarget }, onboardingComplete: true }))
    setScreen(onboardingReturn)
    setEntryError('')
  }
  const updateBookStatus = (id, status) => setData((current) => ({
    ...current,
    books: current.books.map((book) => book.id === id ? { ...book, status } : book),
    tbr: ['Reading', 'Read'].includes(status) ? current.tbr.filter((bookId) => bookId !== id) : current.tbr,
  }))
  const toggleDrawingHat = (id) => setData((current) => ({ ...current, tbr: current.tbr.includes(id) ? current.tbr.filter((bookId) => bookId !== id) : [...current.tbr, id] }))
  const startLogging = (bookId = '') => { setSelectedBook(bookId || readingBooks[0]?.id || ''); setPages(''); navTo('log') }
  const openBookDetail = (id) => { setDetailBookId(id); navTo('bookDetail') }
  const openAuthor = (author) => { setSelectedAuthor(author); navTo('author') }
  const resetDemoData = () => {
    if (window.confirm('Reset all local demo progress and restore the sample data?')) {
      setData({ ...seed, settings: { ...seed.settings }, books: seed.books.map((book) => ({ ...book })), tbr: [...seed.tbr], readingLog: [...seed.readingLog] })
      setNavigationHistory([]); setScreen('welcome'); setToast('Demo data restored.')
    }
  }
  const logPages = (event) => {
    event.preventDefault()
    const count = Math.max(0, Number(pages) || 0)
    if (!selectedBook || !count) { setToast('Choose a book and enter your pages first.'); return }
    const alreadyLoggedToday = data.lastLogged === new Date().toDateString()
    setData((current) => ({
      ...current,
      coins: current.coins + 10,
      currentStreak: alreadyLoggedToday ? current.currentStreak : current.currentStreak + 1,
      currentDay: Math.min(30, current.currentDay + 1),
      pagesThisWeek: current.pagesThisWeek + count,
      lastLogged: new Date().toDateString(),
      readingLog: [...(current.readingLog || []), { day: Math.min(30, current.currentDay + 1), dateLabel: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }), bookId: Number(selectedBook), title: current.books.find((book) => book.id === Number(selectedBook))?.title || 'Reading session', pages: count, coins: 10 }],
      books: current.books.map((book) => book.id === Number(selectedBook) ? { ...book, pages: Math.min(book.total, book.pages + count), status: book.status === 'Going to Read' ? 'Reading' : book.status } : book),
      activeQuest: current.activeQuest ? { ...current.activeQuest, progress: (current.activeQuest.progress || 0) + (current.activeQuest.unit === 'days' ? 1 : count) } : null,
    }))
    navTo('board'); setToast(`Lovely reading! +10 coins · ${count} pages logged`)
  }
  const acceptQuest = () => {
    setData((current) => ({ ...current, activeQuest: { ...quest, progress: 0, acceptedAt: Date.now() } }))
    setQuestFlipped(false); navTo('sideQuests'); setToast(`Quest accepted · earn ${quest.reward} tokens when you complete it`)
  }
  const drawBook = () => {
    if (hatAnimating) return
    if (!data.tbr.length) { setToast('Your Drawing Hat is empty. Add books from the library!'); return }
    setHatAnimating(true); setData((current) => ({ ...current, drawnBook: null }))
    setTimeout(() => {
      setData((current) => ({ ...current, drawnBook: current.tbr[Math.floor(Math.random() * current.tbr.length)] }))
      setHatAnimating(false)
    }, 850)
  }
  const beginDrawnBook = () => {
    if (!data.drawnBook) return
    const id = data.drawnBook
    updateBookStatus(id, 'Reading')
    setData((current) => ({ ...current, tbr: current.tbr.filter((bookId) => bookId !== id), drawnBook: null }))
    startLogging(id)
  }

  const currentBook = data.books.find((book) => book.id === data.drawnBook)
  const detailBook = data.books.find((book) => book.id === detailBookId)
  const authorBooks = data.books.filter((book) => book.author === selectedAuthor)
  const isLoggedDay = (day) => (data.readingLog || []).some((entry) => entry.day === day)
  const boardDays = boardView === 'month' ? Array.from({ length: 30 }, (_, index) => index + 1) : Array.from({ length: 7 }, (_, index) => Math.min(30, Math.min(24, Math.max(1, data.currentDay - 3)) + index))

  return ['welcome', 'onboarding'].includes(screen) ? <div className="app-shell entry-shell">
    <main className="main-content welcome-main">
      {screen === 'welcome' && <section className="entry-screen login-screen">
        <div className="bookopoly-emblem small-emblem"><BookOpen size={30} /><span>🎩</span></div>
        <span className="eyebrow">WELCOME TO BOOKOPOLY</span>
        <h1>Are you ready to keep track of your <em>reading?</em></h1>
        <p>Log pages, grow your reading streak, and make every book part of a little adventure.</p>
        <form className="entry-form" onSubmit={(event) => { event.preventDefault(); continueFromWelcome() }}>
          <label className="field-label" htmlFor="login-email">Email</label>
          <input id="login-email" type="email" autoComplete="email" required value={loginEmail} onChange={(event) => setLoginEmail(event.target.value)} placeholder="you@example.com" />
          <label className="field-label" htmlFor="login-password">Password</label>
          <input id="login-password" type="password" autoComplete="current-password" required value={loginPassword} onChange={(event) => setLoginPassword(event.target.value)} placeholder="Your password" />
          <button className="btn btn-primary btn-large" type="submit">Log in <ArrowRight size={18} /></button>
        </form>
        <div className="entry-divider"><span>OR</span></div>
        <button className="btn btn-outline btn-large" onClick={continueFromWelcome}>Continue without registering</button>
        <small className="entry-note">Login is a local demo flow; no account service is connected.</small>
      </section>}
      {screen === 'onboarding' && <section className="entry-screen onboarding-screen">
        <button className="entry-back" onClick={() => setScreen(onboardingReturn === 'profile' ? 'profile' : 'welcome')}><ArrowLeft size={16} /> Back</button>
        <span className="eyebrow">YOUR READING ADVENTURE</span>
        <h1>Let’s make it <em>yours.</em></h1>
        <p>Set a name and a couple of goals. You can change them any time in Profile.</p>
        <form className="entry-form" onSubmit={finishOnboarding}>
          <label className="field-label" htmlFor="reader-name">What should we call you?</label>
          <input id="reader-name" autoComplete="name" required maxLength={40} value={profileName} onChange={(event) => setProfileName(event.target.value)} placeholder="Your name" />
          <label className="field-label" htmlFor="books-goal">Books to read this year</label>
          <input id="books-goal" type="number" min="1" max="999" required value={booksGoal} onChange={(event) => setBooksGoal(event.target.value)} />
          <label className="field-label" htmlFor="pages-goal">Pages to read this year</label>
          <input id="pages-goal" type="number" min="1" max="999999" required value={pagesGoal} onChange={(event) => setPagesGoal(event.target.value)} />
          {entryError && <p className="entry-error" role="alert">{entryError}</p>}
          <button className="btn btn-primary btn-large" type="submit">Save goals & start reading <ArrowRight size={18} /></button>
        </form>
        <small className="entry-note">Your name and goals stay saved on this device.</small>
      </section>}
    </main>
  </div> : <AppShell screen={screen} data={data} onNavigate={navTo} onBack={goBack} onSettings={(section) => { setSettingsSection(section); navTo('settings') }} onLogout={logout}>
    <>

      {screen === 'log' && <section className="screen-panel log-screen">
        <div className="screen-heading"><span className="eyebrow">DAILY CHECK-IN · DAY {data.currentDay}</span><h1>Pages read,<br /><em>journey made.</em></h1><p>Every page moves your little pawn forward.</p></div>
        <form className="log-card" onSubmit={logPages}>
          <label className="field-label" htmlFor="book-select">What are you reading?</label>
          <div className="select-wrap"><BookOpen size={18} /><select id="book-select" value={selectedBook} onChange={(e) => setSelectedBook(e.target.value)}><option value="">Choose a book…</option>{data.books.filter((book) => ['Reading', 'Going to Read'].includes(book.status)).map((book) => <option value={book.id} key={book.id}>{book.title} · {book.author}</option>)}</select><ChevronDown size={16} /></div>
          <label className="field-label pages-label" htmlFor="pages-input">How many pages?</label>
          <div className="pages-control"><button type="button" onClick={() => setPages(String(Math.max(0, (Number(pages) || 0) - 1)))} aria-label="Decrease pages">−</button><input id="pages-input" type="number" min="1" placeholder="0" value={pages} onChange={(e) => setPages(e.target.value)} /><span>pages</span><button type="button" onClick={() => setPages(String((Number(pages) || 0) + 1))} aria-label="Increase pages">+</button></div>
          <div className="reward-note"><span className="reward-coin">✦</span><span>Today’s little reward</span><b>+10 coins</b></div>
          <button className="btn btn-primary btn-large" type="submit">Save my pages <ArrowRight size={18} /></button>
        </form>
        <p className="tiny-note"><Sparkles size={14} /> Your pawn will move one square for your daily check-in.</p>
      </section>}

      {screen === 'board' && <section className="screen-panel board-screen">
        <div className="section-heading board-heading"><div><span className="eyebrow">DECEMBER · MONTHLY BOARD</span><h1>Your reading <em>journey</em></h1></div><button className="icon-button" onClick={() => navTo('readingClub')} aria-label="Open Reading Club"><UsersRound size={19} /></button></div>
        <div className="welcome-back"><div><span>Good {new Date().getHours() < 12 ? 'morning' : 'evening'}{data.name ? `, ${data.name}` : ', reader'}</span><b>Ready for a little adventure?</b></div><div className="owl-avatar">🦉</div></div>
        <div className="board-topline"><div><strong>MONTHLY MONOPOLY</strong><span>{boardView === 'month' ? '30 days · one page at a time' : 'A closer look at this week'}</span></div><div className="board-controls"><button className="view-toggle" onClick={() => setBoardView((view) => view === 'month' ? 'week' : 'month')}>{boardView === 'month' ? 'Zoom in' : '7-day view'}</button><div className="month-progress"><span>{data.currentDay}<small>/30</small></span><i>DAY</i></div></div></div>
        <div className={`board-frame ${boardView === 'week' ? 'week-board-frame' : ''}`}><div className="board-center"><div className="center-emblem">♟</div><span className="center-kicker">YOUR LITTLE READING CLUB</span><h2>Every page<br />moves you <em>forward.</em></h2><div className="center-progress"><div><span style={{ width: `${Math.min(100, data.currentDay / 30 * 100)}%` }} /></div><small>{data.currentDay} of 30 days explored</small></div><div className="center-mascots">📚　✦　🦉</div></div>
          <div className={`board-grid ${boardView === 'week' ? 'week-board-grid' : ''}`}>{boardDays.map((day) => {
            const isCurrent = day === data.currentDay, isDone = day < data.currentDay
            const special = day === 7 ? 'chance' : day === 14 || day === 21 ? 'bonus' : day === 30 ? 'finish' : ''
            const position = day <= 10 ? { gridRow: 1, gridColumn: day } : day <= 15 ? { gridRow: day - 9, gridColumn: 10 } : day <= 25 ? { gridRow: 7, gridColumn: 26 - day } : { gridRow: 32 - day, gridColumn: 1 }
            return <button key={day} type="button" style={boardView === 'month' ? position : undefined} onClick={() => { if (isLoggedDay(day)) { setSelectedDay(day); navTo('dayStats') } }} className={`board-tile ${isCurrent ? 'current' : ''} ${isDone ? 'done' : ''} ${special} ${isLoggedDay(day) ? 'tile-clickable' : ''}`} aria-label={`Day ${day}${isLoggedDay(day) ? ', view reading stats' : ''}`}><span className="tile-number">{day}</span><span className="tile-icon">{special === 'chance' ? '?' : special === 'bonus' ? '★' : special === 'finish' ? '⌂' : isDone ? '✓' : ''}</span>{isCurrent && <span className="pawn-token" title={data.equippedPawn} style={{ '--pawn-color': data.pawnColor || '#A8B58A' }}><TokenSilhouette name={data.pawnShape} color={data.pawnColor || '#A8B58A'} /></span>}</button>
          })}</div></div>
        <div className="board-legend"><span><i className="legend-dot chance-dot">?</i>Chance</span><span><i className="legend-dot bonus-dot">★</i>Weekly bonus</span><span><i className="legend-dot current-dot">♟</i>You are here</span></div>
        <button className="btn btn-primary btn-large home-log-cta" onClick={() => startLogging()}><Plus size={18} /> Log pages <ArrowRight size={18} /></button>
        <div className="home-secondary-actions"><button className="feature-card quest-feature" onClick={() => navTo('sideQuests')}><span className="feature-icon">✧</span><span><small>SIDE QUESTS</small><b>{data.activeQuest?.title || 'A new quest awaits'}</b><i>{data.activeQuest ? `${progress} / ${data.activeQuest.goal} ${data.activeQuest.unit}` : 'Pick a weekly adventure'}</i></span><ArrowRight size={17} /></button><button className="feature-card library-feature" onClick={() => navTo('hat')}><span className="feature-icon">♧</span><span><small>DRAWING HAT</small><b>Let chance choose</b><i>{data.tbr.length} books inside</i></span><ArrowRight size={17} /></button></div>
      </section>}

      {screen === 'sidequest' && <section className="screen-panel quest-screen">
        <div className="screen-heading centered-heading"><span className="eyebrow">A SIDE ADVENTURE</span><h1>Fancy a little<br /><em>challenge?</em></h1><p>Good things happen off the beaten path.</p></div>
        <div className={`quest-flip-card ${questFlipped ? 'flipped' : ''}`} onClick={() => setQuestFlipped(!questFlipped)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && setQuestFlipped(!questFlipped)}>
          <div className="quest-card-face quest-card-front"><div className="quest-card-stamp">✦</div><span className="eyebrow">WEEKLY SIDE QUEST</span><h2>There’s a story<br />waiting <em>for you.</em></h2><p>Tap to turn over your next little adventure.</p><div className="quest-card-bottom"><span>BOOKOPOLY</span><span>✧ ✦ ✧</span></div><div className="flip-hint"><ArrowDownLeft size={16} /> FLIP ME</div></div>
          <div className="quest-card-face quest-card-back"><div className="quest-card-stamp">{quest.icon}</div><span className="eyebrow">YOUR WEEKLY CHALLENGE</span><h2>{quest.title}</h2><p>{quest.description}</p><div className="quest-target"><span>REWARD ON COMPLETION</span><b><Ticket size={17} /> {quest.reward} tokens</b></div><div className="quest-card-bottom"><span>{quest.goal} {quest.unit} · THIS WEEK</span><span>✧ ✦ ✧</span></div></div>
        </div>
        {!questFlipped ? <button className="btn btn-primary btn-large quest-cta" onClick={() => setQuestFlipped(true)}>Reveal my quest <Sparkles size={18} /></button> : <button className="btn btn-primary btn-large quest-cta" onClick={acceptQuest}>Accept quest · earn {quest.reward} tokens <ArrowRight size={18} /></button>}
        <button className="quiet-button" onClick={() => setQuestChoice((questChoice + 1) % quests.length)}>Select another side quest <Shuffle size={14} /></button>
        <p className="fine-print">Token reward is shown before accepting. A little commitment makes it count.</p>
      </section>}

      {screen === 'quests' && <section className="screen-panel quests-screen">
        <div className="section-heading"><div><span className="eyebrow">YOUR LITTLE WINS</span><h1>Quests & <em>badges</em></h1></div><div className="badge-total"><Award size={18} /><b>2</b><small>BADGES</small></div></div>
        <div className="quest-summary-card"><div className="quest-summary-top"><div className="mini-quest-icon">{data.activeQuest?.icon || '✧'}</div><div><small>ACTIVE SIDE QUEST</small><h2>{data.activeQuest?.title || 'No active quest yet'}</h2></div><span className="quest-reward-tag"><Ticket size={14} /> +{data.activeQuest?.reward || quest.reward}</span></div><p>{data.activeQuest?.description || 'Flip a quest card to add a little adventure to your reading week.'}</p><div className="progress-meta"><span>WEEKLY PROGRESS</span><b>{data.activeQuest ? `${progress} / ${data.activeQuest.goal} ${data.activeQuest.unit}` : 'Waiting to begin'}</b></div><div className="progress-track"><i style={{ width: `${data.activeQuest ? Math.min(100, progress / data.activeQuest.goal * 100) : 0}%` }} /></div><div className="quest-summary-bottom">{data.activeQuest && progress >= data.activeQuest.goal ? <button className="btn btn-gold" onClick={() => { setData((current) => ({ ...current, tokens: current.tokens + current.activeQuest.reward, activeQuest: null })); setToast('Quest complete! Tokens added to your purse.') }}><Gift size={16} /> Claim reward</button> : <span>{data.activeQuest ? `${Math.max(0, data.activeQuest.goal - progress)} ${data.activeQuest.unit} to go` : 'Your next adventure is one tap away'}</span>}<button className="text-action" onClick={() => { setQuestFlipped(false); navTo('sidequest') }}>{data.activeQuest ? 'Change quest' : 'Find a quest'} <ArrowRight size={14} /></button></div></div>
        <div className="section-subheading"><div><span className="eyebrow">COLLECT THE MOMENTS</span><h2>Your badges</h2></div><span className="badge-count">2 / 8 unlocked</span></div>
        <div className="badge-grid">{[
          ['🔥', 'First spark', 'Read 3 days in a row', true], ['📚', 'Bookworm', 'Add 5 books to your shelf', true], ['🧭', 'Explorer', 'Visit 10 board squares', false], ['🌙', 'Night owl', 'Read after 9pm', false], ['☕', 'Slow morning', 'Read before 9am', false], ['🏁', 'Full circle', 'Complete a monthly board', false], ['✦', 'Quest keeper', 'Complete a side quest', false], ['🪶', 'Story collector', 'Finish 10 books', false],
        ].map(([emoji, title, caption, unlocked]) => <div className={`badge-card ${unlocked ? 'unlocked' : 'locked'}`} key={title}><div className="badge-medal">{unlocked ? emoji : <span>🔒</span>}</div><b>{title}</b><small>{caption}</small></div>)}</div>
      </section>}

      {screen === 'hat' && <section className="screen-panel hat-screen">
        <div className="screen-heading centered-heading"><span className="eyebrow">THE DRAWING HAT</span><h1>Let chance<br /><em>choose a story.</em></h1><p>Can’t decide what to read? Leave it to the hat.</p></div>
        <div className={`hat-stage ${hatAnimating ? 'shaking' : ''} ${currentBook ? 'has-draw' : ''}`}><div className="hat-stars">✦ <span>✧</span> ✦</div><button className="top-hat" onClick={drawBook} aria-label="Draw a book from the hat"><span className="hat-band"/><span className="hat-brim"/><span className="hat-buckle">✦</span></button><span className="hat-shadow" />{currentBook && <button className="drawn-book-pop" onClick={() => openBookDetail(currentBook.id)} aria-label={`View details for ${currentBook.title}`}><Cover book={currentBook} small /></button>}</div>
        {currentBook ? <div className="drawn-result"><span className="eyebrow">THE HAT HAS CHOSEN</span><h2>{currentBook.title}</h2><p>{currentBook.author}</p><button className="btn btn-primary btn-large" onClick={beginDrawnBook}>Start reading <ArrowRight size={18} /></button><button className="text-action redraw" onClick={() => { setData((current) => ({ ...current, drawnBook: null })); drawBook() }}>Draw another <Shuffle size={14} /></button></div> : <><p className="hat-prompt">{hatAnimating ? 'The stories are swirling…' : `${data.tbr.length} books tucked inside`}</p><button className="btn btn-primary btn-large draw-button" onClick={drawBook} disabled={hatAnimating}><Shuffle size={17} /> {hatAnimating ? 'Drawing…' : 'Draw my next book'} <Sparkles size={17} /></button></>}
        <button className="quiet-button" onClick={() => navTo('library')}>Manage your TBR list <ArrowRight size={14} /></button>
        <div className="hat-footnote"><Crown size={15} /> Equipped pawn: {data.equippedPawn} <span>·</span> with {data.equippedPet}</div>
      </section>}

      {screen === 'library' && <section className="screen-panel library-screen">
        <div className="section-heading library-heading"><div><span className="eyebrow">YOUR PERSONAL BOOKSHOP</span><h1>The <em>bookshelf</em></h1></div><div className="book-count"><BookOpen size={16} /> {data.books.length} books</div></div>
        <div className="library-search"><Search size={17} /><input placeholder="Find a story or author…" value={search} onChange={(e) => setSearch(e.target.value)} /><button onClick={() => setSearch('')} aria-label="Clear search"><X size={15} /></button></div>
        <div className="filter-tabs">{['All Books', 'Read', 'Reading', 'Drawing Hat', 'Going to Read', 'Wish List'].map((status) => <button key={status} className={filter === status ? 'active' : ''} onClick={() => setFilter(status)}>{status}{status === 'Drawing Hat' && <span>{data.tbr.length}</span>}</button>)}</div>
        <div className="books-grid">{visibleBooks.map((book) => <article className="property-card" key={book.id} tabIndex={0} aria-label={`Book card: ${book.title}. Activate to open book details.`} onClick={() => openBookDetail(book.id)} onKeyDown={(event) => { if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); openBookDetail(book.id) } }}>
          <div className="property-band" style={{ backgroundColor: genreColors[book.genre] }}><span>{book.genre}</span><span>{book.language}</span></div>
          <div className="property-status-row"><select className={`status-badge status-${book.status.toLowerCase().replaceAll(' ', '-')}`} value={book.status} aria-label={`Change ${book.title} status`} onClick={(event) => event.stopPropagation()} onChange={(event) => updateBookStatus(book.id, event.target.value)}>{statusOptions.map((option) => <option key={option}>{option}</option>)}</select></div>
          <div className="property-cover"><Cover book={book} /></div>
          <div className="book-info"><h2>{book.title}</h2><p className="book-author">{book.author}</p><p className="book-synopsis">{book.synopsis}</p></div>
          {book.status === 'Reading' && <div className="book-progress"><div><span style={{ width: `${Math.min(100, book.pages / book.total * 100)}%` }} /></div><small>{book.pages} / {book.total} pages</small></div>}
          <div className="book-card-actions">{book.status === 'Reading' ? <button className="book-action primary-action" onClick={(event) => { event.stopPropagation(); startLogging(book.id) }}><Plus size={14} /> Log pages</button> : book.status === 'Going to Read' ? <><button className="book-action primary-action" onClick={(event) => { event.stopPropagation(); updateBookStatus(book.id, 'Reading'); startLogging(book.id) }}>Start reading</button><button className={`hat-toggle ${data.tbr.includes(book.id) ? 'in-hat' : ''}`} title={data.tbr.includes(book.id) ? 'Remove from Drawing Hat' : 'Add to Drawing Hat'} onClick={(event) => { event.stopPropagation(); toggleDrawingHat(book.id) }}>♧</button></> : <button className="book-action detail-action" onClick={(event) => { event.stopPropagation(); openBookDetail(book.id) }}>View details <ArrowRight size={13} /></button>}</div>
        </article>)}
        {visibleBooks.length === 0 && <div className="empty-library"><BookOpen size={28} /><b>No books found</b><span>Try another shelf or search term.</span><button onClick={() => { setSearch(''); setFilter('All Books') }}>Show all books</button></div>}</div>
        <button className="add-book-button" onClick={() => setToast('Your bookshop is well stocked. More shelves are coming soon!')}><Plus size={17} /> Add a book</button>
      </section>}

      {screen === 'discover' && <DiscoverPage books={data.books} query={search} onQuery={setSearch} onBook={openBookDetail} onAuthor={openAuthor} />}
      {screen === 'bookDetail' && <BookDetailPage book={detailBook} inHat={detailBook ? data.tbr.includes(detailBook.id) : false} onStatus={updateBookStatus} onAuthor={openAuthor} onHat={toggleDrawingHat} />}
      {screen === 'author' && <AuthorPage author={selectedAuthor} books={authorBooks} onBook={openBookDetail} />}
      {screen === 'readingClub' && <ReadingClubPage data={data} setData={setData} onFriend={(friend) => { setSelectedFriend(friend); navTo('friendStats') }} />}
      {screen === 'friendStats' && <FriendStatsPage friend={selectedFriend} onBook={(title) => { const match = data.books.find((book) => book.title === title); if (match) openBookDetail(match.id); else { setSearch(title); navTo('discover') } }} />}
      {screen === 'dayStats' && <DayStatsPage day={selectedDay} entries={(data.readingLog || []).filter((entry) => entry.day === selectedDay)} />}
      {screen === 'profile' && <ProfilePage data={data} setData={setData} onEditGoals={() => beginOnboarding('profile')} />}
      {screen === 'sideQuests' && <SideQuestPage quest={data.activeQuest} progress={progress} onSelectNew={() => { setQuestFlipped(false); navTo('sidequest') }} onBadges={() => navTo('quests')} onClaim={() => { setData((current) => ({ ...current, tokens: current.tokens + current.activeQuest.reward, activeQuest: null })); setToast('Quest complete! Tokens added to your purse.') }} />}
      {screen === 'settings' && <SettingsPage section={settingsSection} settings={data.settings} onSection={setSettingsSection} onChange={(settings) => setData((current) => ({ ...current, settings: { ...current.settings, ...settings } }))} onReset={resetDemoData} />}
      {screen === 'quests' && <section className="screen-panel quests-screen"><div className="section-heading"><div><span className="eyebrow">YOUR LITTLE WINS</span><h1>Quests & <em>badges</em></h1></div><div className="badge-total"><Award size={18} /><b>2</b><small>BADGES</small></div></div><div className="quest-summary-card"><div className="quest-summary-top"><div className="mini-quest-icon">{data.activeQuest?.icon || '✧'}</div><div><small>ACTIVE SIDE QUEST</small><h2>{data.activeQuest?.title || 'No active quest yet'}</h2></div><span className="quest-reward-tag"><Ticket size={14} /> +{data.activeQuest?.reward || quest.reward}</span></div><p>{data.activeQuest?.description || 'Flip a quest card to add a little adventure to your reading week.'}</p><div className="progress-meta"><span>WEEKLY PROGRESS</span><b>{data.activeQuest ? `${progress} / ${data.activeQuest.goal} ${data.activeQuest.unit}` : 'Waiting to begin'}</b></div><div className="progress-track"><i style={{ width: `${data.activeQuest ? Math.min(100, progress / data.activeQuest.goal * 100) : 0}%` }} /></div><div className="quest-summary-bottom"><span>{data.activeQuest ? `${Math.max(0, data.activeQuest.goal - progress)} ${data.activeQuest.unit} to go` : 'Your next adventure is one tap away'}</span><button className="text-action" onClick={() => { setQuestFlipped(false); navTo('sidequest') }}>Select a new side quest <ArrowRight size={14} /></button></div></div><div className="section-subheading"><div><span className="eyebrow">COLLECT THE MOMENTS</span><h2>Your badges</h2></div><span className="badge-count">2 / 8 unlocked</span></div><div className="badge-grid">{[['🔥', 'First spark', 'Read 3 days in a row', true], ['📚', 'Bookworm', 'Add 5 books to your shelf', true], ['🧭', 'Explorer', 'Visit 10 board squares', false], ['🌙', 'Night owl', 'Read after 9pm', false], ['☕', 'Slow morning', 'Read before 9am', false], ['🏁', 'Full circle', 'Complete a monthly board', false], ['✦', 'Quest keeper', 'Complete a side quest', false], ['🪶', 'Story collector', 'Finish 10 books', false]].map(([emoji, title, caption, unlocked]) => <div className={`badge-card ${unlocked ? 'unlocked' : 'locked'}`} key={title}><div className="badge-medal">{unlocked ? emoji : <span>🔒</span>}</div><b>{title}</b><small>{caption}</small></div>)}</div></section>}
    </>
    {toast && <div className="toast-message"><Check size={17} /> {toast}</div>}
  </AppShell>
}

function App() {
  return <AppDataProvider><AppContent /></AppDataProvider>
}

export default App
