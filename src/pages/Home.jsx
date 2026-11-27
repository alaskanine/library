import { Link } from 'react-router-dom';
import { LIBRARY } from '../data/library';
import { TOPICS } from '../data/topics';

export default function Home() {
  return (
    <div className="home">
      <section className="intro">
        <h1 className="page-title">Ласкаво просимо до бібліотеки!</h1>
        <img
          className="intro__image"
          src="/images/intro.webp"
          alt="Зала бібліотеки з високими книжковими полицями"
          width="1000"
          height="286"
          fetchPriority="high"
        />
        <p className="lead">
          {LIBRARY.name} — затишне місце для читання, навчання й спілкування. Знайдіть книгу в каталозі,
          перевірте, чи вона на полиці, і заберіть її у зручний для вас день.
        </p>
        <div className="intro__actions">
          <Link to="/catalog" className="btn">Перейти до каталогу</Link>
          <Link to="/contacts" className="btn btn--ghost">Як нас знайти</Link>
        </div>
      </section>

      <section>
        <h2 className="section-title">Тематики каталогу</h2>
        <div className="topics">
          {TOPICS.map((topic) => (
            <Link key={topic.id} to={`/catalog/${topic.id}`} className="topics__item" style={{ '--cover': topic.color }}>
              {topic.title}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}