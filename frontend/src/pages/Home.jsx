import { useState } from 'react'

const MOCK_SERVICES = [
    { id: 1, title: 'Socket repair', category: 'Electrician', price: 150, provider: 'Anna K.', rating: 4.9 },
    { id: 2, title: 'Tap fix', category: 'Plumber', price: 100, provider: 'Marek P.', rating: 4.7 },
    { id: 3, title: 'Apartment cleaning', category: 'Cleaner', price: 80, provider: 'CleanPro', rating: 4.8 },
    { id: 4, title: 'Washing machine repair', category: 'Appliance technician', price: 130, provider: 'Tomek R.', rating: 4.6 },
]

export default function Home() {
    const [query, setQuery] = useState('')

    const filtered = MOCK_SERVICES.filter((s) =>
        `${s.title} ${s.category} ${s.provider}`.toLowerCase().includes(query.toLowerCase())
    )

    return (
        <div>
            <h1 className="mb-4 text-2xl font-bold">Find a local service</h1>

            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search plumber, cleaner..."
                className="mb-6 w-full rounded border border-gray-300 p-2"
            />

            {filtered.length === 0 ? (
                <p className="text-gray-500">No services found</p>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                    {filtered.map((s) => (
                        <div key={s.id} className="rounded-lg bg-white p-4 shadow">
                            <h2 className="font-semibold">{s.title}</h2>
                            <p className="text-sm text-gray-500">{s.category} · {s.provider} · ★{s.rating}</p>
                            <p className="mt-2 font-bold text-blue-700">from {s.price} PLN</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}