import { useState } from "react";
import "./App.css";

export default function App() {
  const [showModal, setShowModal] = useState(false);

  const shoes = [
    {
      id: 1,
      name: "Air Jordan 1",
      brand: "Nike",
      price: "Rp 2.500.000",
      image: "jordan.jpg",
    },
    {
      id: 2,
      name: "Yeezy Boost",
      brand: "Adidas",
      price: "Rp 3.000.000",
      image: "yeezy.png",
    },
    {
      id: 3,
      name: "Gel Kayano 14",
      brand: "ASICS",
      price: "Rp 2.800.000",
      image: "gelkayano.png",
    },
  ];

  return (
    <>
      <header className="header">
        <h1>👟 Koleksi Sepatu</h1>
        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Tambah Sepatu
        </button>
      </header>

      <main className="container">
        <div className="grid">
          {shoes.map((shoe) => (
            <div key={shoe.id} className="card">
              <img src={shoe.image} alt={shoe.name} />
              <h3>{shoe.name}</h3>
              <p>{shoe.brand}</p>
              <span>{shoe.price}</span>
            </div>
          ))}
        </div>
      </main>

      {showModal && (
        <div className="modal-bg">
          <div className="modal">
            <h2>Tambah Sepatu</h2>

            <input placeholder="Nama Sepatu" />
            <input placeholder="Brand" />
            <input placeholder="Harga" />
            <input type="file" />

            <button className="submit-btn">Submit</button>
            <button className="close-btn" onClick={() => setShowModal(false)}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </>
  );
}
