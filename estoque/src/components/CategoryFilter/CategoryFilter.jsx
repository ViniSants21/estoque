import { RiFilterLine } from 'react-icons/ri'
import styles from './CategoryFilter.module.css'

export default function CategoryFilter({ categories, value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <RiFilterLine className={styles.icon} size={16} />
      <select
        className={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Todas as categorias</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  )
}
