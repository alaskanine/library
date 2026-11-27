import { GALLERY } from '../data/library';

export default function Gallery() {
  return (
    <section>
      <h1 className="page-title">Галерея</h1>
      <p className="lead">Зали, фонди та атмосфера бібліотеки.</p>

      <ul className="gallery">
        {GALLERY.map((photo) => (
          <li key={photo.src} className="gallery__item">
            {/* оригінали мають різні розміри — object-fit: cover вписує їх у квадрат 300×300 */}
            <img src={photo.src} alt={photo.caption} width="300" height="300" loading="lazy" decoding="async" />
            <span className="gallery__caption">{photo.caption}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}