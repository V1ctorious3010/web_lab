import React, { 
  useState, 
  useEffect, 
  useContext, 
  useRef, 
  useReducer 
} from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

const countReducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    default:
      throw new Error();
  }
};

function HooksDemo() {
  const [simpleCount, setSimpleCount] = useState(0);

  const [state, dispatch] = useReducer(countReducer, { count: 0 });

  const theme = useContext(ThemeContext);

  const inputRef = useRef(null);

  useEffect(() => {
    document.title = `Bạn đã click ${simpleCount} lần`;
    console.log('Component re-rendered');

    return () => {
      console.log('Component will unmount');
    };
  }, [simpleCount]);

  const handleFocusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Demo 5 Hooks</h2>
      <p>Theme hiện tại: {theme}</p>

      <h3>useState:</h3>
      <p>Số lần click: {simpleCount}</p>
      <button onClick={() => setSimpleCount(simpleCount + 1)}>
        Click me (useState)
      </button>

      <h3>useReducer:</h3>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>Tăng</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>Giảm</button>

      <h3>useRef & useEffect:</h3>
      <input ref={inputRef} type="text" placeholder="Click nút để focus" />
      <button onClick={handleFocusInput}>Focus Input</button>
    </div>
  );
}

export default HooksDemo;