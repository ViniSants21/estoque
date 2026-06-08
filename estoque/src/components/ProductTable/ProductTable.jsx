import { useState } from 'react'
import {
  RiEditLine,
  RiDeleteBinLine,
  RiAlertLine,
  RiCheckboxCircleLine,
  RiCloseLine,
} from 'react-icons/ri'
import styles from './ProductTable.module.css'

function DeleteModal({ product, onConfirm, onCancel, loading }) {
  return (
    <div className={styles.deleteOverlay} onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className={styles.deleteModal}>
        <div className={styles.deleteIcon}>
          <RiDeleteBinLine size={28} />
        </div>
        <h3 className={styles.deleteTitle}>Excluir produto?</h3>
        <p className={styles.deleteDesc}>
          O produto <strong>"{product.name}"</strong> será removido permanentemente.
          Esta ação não pode ser desfeita.
        </p>
        <div className={styles.deleteActions}>
          <button className="btn btn-secondary" onClick={onCancel} disabled={loading}>
            <RiCloseLine size={18} />
            Cancelar
          </button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
            <RiDeleteBinLine size={18} />
            {loading ? 'Excluindo...' : 'Sim, excluir'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ProductTable({ products, onEdit, onDelete, loadingDelete }) {
  const [toDelete, setToDelete] = useState(null)

  const handleDeleteConfirm = async () => {
    await onDelete(toDelete.id)
    setToDelete(null)
  }

  return (
    <>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.headerRow}>
              <th className={styles.th}>Produto</th>
              <th className={styles.th}>Categoria</th>
              <th className={`${styles.th} ${styles.center}`}>Quantidade</th>
              <th className={`${styles.th} ${styles.right}`}>Preço</th>
              <th className={`${styles.th} ${styles.center}`}>Qtd. Mínima</th>
              <th className={`${styles.th} ${styles.center}`}>Status</th>
              <th className={`${styles.th} ${styles.center}`}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => {
              const isLow = product.quantity < product.minimum_quantity
              return (
                <tr
                  key={product.id}
                  className={`${styles.row} ${isLow ? styles.rowLow : ''}`}
                >
                  <td className={styles.td}>
                    <div className={styles.productName}>
                      {isLow && (
                        <RiAlertLine
                          size={15}
                          className={styles.alertIcon}
                          title="Estoque baixo"
                        />
                      )}
                      <span>{product.name}</span>
                    </div>
                  </td>
                  <td className={styles.td}>
                    <span className={styles.categoryBadge}>{product.category}</span>
                  </td>
                  <td className={`${styles.td} ${styles.center}`}>
                    <span className={isLow ? styles.qtyLow : styles.qty}>
                      {product.quantity}
                    </span>
                  </td>
                  <td className={`${styles.td} ${styles.right}`}>
                    <span className={styles.price}>
                      R$ {Number(product.price).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td className={`${styles.td} ${styles.center}`}>
                    {product.minimum_quantity}
                  </td>
                  <td className={`${styles.td} ${styles.center}`}>
                    {isLow ? (
                      <span className="badge badge-danger">
                        <RiAlertLine size={12} />
                        Estoque Baixo
                      </span>
                    ) : (
                      <span className="badge badge-success">
                        <RiCheckboxCircleLine size={12} />
                        Normal
                      </span>
                    )}
                  </td>
                  <td className={`${styles.td} ${styles.center}`}>
                    <div className={styles.actions}>
                      <button
                        className={`btn btn-icon ${styles.editBtn}`}
                        onClick={() => onEdit(product)}
                        title="Editar produto"
                      >
                        <RiEditLine size={16} />
                      </button>
                      <button
                        className={`btn btn-icon ${styles.deleteBtn}`}
                        onClick={() => setToDelete(product)}
                        title="Excluir produto"
                      >
                        <RiDeleteBinLine size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {toDelete && (
        <DeleteModal
          product={toDelete}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setToDelete(null)}
          loading={loadingDelete}
        />
      )}
    </>
  )
}
