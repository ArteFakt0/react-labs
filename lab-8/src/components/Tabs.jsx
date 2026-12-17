import { createContext, use, useState } from 'react'

const TabsContext = createContext(null)

function useTabs(part) {
  const context = use(TabsContext)
  if (!context) throw new Error(`<${part}> має бути всередині <Tabs>`)
  return context
}

export default function Tabs({ defaultValue, children }) {
  const [value, setValue] = useState(defaultValue)

  return (
    <TabsContext value={{ value, setValue }}>
      <div className="tabs">{children}</div>
    </TabsContext>
  )
}

function TabList({ children, ...props }) {
  useTabs('Tabs.List')
  return (
    <div className="tab-list" {...props}>
      {children}
    </div>
  )
}

function Tab({ value, children }) {
  const tabs = useTabs('Tabs.Tab')
  return (
    <button
      type="button"
      className={tabs.value === value ? 'active' : ''}
      onClick={() => tabs.setValue(value)}
    >
      {children}
    </button>
  )
}

function Panel({ value, children }) {
  const tabs = useTabs('Tabs.Panel')
  return <div hidden={tabs.value !== value}>{children}</div>
}

Tabs.List = TabList
Tabs.Tab = Tab
Tabs.Panel = Panel
