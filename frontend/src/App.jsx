import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Translate from './assets/translate'
const apiKey=import.meta.env.VITE_RAPIDAPT_KEY;
// console.log(apiKey)
function App() {

// console.log(apiKey);
  return (
    <Translate apiKey={apiKey}/>
  )
}

export default App
