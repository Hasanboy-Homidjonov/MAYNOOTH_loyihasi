import Logo from "../assets/imags/logo.png"
import Savat from "../assets/imags/savat.png"
import User from "../assets/imags/user.png"
import Search from "../assets/imags/search.png"

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="container navbar-inner">
        <a className="navbar-logo" href="/">
          <img src={Logo} alt="Maynooth" />
        </a>

        <ul className="navbar-menu">
          <li><a href="#ideas">Living Room</a></li>
          <li><a href="#ideas">Bedroom</a></li>
          <li><a href="#store">Kitchen &amp; Dining</a></li>
          <li><a href="#footer">Contact</a></li>
        </ul>

        <div className="navbar-icons">
          <img src={Savat} alt="Cart" />
          <img src={User} alt="Account" />
          <img src={Search} alt="Search" />
        </div>
      </div>
    </nav>
  )
}

export default Navbar