import { useState } from 'react';
import styles from './InventoryForm.module.css';

export default function InventoryForm({ initial = {}, onSubmit, loading, submitLabel = 'Зберегти' }) {
  const [name, setName] = useState(initial.inventory_name || '');
  const [desc, setDesc] = useState(initial.description || '');
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Назва обов'язкова";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setErrors({});
    onSubmit({ name: name.trim(), desc: desc.trim(), photo });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label>Назва *</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Введіть назву"
          className={errors.name ? styles.inputError : ''}
        />
        {errors.name && <span className={styles.error}>{errors.name}</span>}
      </div>

      <div className={styles.field}>
        <label>Опис</label>
        <textarea
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Введіть опис (необов'язково)"
          rows={4}
        />
      </div>

      <div className={styles.field}>
        <label>Фото</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files[0])}
        />
        {photo && <span className={styles.fileName}>Обрано: {photo.name}</span>}
      </div>

      <button type="submit" className={styles.submit} disabled={loading}>
        {loading ? 'Збереження...' : submitLabel}
      </button>
    </form>
  );
}
