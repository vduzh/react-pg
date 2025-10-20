import {TabsComponent} from "./components/TabsComponent.tsx";
import {useState} from "react";

// App is a Smart (container) component
function App() {
  console.log("[App] Component rendered")

  // Manages tab state and passes it down to the Dumb TabsComponent
  const [tab, setTab] = useState('foo')

  return (
    <div>
      <TabsComponent activeTab={tab} onTabChange={selectedTab => setTab(selectedTab)}/>
    </div>
  )
}

export default App
