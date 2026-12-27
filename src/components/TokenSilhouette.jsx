import { useId } from 'react'

function TokenShape({ name }) {
  switch (name) {
    case 'Thimble':
      return <>
        <path d="M27 72c-3-7-4-17-3-31 1-17 10-26 24-28 14 2 23 11 24 28 1 14 0 24-3 31-13 7-29 7-42 0Z" />
        <path d="M25 67c11 6 35 6 46 0l-2 9c-12 7-30 7-42 0Z" />
        {[[37,31],[48,28],[59,31],[33,41],[44,39],[55,41],[63,42],[33,52],[44,50],[55,52],[62,54],[38,62],[49,61],[58,63]].map(([cx, cy], index) => <circle key={index} cx={cx} cy={cy} r="1.4" fill="#2D3A47" fillOpacity=".42" stroke="none" />)}
      </>
    case 'Scottish Terrier':
      return <>
        <path d="M18 48c4-5 9-7 15-6l8-5 22 2 8 7 7 2 5 7-5 6-9-1-3 13-7 1-3-12-10 1-4 12-7 1-2-14-7-3-5 12-7 1 1-18-5-6Z" />
        <path d="m60 43 7-14 8 8-1 8 8 5-2 7-10-4Z" />
        <path d="M27 43c-8-4-12-10-10-18 7 4 12 7 17 10" />
        <path d="m68 34 3-8 5 8" />
        <path d="M70 53h2" fill="none" stroke="#2D3A47" strokeWidth="2" />
      </>
    case 'Racecar':
      return <>
        <path d="M12 61 17 47c2-5 7-8 13-9l13-3 10-13c3-4 7-6 12-6h5l10 23 5 4 3 18H12Z" />
        <path d="m47 35 9-12c2-3 5-4 9-4h3l7 16Z" />
        <path d="M16 49h17m31-14h14M21 58h55" fill="none" />
        <circle cx="29" cy="63" r="9" />
        <circle cx="69" cy="63" r="9" />
        <circle cx="29" cy="63" r="3" fill="#FFF7E6" />
        <circle cx="69" cy="63" r="3" fill="#FFF7E6" />
        <path d="M16 45h-5v7h7m59-18 5 4h6v7h-5" />
      </>
    case 'Boot':
      return <>
        <path d="M30 15c7-2 14 1 16 7l-2 24c0 5 5 9 13 12l18 7c7 3 10 8 8 14-1 4-5 6-12 6H14c-6 0-9-4-8-9 1-6 6-11 13-14l5-6 1-29c0-6 1-10 5-12Z" />
        <path d="m26 47 17 1m-18 6 16 1m-17 5 16 1" fill="none" />
        <path d="m29 35 13 1m-13 6 13 1" fill="none" stroke="#FFF7E6" strokeWidth="1.5" />
        <path d="M13 75c17 3 49 2 67-2" fill="none" stroke="#2D3A47" strokeWidth="3" />
      </>
    case 'Wheelbarrow':
      return <>
        <path d="m22 34 50 4 13 19-9 8-49-7-9-17Z" />
        <path d="m28 40 39 3-5 12-32-4Z" fill="#FFF7E6" fillOpacity=".38" />
        <path d="m28 58-10 17m43-14 13 13m-11-20 21-1m-39-5L25 75" fill="none" strokeWidth="3" />
        <circle cx="17" cy="76" r="9" />
        <circle cx="17" cy="76" r="3" fill="#FFF7E6" />
        <path d="M71 38 82 29m-8 31 16-2" fill="none" strokeWidth="2.5" />
      </>
    case 'Battleship':
      return <>
        <path d="m9 62 11-4 9-1 6-8 42 2 10 8-4 15-12 7H23l-11-7Z" />
        <path d="m25 54 3-12h38l5 12m-32-1V35h18v18m-10-18V27" />
        <path d="M34 41V31h12v10m19 5V35h9v12m-39-16V26m29 9V27" fill="none" strokeWidth="2.5" />
        <path d="M38 31V21m26 6V18" fill="none" strokeWidth="2" />
        <path d="M18 67h59" fill="none" stroke="#FFF7E6" strokeWidth="1.5" />
        {[[24,72],[35,74],[47,74],[59,74],[71,71]].map(([cx, cy], index) => <circle key={index} cx={cx} cy={cy} r="1.5" fill="#FFF7E6" stroke="none" />)}
      </>
    case 'Iron':
      return <>
        <path d="M16 67c4-16 13-24 26-28l8-3 6-12c2-4 5-7 10-7h4c5 0 8 3 8 7v5l-7 3-6 12c12 5 18 13 21 23 1 5-2 8-7 8H23c-6 0-9-3-7-8Z" />
        <path d="M43 40 34 28c-4-6-2-13 5-15l23-5c7-1 12 3 13 9l2 12" fill="none" strokeWidth="5" />
        <path d="m33 63 42-1m-49 8h55" fill="none" />
        <circle cx="67" cy="46" r="2" fill="#FFF7E6" stroke="none" />
      </>
    case 'Open Book':
      return <>
        <path d="M48 30c-10-9-23-11-37-7v47c14-4 27-2 37 7 10-9 23-11 37-7V23c-14-4-27-2-37 7Z" />
        <path d="M48 30v47M17 33c10-2 20 0 26 5m-26 3c10-2 20 0 26 5m-26 3c9-2 18 0 25 4m28-20c-10-2-18 0-23 4m23 4c-9-2-17 0-23 4m23 4c-9-2-17 0-23 4" fill="none" strokeWidth="1.5" />
        <path d="m11 76 37 8 37-8" fill="none" strokeWidth="2" />
      </>
    case 'Reading Cat':
      return <>
        <path d="M17 72c3-10 11-16 23-17l10-7 17 2c10 2 17 8 19 18l-4 8H20Z" />
        <path d="M35 51 31 34l14 8c5-3 11-3 16 0l14-8-3 19-8 7H43Z" />
        <path d="m34 45-1-5 7 5m27 0 7-5-1 5" />
        <path d="M19 69c-9-1-13-7-10-14 2-4 7-5 10-2" fill="none" strokeWidth="4" />
        <path d="M45 54c5 4 13 4 18 0m-24 17c7 3 12 3 18 0m9 0c4 2 8 2 12 0" fill="none" stroke="#FFF7E6" strokeWidth="1.7" />
        <path d="M15 82c21 5 49 5 69 0" fill="none" strokeWidth="3" />
        <path d="M18 79c15-5 34-5 47 0" fill="none" stroke="#FFF7E6" strokeWidth="1.3" />
      </>
    case 'Top Hat':
    default:
      return <>
        <ellipse cx="48" cy="75" rx="39" ry="9" />
        <path d="M24 66c4-5 6-12 6-21V25c0-6 4-10 10-10h16c6 0 10 4 10 10v20c0 9 2 16 6 21Z" />
        <path d="M25 53h46v10H25z" />
        <path d="M43 54h10v8H43z" fill="#FFF7E6" fillOpacity=".55" />
        <path d="M34 23c2-3 5-4 9-4m-9 9v20" fill="none" stroke="#FFF7E6" strokeWidth="1.7" />
        <path d="M14 75c18 5 50 5 68 0" fill="none" stroke="#FFF7E6" strokeWidth="1.7" />
      </>
  }
}

export default function TokenSilhouette({ name, color = '#A8B58A', className = '' }) {
  const instanceId = `token-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const metalGradient = `${instanceId}-metal`

  return <svg className={`token-silhouette ${className}`} viewBox="0 0 96 96" style={{ color }} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={metalGradient} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity=".9" />
        <stop offset=".22" stopColor="currentColor" />
        <stop offset=".55" stopColor="currentColor" stopOpacity=".92" />
        <stop offset=".82" stopColor="#2D3A47" stopOpacity=".34" />
        <stop offset="1" stopColor="currentColor" />
      </linearGradient>
    </defs>
    <g fill={`url(#${metalGradient})`} stroke="#2D3A47" strokeOpacity=".78" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round">
      <TokenShape name={name} />
    </g>
  </svg>
}
