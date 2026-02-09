export const MOCK_USER = {
  name: "Alex Morgan",
  role: "Admin",
};

export const MOCK_STATS = {
  totalIncome: "$42,350",
  totalPaid: "$28,120",
  period: "Weekly",
};

export const MOCK_CREDIT_CARD = {
  maskedNumber: "•••• •••• •••• 4829",
  monthlyFee: "$0",
};

export const MOCK_DATE_TASKS = {
  date: "31",
  dayName: "Saturday",
};

export const MOCK_GROWTH = {
  percent: 24,
  label: "Growth",
};

export const MOCK_ACTIVITY_GRID = (() => {
  const rows = 7;
  const cols = 12;
  const grid: number[][] = [];
  for (let r = 0; r < rows; r++) {
    grid[r] = [];
    for (let c = 0; c < cols; c++) {
      grid[r][c] = Math.random() > 0.4 ? Math.ceil(Math.random() * 3) : 0;
    }
  }
  return grid;
})();

export const MOCK_LINE_CHART_DATA = [
  { name: "Jan", value: 42 },
  { name: "Feb", value: 38 },
  { name: "Mar", value: 51 },
  { name: "Apr", value: 48 },
  { name: "May", value: 55 },
  { name: "Jun", value: 62 },
  { name: "Jul", value: 58 },
  { name: "Aug", value: 71 },
  { name: "Sep", value: 68 },
  { name: "Oct", value: 75 },
];

export const MOCK_STOCKS_CHANGE = 12.4;

export const MOCK_DONUT_DATA = [
  { name: "A", value: 40, color: "#F97316" },
  { name: "B", value: 30, color: "rgba(249,115,22,0.6)" },
  { name: "C", value: 30, color: "rgba(249,115,22,0.3)" },
];

export const MOCK_ANNUAL_VALUES = ["$124k", "$98k", "$76k"];

export const MOCK_ACTIVITY_FILTERS = ["All", "Income", "Expense", "Transfer"];

export const MOCK_ACTIVITY_BAR_DATA = [
  { name: "A", value: 80 },
  { name: "B", value: 45 },
  { name: "C", value: 60 },
];

export const MOCK_BUSINESS_STEPS = [
  { label: "Set goals", done: true, icon: "target" },
  { label: "Track revenue", done: true, icon: "trending" },
  { label: "Verify wallet", done: false, icon: "shield" },
];
