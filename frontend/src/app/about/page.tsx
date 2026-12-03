import Link from 'next/link';
import styles from './about.module.scss';

export const metadata = {
  title: 'О бюро — AURA ARCH',
  description: 'AURA ARCH собирает дом в интерактивном 3D-конструкторе: фасад, этажность, гараж, терраса и проёмы.',
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <span className={styles.kicker}>// О бюро</span>
        <h1 className={styles.title}>
          Архитектура, которую можно <span className={styles.titleAccent}>собрать</span>
        </h1>
        <p className={styles.lead}>
          AURA ARCH — бюро, в котором дом начинается с конфигурации, а не с альбома картинок.
          В конструкторе задаются этажи, фасад, фундамент, гараж, терраса и проёмы.
          Готовая схема сохраняется в аккаунт и остаётся основой для дальнейшей проработки.
        </p>

        <div className={styles.grid}>
          <article className={styles.card}>
            <span>01</span>
            <h2>Конфигурация</h2>
            <p>
              Стили из каталога открываются своими параметрами: хай-тек, шале, классика и остальные не делят одну пустую сцену.
            </p>
          </article>
          <article className={styles.card}>
            <span>02</span>
            <h2>Материалы</h2>
            <p>
              Фасад, перегородки и веранда меняются в реальном времени. Смета на экране считается из текущей конфигурации.
            </p>
          </article>
          <article className={styles.card}>
            <span>03</span>
            <h2>Проект</h2>
            <p>
              Конфигурацию можно сохранить в профиль и открыть снова по ссылке. Черновик без аккаунта дожидается входа.
            </p>
          </article>
        </div>

        <div className={styles.actions}>
          <Link href="/catalog" className={styles.primary}>
            Смотреть проекты
          </Link>
          <Link href="/constructor" className={styles.secondary}>
            Открыть конструктор
          </Link>
        </div>
      </div>
    </div>
  );
}
