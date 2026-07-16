import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '../layouts/RootLayout'
import Home from './Home'
import ErrorPage from '../components/ErrorPage'
import { homeLoader } from '../loaders/homeLoader.jsx'
import { createPostAction } from '../actions/createPostAction.jsx'

// Router configuration with createBrowserRouter
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: homeLoader,
        action: createPostAction,
      },
    ],
  },
])

export default router
