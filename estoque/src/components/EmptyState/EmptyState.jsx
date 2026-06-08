import { RiInboxLine } from 'react-icons/ri'
import styles from './EmptyState.module.css'

export default function EmptyState({ title, description, onAction, actionLabel }) {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrap}>
        <RiInboxLine size={40} />
      </div>
      <h3 className={styles.title}>{title || 'Nenhum produto cadastrado.'}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {onAction && (
        <button className={`btn btn-primary ${styles.action}`} onClick={onAction}>
          {actionLabel || 'Cadastrar primeiro produto'}
        </button>
      )}
    </div>
  )
}
