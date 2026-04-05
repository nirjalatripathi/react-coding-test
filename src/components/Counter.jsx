import {CounterStore} from "../store/CounterStore";
export default function Counter() {
    const {count, increase, decrease, reset} = CounterStore();
    return (
        <div>
            <h1> {count}</h1>
            <button onClick={increase}> Increase </button>
             <button onClick={decrease}> Decrease </button>
              <button onClick={reset}> Reset </button>

        </div>
    );
}