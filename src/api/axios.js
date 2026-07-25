import axios from 'axios'

// Instance for reading local mock "API" data (destinations.json)
export const localApi = axios.create({ baseURL: '' })

// Instance for a real demo endpoint to simulate a booking submission
export const bookingApi = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: { 'Content-Type': 'application/json' },
})
