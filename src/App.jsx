import { useState, useContext} from 'react'
import {LanguageContext} from './Contexts/Language.jsx'
import {Timer} from './Components/Timer'


export const App = () => {
  const language = useContext(LanguageContext)
  console.log(language)
  return (
    <div className='App'>
      <h1 >Timer</h1>
      {/* <Timer/> */}
    </div>
  )
}