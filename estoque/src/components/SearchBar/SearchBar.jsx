import { RiSearchLine, RiCloseLine } from 'react-icons/ri'
import styles from './SearchBar.module.css'

export default function SearchBar({ value, onChange, placeholder = 'Buscar produto...' }) {
  return (
    <div className={styles.wrapper}>
      <RiSearchLine className={styles.icon} size={18} />
      <input
        type="text"
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button className={styles.clear} onClick={() => onChange('')} aria-label="Limpar busca">
          <RiCloseLine size={16} />
        </button>
      )}
    </div>
  )
}
