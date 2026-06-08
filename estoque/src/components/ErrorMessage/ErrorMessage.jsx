import { RiErrorWarningLine, RiCloseLine } from 'react-icons/ri'
import styles from './ErrorMessage.module.css'

export default function ErrorMessage({ message, onClose, onRetry }) {
  return (
    <div className={styles.container}>
      <div className={styles.icon}>
        <RiErrorWarningLine size={20} />
      </div>
      <div className={styles.content}>
        <p className={styles.message}>{message || 'Não foi possível carregar os dados.'}</p>
        {onRetry && (
          <button className={styles.retry} onClick={onRetry}>
            Tentar novamente
          </button>
        )}
      </div>
      {onClose && (
        <button className={styles.close} onClick={onClose} aria-label="Fechar">
          <RiCloseLine size={18} />
        </button>
      )}
    </div>
  )
}
