import { useState } from 'react'
import { bookingApi } from '../api/axios'

const initialForm = { name: '', email: '', guests: 1, date: '' }

export default function BookingForm({ destination }) {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!destination) return setStatus('Please select a destination first.')
    if (!form.name || !form.email || !form.date) return setStatus('Please fill all required fields.')

    setSubmitting(true)
    setStatus('')
    try {
      await bookingApi.post('/posts', {
        title: `Booking for ${destination.name}`,
        body: JSON.stringify(form),
      })
      setStatus('Booking submitted successfully!')
      setForm(initialForm)
    } catch {
      setStatus('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 max-w-md mx-auto space-y-4">
      <h2 className="text-xl font-bold text-slate-800">
        Book {destination ? destination.name : 'a Destination'}
      </h2>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-600 mb-1">Guests</label>
          <input
            type="number"
            min="1"
            name="guests"
            value={form.guests}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <div className="flex-1">
          <label className="block text-sm font-medium text-slate-600 mb-1">Travel Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
      >
        {submitting ? 'Submitting...' : 'Confirm Booking'}
      </button>

      {status && <p className="text-center text-sm text-slate-600">{status}</p>}
    </form>
  )
}
