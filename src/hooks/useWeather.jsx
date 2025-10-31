import { useState, useCallback } from 'react'

const GEOCODE_BASE = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast'

export function useWeather() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchByName = useCallback(async (cityName) => {
        setLoading(true)
        setError(null)
        try {
            const geoRes = await fetch(`${GEOCODE_BASE}?name=${encodeURIComponent(cityName)}&count=1&language=uk`)
            if (!geoRes.ok) throw new Error('Не вдалося знайти місто')
            const geo = await geoRes.json()
            if (!geo.results || !geo.results.length) throw new Error('Місто не знайдено')
            const r = geo.results[0]
            const weatherRes = await fetch(`${WEATHER_BASE}?latitude=${r.latitude}&longitude=${r.longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`)
            if (!weatherRes.ok) throw new Error('Не вдалося завантажити погоду')
            const weather = await weatherRes.json()
            return { city: { name: r.name, country: r.country, latitude: r.latitude, longitude: r.longitude }, weather }
        } catch (err) {
            setError(err.message || 'Помилка')
            throw err
        } finally {
            setLoading(false)
        }
    }, [])

    const fetchByCoords = useCallback(async (lat, lon, meta = {}) => {
        setLoading(true)
        setError(null)
        try {
            const weatherRes = await fetch(`${WEATHER_BASE}?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`)
            if (!weatherRes.ok) throw new Error('Не вдалося завантажити погоду')
            const weather = await weatherRes.json()
            return { city: meta.city || null, weather }
        } catch (err) {
            setError(err.message || 'Помилка')
            throw err
        } finally {
            setLoading(false)
        }
    }, [])

    return { loading, error, fetchByName, fetchByCoords }
}