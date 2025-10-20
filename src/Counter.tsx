import useCounter from "./store/useCounter";

export default function Counter() {
  const count = useCounter(state => state.count)
  const inc = useCounter(state => state.inc)
  const reset = useCounter(state => state.reset)
  const update = useCounter(state => state.setCount)

  return (
    <div>
      <span>{count}</span>
      <br/>
      <button onClick={inc}>one up</button>
      <button onClick={() => update(5)}>Update to 5</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}
