/**
 * Показує перші `step` елементів з `items` і кнопку, що показує наступні.
 *
 * Використання:
 *   <ShowMore items={reviews} step={3}>
 *     {(visibleItems) => <ul>…</ul>}
 *   </ShowMore>
 *
 * Вимоги — у тестах tests/ShowMore.test.jsx.
 */
import { useShowMore } from '../hooks/useShowMore.js'

export default function ShowMore({ items, step, children }) {
  const { visibleItems, hiddenCount, showMore, collapse } = useShowMore(
    items,
    step,
  )

  const showButton = items.length > step
  const allShown = hiddenCount === 0

  return (
    <>
      {children(visibleItems)}
      {showButton && (
        <button
          type="button"
          className="show-more"
          onClick={allShown ? collapse : showMore}
        >
          {allShown ? 'Згорнути' : `Показати ще ${Math.min(step, hiddenCount)}`}
        </button>
      )}
    </>
  )
}
