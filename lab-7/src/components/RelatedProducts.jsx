import { useShowMore } from '../hooks/useShowMore.js'
import FavoriteButton from './FavoriteButton.jsx'

export default function RelatedProducts({ products }) {
  const step = 4
  const { visibleItems, hiddenCount, showMore, collapse } = useShowMore(
    products,
    step,
  )

  const showButton = products.length > step
  const allShown = hiddenCount === 0

  return (
    <section className="related" aria-labelledby="related-title">
      <h2 id="related-title">Схожі товари</h2>
      <ul className="related-list" aria-labelledby="related-title">
        {visibleItems.map((item) => (
          <li key={item.id} className="related-card">
            <h3>{item.name}</h3>
            <p>{item.notes}</p>
            <p className="price">{item.price} грн</p>
            <FavoriteButton productId={item.id} name={item.name} />
          </li>
        ))}
        {showButton && (
          <li className="related-more">
            <button
              type="button"
              className="show-more"
              onClick={allShown ? collapse : showMore}
            >
              {allShown
                ? 'Згорнути'
                : `Показати ще ${Math.min(step, hiddenCount)}`}
            </button>
          </li>
        )}
      </ul>
    </section>
  )
}
