import { NavLink } from "react-router-dom"
import { NAVBAR_DATA } from "../../core/Constants"
import Button from "../../Components/common/Button/Button"
import logo from '../../assets/icons/logo.png'
import bars from '../../assets/icons/bars.png'
import "./NavBar.css"
import { useState } from "react"
const NavBar = () => {

  const [isOpen, setIsOpen] = useState(false)

  return (
    < nav >
      <img src={logo} alt="Estatein Logo" className="logo" />
      <div className={`navitems ${isOpen ? "open" : ""}`}>

        {NAVBAR_DATA.map((item) => (
          <NavLink key={item.id} to={item.path} className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
            onClick={() => setIsOpen(false)}
          >{item.label}</NavLink>
        ))}
      </div>
      <Button variant="outline" size="md" className="btn">Contact Us</Button>
      <div className="bars" onClick={() => setIsOpen(!isOpen)}>
        <img src={bars} alt="bars" />
      </div>
    </ nav>
  )
}

export default NavBar

