import { Search, Sparkles } from 'lucide-react'

function recommendationReason(book, books) {
  const completedBooks = books.filter((candidate) => candidate.status === 'Read')
  const sameAuthor = completedBooks.find((candidate) => candidate.author === book.author)
  if (sameAuthor) return `Because you read ${sameAuthor.title}`
  const sameGenre = completedBooks.find((candidate) => candidate.genre === book.genre)
  if (sameGenre) return `Because you enjoyed ${sameGenre.genre}`
  return `A fresh ${book.genre} story to explore`
}

export default function DiscoverPage({ books, query, onQuery, onBook, onAuthor }) {
  const normalized = query.trim().toLowerCase()
  const matches = normalized ? books.filter((book) => `${book.title} ${book.author} ${book.genre}`.toLowerCase().includes(normalized)) : []
  const recommendations = books.filter((book) => book.status !== 'Read').slice(0, 4)
  return <section className="screen-panel discover-screen">
    <div className="section-heading"><div><span className="eyebrow">A GOOD PLACE TO WANDER</span><h1>Find your next <em>story</em></h1></div></div>
    <label className="discover-search"><Search size={18} /><input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Search books or authors…" aria-label="Search books or authors" /></label>
    {normalized ? <div className="discover-results"><div className="section-subheading"><div><span className="eyebrow">SEARCH RESULTS</span><h2>{matches.length} {matches.length === 1 ? 'match' : 'matches'}</h2></div></div>{matches.map((book) => <article className="discover-result" key={book.id}><button className="discover-result-book" onClick={() => onBook(book.id)}><span className="discover-cover" style={{ '--cover': book.coverColor || '#45695b' }}>✦</span><span><b>{book.title}</b><small>{book.author} · {book.genre}</small><i>{book.synopsis}</i></span></button><button className="author-link" onClick={() => onAuthor(book.author)}>Author page</button></article>)}{matches.length === 0 && <p className="discover-empty">No matches yet. Try a title, author, or genre.</p>}</div> : <>
      <div className="recommendation-intro"><span className="eyebrow">PICKED FOR YOUR SHELF</span><h2>A few pages from <em>your next favorite.</em></h2><p><Sparkles size={14} /> Based on books and authors in your library</p></div>
      <div className="recommendation-rail">{recommendations.map((book) => <article className="recommendation-card" key={book.id}><button className="recommendation-cover" style={{ '--cover': book.coverColor || '#496d72' }} onClick={() => onBook(book.id)} aria-label={`View ${book.title}`}>{book.coverMark || '✦'}<small>{book.genre}</small></button><span className="eyebrow">{recommendationReason(book, books)}</span><button className="recommendation-title" onClick={() => onBook(book.id)}>{book.title}</button><button className="recommendation-author" onClick={() => onAuthor(book.author)}>{book.author}</button><p>{book.synopsis}</p></article>)}</div>
      <div className="discover-collections"><div><span className="eyebrow">FOLLOW A THREAD</span><h2>Authors on your shelf</h2></div>{[...new Set(books.map((book) => book.author))].slice(0, 4).map((author) => <button key={author} onClick={() => onAuthor(author)}><span>{author.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span><b>{author}</b><i>Explore author <span>→</span></i></button>)}</div>
    </>}
  </section>
}
