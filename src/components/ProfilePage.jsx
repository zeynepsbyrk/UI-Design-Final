import { useState } from 'react'
import { Award, Check, ChevronDown, Coins, LockKeyhole, Palette, Sparkles, X } from 'lucide-react'
import TokenSilhouette from './TokenSilhouette.jsx'

const pawnColors = [
  { name: 'Silver', value: '#A9B7C6' }, { name: 'Gold', value: '#C5A654' },
  { name: 'Blush Petal', value: '#F7C8D3' }, { name: 'Rosewood', value: '#B46A72' },
  { name: 'Sage Leaf', value: '#A8B58A' }, { name: 'Midnight Lagoon', value: '#2D3A47' },
]
const accessories = ['Barnaby Owl', 'Tiny Scarf', 'Leaf Pin', 'No accessory']
const pawnItems = [
  { name: 'Top Hat' }, { name: 'Thimble' }, { name: 'Scottish Terrier' },
  { name: 'Racecar', price: 35 }, { name: 'Boot', price: 45 },
  { name: 'Wheelbarrow', price: 55 }, { name: 'Battleship', price: 65 },
  { name: 'Iron', price: 75 }, { name: 'Open Book', price: 90 },
  { name: 'Reading Cat', price: 100 },
]

export default function ProfilePage({ data, setData, onEditGoals }) {
  const [customizing, setCustomizing] = useState(false)
  const [purchase, setPurchase] = useState(null)
  const [shopMessage, setShopMessage] = useState('')
  const ownedPawns = data.ownedPawns || ['Top Hat', 'Thimble', 'Scottish Terrier']
  const equipped = pawnItems.find((item) => item.name === data.pawnShape) || pawnItems[0]
  const update = (key, value) => setData((current) => ({ ...current, [key]: value }))
  const equipPawn = (name) => {
    update('pawnShape', name)
    update('equippedPawn', name)
    setShopMessage(`${name} is equipped.`)
  }
  const confirmPurchase = () => {
    if (!purchase) return
    if (data.coins < purchase.price) {
      setShopMessage(`Not enough coins for ${purchase.name}. You have ${data.coins} coins; earn more by reading.`)
      setPurchase(null)
      return
    }
    setData((current) => ({ ...current, coins: current.coins - purchase.price, ownedPawns: [...(current.ownedPawns || ['Top Hat', 'Thimble', 'Scottish Terrier']), purchase.name] }))
    setShopMessage(`${purchase.name} unlocked! Select it below to equip.`)
    setPurchase(null)
  }

  return <section className="screen-panel profile-screen">
    <div className="section-heading"><div><span className="eyebrow">YOUR READING IDENTITY</span><h1>{data.name ? <>{data.name}’s <em>profile</em></> : <>Little <em>by little</em></>}</h1></div><button className="icon-button" onClick={() => setCustomizing((value) => !value)} aria-label="Customize pawn"><Palette size={18} /></button></div>
    <div className="profile-hero"><div className="profile-pawn" style={{ '--pawn-color': data.pawnColor || '#A8B58A' }}><TokenSilhouette name={equipped.name} color={data.pawnColor || '#A8B58A'} /><span className="profile-pawn-accessory">{data.pawnAccessory === 'Barnaby Owl' ? '🦉' : data.pawnAccessory === 'Tiny Scarf' ? '🧣' : data.pawnAccessory === 'Leaf Pin' ? '🍃' : ''}</span></div><div><span className="eyebrow">YOUR PAWN</span><h2>{data.equippedPawn || data.pawnShape || 'Top Hat'}</h2><p>Exploring with {data.equippedPet}</p><button className="text-action" onClick={() => setCustomizing((value) => !value)}>{customizing ? 'Done customizing' : 'Customize pawn'} <ChevronDown size={14} /></button></div></div>
    {customizing && <div className="pawn-customizer">
      <label className="field-label">Pawn color</label>
      <div className="color-swatches">{pawnColors.map((color) => <button key={color.name} style={{ '--swatch': color.value }} className={(data.pawnColor || '#A8B58A') === color.value ? 'selected' : ''} onClick={() => update('pawnColor', color.value)} aria-label={color.name} aria-pressed={(data.pawnColor || '#A8B58A') === color.value}>{(data.pawnColor || '#A8B58A') === color.value && <Check size={14} />}</button>)}</div>
      <div className="section-subheading token-shop-heading"><div><span className="eyebrow">PAWN COLLECTION</span><h2>Token shop</h2></div><span className="token-balance"><Coins size={14} /> {data.coins} coins</span></div>
      <p className="shop-description">Three tokens are yours to start. Earn coins by logging pages and unlock a new shape.</p>
      <div className="pawn-options">{pawnItems.map((item) => {
        const owned = ownedPawns.includes(item.name)
        const selected = data.pawnShape === item.name
        return <button key={item.name} style={selected ? { '--pawn-color': data.pawnColor || '#A8B58A' } : undefined} className={`pawn-option ${owned ? 'owned' : 'locked'} ${selected ? 'selected' : ''}`} onClick={() => owned ? equipPawn(item.name) : setPurchase(item)} aria-label={owned ? `Equip ${item.name}` : `Purchase ${item.name} for ${item.price} coins`}>
          <span className="pawn-option-icon"><TokenSilhouette name={item.name} color={data.pawnColor || '#A8B58A'} />{!owned && <span className="pawn-lock-overlay"><LockKeyhole size={12} /></span>}</span>
          <b>{item.name}</b>
          <small>{owned ? selected ? 'Equipped' : 'Owned' : <><Coins size={11} /> {item.price}</>}</small>
        </button>
      })}</div>
      {shopMessage && <p className="shop-message" role="status">{shopMessage}</p>}
      <label className="field-label accessory-label" htmlFor="accessory-select">Accessory</label>
      <select id="accessory-select" value={data.pawnAccessory || data.equippedPet} onChange={(event) => { update('pawnAccessory', event.target.value); update('equippedPet', event.target.value) }}>{accessories.map((item) => <option key={item}>{item}</option>)}</select>
    </div>}
    <div className="reading-goals-card"><div><span className="eyebrow">YOUR READING GOALS</span><p><b>{data.readingGoals?.books || 12}</b> books <span>·</span> <b>{data.readingGoals?.pages || 500}</b> pages this year</p></div><button className="text-action" onClick={onEditGoals}>Edit goals <ChevronDown size={14} /></button></div>
    <div className="profile-stats"><div><b>{data.books.filter((book) => book.status === 'Read').length}</b><span>books read</span></div><div><b>{data.pagesThisWeek}</b><span>pages this week</span></div><div><b>{data.currentStreak}</b><span>day streak</span></div></div>
    <div className="section-subheading"><div><span className="eyebrow">COLLECTED ALONG THE WAY</span><h2>Earned badges</h2></div><span className="badge-count">2 unlocked</span></div>
    <div className="profile-badges"><span>🔥</span><div><b>First spark</b><small>Read 3 days in a row</small></div><Award size={16} /></div>
    <div className="profile-badges"><span>📚</span><div><b>Bookworm</b><small>Add 5 books to your shelf</small></div><Sparkles size={16} /></div>
    {purchase && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPurchase(null) }}>
      <section className="purchase-modal" role="dialog" aria-modal="true" aria-labelledby="purchase-title">
        <button className="modal-close" onClick={() => setPurchase(null)} aria-label="Cancel purchase"><X size={18} /></button>
        <span className="purchase-token-icon" style={{ '--pawn-color': data.pawnColor || '#A8B58A' }}><TokenSilhouette name={purchase.name} color={data.pawnColor || '#A8B58A'} /></span>
        <h2 id="purchase-title">Unlock {purchase.name}?</h2>
        <p>Do you want to purchase {purchase.name} for {purchase.price} coins?</p>
        <div className="purchase-balance"><Coins size={15} /> Your balance: <b>{data.coins} coins</b></div>
        <div className="purchase-actions"><button className="btn btn-outline" onClick={() => setPurchase(null)}>Cancel</button><button className="btn btn-primary" onClick={confirmPurchase}>Confirm</button></div>
      </section>
    </div>}
  </section>
}
