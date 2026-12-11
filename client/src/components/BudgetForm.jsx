import FormField from './FormField.jsx';

const FIELDS = [
  ['transport', 'Transportation (PKR)'],
  ['accommodation', 'Accommodation (PKR)'],
  ['food', 'Food (PKR)'],
  ['activities', 'Activities (PKR)'],
];

// values/errors are objects; onChange(name, value)
export default function BudgetForm({ values, errors = {}, onChange }) {
  return (
    <>
      {FIELDS.map(([name, label]) => (
        <FormField key={name} label={label} name={name} type="number" min="0" inputMode="numeric" value={values[name]} error={errors[name]} onChange={(e) => onChange(name, e.target.value)} placeholder="0" />
      ))}
    </>
  );
}
