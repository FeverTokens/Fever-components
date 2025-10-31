import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';
import { Check } from 'lucide-react';
import '../styles/base.css';

const stepperVariants = cva(
  'stepper',
  {
    variants: {
      orientation: {
        horizontal: 'stepper-horizontal',
        vertical: 'stepper-vertical',
      },
      size: {
        sm: 'stepper-sm',
        default: '',
        lg: 'stepper-lg',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
      size: 'default',
    },
  }
);

const stepVariants = cva(
  'step',
  {
    variants: {
      status: {
        complete: 'step-complete',
        current: 'step-current',
        upcoming: 'step-upcoming',
        error: 'step-error',
      },
    },
    defaultVariants: {
      status: 'upcoming',
    },
  }
);

export interface Step {
  id: string | number;
  label: string;
  description?: string;
  optional?: boolean;
}

export interface StepperProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'>,
    VariantProps<typeof stepperVariants> {
  steps: Step[];
  currentStep: number;
  onStepClick?: (step: number) => void;
  allowStepClick?: boolean;
  showStepNumber?: boolean;
  errorStep?: number | null;
}

const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  (
    {
      className,
      orientation,
      size,
      steps,
      currentStep,
      onStepClick,
      allowStepClick = false,
      showStepNumber = true,
      errorStep = null,
      ...props
    },
    ref
  ) => {
    const getStepStatus = (index: number): 'complete' | 'current' | 'upcoming' | 'error' => {
      if (errorStep !== null && index === errorStep) return 'error';
      if (index < currentStep) return 'complete';
      if (index === currentStep) return 'current';
      return 'upcoming';
    };

    const handleStepClick = (index: number) => {
      if (allowStepClick && onStepClick && index < currentStep) {
        onStepClick(index);
      }
    };

    return (
      <div
        className={cn(stepperVariants({ orientation, size }), className)}
        ref={ref}
        role="navigation"
        aria-label="Progress"
        {...props}
      >
        {steps.map((step, index) => {
          const status = getStepStatus(index);
          const isClickable = allowStepClick && index < currentStep;

          return (
            <div
              key={step.id}
              className={cn(stepVariants({ status }))}
              data-step={index}
            >
              {/* Step Indicator */}
              <div
                className={cn(
                  'step-indicator',
                  isClickable && 'step-clickable'
                )}
                onClick={() => handleStepClick(index)}
                role={isClickable ? 'button' : undefined}
                tabIndex={isClickable ? 0 : undefined}
                onKeyDown={(e) => {
                  if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    handleStepClick(index);
                  }
                }}
                aria-current={status === 'current' ? 'step' : undefined}
              >
                <div className="step-circle">
                  {status === 'complete' ? (
                    <Check className="step-icon" aria-hidden="true" />
                  ) : status === 'error' ? (
                    <span className="step-number" aria-label="Error">!</span>
                  ) : showStepNumber ? (
                    <span className="step-number">{index + 1}</span>
                  ) : null}
                </div>
              </div>

              {/* Step Content */}
              <div className="step-content">
                <div className="step-label">
                  {step.label}
                  {step.optional && (
                    <span className="step-optional"> (Optional)</span>
                  )}
                </div>
                {step.description && (
                  <div className="step-description">{step.description}</div>
                )}
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className="step-connector"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>
    );
  }
);

Stepper.displayName = 'Stepper';

export { Stepper, stepperVariants };
