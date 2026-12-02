import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/helpers';

interface SharedProps {
  label: string;
  /** The design hides labels visually and relies on placeholders. */
  hideLabel?: boolean;
  error?: string;
  className?: string;
}

type SingleLineProps = SharedProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & { multiline?: false };

type MultiLineProps = SharedProps &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> & { multiline: true };

export type InputProps = SingleLineProps | MultiLineProps;

/** Text field styled like the Contact page's enquiry form. */
export default function Input(props: InputProps) {
  const autoId = useId();
  const { label, hideLabel = true, error, className, id = autoId } = props;
  const errorId = `${id}-error`;
  const shared = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  } as const;

  let control;
  if (props.multiline) {
    const { label: _l, hideLabel: _h, error: _e, className: _c, multiline: _m, id: _i, ...rest } = props;
    control = <textarea rows={1} {...rest} {...shared} className={cn('field', 'field--multiline', className)} />;
  } else {
    const { label: _l, hideLabel: _h, error: _e, className: _c, multiline: _m, id: _i, ...rest } = props;
    control = <input type="text" {...rest} {...shared} className={cn('field', className)} />;
  }

  // A stable wrapper keeps the control mounted (and focused) when an error appears or clears.
  return (
    <div>
      <label htmlFor={id} className={hideLabel ? 'vh' : 'field-label'}>
        {label}
      </label>
      {control}
      {error ? (
        <p id={errorId} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
