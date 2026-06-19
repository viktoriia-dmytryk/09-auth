import Link from 'next/link';
import css from './SidebarNotes.module.css';

const tags = ['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'];

function SidebarNotes() {
  return (
    <ul className={css.menuList}>
      <li className={css.menuItem}>
        <Link href={`/notes/filter/all`} className={css.menuLink}>
          All notes
        </Link>
      </li>

      {tags.map(el => {
        return (
          <li key={el} className={css.menuItem}>
            <Link
              href={`/notes/filter/${el}`}
              className={css.menuLink}
            >
              {el}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default SidebarNotes;
