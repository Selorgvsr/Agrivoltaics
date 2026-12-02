import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import AuthCard from '@/pages/auth/AuthCard';
import { useAuth } from '@/hooks/useAuth';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { FieldErrors, LoginPayload } from '@/types';
import { ROUTES } from '@/utils/constants';
import { getErrorMessage } from '@/utils/helpers';
import { hasErrors, validateLogin } from '@/utils/validators';

export default function Login() {
  usePageTitle('Log in');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? ROUTES.dashboard;

  const [values, setValues] = useState<LoginPayload>({ email: '', password: '' });
  const [errors, setErrors] = useState<FieldErrors<LoginPayload>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const payload = { email: values.email.trim(), password: values.password };
    const found = validateLogin(payload);
    setErrors(found);
    if (hasErrors(found)) return;

    setSubmitting(true);
    setFormError(null);
    try {
      await login(payload);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setFormError(getErrorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Log in"
      footer={
        <>
          New here? <Link to={ROUTES.register}>Create an account</Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Input
          name="email"
          type="email"
          label="E-Mail"
          placeholder="E-Mail"
          autoComplete="email"
          value={values.email}
          onChange={onChange}
          error={errors.email}
        />
        <Input
          name="password"
          type="password"
          label="Password"
          placeholder="Password"
          autoComplete="current-password"
          value={values.password}
          onChange={onChange}
          error={errors.password}
        />
        {formError ? (
          <p role="alert" className="field-error" style={{ margin: 0 }}>
            {formError}
          </p>
        ) : null}
        <div className="form-actions">
          <Button type="submit" size="submit" loading={submitting}>
            Log in
          </Button>
        </div>
      </form>
    </AuthCard>
  );
}
