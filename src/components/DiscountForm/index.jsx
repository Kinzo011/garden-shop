import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import handsImg from '../../assets/discount-hands.png';
import styles from './DiscountForm.module.css';

export default function DiscountForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    await fetch('http://localhost:3333/sale/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    setSubmitted(true);
    reset();
  };

  return (
    <section className={styles.banner}>
      <h2 className={styles.heading}>5% off on the first order</h2>
      <div className={styles.content}>
        <img src={handsImg} alt="Gardening hands" className={styles.image} />
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <input
            placeholder="Name"
            {...register('name', { required: true })}
            className={errors.name ? styles.errorInput : ''}
          />
          <input
            placeholder="Phone number"
            {...register('phone', { required: true })}
            className={errors.phone ? styles.errorInput : ''}
          />
          <input
            placeholder="Email"
            {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
            className={errors.email ? styles.errorInput : ''}
          />
          <button type="submit" className={submitted ? styles.submittedBtn : styles.submitBtn}>
            {submitted ? 'Request Submitted' : 'Get a discount'}
          </button>
        </form>
      </div>
    </section>
  );
}
