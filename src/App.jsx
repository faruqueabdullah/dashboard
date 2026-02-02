import "./App.css";
import Home from "./pages/home/home";
import Products from "./pages/products/products";
import Users from "./pages/users/Users";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Global from "./global/Global";
import Signuppage from "./pages/Signuppage";
import Loginpage from "./pages/Loginpage";
import Product from "./pages/Product/Product";
import User from "./pages/User/User";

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
        {
          path: "/user/:id",
          element: <User />,
        },
        {
          path: "/product/:id",
          element: <Product />,
        },
      ],
    },
    {
      path: "/userlogin",
      element: <Loginpage />,
    },
    {
      path: "/usersignup",
      element: <Signuppage />,
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
