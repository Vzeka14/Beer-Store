import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import BeerForm from './pages/beerForm/beerForm.tsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <BeerForm />,
  },
  {
    path: "/elements",
    element: <div>Here will be another form</div>,
  },
]);


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
