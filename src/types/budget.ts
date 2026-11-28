export type Person = "Ruru" | "Joselle" | "Shared";
export type IncomePerson = "Husband" | "Wife" | "Shared";
export type ThemeMode = "light";
export type PaymentMethod =
  | "Cash"
  | "GCash"
  | "Maya"
  | "BDO"
  | "GoTyme"
  | "Bank Transfer"
  | "Debit Card"
  | "Credit Card"
  | "Other"
  | (string & {});

export interface User {
  id: string;
  householdId: string;
  name: string;
  role: "husband" | "wife";
}

export interface Household {
  id: string;
  name: string;
  husbandUserId: string;
  wifeUserId: string;
}

export interface CoupleProfile {
  husbandName: string;
  wifeName: string;
  currency: "PHP";
  cutoff1Start: number;
  cutoff1End: number;
  cutoff2Start: number;
  cutoff2End: "end" | number;
  theme: ThemeMode;
  demoToday: string;
}

export interface Cutoff {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
  payday: string;
  status: "previous" | "current" | "future";
}

export interface Income {
  paymentMethod?: PaymentMethod;
  id: string;
  source: string;
  person: IncomePerson;
  amount: number;
  date: string;
  cutoffId: string;
  type: "Salary" | "Overtime" | "Bonus" | "Freelance" | "Business" | "Commission" | "Government Loan" | "Other";
  notes?: string;
}

export interface SalaryAllocation {
  id: string;
  incomeId: string;
  category: string;
  amount: number;
}

export interface SalarySavingsRecord {
  id: string;
  incomeId: string;
  nextIncomeId: string;
  amount: number;
  date: string;
  note: string;
}

export type BudgetGroup = "reserved" | "spendable" | "savings" | "personal" | "custom";

export interface BudgetCategory {
  id: string;
  name: string;
  planned: number;
  group: BudgetGroup;
  cutoffId: string;
  locked?: boolean;
}

export interface DailyCategoryBudget {
  categoryId: string;
  planned: number;
}

export interface DailyBudget {
  id: string;
  date: string;
  cutoffId: string;
  planned: number;
  carriedForward?: number;
  categoryPlans: DailyCategoryBudget[];
}

export interface Expense {
  createdAt?: string;
  payeeName?: string;
  formDate?: string;
  id: string;
  name: string;
  amount: number;
  category: string;
  paidBy: "Ruru" | "Joselle" | "Shared Money";
  date: string;
  paymentMethod: PaymentMethod;
  cutoffId: string;
  notes?: string;
  billId?: string;
  wishlistItemId?: string;
}

export interface Bill {
  paidBy?: Expense["paidBy"];
  paymentMethod?: PaymentMethod;
  id: string;
  name: string;
  category: string;
  amount: number;
  dueDate: string;
  assignedCutoffId: string;
  frequency: "Monthly" | "Weekly" | "Quarterly" | "Yearly" | "One-Time";
  status: "Pending" | "Paid" | "Overdue";
  autoInclude: boolean;
  notes?: string;
}

export interface Debt {
  id: string;
  name: string;
  creditor: string;
  type: "Credit Card" | "Personal Loan" | "Car Loan" | "Home Loan" | "Installment" | "Borrowed Money" | "Other";
  originalAmount: number;
  remainingBalance: number;
  minimumPayment: number;
  plannedPayment: number;
  interestRate: number;
  interestRatePeriod?: "Annual" | "Monthly";
  dueDate: string;
  assignedCutoffId: string;
  notes?: string;
}

export interface DebtPayment {
  incomeId?: string;
  balanceAfterPayment?: number;
  person?: "Ruru" | "Joselle";
  paymentMethod?: PaymentMethod;
  id: string;
  debtId: string;
  amount: number;
  date: string;
  paymentSource: string;
  cutoffId: string;
  notes?: string;
}

export type SavingsOwner = "Ruru" | "Joselle" | "Combined";

export interface SavingsGoal {
  owner?: SavingsOwner;
  paymentMethod?: PaymentMethod;
  id: string;
  name: string;
  targetAmount: number;
  currentSavings: number;
  contributionThisCutoff: number;
  targetDate: string;
  notes?: string;
}

export type SavingsDestination =
  | { type: "wallet"; person: "Ruru" | "Joselle"; paymentMethod: PaymentMethod }
  | { type: "savings"; goalId: string };

export interface SavingsDeletion {
  goalId: string;
  balance: number;
  destination?: SavingsDestination;
  date: string;
  cutoffId: string;
}

export interface SavingsTransaction {
  goalName?: string;
  recordOnly?: boolean;
  person?: "Ruru" | "Joselle";
  paymentMethod?: PaymentMethod;
  id: string;
  goalId?: string;
  amount: number;
  date: string;
  type: "Contribution" | "Withdrawal";
  cutoffId: string;
  notes?: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  estimatedCost: number;
  priority: "High" | "Medium" | "Low";
  targetPurchaseDate: string;
  amountSaved: number;
  plannedContributionPerCutoff: number;
  status: "Planning" | "Saving" | "Ready to Buy" | "Purchased" | "Cancelled";
  actualCost?: number;
  notes?: string;
}

export interface FamilyShare {
  id: string;
  recipient: string;
  relationship: string;
  budget: number;
  actualAmount: number;
  date: string;
  cutoffId: string;
  notes?: string;
}

export interface RecurringTransaction {
  id: string;
  name: string;
  amount: number;
  category: string;
  frequency: "Weekly" | "Monthly" | "Quarterly" | "Yearly";
  assignedCutoff: "Cutoff 1" | "Cutoff 2" | "Both";
  startDate: string;
  active: boolean;
}

export type TransactionType =
  | "Receivable"
  | "Receivable Repayment"
  | "Fund Transfer"
  | "Salary Allocation"
  | "Income"
  | "Expense"
  | "Bill Payment"
  | "Debt Payment"
  | "Savings Contribution"
  | "Savings Withdrawal";

export interface Transaction {
  createdAt?: string;
  id: string;
  date: string;
  description: string;
  type: TransactionType;
  category: string;
  person: string;
  amount: number;
  cutoffId: string;
}

export interface VacationBudgetItem {
  category: string;
  planned: number;
  actual: number;
}

export interface VacationPlan {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  travelers: number;
  amountSaved: number;
  status: "Planning" | "Booked" | "Completed" | "Cancelled";
  items: VacationBudgetItem[];
  notes: string;
}

export interface DebtPlanSettings {
  monthlyBudget: number;
  strategy: "avalanche" | "snowball";
}

export interface FundTransfer {
  toPerson?: "Ruru" | "Joselle";
  fromGoalId?: string;
  fromGoalName?: string;
  toGoalId?: string;
  id: string;
  person: "Ruru" | "Joselle";
  fromMethod: PaymentMethod;
  toMethod: PaymentMethod;
  amount: number;
  date: string;
  cutoffId: string;
  notes?: string;
}

export interface BudgetState {
  receivables?: Receivable[];
  receivablePayments?: ReceivablePayment[];
  walletMethods?: string[];
  fundTransfers?: FundTransfer[];
  expenseTypes?: string[];
  monthlyBillCategories?: string[];
  dataRevision?: string;
  debtPlan?: DebtPlanSettings;
  users: User[];
  household: Household;
  profile: CoupleProfile;
  cutoffs: Cutoff[];
  activeCutoffId: string;
  incomes: Income[];
  salaryAllocations: SalaryAllocation[];
  salarySavingsRecords: SalarySavingsRecord[];
  budgetCategories: BudgetCategory[];
  dailyBudgets: DailyBudget[];
  expenses: Expense[];
  bills: Bill[];
  debts: Debt[];
  debtPayments: DebtPayment[];
  savingsGoals: SavingsGoal[];
  savingsTransactions: SavingsTransaction[];
  wishlistItems: WishlistItem[];
  vacationPlans: VacationPlan[];
  familyShares: FamilyShare[];
  recurringTransactions: RecurringTransaction[];
}

export interface Receivable {
  id: string;
  borrowerName: string;
  amount: number;
  dueDate?: string;
  person: Expense["paidBy"];
  paymentMethod: PaymentMethod;
  goalId?: string;
  goalName?: string;
  date: string;
  cutoffId: string;
  notes?: string;
  legacyExpenseId?: string;
}

export interface ReceivablePayment {
  incomeId?: string;
  goalId?: string;
  goalName?: string;
  id: string;
  receivableId: string;
  amount: number;
  person: "Ruru" | "Joselle";
  paymentMethod: PaymentMethod;
  date: string;
  cutoffId: string;
}
