'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Box, ChevronDown, Menu, X } from 'lucide-react';
import ProfilePopup from '../ProfilePopup/ProfilePopup';
import { useAuth } from '@/context/AuthContext';
import { displayName, formatRole, getInitials } from '@/lib/auth-storage';
import styles from './Topbar.module.scss';

export default function Topbar(): React.JSX.Element {
  const { user } = useAuth();
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsPopupOpen(false);
    setIsMenuOpen(false);
  }, [pathname, user]);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  return (
    <header className={`${styles.topbarWrapper} ${isScrolled ? styles.scrolled : ''}`}>
      <Link href="/" className={styles.logo}>
        <div className={styles.logoIcon}>
          <Box size={18} />
        </div>
        <div className={styles.brandText}>
          AURA <span>ARCH</span>
        </div>
      </Link>

      <nav className={styles.nav}>
        <Link
          href="/"
          className={`${styles.navLink} ${pathname === '/' ? styles.active : ''}`}
        >
          Главная
        </Link>
        <Link
          href="/catalog"
          className={`${styles.navLink} ${pathname === '/catalog' ? styles.active : ''}`}
        >
          Проекты
        </Link>
        <Link
          href="/about"
          className={`${styles.navLink} ${pathname === '/about' ? styles.active : ''}`}
        >
          О Бюро
        </Link>
        <Link href="/constructor" className={styles.constructorBadge}>
          <div className={styles.liveDot} />
          <span>3D Конструктор</span>
        </Link>
      </nav>

      <div className={styles.rightCluster}>
      <button
        type="button"
        className={styles.menuButton}
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <div className={styles.profileWrapper}>
        {user ? (
          <>
            <motion.button
              whileTap={{ scale: 0.96 }}
              className={styles.profileBtn}
              onClick={() => setIsPopupOpen(!isPopupOpen)}
            >
              <div className={styles.avatar}>{getInitials(user.email)}</div>
              <div className={styles.userInfo}>
                <span className={styles.name}>{displayName(user.email)}</span>
                <span className={styles.role}>{formatRole(user.role)}</span>
              </div>
              <ChevronDown size={14} className={styles.chevron} />
            </motion.button>

            {isPopupOpen && (
              <ProfilePopup
                isOpen={isPopupOpen}
                onClose={() => setIsPopupOpen(false)}
              />
            )}
          </>
        ) : (
          <div className={styles.authActions}>
            <Link href="/auth/login" className={styles.loginLink}>
              Вход
            </Link>
            <Link href="/auth/register" className={styles.registerBtn}>
              Регистрация
            </Link>
          </div>
        )}
      </div>
      </div>

      {isMenuOpen && (
        <nav className={styles.mobileNav} aria-label="Мобильная навигация">
          <Link href="/" className={pathname === '/' ? styles.active : ''}>Главная</Link>
          <Link href="/catalog" className={pathname === '/catalog' ? styles.active : ''}>Проекты</Link>
          <Link href="/about" className={pathname === '/about' ? styles.active : ''}>О бюро</Link>
          <Link href="/constructor">3D Конструктор</Link>
          {!user && (
            <>
              <Link href="/auth/login">Вход</Link>
              <Link href="/auth/register">Регистрация</Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
