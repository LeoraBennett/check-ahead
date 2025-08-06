# Check Ahead - Smart Bill Splitting

**One table. One order. Pre-split from the start.**

Check Ahead is a revolutionary restaurant management app that eliminates the chaos of bill splitting by designing the ordering flow so the split is already baked in from the start.

## 🎯 Core Concept

Instead of staff scrambling at the end to split bills, Check Ahead already knows:
- Which items belong to which person
- How tax/service should be allocated fairly
- That it's still one table/order for the kitchen & service flow

## ✨ Key Features

### 🏷️ **Group Setup**
- When a table is seated, the server opens a "Group Order" in the app
- Each diner is assigned a seat number for easy identification
- Optional: Add nicknames like "Blue Shirt," "Sara," etc.

### 📝 **Smart Ordering**
- Select a seat before adding items to track ownership
- Orders are still sent to the kitchen as one combined ticket
- Optional: Customers can add items from their phones via QR links

### 🔄 **Automatic Split Tracking**
- Running tally for each person's subtotal
- Shared items (like wine bottles) can be split between selected seats
- Tax and service charges automatically distributed proportionally

### 💳 **Seamless Payment**
- Individual bills with pre-calculated totals
- QR codes for each person to pay directly
- Combined payment option for groups who prefer to split later

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/LeoraBennett/check-ahead.git
cd check-ahead
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🛠️ Technology Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Create React App

## 📱 How It Works

### For Staff
1. **Setup**: Create a new group order with table number and seat count
2. **Ordering**: Select a seat, then add menu items to that seat
3. **Sharing**: Mark items as shared and select which seats should split them
4. **Payment**: Generate individual bills or process combined payment

### For Customers
- Clear visibility of their individual order and total
- No surprises at the end - they know their total as they order
- Easy payment options with QR codes or traditional methods

## 🎨 UI/UX Features

- **Modern Design**: Clean, restaurant-friendly interface
- **Real-time Updates**: Live calculation of totals as items are added
- **Responsive**: Works on tablets, phones, and desktop
- **Accessible**: Built with accessibility best practices
- **Intuitive**: Easy-to-use interface for busy restaurant staff

## 🔮 Future Features

- **Seat Switching**: Reassign items if people move or trade meals
- **Individual Tips**: Each person can choose their own tip percentage
- **Loyalty Integration**: Individual diners earn points on shared tables
- **Analytics**: Restaurant insights on spending patterns by seat
- **Kitchen Integration**: Direct connection to kitchen display systems
- **Customer App**: Mobile app for customers to place orders

## 📊 Benefits

### For Restaurants
- **Faster Service**: No more time spent calculating splits
- **Reduced Errors**: Automatic calculations eliminate math mistakes
- **Better Customer Experience**: Smooth, professional payment process
- **Increased Efficiency**: Staff can focus on service, not calculations

### For Customers
- **Transparency**: Know your total as you order
- **Fair Splitting**: Automatic, proportional distribution of shared costs
- **Convenience**: Multiple payment options
- **No Awkwardness**: Eliminates "who had what" conversations

## 🤝 Contributing

This is a demo application showcasing the Check Ahead concept. For collaboration or feature requests, please reach out to the development team.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Check Ahead** - Making dining out easier, one table at a time. 🍽️✨
