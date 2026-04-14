import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { inventoryApi } from '../../services/inventoryApi';
import ConfirmModal from './ConfirmModal';
import styles from './InventoryTable.module.css';

export default function InventoryTable({ items, onDeleted }) {
  const navigate = useNavigate();
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleDelete = async () => {
    try {
      await inventoryApi.delete(deleteTarget);
      onDeleted(deleteTarget);
    } catch (e) {
      alert(e.message);
    } finally {
      setDeleteTarget(null);
    }
  };

  if (items.length === 0) {
    return <p className={styles.empty}>Інвентар порожній. Додайте першу позицію.</p>;
  }

  return (
    <>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Фото</th>
              <th>Назва</th>
              <th>Опис</th>
              <th>Дії</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <img
                    src={inventoryApi.getPhotoUrl(item.id, item.thumbnail)}
                    alt={item.inventory_name}
                    className={styles.thumb}
                  />
                </td>
                <td className={styles.name}>{item.inventory_name}</td>
                <td className={styles.desc}>{item.description || '—'}</td>
                <td>
                  <div className={styles.actions}>
                    <button className={styles.btnView} onClick={() => navigate(`/admin/${item.id}`, { state: item })}>
                      👁 Переглянути
                    </button>
                    <button className={styles.btnEdit} onClick={() => navigate(`/admin/${item.id}/edit`, { state: item })}>
                      ✏️ Редагувати
                    </button>
                    <button className={styles.btnDelete} onClick={() => setDeleteTarget(item.id)}>
                      🗑 Видалити
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteTarget && (
        <ConfirmModal
          message="Ви впевнені, що хочете видалити цю позицію?"
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </>
  );
}
