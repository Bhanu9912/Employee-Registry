
import { createBrowserRouter,RouterProvider } from "react-router-dom"
import Home from "./Compontents/Home"
import CreateEmployee from "./Compontents/CreateEmployee"
import ViewEmployee from "./Compontents/ViewEmployee"
import UpdateEmployee from "./Compontents/UpdateEmployee"
import PageNotFound from "./Compontents/PageNotFound"
import "./Style.css"



let routes=createBrowserRouter([
  {
    path:"/",
    element:<Home/>
  },
  {
    path:"/create-employee",
    element:<CreateEmployee/>
  },
  {
    path:"/view-employee/:id",
    element:<ViewEmployee/>
  },
  {
    path:"/update-employee/:id",
    element:<UpdateEmployee/>
  },
  {
    path:"/PageNotFound",
    element:<PageNotFound/>
  }
])
const App = () => {
  return (
    <RouterProvider router={routes}/>
  )
}

export default App



