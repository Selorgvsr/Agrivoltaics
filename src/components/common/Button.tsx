import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/helpers';
import Loader from '@/components/common/Loader';

/**
 * Olive call-to-action from the design.
 *  - md:     "See More"      44px tall, 10px radius
 *  - lg:     "Explore More"  48px tall, 10px radius (pairs with an icon)
 *  - pill:   "Get started"   48px tall, fully rounded
 *  - submit: form "Submit"   52px tall, Poppins 24px
 */
export type ButtonSize = 'md' | 'lg' | 'pill' | 'submit';

interface BaseProps {
  size?: ButtonSize;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

type LinkButtonProps = BaseProps & { to: string };
type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'style'> & {
    to?: undefined;
    loading?: boolean;
  };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export default function Button(props: ButtonProps) {
  const { size = 'md', className, style, children } = props;
  const classes = cn('btn', `btn--${size}`, className);

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} style={style}>
        {children}
      </Link>
    );
  }

  const { loading = false, type = 'button', disabled, size: _s, className: _c, style: _st, children: _ch, to: _to, ...rest } = props;
  return (
    <button {...rest} type={type} className={classes} style={style} disabled={disabled || loading} aria-busy={loading || undefined}>
      {loading ? <Loader size={22} light label="Sending" /> : null}
      {children}
    </button>
  );
}
