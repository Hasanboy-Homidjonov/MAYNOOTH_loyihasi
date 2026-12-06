import SaleImage from "../assets/imags/sale.png"

function Sale() {
  return (
    <section className="sale" id="sale">
      <img className="sale-image" src={SaleImage} alt="Black Friday Sale" />

      <div className="sale-content">
        <h2>Clearance Sale</h2>
        <p>Up to 60% Off</p>
      </div>
    </section>
  )
}

export default Sale