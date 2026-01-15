# Owais-Task-wallet-investment
Wallet &amp; Investment Flow
# Owais Investment App

A React Native (Expo) application built as part of the take-home assignment.  
The app displays the user's wallet balances, available investment opportunities,  
transaction history, and allows the user to invest in an opportunity.

---

## 📱 Features

### **1. Home Screen**
- Shows **Available Balance**, **Invested Balance**, and **Total Balance**
- Lists all **Investment Opportunities**
- Tapping an opportunity opens the **details screen**

### **2. Opportunity Details Screen**
- Shows full details:
  - Expected Return (%)
  - Duration (months)
  - Minimum Investment amount
- User can invest the required minimum amount
- Checks user available balance before allowing investment
- Successful investment updates the global state & transactions list

### **3. Wallet Screen**
- Displays the **same wallet summary**
- Shows all **transactions** sorted newest → oldest
- Includes loading + empty states

---

## 🔧 **Tech Stack**

- **React Native / Expo**
- **TypeScript**
- **Zustand** (global state management)
- **Expo Router / React Navigation** (depending on your project setup)
- **Day.js** for date formatting
- **Design System** (custom typography, spacing, colors, components)




