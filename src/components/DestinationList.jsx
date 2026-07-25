import { useEffect, useState } from 'react'
import { localApi } from '../api/axios'
import DestinationCard from './DestinationCard'

export default function DestinationList({ selected, onSelect }) {
  const [destinations, setDestinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    localApi.get(`${import.meta.env.BASE_URL}destinations.json`)
      .then((res) => setDestinations(res.data))
      .catch(() => setError('Failed to load destinations.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-center text-slate-500">Loading destinations...</p>
  if (error) return <p className="text-center text-red-500">{error}</p>

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {destinations.map((dest) => (
        <DestinationCard
          key={dest.id}
          dest={dest}
          selected={selected?.id === dest.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  )
}
