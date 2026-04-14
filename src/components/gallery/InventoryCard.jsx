import { inventoryApi } from '../../services/inventoryApi';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './InventoryCard.module.css';

export default function InventoryCard({ item, onClick }) {
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(item.id);

  return (
    <div className={styles.card} onClick={() => onClick(item)}>
      <div className={styles.imgWrap}>
        <img
          src={inventoryApi.getPhotoUrl(item.id, item.thumbnail)}
          alt={item.inventory_name}
          className={styles.img}
        />
        <button
          className={`${styles.favBtn} ${fav ? styles.favActive : ''}`}
          onClick={(e) => { e.stopPropagation(); toggle(item); }}
          title={fav ? 'Видалити з улюблених' : 'Додати до улюблених'}
        >
          {fav ? '❤️' : '🤍'}
        </button>
      </div>
      <div className={styles.info}>
        <p className={styles.name}>{item.inventory_name}</p>
      </div>
    </div>
  );
}
