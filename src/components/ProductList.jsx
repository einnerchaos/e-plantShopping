import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../store/CartSlice";
import { Link } from "react-router-dom";

const PRODUCTS = [
  // Aromatic Plants (6)
  { id: "p1", name: "Lavender", price: 9.99, category: "Aromatic Plants", img: "https://picsum.photos/seed/lav/240/180" },
  { id: "p2", name: "Rosemary", price: 7.49, category: "Aromatic Plants", img: "https://picsum.photos/seed/ros/240/180" },
  { id: "p3", name: "Mint", price: 5.99, category: "Aromatic Plants", img: "https://picsum.photos/seed/mint/240/180" },
  { id: "p4", name: "Basil", price: 6.49, category: "Aromatic Plants", img: "https://picsum.photos/seed/basil/240/180" },
  { id: "p5", name: "Thyme", price: 6.99, category: "Aromatic Plants", img: "https://picsum.photos/seed/thyme/240/180" },
  { id: "p6", name: "Sage", price: 7.99, category: "Aromatic Plants", img: "https://picsum.photos/seed/sage/240/180" },

  // Medicinal Plants (6)
  { id: "p7", name: "Aloe Vera", price: 12.99, category: "Medicinal Plants", img: "https://picsum.photos/seed/aloe/240/180" },
  { id: "p8", name: "Chamomile", price: 8.49, category: "Medicinal Plants", img: "https://picsum.photos/seed/cham/240/180" },
  { id: "p9", name: "Echinacea", price: 10.99, category: "Medicinal Plants", img: "https://picsum.photos/seed/ech/240/180" },
  { id: "p10", name: "Lemongrass", price: 9.49, category: "Medicinal Plants", img: "https://picsum.photos/seed/lem/240/180" },
  { id: "p11", name: "Ginger Plant", price: 11.49, category: "Medicinal Plants", img: "https://picsum.photos/seed/gin/240/180" },
  { id: "p12", name: "Peppermint", price: 6.99, category: "Medicinal Plants", img: "https://picsum.photos/seed/pep/240/180" },
];

function groupByCategory(items) {
  return items.reduce((acc, p) => {
    acc[p.category] = acc[p.category] || [];
    acc[p.category].push(p);
    return acc;
  }, {});
}

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((s) => s.cart.items);
  const grouped = groupByCategory(PRODUCTS);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Our Plants</h2>
        <Link className="small-link" to="/cart">Go to Cart →</Link>
      </div>

      {Object.keys(grouped).map((cat) => (
        <div key={cat} className="category-block">
          <h3 className="category-title">{cat}</h3>

          <div className="grid">
            {grouped[cat].map((p) => {
              const alreadyAdded = !!cartItems[p.id];
              return (
                <div key={p.id} className="card">
                  <img className="thumb" src={p.img} alt={p.name} />
                  <div className="card-body">
                    <div className="row">
                      <strong>{p.name}</strong>
                      <span className="price">${p.price.toFixed(2)}</span>
                    </div>

                    <button
                      className={`btn ${alreadyAdded ? "btn-disabled" : ""}`}
                      disabled={alreadyAdded}
                      onClick={() => dispatch(addItem(p))}
                    >
                      {alreadyAdded ? "Added" : "Add to cart"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
