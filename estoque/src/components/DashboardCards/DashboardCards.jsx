import {
  RiShoppingBag3Line,
  RiMoneyDollarCircleLine,
  RiAlertLine,
  RiPriceTag3Line,
} from 'react-icons/ri'
import styles from './DashboardCards.module.css'

function StatCard({ icon: Icon, label, value, color, subtitle }) {
  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <div className={styles.cardHeader}>
        <div className={styles.iconWrap}>
          <Icon size={22} />
        </div>
        <span className={styles.label}>{label}</span>
      </div>
      <div className={styles.value}>{value}</div>
      {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
    </div>
  )
}

export default function DashboardCards({ products }) {
  const total = products.length

  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  )

  const lowStock = products.filter((p) => p.quantity < p.minimum_quantity).length

  const categoryCounts = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1
    return acc
  }, {})
  const topCategory =
    Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'

  return (
    <div className={styles.grid}>
      <StatCard
        icon={RiShoppingBag3Line}
        label="Total de Produtos"
        value={total}
        color="blue"
        subtitle="itens cadastrados"
      />
      <StatCard
        icon={RiMoneyDollarCircleLine}
        label="Valor Total em Estoque"
        value={`R$ ${totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
        color="green"
        subtitle="valor total"
      />
      <StatCard
        icon={RiAlertLine}
        label="Estoque Baixo"
        value={lowStock}
        color={lowStock > 0 ? 'red' : 'green'}
        subtitle={lowStock > 0 ? 'abaixo do mínimo' : 'tudo em ordem'}
      />
      <StatCard
        icon={RiPriceTag3Line}
        label="Categoria Principal"
        value={topCategory}
        color="purple"
        subtitle="mais produtos"
      />
    </div>
  )
}
