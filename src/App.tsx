import {FormComponent} from "./components/FormComponent.tsx";

export default function App() {
  console.log("[App] Component rendered")

  return (
    <div>
      <h1>React App!</h1>
      <FormComponent/>
    </div>
  )
}

