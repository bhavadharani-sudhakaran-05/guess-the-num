import logo from './logo.svg';
import './App.css';
import {useState} from 'react';
import Result from './Result';
//random number between 1 to 10
const secretNum=Math.floor(Math.random()*10)+1;

function App() {
  //term means that input field box --> enter num 
  const [term,setTerm]=useState("");
  //function to handle input change and it put the value in to the above state "term"
  const handleChange=(e)=>
  {
      setTerm(e.target.value);
  }
  return (
    <div className="container">
     <div className='head'>
      <label htmlFor='term'>
        Guess the number between 1 and 10! 
      </label>
     </div>
     <input 
      id='term' 
      type='text'
       name='term'
       onChange={handleChange}/>
       <Result secretNum={secretNum} term={term}/>
    </div>
  );
}

export default App;
