import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeItem, updateQuantity } from "../store/CartSlice";

export default function CartItem() {
  const dispatch = useDispatch();
  const itemsObj = useSelector((s) => s.cart.items);
  const items = Object.values(itemsObj);

  const totalQty = items.reduce((sum, it) => sum + it.quantity, 0);
  const totalCost = items.reduce((sum, it) => sum + it.quantity * it.price, 0);

  return (
    <div className="page">
      <div className="page-header">
        <h2>Your Cart</h2>
        <Link className="small-link" to="/plants">← Continue Shopping</Link>
      </div>

      <div className="summary">
        <div><strong>Total items:</strong> {totalQty}</div>
        <div><strong>Total cost:</strong> ${totalCost.toFixed(2)}</div>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          Your cart is empty. <Link to="/plants">Go add some plants!</Link>
        </div>
      ) : (
        <div className="cart-list">
          {items.map((it) => {
            const lineCost = it.quantity * it.price;
            return (
              <div key={it.id} className="cart-card">
                <img className="thumb" src={it.img} alt={it.name} />
                <div className="cart-body">
                  <div className="row">
                    <strong>{it.name}</strong>
                    <span className="price">${it.price.toFixed(2)} each</span>
                  </div>

                  <div className="row">
                    <div className="qty">
                      <button
                        className="qty-btn"
                        onClick={() => dispatch(updateQuantity({ id: it.id, delta: -1 }))}
                      >
                        -
                      </button>
                      <span className="qty-num">{it.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => dispatch(updateQuantity({ id: it.id, delta: +1 }))}
                      >
                        +
                      </button>
                    </div>

                    <div className="line">
                      <span className="muted">Line cost:</span> ${lineCost.toFixed(2)}
                    </div>
                  </div>

                  <div className="row">
                    <button
                      className="btn btn-danger"
                      onClick={() => dispatch(removeItem(it.id))}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="checkout-row">
            <button className="btn" onClick={() => alert("Coming Soon")}>
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
