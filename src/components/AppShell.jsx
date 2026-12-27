import { useState } from 'react'
import { ArrowLeft, Coins, Flame, Home, Library, ListChecks, Menu, Search, Settings, Shield, Ticket, UserRound, X } from 'lucide-react'

export function AppShell({ screen, data, onNavigate, onBack, onSettings, onLogout, children }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const roots = ['board', 'discover', 'library', 'profile']
  const activeTab = screen === 'board' ? 'board' : screen === 'discover' ? 'discover' : screen === 'library' ? 'library' : screen === 'profile' ? 'profile' : ''
  const tabs = [
    { id: 'board', label: 'Home', Icon: Home },
    { id: 'discover', label: 'Discover', Icon: Search },
    { id: 'library', label: 'Library', Icon: Library },
    { id: 'profile', label: 'Profile', Icon: UserRound },
  ]
  return <div className="app-shell">
    <header className="topbar">
      <button className="brand-mark menu-trigger" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={20} /> : <Menu size={21} />}</button>
      <button className="brand-title" onClick={() => onNavigate('board')}>Bookopoly<small>YOUR LITTLE READING CLUB</small></button>
      <div className="top-stats"><StatPill icon={Coins} value={data.coins} label="coins" tone="coin-tone" /><StatPill icon={Ticket} value={data.tokens} label="tokens" tone="token-tone" /><StatPill icon={Flame} value={data.currentStreak} label="streak" tone="streak-tone" /></div>
      {menuOpen && <><button className="menu-dismiss" onClick={() => setMenuOpen(false)} aria-label="Close menu" /><div className="app-menu"><span className="menu-label">YOUR ACCOUNT</span><button onClick={() => { setMenuOpen(false); onSettings('privacy') }}><UserRound size={16} /> Privacy</button><button onClick={() => { setMenuOpen(false); onSettings('security') }}><Shield size={16} /> Security</button><button onClick={() => { setMenuOpen(false); onSettings('privacy') }}><Settings size={16} /> Settings</button><div className="menu-divider"/><button className="menu-reset" onClick={() => { setMenuOpen(false); onSettings('reset') }}>Reset demo data</button><button className="menu-logout" onClick={() => { setMenuOpen(false); onLogout() }}>Log out</button></div></>}
    </header>
    {!roots.includes(screen) && <div className="universal-back-row"><button className="back-link" onClick={onBack}><ArrowLeft size={17} /> Back</button></div>}
    <main className={`main-content ${roots.includes(screen) ? '' : 'has-universal-back'}`} style={roots.includes(screen) ? undefined : { paddingTop: 8 }}>{children}</main>
    <nav className="bottom-nav" aria-label="Main navigation">{tabs.map(({ id, label, Icon }) => <button key={id} className={activeTab === id ? 'nav-active' : ''} onClick={() => onNavigate(id)}><Icon size={19} /><span>{label}</span></button>)}</nav>
  </div>
}

export default AppShell

function StatPill({ icon: Icon, value, label, tone }) {
  return <div className={`stat-pill ${tone || ''}`}><span className="stat-icon"><Icon size={15} strokeWidth={2.5} /></span><span className="stat-value">{value}</span><span className="stat-label">{label}</span></div>
}
