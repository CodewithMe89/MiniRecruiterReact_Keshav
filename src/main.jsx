import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import About from './About.jsx';
import Pending from './Pending.jsx';
import Recruited from './Recruited.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import InterviewContext from './context/InterviewContext.jsx'
import InterviewReviewedItem from './data.js'
import {InterviewContextProvider} from './context/InterviewContext.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <About />,
        index: true,
      },
      {
        path: '/pending',
        element: <Pending />,
      },
      {
        path: '/recruited',
        element: <Recruited />,
      },
    ],
  },
]);

function AppLayout(){
  return(
   <InterviewContextProvider>
      <RouterProvider router={router} />
    </InterviewContextProvider>
  )
}

createRoot(document.getElementById('root')).render(
<AppLayout />
);
