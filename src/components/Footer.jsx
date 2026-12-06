import Logo from "../assets/imags/logo.png"
import GooglePlus from "../assets/imags/google_puls.png"
import Instagram from "../assets/imags/insta.png"
import Twitter from "../assets/imags/twitter.png"
import Facebook from "../assets/imags/feacebook.png"

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <nav className="footer-nav" aria-label="Footer navigation">
          <div className="footer-links">
            <a href="#ideas">Living Room</a>
            <a href="#ideas">Bedroom</a>
            <a href="#store">Kitchen &amp; Dining</a>
          </div>

          <a className="footer-logo" href="/">
            <img src={Logo} alt="Maynooth" />
          </a>

          <div className="footer-links">
            <a href="#">About</a>
            <a href="#">Blog</a>
            <a href="#">Support</a>
          </div>
        </nav>

        <div className="footer-socials">
          <a href="#"><img src={GooglePlus} alt="Google Plus" /></a>
          <a href="#"><img src={Instagram} alt="Instagram" /></a>
          <a href="#"><img src={Twitter} alt="Twitter" /></a>
          <a href="#"><img src={Facebook} alt="Facebook" /></a>
        </div>

        <div className="footer-bottom">
          <span>© 2010 – 2020</span>
          <span><a href="#">Privacy</a> – <a href="#">Terms</a></span>
        </div>
      </div>
    </footer>
  )
}

export default Footer