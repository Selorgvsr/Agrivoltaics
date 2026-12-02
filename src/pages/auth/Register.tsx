import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import AuthCard from '@/pages/auth/AuthCard';
import { useAuth } from '@/hooks/useAuth';
import { usePageTitle } from '@/hooks/usePageTitle';
import type { FieldErrors } from '@/types';
import { ROUTES } from '@/utils/constants';
import { getErrorMessage } from '@/utils/helpers';
import { hasErrors, validateRegister, type RegisterForm } from '@/utils/validators';

const EMPTY: RegisterForm = { name: '', email: '', phone: '', password: '', confirmPassword: '' };

export default function Register() {
  usePageTitle('Create an account');
  const { register } = useAuth();
  const navigate = useNavigate();

  const [values, setValues] = useState<RegisterForm>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<RegisterForm>>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form: RegisterForm = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone?.trim(),
    };
    const found = validateRegister(form);
    setErrors(found);
    if (hasErrors(found)) return;

    setSubmitting(true);
    setFormError(null);
    try {
      const { confirmPassword: _confirm, ...payload } = form;
      await register(payload);
      navigate(ROUTES.dashboard, { replace: true });
    } catch (err) {
      setFormError(getErrorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <AuthCard
      title="Create an account"
      footer={
        <>
          Already registered? <Link to={ROUTES.login}>Log in</Link>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Input
          name="name"
          label="Full Name"
          placeholder="Full Name"
          autoComplete="name"
          value={values.name}
          onChange={onChange}
          error={errors.name}
        />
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
          name="phone"
          type="tel"
          label="Phone Number"
          placeholder="Phone Number"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          onChange={onChange}
          error={errors.phone}
        />
        <Input
          name="password"
          type="password"
          label="Password"
          placeholder="Password"
          autoComplete="new-password"
          value={values.password}
          onChange={onChange}
          error={errors.password}
        />
        <Input
          name="confirmPassword"
          type="password"
          label="Confirm Password"
          placeholder="Confirm Password"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={onChange}
          error={errors.confirmPassword}
        />
        {formError ? (
          <p role="alert" className="field-error" style={{ margin: 0 }}>
            {formError}
          </p>
        ) : null}
        <div className="form-actions">
          <Button type="submit" size="submit" loading={submitting}>
            Register
          </Button>
        </div>
      </form>
    </AuthCard>
  );
}
