// Props contract for the Dumb Tabs component
// - activeTab: currently selected tab key
// - onTabChange: callback to notify parent about tab changes
interface TabsComponentProps {
  activeTab: string

  onTabChange(selectedTab: string): void
}

// TabsComponent is a Dumb (presentational) component
// It renders UI and delegates all state changes to its parent via onTabChange
export function TabsComponent({activeTab, onTabChange}: TabsComponentProps) {
  return (
    <div>
      <h1>Dumb Component</h1>
      {/* Displays current active tab */}
      <p>Active Tab: {activeTab}</p>
      <div>
        Change active tab:
        {/* Disabled attribute prevents re-selecting the same tab */}
        <button disabled={activeTab === 'foo'} onClick={() => onTabChange('foo')}>Tab Foo</button>
        <button disabled={activeTab === 'bar'} onClick={() => onTabChange('bar')}>Tab Bar</button>
      </div>
    </div>
  )
}
