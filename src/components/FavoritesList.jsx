import React from 'react'

export default function FavoritesList({ favorites, onClickCity, onRemove }) {
    return (
        <ul className="favorites-list">
            {favorites.length === 0 && <li className="empty">Порожньо</li>}
            {favorites.map((f, i) => (
                <li key={`${f.name}-${i}`} className="fav-item">
                    <span onClick={() => onClickCity(f)} className="fav-name">{f.name}{f.country ? `, ${f.country}` : ''}</span>
                    <button onClick={() => onRemove(f)} aria-label={`remove-${f.name}`}>×</button>
                </li>
            ))}
        </ul>
    )
}