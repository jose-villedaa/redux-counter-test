import { useDispatch, useSelector } from 'react-redux';
import './App.css'
import type { RootState } from './store';
import { decrement, increment, set } from './store/counter/reducer';
import { useEffect, useState } from 'react';

function App() {
  const dispatch = useDispatch();
  const count = useSelector((state: RootState) => state.counter.count);
  const [inputValue, setInputValue] = useState<number>(count);
  const [showInput, setShowInput] = useState<boolean>(false);
  const inputButtonTitle = showInput ? "Hide input" : "Show input";

  const handleIncrement = () => {
    dispatch(increment());
  }

  const handleDecrement = () => {
    dispatch(decrement());
  }

  const handleSet = (value: number) => {
    dispatch(set(value));
  }

  const toggleInput = () => {
    setShowInput(!showInput);
  }

  // synx counter from form
  useEffect(() => {
    setInputValue(count)
  }, [count])

  return (
    <>
      <p>Count: {count}</p>
      <h1>Redux Counter Test</h1>
      <div className="button-container">
      <button onClick={handleDecrement}>Decrement (-)</button>
      <button onClick={() => handleSet(0)}>Reset</button>
      <button onClick={handleIncrement}>Increment (+)</button>
      </div>
      <button onClick={toggleInput}>{inputButtonTitle}</button>
      {showInput && (
        <form className='input-container' onSubmit={(e) => {
          e.preventDefault();
          handleSet(inputValue);
        }}>
          <input type="number" value={inputValue} onChange={(e) => setInputValue(Number(e.target.value))} />
          <button type='submit'>Set Custom value</button>
        </form>
      )}
    </>
  )
}

export default App
