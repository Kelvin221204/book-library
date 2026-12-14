import { Link } from 'react-router-dom'

export default function BookCard({ id, title, author, genre, availability, url }) {
  return (
    <div className="card" data-id={id}>
      <h3>{title}</h3>
      <p>Author: {author}</p>
      <p>Genre: {genre}</p>
      <p>Availability: {availability}</p>
      <Link to={url}>View book</Link>
    </div>
  )
}