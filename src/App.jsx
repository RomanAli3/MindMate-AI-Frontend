import { useState } from 'react'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faUser, faComments } from "@fortawesome/free-solid-svg-icons";
import './App.css'
import SideBar from './components/sideBar.jsx'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <SideBar/>
    </>
  )
}

export default App
