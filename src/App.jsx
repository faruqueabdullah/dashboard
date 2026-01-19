import "./App.css";
import Home from "./pages/home/home";
import Products from "./pages/products/products";
import Users from "./pages/users/Users";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Global from "./global/Global";
import Signuppage from "./pages/Signuppage";
import Loginpage from "./pages/Loginpage";

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Global />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/users",
          element: <Users />,
        },
        {
          path: "/products",
          element: <Products />,
        },
      ],
    },
    {
      path:'/userlogin',
      element:<Loginpage/>
    },
    {
      path:'/usersignup',
      element:<Signuppage/>
    },
  ]);


  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
