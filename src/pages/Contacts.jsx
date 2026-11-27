import { LIBRARY } from '../data/library';
import LibraryMap from '../components/LibraryMap';

export default function Contacts() {
  return (
    <section>
      <h1 className="page-title">Контакти</h1>
      <div className="contacts">
        <dl className="contacts__list">
          <dt>Адреса</dt>
          <dd>{LIBRARY.address}</dd>
          <dt>Телефон</dt>
          <dd><a href={`tel:${LIBRARY.phone.replaceAll(' ', '')}`}>{LIBRARY.phone}</a></dd>
          <dt>Графік роботи</dt>
          {LIBRARY.hours.map((row) => <dd key={row.days}>{row.days}: {row.time}</dd>)}
        </dl>
        <LibraryMap center={LIBRARY.coords} label={LIBRARY.name} />
      </div>
    </section>
  );
}
