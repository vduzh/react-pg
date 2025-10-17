import {useState} from "react";

// Function to calculate initial state - demonstrates lazy initialization
function calculateInitialState() {
  console.log("[calculateInitialState] started")
  return Math.trunc(Math.random() * 20)
}

function App() {
  console.log("[App] Component started")

  // Simple useState with direct value - runs on every render
  const [count, setCount] = useState(0)

  // Lazy initialization - function runs only once on first render
  const [count2, setCount2] = useState(() => calculateInitialState());

  // Object state - demonstrates immutable updates
  const [obj, setObj] = useState({
    title: 'some test',
    time: Date.now()
  })

  return (
    <div>
      <div>
        <h1>Basic Counter</h1>
        <h2>Count: {count}</h2>
        {/* Direct state update - uses current value */}
        <button onClick={() => setCount(count + 1)}>Add</button>
        {/* Functional update - uses previous value */}
        <button onClick={() => setCount(prev => prev - 1)}>Delete</button>
      </div>

      <div>
        <h1>Random Start Counter</h1>
        <h2>Random Count: {count2}</h2>
        <button onClick={() => setCount2(count2 + 1)}>Add</button>
        <button onClick={() => setCount2(count2 - 1)}>Delete</button>
      </div>

      <div>
        <h1>Object State</h1>
        <pre>{JSON.stringify(obj, null, 2)}</pre>
        {/* Immutable update - creates new object with spread operator */}
        <button onClick={() => setObj({...obj, time: Date.now()})}>Update time</button>
      </div>
    </div>
  )
}

export default App
