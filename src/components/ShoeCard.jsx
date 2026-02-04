function ShoeCard({ nama, brand, harga }) {
  return (
    <div className="card">
      <h3>{nama}</h3>
      <p>{brand}</p>
      <strong>Rp {harga}</strong>
    </div>
  )
}

export default ShoeCard
