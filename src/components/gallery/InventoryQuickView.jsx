import { useEffect } from 'react';
import { inventoryApi } from '../../services/inventoryApi';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './InventoryQuickView.module.css';

export default function InventoryQuickView({ item, onClose }) {
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(item.id);

  // закриття на Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>
        <div className={styles.content}>
          <img
            src={inventoryApi.getPhotoUrl(item.id, item.thumbnail)}
            alt={item.inventory_name}
            className={styles.img}
          />
          <div className={styles.details}>
            <h2 className={styles.title}>{item.inventory_name}</h2>
            <p className={styles.desc}>{item.description || 'Опис відсутній.'}</p>
            <button
              className={`${styles.favBtn} ${fav ? styles.favActive : ''}`}
              onClick={() => toggle(item)}
            >
              {fav ? '❤️ Видалити з улюблених' : '🤍 Додати до улюблених'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
