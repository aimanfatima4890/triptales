export const sumBudget = (b) => ['transport', 'accommodation', 'food', 'activities'].reduce((s, k) => s + (Number(b[k]) || 0), 0);

export default function BudgetSummary({ budget, travellers }) {
  const total = sumBudget(budget);
  const count = Math.max(Number(travellers) || 1, 1);
  const rows = [
    ['Transportation', budget.transport],
    ['Accommodation', budget.accommodation],
    ['Food', budget.food],
    ['Activities', budget.activities],
  ];
  return (
    <div className="card budget-summary" aria-live="polite">
      <h3>Trip cost summary</h3>
      <ul className="budget-list">
        {rows.map(([label, value]) => (
          <li key={label}><span>{label}</span><strong>PKR {(Number(value) || 0).toLocaleString()}</strong></li>
        ))}
      </ul>
      <div className="budget-total"><span>Total trip cost</span><strong>PKR {total.toLocaleString()}</strong></div>
      <div className="budget-per"><span>Cost per traveller ({count})</span><strong>PKR {Math.round(total / count).toLocaleString()}</strong></div>
    </div>
  );
}
