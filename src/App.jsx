import { useState } from 'react'
import DestinationList from './components/DestinationList'
import BookingForm from './components/BookingForm'

export default function App() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-teal-600 text-white py-6 text-center">
        <h1 className="text-3xl font-bold">🌍 Wanderly Travel & Tourism</h1>
        <p className="text-teal-100 mt-1">Pick a destination and book your next adventure</p>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-10">
        <DestinationList selected={selected} onSelect={setSelected} />
        <BookingForm destination={selected} />
      </main>
    </div>
  )
}
