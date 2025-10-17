import {useEffect, useState} from "react";

function App() {
  console.log("[App] Component rendered")

  // State for resource type and fetched data
  const [type, setType] = useState('users')
  const [data, setData] = useState([])

  // Effect without dependencies - runs on every render
  useEffect(() => {
    console.log("[UseEffect] Rendering...")
  })

  // Effect with dependency - runs when 'type' changes
  useEffect(() => {
    console.log(`[UseEffect] Type changed to '${type}'`)

    // Fetch data from API when type changes
    fetch(`https://jsonplaceholder.typicode.com/${type}`)
      .then(response => response.json())
      .then(json => setData(json))
  }, [type])

  // Effect with empty dependency array - runs only once on mount
  useEffect(() => {
    console.log("[UseEffect] Component Did Mount.")
  }, [])

  return (
    <div>
      <h1>Resource: {type}</h1>
      {/* Buttons to change resource type - triggers API call */}
      <button onClick={() => setType('users')}>Users</button>
      <button onClick={() => setType('posts')}>Posts</button>
      {/* Display first 2 items from fetched data */}
      <pre>
        {JSON.stringify(data.slice(0, 2), null, 2)}
      </pre>
    </div>
  )
}

export default App
