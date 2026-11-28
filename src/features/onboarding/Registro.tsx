import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from '@platform/navigation/router';
import { Button } from '@platform/design/Button';
import { TextField } from '@platform/design/Field';
import { useRepository } from '@platform/data/hooks';
import { validateEmail, validatePassword, validateUsername } from '@platform/domain/validation';
import styles from './Onboarding.module.css';
import { AuthLayout } from './AuthLayout';
import type { Errors } from './AuthLayout';

export function Registro() {
  const repo = useRepository();
  const navigate = useNavigate();
  const [values, setValues] = useState({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues(v => ({ ...v, [k]: e.target.value }));
    if (errors[k]) { setErrors(x => ({ ...x, [k]: null })); }
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {
      username: validateUsername(values.username),
      email: validateEmail(values.email),
      password: validatePassword(values.password),
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) { return; }
    setSending(true);
    setFormError(null);
    try {
      await repo.signUp({ username: values.username.trim(), email: values.email.trim(), password: values.password });
      navigate('/onboarding/competiciones');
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
      step={1}
      title="¡Bienvenido!"
      subtitle="Crea tu perfil para empezar"
      links={(
        <p>
          ¿Ya tienes cuenta?{' '}
          <Link to="/entrar" data-testid="registro-ir-a-entrar">
            Inicia sesión
          </Link>
        </p>
      )}
    >
      <form className={styles.form} onSubmit={(e) => { void onSubmit(e); }} noValidate>
        <TextField
          label="Nombre de usuario"
          look="flat"
          placeholder="EJ: SQUAD_LEADER"
          autoComplete="username"
          value={values.username}
          onChange={set('username')}
          error={errors.username ?? undefined}
          data-testid="registro-usuario"
        />
        <TextField
          label="Correo electrónico"
          look="flat"
          type="email"
          placeholder="tu@correo.com"
          autoComplete="email"
          value={values.email}
          onChange={set('email')}
          error={errors.email ?? undefined}
          data-testid="registro-email"
        />
        <TextField
          label="Contraseña"
          look="flat"
          type="password"
          placeholder="********"
          autoComplete="new-password"
          value={values.password}
          onChange={set('password')}
          error={errors.password ?? undefined}
          hint="Mínimo 8 caracteres, un número y un carácter especial"
          data-testid="registro-contrasena"
        />
        {formError && (
          <p className={styles.formError} role="alert" data-testid="registro-error">
            {formError}
          </p>
        )}
        <Button type="submit" block className={styles.submit} disabled={sending} data-testid="registro-continuar">
          {sending ? 'Creando…' : 'Continuar'}
        </Button>
      </form>
    </AuthLayout>
  );
}
