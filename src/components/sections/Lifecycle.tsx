import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/utils/helpers';

export interface LifecycleStepData {
  n: string;
  label: string;
  /** Pill background (and number colour unless numColor is set). */
  color: string;
  numColor?: string;
  text: string;
}

interface StepProps {
  step: LifecycleStepData;
  side: 'left' | 'right';
  labelAlign?: CSSProperties['textAlign'];
  pillStyle?: CSSProperties;
  style?: CSSProperties;
}

export function LifecycleStep({ step, side, labelAlign, pillStyle, style }: StepProps) {
  return (
    <div className={cn('lifecycle__step', `lifecycle__step--${side}`)} style={style}>
      <div
        className={cn('lifecycle__pill', `lifecycle__pill--${side}`)}
        style={{ background: step.color, textAlign: labelAlign, ...pillStyle }}
      >
        {step.label}
        <span className="lifecycle__num" style={{ color: step.numColor ?? step.color }}>
          {step.n}
        </span>
      </div>
      <p className="lifecycle__text">{step.text}</p>
    </div>
  );
}

interface LifecycleProps {
  title: string;
  left: LifecycleStepData[];
  right: LifecycleStepData[];
  /** Text inside the central ring. */
  hub: ReactNode;
  /** Vertical gap between steps in a column. */
  stepGap: number;
  /** Text alignment of the left-hand pill labels. */
  leftLabelAlign: CSSProperties['textAlign'];
  /** Optional step centred under the diagram. */
  footer?: LifecycleStepData;
}

/** Numbered two-column process diagram around a central ring. */
export default function Lifecycle({ title, left, right, hub, stepGap, leftLabelAlign, footer }: LifecycleProps) {
  return (
    <>
      <h2 className="lifecycle__title">{title}</h2>
      <div className="lifecycle__grid">
        <div className="lifecycle__column" style={{ gap: stepGap }}>
          {left.map((s) => (
            <LifecycleStep key={s.n} step={s} side="left" labelAlign={leftLabelAlign} />
          ))}
        </div>
        <div className="lifecycle__hub-wrap">
          <div className="lifecycle__hub">
            {hub}
            <span className="lifecycle__hub-sub">LIFECYCLE</span>
          </div>
        </div>
        <div className="lifecycle__column" style={{ gap: stepGap }}>
          {right.map((s) => (
            <LifecycleStep key={s.n} step={s} side="right" />
          ))}
        </div>
      </div>
      {footer ? (
        <LifecycleStep
          step={footer}
          side="right"
          pillStyle={{ lineHeight: 'normal' }}
          style={{ alignItems: 'center', maxWidth: 380, margin: '56px auto 0' }}
        />
      ) : null}
    </>
  );
}
