import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Login from './Login.jsx'
import Home from './Home.jsx'
import {createBrowserRouter , RouterProvider} from 'react-router-dom'
import NotFound from './NotFound.jsx'
import Counter from './Counter.jsx'
import Post from './Post.jsx'


const router = createBrowserRouter([
  {
    path : '/',
    element : <Home />,
    errorElement : <NotFound />
  },

  {
    path : '/Login',
    element : <Login/>
  },
  {
    path : '/Counter',
    element : <Counter/>
  },
  {
    path : '/Post :id',
    element : <Post/>
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)


// npm install react-router-dom   --- to install react router in app

