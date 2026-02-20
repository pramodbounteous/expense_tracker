// Types
export interface Transaction {
  id: string;
  date: string;
  amount: number;
  tag: string;
  type: "card" | "upi";
  description: string;
}

export interface User {
  id: string;
  name: string;
  username: string;
  password: string;
  role: "user" | "admin";
  transactions: Transaction[];
}

// Random tags for transactions
const tags = [
  "Entertainment",
  "Food",
  "Rent",
  "Investment",
  "Health",
  "Shopping",
  "Transport",
  "Utilities",
  "Education",
  "Insurance"
];

const types: ("card" | "upi")[] = ["card", "upi"];

// Random date in last 30 days
const getRandomDate = () => {
  const start = new Date();
  const end = new Date();
  end.setDate(end.getDate() - Math.floor(Math.random() * 30));
  return new Date(start.getTime() - Math.random() * (start.getTime() - end.getTime()));
};

// Generate transactions
const generateRandomTransactions = (num: number): Transaction[] => {
  const transactions: Transaction[] = [];
  for (let i = 0; i < num; i++) {
    const randomAmount = Math.floor(Math.random() * 500) + 50; // 50-550
    transactions.push({
      id: `${i + 1}`,
      date: getRandomDate().toISOString().split("T")[0],
      amount: randomAmount,
      tag: tags[Math.floor(Math.random() * tags.length)],
      type: types[Math.floor(Math.random() * types.length)],
      description: `Transaction ${i + 1} Description`
    });
  }
  return transactions;
};

// 20 users
export const mockUsers: User[] = Array.from({ length: 20 }, (_, i) => ({
  id: `user${i + 1}`,
  name: `User ${i + 1}`,
  username: `user${i + 1}`,
  password: `password${i + 1}`,
  role: "user",
  transactions: generateRandomTransactions(15)
}));

// 10 admins
export const mockAdmins: User[] = Array.from({ length: 10 }, (_, i) => ({
  id: `admin${i + 1}`,
  name: `Admin ${i + 1}`,
  username: `admin${i + 1}`,
  password: `adminpassword${i + 1}`,
  role: "admin",
  transactions: generateRandomTransactions(15)
}));

// Combine all users
export const allUsers = [...mockUsers, ...mockAdmins];