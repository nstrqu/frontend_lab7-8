import { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';
import styles from './AdminForm.module.css';

export default function AdminInventoryEdit() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const [item, setItem] = useState(state || null);
  const [loading, setLoading] = useState(!state);
  const [name, setName] = useState(state?.inventory_name || '');
  const [desc, setDesc] = useState(state?.description || '');
  const [textLoading, setTextLoading] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [photoLoading, setPhotoLoading] = useState(false);

  useEffect(() => {
    if (!state) {
      inventoryApi.getById(id)
        .then((data) => { setItem(data); setName(data.inventory_name); setDesc(data.description || ''); })
        .catch((e) => alert(e.message))
        .finally(() => setLoading(false));
    }
  }, [id, state]);

  const handleTextUpdate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return alert("Назва обов'язкова");
    try {
      setTextLoading(true);
      await inventoryApi.update(id, { inventory_name: name.trim(), description: desc.trim() });
      alert('Дані оновлено!');
    } catch (e) {
      alert(e.message);
    } finally {
      setTextLoading(false);
    }
  };

  const handlePhotoUpdate = async (e) => {
    e.preventDefault();
    if (!photo) return alert('Оберіть фото');
    const formData = new FormData();
    formData.append('photo', photo);
    try {
      setPhotoLoading(true);
      await inventoryApi.updatePhoto(id, formData);
      alert('Фото оновлено!');
    } catch (e) {
      alert(e.message);
    } finally {
      setPhotoLoading(false);
    }
  };

  if (loading) return <div className={styles.page}><p>Завантаження...</p></div>;

  return (
    <div className={styles.page}>
      <button className={styles.back} onClick={() => navigate('/admin')}>← Назад</button>
      <h1>Редагування: {item?.inventory_name}</h1>

      <section className={styles.section}>
        <h2>Текстові дані</h2>
        <form onSubmit={handleTextUpdate} className={styles.form}>
          <div className={styles.field}>
            <label>Назва *</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label>Опис</label>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={4} />
          </div>
          <button type="submit" className={styles.submit} disabled={textLoading}>
            {textLoading ? 'Збереження...' : 'Зберегти текст'}
          </button>
        </form>
      </section>

      <section className={styles.section}>
        <h2>Оновити фото</h2>
        {item?.thumbnail && (
          <img src={item.thumbnail} alt="поточне фото" className={styles.currentPhoto} />
        )}
        <form onSubmit={handlePhotoUpdate} className={styles.form}>
          <div className={styles.field}>
            <label>Нове фото</label>
            <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} />
          </div>
          <button type="submit" className={styles.submit} disabled={photoLoading}>
            {photoLoading ? 'Завантаження...' : 'Оновити фото'}
          </button>
        </form>
      </section>
    </div>
  );
}
