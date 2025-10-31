import React, { useEffect, useState, useMemo } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import FavoritesList from './components/FavoritesList'
import { useWeather } from './hooks/useWeather'

const STORAGE_KEY = 'weather_favorites_v1'

export default function App() {
    const { loading, error, fetchByName, fetchByCoords } = useWeather()
    const [current, setCurrent] = useState({ city: null, weather: null })
    const [favorites, setFavorites] = useState(() => {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
            if (!Array.isArray(saved)) return [] // якщо не масив, повертаємо порожній
            return saved.filter(f => f && typeof f === 'object' && 'name' in f)
        } catch {
            return []
        }
    })
    const favNames = useMemo(() => favorites.map(f => f.name.toLowerCase()), [favorites])

    useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites)) }, [favorites])

    // load first favorite on start
    useEffect(() => {
        if (Array.isArray(favorites) && favorites.length > 0 && !current.city) {
            const f = favorites[0]
            if (!f || !f.latitude || !f.longitude) return
                ;(async () => {
                try {
                    const res = await fetchByCoords(f.latitude, f.longitude, { city: f })
                    setCurrent(res)
                } catch (e) {
                    console.warn(e)
                }
            })()
        }
    }, [])

    async function handleSearch(query) {
        if (!query) return
        try {
            const res = await fetchByName(query)
            setCurrent(res)
        } catch (e) {
            setCurrent({ city: null, weather: null })
        }
    }

    async function handleClickFavorite(f) {
        try {
            const res = await fetchByCoords(f.latitude, f.longitude, { city: f })
            setCurrent(res)
        } catch (e) {
            console.warn(e)
        }
    }

    function toggleFavorite(city) {
        const exists = favorites.some(f => f.name.toLowerCase() === city.name.toLowerCase())
        if (exists) {
            setFavorites(prev => prev.filter(f => f.name.toLowerCase() !== city.name.toLowerCase()))
        } else {
            const payload = { name: city.name, country: city.country, latitude: city.latitude, longitude: city.longitude }
            setFavorites(prev => [payload, ...prev])
        }
    }

    function removeFavorite(f) {
        setFavorites(prev => prev.filter(p => !(p.name === f.name && p.country === f.country)))
    }

    const isFavorite = current.city ? favNames.includes(current.city.name.toLowerCase()) : false

    const bgClass = useMemo(() => {
        if (!current.weather) return ''
        const code = current.weather.current_weather.weathercode
        if (code === 0) return 'bg-sunny'
        if (code >= 1 && code <= 3) return 'bg-sunny'
        if ((code >= 51 && code <= 67) || (code >= 80 && code <= 99)) return 'bg-rain'
        if (code >= 71 && code <= 77) return 'bg-snow'
        return 'bg-cloudy'
    }, [current])

    return (
        <div className={`app ${bgClass}`}>
            <div className="container">
                <h1>Погода</h1>

                <SearchBar onSearch={handleSearch} />

                <div className="layout">
                    <div className="left">
                        {loading && <div className="status">Завантаження...</div>}
                        {error && <div className="status error">{error}</div>}
                        {!loading && !current.city && !error && <div className="status">Введіть місто і натисніть Пошук</div>}

                        {current.city && current.weather && (
                            <WeatherCard city={current.city} weather={current.weather} onToggleFavorite={toggleFavorite} isFavorite={isFavorite} />
                        )}
                    </div>

                    <div className="right">
                        <FavoritesList favorites={favorites} onClickCity={handleClickFavorite} onRemove={removeFavorite} />
                    </div>
                </div>
            </div>
        </div>
    )
}
