
import styles from './StatusView.module.css';

function StatusView({
    status,
    error,
    onRetry,
    children
}) {
    if (status === 'loading') {
        return (
            <div className={styles.message} aria-live="polite">
                Загрузка данных...
            </div>
        );
    }

    if (status === 'error') {
        return (
            <div className={styles.message}>
                <p role="alert">
                    {error || 'Произошла ошибка'}
                </p>

                <button type="button" onClick={onRetry}>
                    Повторить
                </button>
            </div>
        );
    }

    if (status === 'empty') {
        return (
            <div className={styles.message}>
                Ничего не найдено
            </div>
        );
    }

    return children;
}

export default StatusView;
