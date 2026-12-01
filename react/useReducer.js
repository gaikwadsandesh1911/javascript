/* useReducer
 
    useReducer is an alternative to useState hook.

    To manage simple state we use useState, 
    To manage complex state or when multiple state updates depends on different action useReducer hook is used.

    useReducer takes reducer function and initial state and 
    returns current state and dispatch function.

    initial state is mostly an object, 
    reducer function which is used to manage state, It receive two parameters ( currentState, action ) and return new state

    we call, dispatch function to sends action ( plain js object ) to reducer function. 
    action has type and payload property.

*/

const [state, dispatch] = useReducer(reducer, initialState);
/* 
    state → current state value
    dispatch → function used to send action to reducer function.
*/

import { useReducer } from "react";

// initial state
const initialState = {
  count: 0,
};

// reducer function
function reducer(state, action) {

  if (action.type === "increment") {
    return {
      ...state,
      count: state.count + action.payload
    };
  }

  if (action.type === "decrement") {
    return {
      ...state,
      count: state.count - action.payload
    };
  }

  if (action.type === "reset") {
    return {
      ...state,
      count: 0
    };
  }

  return state;

}

function App() {

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      
      <h2>{state.count}</h2>

      <button
        onClick={() =>dispatch({ type: "increment", payload: 5 })}
      >
        +5
      </button>

      <button
        onClick={() =>dispatch({ type: "decrement", payload: 2 })}
      >
        -2
      </button>
      
    </div>
  );
}

export default App;
