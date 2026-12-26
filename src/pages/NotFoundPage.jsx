import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
    return (
        <section style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h1>404</h1>
            <h2>Страница не найдена</h2>
            <p>Проверьте адрес или вернитесь в каталог.</p>

            <Link to="/">
                На главную
            </Link>
        </section>
    );
}

export default NotFoundPage;