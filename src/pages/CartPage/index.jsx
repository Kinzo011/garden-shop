import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { incrementCount, decrementCount, removeFromCart, clearCart } from '../../store/slices/cartSlice';
import Modal from '../../components/Modal';
import styles from './CartPage.module.css';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const [isModalOpen, setModalOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();

  const totalItems = items.reduce((sum, i) => sum + i.count, 0);
  const totalPrice = items.reduce((sum, i) => sum + (i.discont_price || i.price) * i.count, 0);

  const onOrderSubmit = async (customer) => {
    await fetch('http://localhost:3333/order/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer, products: items })
    });
    setModalOpen(true);
    dispatch(clearCart());
    reset();
  };

  return (
    <div className={`container ${styles.page}`}>
      <div className={styles.header}>
        <h1>Shopping cart</h1>
        <div className={styles.line} />
        <Link to="/products" className={styles.backBtn}>Back to the store</Link>
      </div>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <p>Looks like you have no items in your basket currently.</p>
          <Link to="/products" className="btn-primary">Continue Shopping</Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.itemsList}>
            {items.map((item) => {
              const price = item.discont_price || item.price;
              return (
                <div key={item.id} className={styles.cartItem}>
                  <img src={`http://localhost:3333${item.image}`} alt={item.title} />
                  <div className={styles.itemDetails}>
                    <div className={styles.itemTop}>
                      <h3>{item.title}</h3>
                      <button onClick={() => dispatch(removeFromCart(item.id))}>✕</button>
                    </div>
                    <div className={styles.itemBottom}>
                      <div className={styles.counter}>
                        <button onClick={() => dispatch(decrementCount(item.id))}>-</button>
                        <span>{item.count}</span>
                        <button onClick={() => dispatch(incrementCount(item.id))}>+</button>
                      </div>
                      <div className={styles.prices}>
                        <span className={styles.current}>${(price * item.count).toFixed(2)}</span>
                        {item.discont_price && (
                          <span className={styles.old}>${(item.price * item.count).toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.orderBox}>
            <h2>Order details</h2>
            <p className={styles.summaryText}>{totalItems} items</p>
            <div className={styles.totalRow}>
              <span>Total</span>
              <strong>${totalPrice.toFixed(2)}</strong>
            </div>
            <form className={styles.form} onSubmit={handleSubmit(onOrderSubmit)}>
              <input placeholder="Name" {...register('name', { required: true })} />
              <input placeholder="Phone number" {...register('phone', { required: true })} />
              <input placeholder="Email" {...register('email', { required: true })} />
              <button type="submit" className="btn-primary">Order</button>
            </form>
          </div>
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
        <h2 style={{ fontSize: '40px', marginBottom: '24px' }}>Congratulations!</h2>
        <p style={{ fontSize: '20px', lineHeight: 1.4 }}>
          Your order has been successfully placed on the website. A manager will contact you shortly to confirm your order.
        </p>
      </Modal>
    </div>
  );
}
