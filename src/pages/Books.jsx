import { Link, Outlet, useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard'

export default function Books() {
  const [searchParams] = useSearchParams()
  const genre = searchParams.get('genre')

  return (
    <div>
      <h1>Book Catalog</h1>
      <Link to="/books?genre=fiction">Fiction</Link> |{' '}
      <Link to="/books?genre=science">Science</Link>

      {genre && <p>Selected genre: {genre}</p>}
      <Outlet />

      <div className="cards">
        <BookCard id="BK01" title="The Secret Garden" author="Frances Hodgson Burnett" genre="Fiction" availability="Available" url="/books/BK01" />
        <BookCard id="BK02" title="A Brief History of Time" author="Stephen Hawking" genre="Science" availability="On loan" url="/books/BK02" />
        <BookCard id="BK03" title="The Time Machine" author="H. G. Wells" genre="Fiction" availability="Available" url="/books/BK03" />
        <BookCard id="BK04" title="Cosmos" author="Carl Sagan" genre="Science" availability="Available" url="/books/BK04" />
      </div>
    </div>
  )
}