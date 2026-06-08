import { useState, useEffect } from 'react'
import { RiCloseLine, RiSaveLine } from 'react-icons/ri'
import styles from './ProductForm.module.css'

const CATEGORIES = [
  'Eletrônicos',
  'Vestuário',
  'Alimentos',
  'Bebidas',
  'Higiene',
  'Limpeza',
  'Papelaria',
  'Ferramentas',
  'Móveis',
  'Outros',
]

const emptyForm = {
  name: '',
  category: '',
  quantity: '',
  price: '',
  minimum_quantity: '',
}

function validate(fields) {
  const errors = {}
  if (!fields.name.trim()) errors.name = 'Nome é obrigatório.'
  if (!fields.category) errors.category = 'Categoria é obrigatória.'
  if (fields.quantity === '' || fields.quantity === null)
    errors.quantity = 'Quantidade é obrigatória.'
  else if (Number(fields.quantity) < 0)
    errors.quantity = 'Quantidade deve ser ≥ 0.'
  if (fields.price === '' || fields.price === null)
    errors.price = 'Preço é obrigatório.'
  else if (Number(fields.price) <= 0)
    errors.price = 'Preço deve ser maior que 0.'
  if (fields.minimum_quantity === '' || fields.minimum_quantity === null)
    errors.minimum_quantity = 'Quantidade mínima é obrigatória.'
  else if (Number(fields.minimum_quantity) < 0)
    errors.minimum_quantity = 'Quantidade mínima deve ser ≥ 0.'
  return errors
}

export default function ProductForm({ product, onSave, onClose, loading }) {
  const [fields, setFields] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (product) {
      setFields({
        name: product.name,
        category: product.category,
        quantity: product.quantity,
        price: product.price,
        minimum_quantity: product.minimum_quantity,
      })
    } else {
      setFields(emptyForm)
    }
    setErrors({})
  }, [product])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFields((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate(fields)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    onSave({
      name: fields.name.trim(),
      category: fields.category,
      quantity: Number(fields.quantity),
      price: parseFloat(Number(fields.price).toFixed(2)),
      minimum_quantity: Number(fields.minimum_quantity),
    })
  }

  const isEditing = !!product

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {isEditing ? 'Editar Produto' : 'Novo Produto'}
          </h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Fechar">
            <RiCloseLine size={22} />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.formGrid}>
            {/* Nome */}
            <div className={`form-group ${styles.fullWidth}`}>
              <label className="form-label" htmlFor="name">Nome do Produto</label>
              <input
                id="name"
                name="name"
                className={`form-input ${errors.name ? 'error' : ''}`}
                value={fields.name}
                onChange={handleChange}
                placeholder="Ex: Notebook Dell Inspiron"
                autoFocus
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            {/* Categoria */}
            <div className="form-group">
              <label className="form-label" htmlFor="category">Categoria</label>
              <select
                id="category"
                name="category"
                className={`form-input ${errors.category ? 'error' : ''}`}
                value={fields.category}
                onChange={handleChange}
              >
                <option value="">Selecione...</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span className="form-error">{errors.category}</span>}
            </div>

            {/* Preço */}
            <div className="form-group">
              <label className="form-label" htmlFor="price">Preço (R$)</label>
              <input
                id="price"
                name="price"
                type="number"
                min="0.01"
                step="0.01"
                className={`form-input ${errors.price ? 'error' : ''}`}
                value={fields.price}
                onChange={handleChange}
                placeholder="0,00"
              />
              {errors.price && <span className="form-error">{errors.price}</span>}
            </div>

            {/* Quantidade */}
            <div className="form-group">
              <label className="form-label" htmlFor="quantity">Quantidade</label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min="0"
                className={`form-input ${errors.quantity ? 'error' : ''}`}
                value={fields.quantity}
                onChange={handleChange}
                placeholder="0"
              />
              {errors.quantity && <span className="form-error">{errors.quantity}</span>}
            </div>

            {/* Quantidade mínima */}
            <div className="form-group">
              <label className="form-label" htmlFor="minimum_quantity">Quantidade Mínima</label>
              <input
                id="minimum_quantity"
                name="minimum_quantity"
                type="number"
                min="0"
                className={`form-input ${errors.minimum_quantity ? 'error' : ''}`}
                value={fields.minimum_quantity}
                onChange={handleChange}
                placeholder="0"
              />
              {errors.minimum_quantity && (
                <span className="form-error">{errors.minimum_quantity}</span>
              )}
            </div>
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              <RiSaveLine size={18} />
              {loading ? 'Salvando...' : isEditing ? 'Salvar Alterações' : 'Cadastrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
