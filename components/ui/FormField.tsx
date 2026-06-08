interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

export function FormField({ label, required, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        className="text-sm font-medium mb-0.5"
        style={{ color: 'var(--color-text-2)', letterSpacing: '0.01em' }}
      >
        {label}
        {required && (
          <span className="ml-1" style={{ color: 'var(--color-accent)' }} aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p className="text-xs mt-1" style={{ color: '#E06060' }} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
