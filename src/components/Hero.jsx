import HeroImage from "../assets/imags/Background.png"
import LowPrice from "../assets/imags/low-price.png"

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Your Best Value Products</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <a className="hero-button" href="#store">Shop Now</a>
        </div>

        <div className="hero-banner">
          <img
            className="hero-image"
            src={HeroImage}
            alt="Grey sofa between two side tables"
          />
          <img className="hero-badge" src={LowPrice} alt="Low Prices" />
        </div>
      </div>
    </section>
  )
}

export default Hero