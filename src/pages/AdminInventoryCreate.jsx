import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import InventoryForm from '../components/inventory/InventoryForm';
import styles from './AdminForm.module.css';

export default function AdminInventoryCreate() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async ({ name, desc, photo }) => {
    const formData = new FormData();
    formData.append('inventory_name', name);
    if (desc) formData.append('description', desc);
    if (photo) formData.append('photo', photo);

    try {
      setLoading(true);
      await inventoryApi.create(formData);
      navigate('/admin');
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={() => navigate('/admin')}>← Назад</button>
      <h1>Нова позиція</h1>
      <div className={styles.section}>
        <InventoryForm onSubmit={handleSubmit} loading={loading} submitLabel="Створити" />
      </div>
    </div>
  );
}
