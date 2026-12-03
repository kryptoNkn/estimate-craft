import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SIGNATURE_PROJECTS, constructorHref, findPreset, projectFacts, presetPriceLabel, stylePresets } from '@/lib/catalog';
import styles from './catalog.module.scss';

export const metadata = {
  title: 'Проекты — AURA ARCH',
  description: 'Авторские резиденции и архитектурные стили. Каждый объект открывается своей конфигурацией в 3D-конструкторе.',
};

export default function CatalogPage() {
  const signatures = SIGNATURE_PROJECTS.flatMap((project) => {
    const preset = findPreset(project.presetId);
    return preset ? [{ project, preset }] : [];
  });

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            <span className={styles.kicker}>// Каталог</span>
            <h1>Проекты</h1>
          </div>
          <p>
            Каждая карточка открывает свой дом: этажность, фасад, гараж и проёмы уже выставлены в конструкторе.
          </p>
        </header>

        <div className={styles.signatureGrid}>
          {signatures.map(({ project, preset }) => {
            const facts = projectFacts(preset);
            return (
              <Link
                key={project.slug}
                href={constructorHref(project.presetId, project.slug)}
                className={styles.signatureCard}
              >
                <div
                  className={styles.visual}
                  style={{ backgroundImage: `url('${project.image}')` }}
                >
                  <span className={styles.badge}>{facts[0]}</span>
                </div>
                <div className={styles.info}>
                  <h2 className={styles.name}>{project.name}</h2>
                  <div className={styles.meta}>
                    {facts.map((fact, index) => (
                      <span key={fact}>
                        {index > 0 ? '· ' : ''}
                        {fact}
                      </span>
                    ))}
                  </div>
                  <div className={styles.priceRow}>
                    <span className={styles.price}>{presetPriceLabel(preset)}</span>
                    <span className={styles.openBtn}>
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <h2 className={styles.sectionTitle}>Архитектурные стили</h2>
        <div className={styles.styleGrid}>
          {stylePresets().map((preset) => (
            <Link
              key={preset.id}
              href={constructorHref(preset.id)}
              className={styles.styleCard}
            >
              <span className={styles.accent} style={{ background: preset.accent }} />
              <span className={styles.tag}>{preset.tag}</span>
              <h3 className={styles.styleName}>{preset.name}</h3>
              <p className={styles.description}>{preset.description}</p>
              <div className={styles.styleFooter}>
                <div>
                  <div className={styles.stylePrice}>{presetPriceLabel(preset)}</div>
                  <div className={styles.styleMeta}>{projectFacts(preset).join(' · ')}</div>
                </div>
                <span className={styles.openLabel}>В 3D</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
