import { useEffect, useState } from 'react'
import { ArrowRight, BookOpen, Flame, MoreHorizontal, Settings, Star, UsersRound, X } from 'lucide-react'

export const sampleFriends = [
  { id: 'leyla', name: 'Leyla Demir', pawn: '🧢', currentBook: 'Kürk Mantolu Madonna', pagesToday: 24, rating: 5, streak: 9, booksRead: 18, favoriteGenre: 'Fiction' },
  { id: 'emre', name: 'Emre Kaya', pawn: '🚂', currentBook: 'Dune', pagesToday: 16, rating: 4, streak: 5, booksRead: 11, favoriteGenre: 'Sci-Fi' },
  { id: 'ada', name: 'Ada Yılmaz', pawn: '🪴', currentBook: 'Meditations', pagesToday: 32, rating: 5, streak: 14, booksRead: 26, favoriteGenre: 'Philosophy' },
]

const sampleClubs = [
  { id: 'quiet-chapters', name: 'Quiet Chapters', tagline: 'Slow reads and thoughtful chats', memberCount: 18, focus: 'Calm, cozy fiction', icon: '☕' },
  { id: 'page-turners', name: 'The Page Turners', tagline: 'A new genre every month', memberCount: 32, focus: 'Adventure & variety', icon: '📖' },
  { id: 'little-library', name: 'Little Library League', tagline: 'Kind readers, big imaginations', memberCount: 12, focus: 'All ages, all stories', icon: '📚' },
]

export default function ReadingClubPage({ data, setData, onFriend }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [clubName, setClubName] = useState(data.activeClub?.name || '')
  const [tagline, setTagline] = useState(data.activeClub?.tagline || '')

  useEffect(() => {
    setClubName(data.activeClub?.name || '')
    setTagline(data.activeClub?.tagline || '')
  }, [data.activeClub])

  const saveSettings = (event) => {
    event.preventDefault()
    if (!clubName.trim() || !tagline.trim()) return
    setData((current) => ({ ...current, activeClub: { ...current.activeClub, name: clubName.trim(), tagline: tagline.trim() } }))
    setSettingsOpen(false)
  }
  const joinClub = (club) => setData((current) => ({ ...current, activeClub: club }))

  if (!data.activeClub) return <section className="screen-panel club-screen club-browser">
    <div className="section-heading"><div><span className="eyebrow">FIND YOUR PEOPLE</span><h1>Browse <em>reading clubs</em></h1></div><span className="club-member-count">3 clubs</span></div>
    <p className="club-browser-intro">Join a circle to share your reading journey. You can change clubs whenever you like.</p>
    <div className="browse-clubs">{sampleClubs.map((club) => <article className="browse-club-card" key={club.id}>
      <div className="browse-club-icon">{club.icon}</div>
      <div className="browse-club-copy"><h2>{club.name}</h2><p>{club.tagline}</p><div><span><UsersRound size={13} /> {club.memberCount} readers</span><span>{club.focus}</span></div></div>
      <button className="btn btn-primary join-club-button" onClick={() => joinClub(club)}>Join <ArrowRight size={14} /></button>
    </article>)}</div>
    <div className="club-note"><BookOpen size={15} /> Pick a group that fits the way you like to read.</div>
  </section>

  return <section className="screen-panel club-screen">
    <div className="section-heading"><div><span className="eyebrow">BETTER TOGETHER</span><h1>Reading <em>club</em></h1></div><span className="club-member-count">{data.activeClub.memberCount} readers</span></div>
    <div className="club-banner"><span>{data.activeClub.icon || '✦'}</span><div><b>{data.activeClub.name}</b><small>{data.activeClub.tagline}</small></div><div className="club-menu-wrap"><button aria-label="Club menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><MoreHorizontal size={22} /></button>{menuOpen && <div className="club-popover" role="menu"><button role="menuitem" onClick={() => { setMenuOpen(false); setSettingsOpen(true) }}><Settings size={15} /> Group Settings</button><button role="menuitem" className="leave-group-action" onClick={() => { setMenuOpen(false); setData((current) => ({ ...current, activeClub: null })) }}>Leave Group</button></div>}</div></div>
    <div className="section-subheading"><div><span className="eyebrow">YOUR READING CIRCLE</span><h2>Friends today</h2></div></div>
    <div className="friend-list">{sampleFriends.map((friend) => <button className="friend-card" key={friend.id} onClick={() => onFriend(friend)}><span className="friend-avatar">{friend.pawn}</span><span className="friend-main"><b>{friend.name}</b><small><BookOpen size={12} /> {friend.currentBook}</small><i>{friend.pagesToday} pages read today</i></span><span className="friend-rating"><span>{Array.from({ length: 5 }, (_, index) => <Star key={index} size={9} fill={index < friend.rating ? 'currentColor' : 'none'} />)}</span><small>their rating</small></span><ArrowRight size={15} /></button>)}</div>
    <div className="club-note"><Flame size={15} /> Your circle has read 72 pages today</div>
    {settingsOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSettingsOpen(false) }}>
      <section className="purchase-modal club-settings-modal" role="dialog" aria-modal="true" aria-labelledby="club-settings-title">
        <button className="modal-close" onClick={() => setSettingsOpen(false)} aria-label="Close group settings"><X size={18} /></button>
        <span className="eyebrow">YOUR READING CIRCLE</span><h2 id="club-settings-title">Group settings</h2>
        <form className="club-settings-form" onSubmit={saveSettings}>
          <label className="field-label" htmlFor="club-name">Group name</label><input id="club-name" required maxLength={50} value={clubName} onChange={(event) => setClubName(event.target.value)} />
          <label className="field-label" htmlFor="club-tagline">Group description</label><input id="club-tagline" required maxLength={80} value={tagline} onChange={(event) => setTagline(event.target.value)} />
          <button className="btn btn-primary btn-large" type="submit">Save settings</button>
        </form>
      </section>
    </div>}
  </section>
}
