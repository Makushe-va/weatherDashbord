import React from 'react'

function mapWeatherCodeToKind(code) {
    if (code === 0) return 'sunny'
    if (code >= 1 && code <= 3) return 'sunny'
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 99)) return 'rain'
    if (code >= 71 && code <= 77) return 'snow'
    return 'cloudy'
}

export default function WeatherCard({ city, weather, onToggleFavorite, isFavorite }) {
    if (!city || !weather) return null
    const cw = weather.current_weather
    const kind = mapWeatherCodeToKind(cw.weathercode)

    return (
        <div className={`weather-card ${kind}`} data-kind={kind}>
            <div className="card-head">
                <h2>{city.name}{city.country ? `, ${city.country}` : ''}</h2>
                <button onClick={() => onToggleFavorite(city)}>{isFavorite ? 'Видалити' : 'Додати в обрані'}</button>
            </div>

            <div className="current">
                <p className="desc">{mapDesc(cw.weathercode)}</p>
                <p className="temp">{Math.round(cw.temperature)}°C</p>
                <p>Вітер: {cw.windspeed} м/с</p>
            </div>

            <div className="forecast">
                {weather.daily && weather.daily.time && weather.daily.time.map((d, i) => (
                    <div key={d} className="day-card">
                        <div className="day-date">{d}</div>
                        <div className="day-min">min: {Math.round(weather.daily.temperature_2m_min[i])}°</div>
                        <div className="day-max">max: {Math.round(weather.daily.temperature_2m_max[i])}°</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

function mapDesc(code) {
    if (code === 0) return 'Ясно'
    if (code >= 1 && code <= 3) return 'Переважно ясно'
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 99)) return 'Дощ/Злива'
    if (code >= 71 && code <= 77) return 'Сніг'
    return 'Хмарно'
}