'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './SiteFooter.module.scss';

const LINKS = [
  { href: '/', label: 'Главная' },
  { href: '/catalog', label: 'Проекты' },
  { href: '/about', label: 'О бюро' },
  { href: '/constructor', label: '3D Конструктор' },
];

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith('/constructor')) {
    return null;
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <div className={styles.brand}>AURA ARCH</div>
          <p className={styles.note}>
            Консультация начинается с имени и телефона на главной. Заявка сохраняется в бюро.
          </p>
        </div>
        <nav className={styles.links} aria-label="Навигация в подвале">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
