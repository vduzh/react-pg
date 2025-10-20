import {create} from 'zustand'

type CounterStore = {
    count: number
    inc: () => void
    setCount: (value: number) => void
    reset: () => void
}

const useCounter = create<CounterStore>()((set) => ({
    count: 0,
    inc: () => set(state => ({count: state.count + 1})),
    setCount: (value) => set(() => ({count: value})),
    reset: () => set(() => ({count: 0})),
}))

export default useCounter;
