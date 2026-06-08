import { NavLink } from 'react-router-dom'
import { RiDashboardLine, RiShoppingBag3Line, RiStackLine } from 'react-icons/ri'
import styles from './Sidebar.module.css'

const navItems = [
  { to: '/', label: 'Dashboard', icon: RiDashboardLine, end: true },
  { to: '/products', label: 'Produtos', icon: RiShoppingBag3Line },
]

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.brandIcon}>
          <RiStackLine size={22} />
        </div>
        <span className={styles.brandName}>StockManager</span>
      </div>

      <nav className={styles.nav}>
        <p className={styles.navLabel}>Menu</p>
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
            }
          >
            <Icon size={20} className={styles.navIcon} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className={styles.footer}>
        <div className={styles.footerBadge}>v1.0.0</div>
      </div>
    </aside>
  )
}
