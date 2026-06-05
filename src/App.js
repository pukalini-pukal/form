import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import ReactDOM from 'react-dom';


function App() {
  const [inputValue,setInputValue]= useState('');
  const handleChange = (event)=>{
    setInputValue(event.target.value);
  }

  const handleSubmit = (event) =>{
    event.preventDefault();
    setInputValue('Hello React!');
   
  }

  const[mybio,setMyBio] = useState('');
  const[role,setRole] = useState('');
  

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Enter here:</label>
        <input type="text" value={inputValue} onChange={(e)=>setInputValue(e.target.value)}/>

        <label>Message:</label>
        <textarea value={mybio} onChange={(e) => setMyBio(e.target.value)}
        placeholder='Enter your message here...'/>

        <label>Role:</label>
        <select value={role} onChange={(e)=>setRole(e.target.value)}>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
          <option value="manager">Manager</option>
        </select>
      </form>
      <h1>{inputValue}</h1>
      <p>My Bio:{mybio}</p>
       <p>My Role:{role}</p>
    </div>
  );
}

export default App;
