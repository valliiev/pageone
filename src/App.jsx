import React, { useState } from "react";

function reducer(state, action) {
  if (action.type === "increment") {
    return { count: (state.count += 1) };
  }
  if (action.type === "decrement") {
    return { count: (state.count -= 1) };
  }
  if (action.type === "reset") {
    return { count: 0 };
  }
}

import { useReducer } from "react";

function App() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  const [count, setCount] = useState(0);
  console.log(state);
  return (
    <div>
      <h1>{state.count}</h1>

      <button
        onClick={() => {
          dispatch({ type: "increment" });
        }}
      >
        increment
      </button>
      <button
        onClick={() => {
          dispatch({ type: "decrement" });
        }}
      >
        decrement
      </button>
      <button
        onClick={() => {
          dispatch({ type: "reset" });
        }}
      >
        reset
      </button>
    </div>
  );
}

export default App;
