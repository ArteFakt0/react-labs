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
import { useState } from 'react'

export default function ShowMore({ items, step, children }) {
  const [visibleCount, setVisibleCount] = useState(step)

  const visibleItems = items.slice(0, visibleCount)
  const remaining = items.length - visibleCount
  const allShown = remaining <= 0
  const showButton = items.length > step

  function handleClick() {
    if (allShown) {
      setVisibleCount(step)
    } else {
      setVisibleCount((prev) => Math.min(prev + step, items.length))
    }
  }

  return (
    <>
      {children(visibleItems)}
      {showButton && (
        <button type="button" onClick={handleClick}>
          {allShown ? 'Згорнути' : `Показати ще ${Math.min(step, remaining)}`}
        </button>
      )}
    </>
  )
}
