import { createContext,useState } from 'react';
import  InterviewReviewedItem  from '../data.js';

const InterviewContext = createContext();

export const InterviewContextProvider = ({ children }) => {
  const [item, setItem] = useState(InterviewReviewedItem);
  function toggleView(url){
    const updated = item.map(curr => {
      if(curr.url !== url) return curr
      if(curr.url === url) 
      return{
        ...curr,Interviewed: !curr.Interviewed
      }
    })
    setItem(updated)
  }

  return (
    <InterviewContext.Provider value={{ item,toggleView }}>
      {children}
    </InterviewContext.Provider>
  );
};
export default InterviewContext;
