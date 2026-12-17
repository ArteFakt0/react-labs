/**
 * Логіка «Показати ще» без розмітки.
 *
 * Використання:
 *   const { visibleItems, hiddenCount, showMore, collapse } = useShowMore(items, 4)
 *
 * Вимоги — у тестах tests/useShowMore.test.jsx.
 */
import { useState } from 'react'

export function useShowMore(items, step) {
  const [visibleCount, setVisibleCount] = useState(step)

  const visibleItems = items.slice(0, visibleCount)
  const hiddenCount = Math.max(0, items.length - visibleCount)

  function showMore() {
    setVisibleCount((prev) => Math.min(prev + step, items.length))
  }

  function collapse() {
    setVisibleCount(step)
  }

  return { visibleItems, hiddenCount, showMore, collapse }
}
