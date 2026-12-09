import React from 'react';
import instaIcon from '../../assets/icons/instagram.svg';
import waIcon from '../../assets/icons/whatsapp.svg';
import styles from './Footer.module.css';

export default function Footer() {
  const mapUrl =
    'https://' + 'yandex.ru/map-' + 'widget/v1/?ll=37.6348%2C55.7135&z=16&pt=37.6348,55.7135,pm2rdm';

  return (
    <footer className={`container ${styles.footer}`}>
      <h2 className={styles.heading}>Contact</h2>
      <div className={styles.grid}>
        <div className={styles.card}>
          <span>Phone</span>
          <p>+7 (499) 350-66-04</p>
        </div>
        <div className={styles.card}>
          <span>Socials</span>
          <div className={styles.socials}>
            <a href="#instagram"><img src={instaIcon} alt="Instagram" /></a>
            <a href="#whatsapp"><img src={waIcon} alt="WhatsApp" /></a>
          </div>
        </div>
        <div className={styles.card}>
          <span>Address</span>
          <p>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
        </div>
        <div className={styles.card}>
          <span>Working Hours</span>
          <p>24 hours a day</p>
        </div>
      </div>
      <div className={styles.map}>
        <iframe
          title="Location Map"
          src={mapUrl}
          width="100%"
          height="350"
          style={{ border: 0, borderRadius: '12px' }}
        />
      </div>
    </footer>
  );
}
