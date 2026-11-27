import Slider from './Slider';
import Nav from './Nav';
import { LIBRARY, SLIDES } from '../data/library';

export default function Header() {
  return (
    <header className="header">
      <Slider slides={SLIDES}>
        <p className="header__title">{LIBRARY.name}</p>
      </Slider>
      <Nav />
    </header>
  );
}
