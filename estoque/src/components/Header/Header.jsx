import { useLocation } from 'react-router-dom'
import { RiBellLine, RiUserLine } from 'react-icons/ri'
import styles from './Header.module.css'

const routeTitles = {
  '/': 'Dashboard',
  '/products': 'Produtos',
}

export default function Header() {
  const { pathname } = useLocation()
  const title = routeTitles[pathname] || 'StockManager'

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.right}>
        <button className={styles.iconBtn} aria-label="Notificações">
          <RiBellLine size={20} />
        </button>
        <div className={styles.avatar}>
          <RiUserLine size={18} />
        </div>
      </div>
    </header>
  )
}
