import {use, useContext} from 'react'
import InterviewContext from './context/InterviewContext'
const Recruited = () => {
  const {item} = useContext(InterviewContext)
  return(
    <>
    <h1>Recruiter</h1>
    <h2>Recruit : {item.filter(i=>i.Interviewed).length}</h2>
    <h2>Pending : {item.filter(i=> i.Interviewed === false).length}</h2>
    <h2>Total : {item.length}</h2>
    </>
  )
}

export default Recruited