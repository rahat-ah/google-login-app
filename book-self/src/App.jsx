import { Route, Routes } from "react-router"
import Register from "./components/User/Register"
import Login from "./components/User/Login"
import Home from "./components/Home/Home"

function App() {
 
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/user/register" element={<Register/>} />
      <Route path="/user/login" element={<Login />} />
    </Routes>
  )
}

export default App
