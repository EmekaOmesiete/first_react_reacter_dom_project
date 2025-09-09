import { createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgetPassword from './pages/ForgetPassword';   

 const Router = createBrowserRouter([
     {
        path: "/",
        element: <Home />
     },
     {
        path: "login",
        element: <Login />
     },
     {
        path: "signup",
        element: <Signup />
     },
     {
        path: "forget-password",
        element: <ForgetPassword />
     }
])

export default Router;