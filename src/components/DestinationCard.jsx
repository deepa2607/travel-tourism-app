export default function DestinationCard({ dest, selected, onSelect }) {
  return (
    <div
      onClick={() => onSelect(dest)}
      className={`cursor-pointer rounded-xl overflow-hidden shadow-md border-2 bg-white transition hover:shadow-xl ${
        selected ? 'border-teal-500' : 'border-transparent'
      }`}
    >
      <img src={dest.image} alt={dest.name} className="h-40 w-full object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-lg text-slate-800">{dest.name}</h3>
        <p className="text-sm text-slate-500">{dest.country}</p>
        <p className="text-sm text-slate-600 mt-1">{dest.description}</p>
        <p className="mt-2 font-semibold text-teal-600">₹{dest.price.toLocaleString()}</p>
      </div>
    </div>
  )
}
