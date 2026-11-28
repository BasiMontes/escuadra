import type { ReactNode } from 'react';
import { Card } from '@platform/design/Card';
import { Logo } from '@platform/design/Logo';
import { OnboardingShell } from './OnboardingShell';
import styles from './Onboarding.module.css';

const APP_VERSION = 'Versión 1.0.4';

export type Errors = Record<string, string | null>;

/** Tarjeta de formulario con el panel de marca en desktop. */
export function AuthLayout({
  step,
  title,
  subtitle,
  children,
  links,
}: {
  step: number | null
  title: string
  subtitle: string
  children: ReactNode
  links: ReactNode
}) {
  return (
    <OnboardingShell step={step} back={false} layout="split">
      <section className={styles.brandPanel} aria-hidden="true">
        <Logo size={96} shadow border="none" />
        <p className={styles.brandTitle}>
          Tu reto diario de fútbol empieza aquí
        </p>
        <p className={styles.brandText}>Crea tu perfil, elige tu competición y responde una pregunta cada día en 20 segundos.</p>
      </section>
      <div className={styles.formWrap}>
        <Card className={styles.formCard} pad="none">
          <h1 className={styles.formTitle}>{title}</h1>
          <p className={styles.formSub}>{subtitle}</p>
          {children}
          <div className={styles.links}>{links}</div>
        </Card>
        <p className={styles.version}>{APP_VERSION}</p>
      </div>
    </OnboardingShell>
  );
}
