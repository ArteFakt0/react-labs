import { createContext, use, useId, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const context = use(TabsContext)
  if (!context) throw new Error(`<${part}> має бути всередині <Tabs>`)
  return context
}

export default function Tabs({ defaultValue, children }) {
  const [value, setValue] = useState(defaultValue)
  const id = useId()

  return (
    <TabsContext value={{ value, setValue, id }}>
      <div className="tabs">{children}</div>
    </TabsContext>
  )
}

function TabList({ children, ...props }) {
  useTabs('Tabs.List')

  function handleKeyDown(event) {
    const items = [...event.currentTarget.querySelectorAll('[role="tab"]')]
    const index = items.indexOf(event.target)
    if (index === -1) return

    let next
    if (event.key === 'ArrowRight') next = (index + 1) % items.length
    else if (event.key === 'ArrowLeft')
      next = (index - 1 + items.length) % items.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = items.length - 1
    else return

    event.preventDefault()
    items[next].focus()
    items[next].click()
  }

  return (
    <div
      role="tablist"
      className="tab-list"
      onKeyDown={handleKeyDown}
      {...props}
    >
      {children}
    </div>
  )
}

function Tab({ value, children }) {
  const tabs = useTabs('Tabs.Tab')
  const isSelected = tabs.value === value
  return (
    <button
      type="button"
      role="tab"
      id={`${tabs.id}-tab-${value}`}
      aria-selected={isSelected}
      aria-controls={`${tabs.id}-panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      onClick={() => tabs.setValue(value)}
    >
      {children}
    </button>
  )
}

function Panel({ value, children }) {
  const tabs = useTabs('Tabs.Panel')
  return (
    <div
      role="tabpanel"
      id={`${tabs.id}-panel-${value}`}
      aria-labelledby={`${tabs.id}-tab-${value}`}
      tabIndex={0}
      hidden={tabs.value !== value}
    >
      {children}
    </div>
  )
}

Tabs.List = TabList
Tabs.Tab = Tab
Tabs.Panel = Panel
