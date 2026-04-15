import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import InventoryTable from '../components/inventory/InventoryTable';
import styles from './AdminInventory.module.css';

export default function AdminInventory() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await inventoryApi.getAll();
      setItems(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDeleted = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Інвентар складу</h1>
        <button className={styles.addBtn} onClick={() => navigate('/admin/create')}>
          + Додати позицію
        </button>
      </div>

      {loading && (
        <div className={styles.skeletonWrap}>
          {[1,2,3].map((n) => <div key={n} className={styles.skeleton} />)}
        </div>
      )}

      {error && (
        <div className={styles.errorBox}>
          <p>⚠️ {error}</p>
          <button onClick={load}>Спробувати знову</button>
        </div>
      )}

      {!loading && !error && (
        <InventoryTable items={items} onDeleted={handleDeleted} />
      )}
    </div>
  );
}
