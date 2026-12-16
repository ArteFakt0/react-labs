import { useState } from 'react'
import './ProfileCard.css'

function ProfileCard({ name, group, technologies }) {
  const [likes, setLikes] = useState(0)

  return (
    <section className="profile-card" aria-labelledby="profile-card-title">
      <h1 id="profile-card-title">Про мене</h1>
      <p className="profile-card__detail">
        <strong>Ім'я:</strong> {name}
      </p>
      <p className="profile-card__detail">
        <strong>Група:</strong> {group}
      </p>
      <h2 className="profile-card__subtitle">Технології, які хочу опанувати</h2>
      <ul className="profile-card__technologies">
        {technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <div className="profile-card__actions">
        <button
          className="profile-card__like-button"
          type="button"
          onClick={() => setLikes((count) => count + 1)}
        >
          Подобається
        </button>
        <p className="profile-card__count" aria-live="polite">
          Натискань: {likes}
        </p>
      </div>
    </section>
  )
}

export default ProfileCard
