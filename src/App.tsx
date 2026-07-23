import { Route, Routes } from "react-router-dom"
import Banner from "./Layouts/Banner/Banner"
import NavBar from "./Layouts/NavBar/NavBar"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Footer from "./Layouts/Footer/Footer"

const App = () => {
  return (
    <div>
      <Banner />
      <NavBar />

      <Routes>
        <Route element={<Home />} path="/" />
        <Route element={<About />} path="/about" />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
