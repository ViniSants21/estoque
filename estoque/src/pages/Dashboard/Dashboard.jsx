import { useProducts } from '../../hooks/useProducts'
import DashboardCards from '../../components/DashboardCards/DashboardCards'
import StockChart from '../../components/StockChart/StockChart'
import CategoryChart from '../../components/CategoryChart/CategoryChart'
import Loading from '../../components/Loading/Loading'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'
import EmptyState from '../../components/EmptyState/EmptyState'
import { useNavigate } from 'react-router-dom'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const { products, loading, error, fetchProducts, setError } = useProducts()
  const navigate = useNavigate()

  if (loading) return <Loading message="Carregando dados do dashboard..." />

  if (error) {
    return (
      <ErrorMessage
        message={error}
        onClose={() => setError(null)}
        onRetry={fetchProducts}
      />
    )
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="Nenhum produto cadastrado."
        description="Cadastre seu primeiro produto para ver os indicadores e gráficos do dashboard."
        onAction={() => navigate('/products')}
        actionLabel="Cadastrar primeiro produto"
      />
    )
  }

  return (
    <div className={styles.dashboard}>
      <DashboardCards products={products} />
      <div className={styles.charts}>
        <CategoryChart products={products} />
        <StockChart products={products} />
      </div>

      {/* Alerta de estoque baixo */}
      {products.filter((p) => p.quantity < p.minimum_quantity).length > 0 && (
        <div className={styles.alertSection}>
          <div className={styles.alertHeader}>
            <h3 className={styles.alertTitle}>⚠ Produtos com Estoque Baixo</h3>
            <span className={styles.alertCount}>
              {products.filter((p) => p.quantity < p.minimum_quantity).length} produto(s)
            </span>
          </div>
          <div className={styles.alertList}>
            {products
              .filter((p) => p.quantity < p.minimum_quantity)
              .map((p) => (
                <div key={p.id} className={styles.alertItem}>
                  <div className={styles.alertItemInfo}>
                    <span className={styles.alertItemName}>{p.name}</span>
                    <span className={styles.alertItemCategory}>{p.category}</span>
                  </div>
                  <div className={styles.alertItemStock}>
                    <span className={styles.alertItemQty}>{p.quantity}</span>
                    <span className={styles.alertItemMin}>/ mín. {p.minimum_quantity}</span>
                  </div>
                  <span className="badge badge-danger">Estoque Baixo</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
