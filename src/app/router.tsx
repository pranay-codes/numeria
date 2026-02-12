import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from './AppLayout'
import { Home } from '../screens/Home'
import { Play } from '../screens/Play'
import { Summary } from '../screens/Summary'
import { Workshop } from '../screens/Workshop'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'play', element: <Play /> },
      { path: 'summary', element: <Summary /> },
      { path: 'workshop', element: <Workshop /> },
    ],
  },
])
