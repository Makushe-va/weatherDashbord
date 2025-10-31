import React, { useState } from 'react'

export default function SearchBar({ onSearch }) {
    const [query, setQuery] = useState('')
    return (
        <div className="search-bar">
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') onSearch(query) }}
                placeholder="Введіть місто"
                aria-label="search-city"
            />
            <button onClick={() => onSearch(query)} type="button">Пошук</button>
        </div>
    )
}