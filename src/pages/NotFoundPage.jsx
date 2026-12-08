import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Сторінку не знайдено</p>
      <Link to="/" className="btn">На головну</Link>
    </div>
  );
}

export default NotFoundPage;
