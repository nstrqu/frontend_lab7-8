import { useState } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';
import styles from './Gallery.module.css';
import favStyles from './Favorites.module.css';

export default function Favorites() {
  const { favorites } = useFavorites();
  const [selected, setSelected] = useState(null);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>❤️ Улюблені</h1>
      <p className={styles.sub}>{favorites.length} позицій збережено</p>

      {favorites.length === 0 && (
        <div className={favStyles.empty}>
          <p>Ви ще нічого не додали до улюблених.</p>
          <p>Перейдіть до галереї та натисніть 🤍 на картці.</p>
        </div>
      )}

      {favorites.length > 0 && (
        <div className={styles.grid}>
          {favorites.map((item) => (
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
