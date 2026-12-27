import { sections } from '../data/menu.js';

export default function CategoryStrip() {
  return (
    <div className="category-strip">
      {sections.filter((s) => s.short).map(({ id, short }) => (
        <a key={id} href={`#${id}`}>{short}</a>
      ))}
    </div>
  );
}
