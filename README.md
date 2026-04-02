# Finance Dashboard UI

## 📄 Project Overview
This project is a **Frontend Finance Dashboard UI** built with **React** and **Tailwind CSS**.  
It allows users to **view financial data**, **analyze spending**, and **interact with transactions**.  
The app uses **mock/static data** and supports **role-based UI** with dark mode.

---

## 🛠️ Tech Stack
- **React** – Frontend framework  
- **Tailwind CSS** – Styling  
- **Recharts** – Charts (Line, Pie, Bar)  
- **LocalStorage** – Persistent mock data  
- **No backend required**

---

## 🌟 Features

### 1. Dashboard Overview
- **Summary Cards**
  - Total Balance
  - Total Income
  - Total Expenses
- **Charts**
  - Line chart for balance trend
  - Pie chart for spending breakdown by category
  - Bar chart for Income vs Expense comparison
- **Quick Insight** showing highest spending category

### 2. Transactions Section
- Table displays:
  - Date
  - Amount
  - Category
  - Type (Income / Expense)
- Features:
  - Search by category
  - Filter by type (Income / Expense)
  - Sort by date or amount
- **Admin Role**
  - Add, edit, delete transactions
  - Editable form with validations

### 3. Role-Based UI
- **Viewer**: Can only see data  
- **Admin**: Can add, edit, delete transactions  
- Role switcher implemented as a dropdown  

### 4. Insights Section
- Highest spending category  
- Total expense  
- Monthly comparison (spending increase/decrease)  
- Simple messages based on spending trends  

### 5. Optional / Bonus Features
- 🌙 **Dark Mode** toggle  
- 💾 **LocalStorage** for data persistence  

---

## 🎨 UI / UX
- Responsive design (desktop + mobile)  
- Clean and intuitive interface  
- Handles empty states and default states  
- Smooth interactions and hover effects  

**Screenshots:**  

**Light Mode:**  
![Dashboard Light](./screenshots/dashboard-light.png)  
![Transactions Light](./screenshots/transactions-light.png)  
![Insights Light](./screenshots/insights-light.png)  

**Dark Mode:**  
![Dashboard Dark](./screenshots/dashboard-dark.png)  
![Transactions Dark](./screenshots/transactions-dark.png)  
![Insights Dark](./screenshots/insights-dark.png)  

> ⚠️ Replace the screenshot paths with actual images from your project before submission.

---

## 🚀 Setup Instructions
1. Clone the repository:
   ```bash
   git clone <your-repo-url>