import {NavLink} from "react-router-dom"
import {useContext} from 'react'
import InterviewContext from './context/InterviewContext.jsx'
import './App.css'
const Nav = () => {
  const {item} = useContext(InterviewContext)
  return (
    <>
  <nav className="nav">
    <div><NavLink to="/">Home</NavLink></div>
    <div className="page">
      <NavLink to="/recruited">Recruited</NavLink>
      <NavLink to="/pending">Pending
      <span>({item.filter(i=> !i.Interviewed).length}/{item.length})</span></NavLink>
    </div>
  </nav>
    </>
  )
}

export default Nav