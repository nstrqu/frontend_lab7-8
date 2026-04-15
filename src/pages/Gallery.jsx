import { useEffect, useState } from 'react';
import { inventoryApi } from '../services/inventoryApi';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';
import styles from './Gallery.module.css';

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    inventoryApi.getAll()
      .then(setItems)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Галерея інвентарю</h1>
      <p className={styles.sub}>Натисніть на картку для детального перегляду</p>

      {loading && (
        <div className={styles.grid}>
          {Array(12).fill(0).map((_, i) => (
            <div key={i} className={styles.skeletonCard}>
              <div className={styles.skeletonImg} />
              <div className={styles.skeletonText} />
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className={styles.errorBox}>⚠️ {error}</div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className={styles.empty}>Інвентар порожній</div>
      )}

      {!loading && !error && (
        <div className={styles.grid}>
          {items.map((item) => (
            <InventoryCard key={item.id} item={item} onClick={setSelected} />
          ))}
        </div>
      )}

      {selected && (
        <InventoryQuickView item={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
