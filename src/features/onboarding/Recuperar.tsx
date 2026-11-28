import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from '@platform/navigation/router';
import { Button } from '@platform/design/Button';
import { TextField } from '@platform/design/Field';
import { useRepository } from '@platform/data/hooks';
import { validateEmail } from '@platform/domain/validation';
import styles from './Onboarding.module.css';
import { AuthLayout } from './AuthLayout';

export function Recuperar() {
  const repo = useRepository();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const err = validateEmail(email);
    setError(err);
    if (err) { return; }
    await repo.requestPasswordReset(email.trim());
    setSent(true);
  }

  return (
    <AuthLayout
      step={null}
      title="Recupera tu cuenta"
      subtitle="Te enviaremos un enlace por correo"
      links={(
        <p>
          <Link to="/entrar" data-testid="recuperar-volver">
            Volver a iniciar sesión
          </Link>
        </p>
      )}
    >
      <form className={styles.form} onSubmit={(e) => { void onSubmit(e); }} noValidate>
        <TextField
          label="Correo electrónico"
          look="flat"
          type="email"
          placeholder="tu@correo.com"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setSent(false);
          }}
          error={error ?? undefined}
          data-testid="recuperar-email"
        />
        {sent && (
          <p className={styles.formNote} role="status" data-testid="recuperar-enviado">
            Si existe una cuenta con ese correo, recibirás un enlace en unos minutos.
          </p>
        )}
        <Button type="submit" block className={styles.submit} data-testid="recuperar-enviar">
          Enviar enlace
        </Button>
      </form>
    </AuthLayout>
  );
}
