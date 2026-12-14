import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Book Library</h1>
      <Link to="/books">Go to catalog</Link>
    </div>
  )
}