/**
 * Types and sample copy for the plan comparison table. Pages pass their own
 * props; these defaults only make <CompareTable /> render on its own. Prices are
 * sample values.
 */

export interface ComparePlan {
  name: string;
  price: string;
  note: string;
}

export interface CompareRow {
  label: string;
  /** One value per plan, in plan order: true = included, false = not included. */
  values: boolean[];
}

export const defaultCaption = 'Compare what each plan includes';

export const defaultPlans: ComparePlan[] = [
  { name: 'Free', price: '$0', note: 'per user / month' },
  { name: 'Pro', price: '$24', note: 'per user / month' },
  { name: 'Enterprise', price: 'Custom', note: 'per user / month' },
];

export const defaultRows: CompareRow[] = [
  { label: 'Core Project Planning', values: [true, true, true] },
  { label: 'Live Projects', values: [false, true, true] },
  { label: 'Reports and Analytics', values: [true, true, true] },
  { label: 'File Storage', values: [true, true, true] },
  { label: 'Data Protection', values: [false, false, true] },
  { label: 'Daily Backups', values: [true, true, true] },
  { label: 'App Integrations', values: [false, false, true] },
  { label: 'Success Manager', values: [true, true, true] },
  { label: 'Advanced Security', values: [false, false, true] },
];

/** Screen-reader text for the two marks. */
export const defaultMarks = { yes: 'Included', no: 'Not included' };
