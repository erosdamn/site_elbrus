import { sections } from '../data/menu.js';

export default function Nav() {
  return (
    <nav className="nav">
      {sections.map(({ id, title }) => (
        <a key={id} href={`#${id}`}>{title}</a>
      ))}
    </nav>
  );
}
