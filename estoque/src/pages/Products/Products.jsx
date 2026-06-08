import { useState, useMemo } from 'react'
import { RiAddLine, RiRefreshLine } from 'react-icons/ri'
import { useProducts } from '../../hooks/useProducts'
import ProductTable from '../../components/ProductTable/ProductTable'
import ProductForm from '../../components/ProductForm/ProductForm'
import SearchBar from '../../components/SearchBar/SearchBar'
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter'
import Loading from '../../components/Loading/Loading'
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage'
import EmptyState from '../../components/EmptyState/EmptyState'
import styles from './Products.module.css'

export default function Products() {
  const {
    products,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    setError,
  } = useProducts()

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formLoading, setFormLoading] = useState(false)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))].sort(),
    [products]
  )

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
      const matchCategory = !category || p.category === category
      return matchSearch && matchCategory
    })
  }, [products, search, category])

  const handleOpenCreate = () => {
    setEditingProduct(null)
    setShowForm(true)
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingProduct(null)
  }

  const handleSave = async (data) => {
    setFormLoading(true)
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, data)
      } else {
        await createProduct(data)
      }
      handleCloseForm()
    } catch {
      // error já setado no hook
    } finally {
      setFormLoading(false)
    }
  }

  const handleDelete = async (id) => {
    setDeleteLoading(true)
    try {
      await deleteProduct(id)
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Produtos</h1>
          <p className={styles.pageSubtitle}>
            {products.length} produto(s) cadastrado(s)
          </p>
        </div>
        <div className={styles.headerActions}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={fetchProducts}
            title="Atualizar"
          >
            <RiRefreshLine size={16} />
            Atualizar
          </button>
          <button className="btn btn-primary" onClick={handleOpenCreate}>
            <RiAddLine size={18} />
            Novo Produto
          </button>
        </div>
      </div>

      {error && (
        <ErrorMessage
          message={error}
          onClose={() => setError(null)}
          onRetry={fetchProducts}
        />
      )}

      <div className={styles.toolbar}>
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          categories={categories}
          value={category}
          onChange={setCategory}
        />
        {(search || category) && (
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => { setSearch(''); setCategory('') }}
          >
            Limpar filtros
          </button>
        )}
      </div>

      {loading ? (
        <Loading message="Buscando produtos..." />
      ) : filtered.length === 0 ? (
        products.length === 0 ? (
          <EmptyState
            title="Nenhum produto cadastrado."
            description="Clique no botão abaixo para cadastrar seu primeiro produto."
            onAction={handleOpenCreate}
            actionLabel="Cadastrar primeiro produto"
          />
        ) : (
          <EmptyState
            title="Nenhum resultado encontrado."
            description={`Não foram encontrados produtos para "${search || category}".`}
          />
        )
      ) : (
        <div className={styles.tableCard}>
          <div className={styles.tableInfo}>
            <span className={styles.tableCount}>
              {filtered.length} produto(s) encontrado(s)
            </span>
            {filtered.filter((p) => p.quantity < p.minimum_quantity).length > 0 && (
              <span className="badge badge-danger">
                {filtered.filter((p) => p.quantity < p.minimum_quantity).length} com estoque baixo
              </span>
            )}
          </div>
          <ProductTable
            products={filtered}
            onEdit={handleEdit}
            onDelete={handleDelete}
            loadingDelete={deleteLoading}
          />
        </div>
      )}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onClose={handleCloseForm}
          loading={formLoading}
        />
      )}
    </div>
  )
}
