import { useState, useEffect } from 'react'

function readValue(key, initialValue) {
  try {
    const item = localStorage.getItem(key)
    if (item !== null) {
      return JSON.parse(item)
    }
  } catch {
    // Якщо JSON битий або localStorage недоступний — падаємо на initialValue
  }
  return typeof initialValue === 'function' ? initialValue() : initialValue
}

/**
 * Стан, що зберігається в localStorage під ключем `key` у форматі JSON.
 *
 * Використання, як у useState:
 *   const [value, setValue] = useLocalStorage('grind', 'beans')
 *
 * Вимоги — у тестах tests/useLocalStorage.test.jsx.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue))

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ігноруємо помилки запису (наприклад, переповнений localStorage)
    }
  }, [key, value])

  return [value, setValue]
}
