// rrd
import { createBrowserRouter, RouterProvider } from "react-router-dom";
// import layout
import MainLayout from "./layout/MainLayout";

// import pages
import ErrorPage from './pages/ErrorPage'
import Home from "./pages/Home";
import Quiz from './pages/Quiz'

function App() {

  const Routes = createBrowserRouter([

    {
      path: '/',
      element: <MainLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: '/quiz/:title',
          element: <Quiz />
        }
      ]
    }

  ])

  return <RouterProvider router={Routes} />
}

export default App