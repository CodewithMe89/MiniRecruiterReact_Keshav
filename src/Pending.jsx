import {useContext} from 'react'

import InterviewContext from './context/InterviewContext.jsx'

const Pending = () => {
  const {item,toggleView} = useContext(InterviewContext)
  return (
    <>
    {item.map(i =>
      <li 
      key={i.url} 
      style={{ textDecoration: i.Interviewed ? 'line-through' :'none' }}
      onClick={() => toggleView(i.url)}>
        {i.url}
        </li> )}
    </>
  )
}

export default Pending