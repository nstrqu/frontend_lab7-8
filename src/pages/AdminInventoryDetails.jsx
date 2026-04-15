import { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import styles from './AdminForm.module.css';

export default function AdminInventoryDetails() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [item, setItem] = useState(state || null);
  const [loading, setLoading] = useState(!state);

  useEffect(() => {
    if (!state) {
      inventoryApi.getById(id)
        .then(setItem)
        .catch((e) => alert(e.message))
        .finally(() => setLoading(false));
    }
  }, [id, state]);

  if (loading) return <div className={styles.page}><p>Завантаження...</p></div>;
  if (!item) return <div className={styles.page}><p>Позицію не знайдено.</p></div>;

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={() => navigate('/admin')}>← Назад</button>
      <h1>{item.inventory_name}</h1>
      <img
        src={inventoryApi.getPhotoUrl(item.id, item.thumbnail)}
        alt={item.inventory_name}
        className={styles.fullPhoto}
      />
      <p className={styles.detailDesc}>{item.description || 'Опис відсутній.'}</p>
      <button className={styles.submit} onClick={() => navigate(`/admin/${id}/edit`, { state: item })}>
        ✏️ Редагувати
      </button>
    </div>
  );
}
