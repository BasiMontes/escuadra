import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from '@platform/navigation/router';
import { Button } from '@platform/design/Button';
import { TextField } from '@platform/design/Field';
import { useRepository } from '@platform/data/hooks';
import { validateEmail } from '@platform/domain/validation';
import styles from './Onboarding.module.css';
import { AuthLayout } from './AuthLayout';
import type { Errors } from './AuthLayout';

export function Entrar() {
  const repo = useRepository();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {
      email: validateEmail(values.email),
      password: values.password ? null : 'Escribe tu contraseña.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) { return; }
    setSending(true);
    setFormError(null);
    try {
      await repo.signIn({ email: values.email.trim(), password: values.password });
      navigate('/inicio');
    }
    catch (err) {
      setFormError((err as Error).message);
    }
    finally {
      setSending(false);
    }
  }

  return (
    <AuthLayout
      step={null}
      title="¡Hola de nuevo!"
      subtitle="Inicia sesión para seguir jugando"
      links={(
        <>
          <p>
            <Link to="/recuperar" data-testid="entrar-olvide">
              ¿Olvidaste tu contraseña?
            </Link>
          </p>
          <p>
            ¿No tienes cuenta?{' '}
            <Link to="/registro" data-testid="entrar-ir-a-registro">
              Regístrate
            </Link>
          </p>
        </>
      )}
    >
      <form className={styles.form} onSubmit={(e) => { void onSubmit(e); }} noValidate>
        <TextField
          label="Correo electrónico"
          look="flat"
          type="email"
          placeholder="tu@correo.com"
          autoComplete="email"
          value={values.email}
          onChange={e => setValues(v => ({ ...v, email: e.target.value }))}
          error={errors.email ?? undefined}
          data-testid="entrar-email"
        />
        <TextField
          label="Contraseña"
          look="flat"
          type="password"
          placeholder="********"
          autoComplete="current-password"
          value={values.password}
          onChange={e => setValues(v => ({ ...v, password: e.target.value }))}
          error={errors.password ?? undefined}
          data-testid="entrar-contrasena"
        />
        {formError && (
          <p className={styles.formError} role="alert" data-testid="entrar-error">
            {formError}
          </p>
        )}
        <Button type="submit" block className={styles.submit} disabled={sending} data-testid="entrar-continuar">
          {sending ? 'Entrando…' : 'Entrar'}
        </Button>
      </form>
    </AuthLayout>
  );
}
