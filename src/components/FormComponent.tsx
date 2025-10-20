import {useState} from "react";

export function FormComponent() {
  const [name, setName] = useState('')
  const [reason, setReason] = useState('help')

  return (
    <section>
      <h2>Component with a form</h2>
      <form>
        <label htmlFor="name">Enter your name:</label>
        {/* input behaves like a Dump component */}
        <input id="name" type="text" value={name} onChange={(e) => setName(e.target.value)}/>

        <br/><br/>

        <label htmlFor="reason">Reason</label>
        <select id="reason" value={reason} onChange={(e) => setReason(e.target.value)}>
          <option value="error">Error</option>
          <option value="help">Help</option>
        </select>
      </form>

      <br/><br/>
      <pre>
        Name: {name}<br/>
        Reason: {reason}<br/>
      </pre>
    </section>
  )
}
