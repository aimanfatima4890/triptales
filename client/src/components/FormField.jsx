// Label + input + error message. Use as="textarea" or as="select" (children = <option>s)
export default function FormField({ label, name, error, as = 'input', children, hint, ...rest }) {
  const Tag = as;
  return (
    <div className={`form-field ${error ? 'has-error' : ''}`}>
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} {...rest}>
        {children}
      </Tag>
      {hint && !error && <small className="hint">{hint}</small>}
      {error && <small id={`${name}-error`} className="field-error">{error}</small>}
    </div>
  );
}
