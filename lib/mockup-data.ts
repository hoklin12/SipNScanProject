// import type { Order, MenuItem, Notification, TrainingStep, Language } from "@/app/page"

// export const mockupOrders: Order[] = [
//   {
//     id: "1",
//     orderNumber: "#001",
//     customerName: "John Smith",
//     status: "new",
//     type: "dine-in",
//     tableNumber: "5",
//     timeReceived: new Date(Date.now() - 5 * 60000), // 5 minutes ago
//     estimatedTime: 15,
//     total: 24.5,
//     specialInstructions: "Extra hot, no foam on cappuccino",
//     items: [
//       {
//         id: "i1",
//         name: "Cappuccino",
//         quantity: 2,
//         price: 4.5,
//         modifications: ["Extra hot", "No foam"],
//       },
//       {
//         id: "i2",
//         name: "Croissant",
//         quantity: 1,
//         price: 3.5,
//         modifications: [],
//       },
//       {
//         id: "i3",
//         name: "Avocado Toast",
//         quantity: 1,
//         price: 12.0,
//         modifications: ["Extra avocado"],
//       },
//     ],
//   },
//   {
//     id: "2",
//     orderNumber: "#002",
//     customerName: "Sarah Johnson",
//     status: "in-progress",
//     type: "takeout",
//     timeReceived: new Date(Date.now() - 12 * 60000), // 12 minutes ago
//     estimatedTime: 8,
//     total: 18.75,
//     items: [
//       {
//         id: "i4",
//         name: "Latte",
//         quantity: 1,
//         price: 5.25,
//         modifications: ["Oat milk"],
//       },
//       {
//         id: "i5",
//         name: "Blueberry Muffin",
//         quantity: 2,
//         price: 6.75,
//         modifications: [],
//       },
//     ],
//   },
//   {
//     id: "3",
//     orderNumber: "#003",
//     customerName: "Mike Davis",
//     status: "ready",
//     type: "delivery",
//     timeReceived: new Date(Date.now() - 20 * 60000), // 20 minutes ago
//     estimatedTime: 5,
//     total: 32.25,
//     specialInstructions: "Ring doorbell twice",
//     items: [
//       {
//         id: "i6",
//         name: "Americano",
//         quantity: 1,
//         price: 3.75,
//         modifications: [],
//       },
//       {
//         id: "i7",
//         name: "Club Sandwich",
//         quantity: 1,
//         price: 14.5,
//         modifications: ["No tomato"],
//       },
//       {
//         id: "i8",
//         name: "Caesar Salad",
//         quantity: 1,
//         price: 12.0,
//         modifications: ["Dressing on side"],
//       },
//     ],
//   },
// ]

// export const mockupMenuItems: MenuItem[] = [
//   {
//     id: "m1",
//     name: "Cappuccino",
//     category: "coffee",
//     price: 4.5,
//     description: "Rich espresso with steamed milk and foam",
//     available: true,
//     preparationTime: 5,
//     ingredients: []
//   },
//   {
//     id: "m2",
//     name: "Latte",
//     category: "coffee",
//     price: 5.25,
//     description: "Smooth espresso with steamed milk",
//     available: true,
//     preparationTime: 4,
//     ingredients: []
//   },
//   {
//     id: "m3",
//     name: "Americano",
//     category: "coffee",
//     price: 3.75,
//     description: "Espresso with hot water",
//     available: true,
//     preparationTime: 3,
//     ingredients: []
//   },
//   {
//     id: "m4",
//     name: "Croissant",
//     category: "pastries",
//     price: 3.5,
//     description: "Buttery, flaky French pastry",
//     available: true,
//     preparationTime: 2,
//     ingredients: []
//   },
//   {
//     id: "m5",
//     name: "Blueberry Muffin",
//     category: "pastries",
//     price: 6.75,
//     description: "Fresh baked muffin with blueberries",
//     available: true,
//     preparationTime: 3,
//     ingredients: []
//   },
//   {
//     id: "m6",
//     name: "Avocado Toast",
//     category: "food",
//     price: 12.0,
//     description: "Sourdough toast with fresh avocado",
//     available: true,
//     preparationTime: 8,
//     ingredients: []
//   },
//   {
//     id: "m7",
//     name: "Club Sandwich",
//     category: "food",
//     price: 14.5,
//     description: "Triple-decker with turkey, bacon, lettuce",
//     available: false,
//     preparationTime: 12,
//     ingredients: []
//   },
//   {
//     id: "m8",
//     name: "Caesar Salad",
//     category: "food",
//     price: 12.0,
//     description: "Romaine lettuce with Caesar dressing",
//     available: true,
//     preparationTime: 6,
//     ingredients: []
//   },
// ]

// export const mockupNotifications: Notification[] = [
//   {
//     id: "n1",
//     title: "New Order Received",
//     message: "Order #001 from John Smith - Table 5",
//     type: "order",
//     priority: "high",
//     timestamp: new Date(Date.now() - 2 * 60000),
//     read: false,
//   },
//   {
//     id: "n2",
//     title: "Low Stock Alert",
//     message: "Blueberry muffins running low (3 remaining)",
//     type: "alert",
//     priority: "medium",
//     timestamp: new Date(Date.now() - 30 * 60000),
//     read: false,
//   },
//   {
//     id: "n3",
//     title: "System Update",
//     message: "New features available in v2.1.0",
//     type: "system",
//     priority: "low",
//     timestamp: new Date(Date.now() - 2 * 60 * 60000),
//     read: true,
//   },
// ]

// export const mockupTrainingSteps: TrainingStep[] = [
//   {
//     id: "t1",
//     title: "View New Orders",
//     description: "Learn how to see incoming orders",
//     action: "Click on the 'New' tab to see pending orders",
//     completed: false,
//   },
//   {
//     id: "t2",
//     title: "Start Order Preparation",
//     description: "Mark an order as in-progress",
//     action: "Click 'Start Order' on a new order",
//     completed: false,
//   },
//   {
//     id: "t3",
//     title: "Mark Order Ready",
//     description: "Update order status when food is ready",
//     action: "Click 'Mark Ready' when order is prepared",
//     completed: false,
//   },
//   {
//     id: "t4",
//     title: "Complete Order",
//     description: "Finalize the order process",
//     action: "Click 'Complete' when customer receives order",
//     completed: false,
//   },
// ]

// export const mockupLanguages: Language[] = [
//   {
//     code: "en",
//     name: "English",
//     flag: "🇺🇸",
//   },
//   {
//     code: "es",
//     name: "Español",
//     flag: "🇪🇸",
//   },
//   {
//     code: "fr",
//     name: "Français",
//     flag: "🇫🇷",
//   },
//   {
//     code: "de",
//     name: "Deutsch",
//     flag: "🇩🇪",
//   },
//   {
//     code: "it",
//     name: "Italiano",
//     flag: "🇮🇹",
//   },
//   {
//     code: "pt",
//     name: "Português",
//     flag: "🇵🇹",
//   },
// ]


import type { Order, MenuItem, Notification, TrainingStep, Language } from "@/app/page"

export const mockupOrders: Order[] = [
  {
    id: "1",
    orderNumber: "#001",
    customerName: "John Smith",
    status: "new",
    type: "dine-in",
    tableNumber: "5",
    timeReceived: new Date(Date.now() - 5 * 60000),
    estimatedTime: 15,
    total: 24.5,
    specialInstructions: "Extra hot, no foam on cappuccino",
    items: [
      { id: "i1", name: "Cappuccino", quantity: 2, price: 4.5, modifications: ["Extra hot", "No foam"] },
      { id: "i2", name: "Croissant", quantity: 1, price: 3.5, modifications: [] },
      { id: "i3", name: "Avocado Toast", quantity: 1, price: 12.0, modifications: ["Extra avocado"] },
    ],
  },
  {
    id: "2",
    orderNumber: "#002",
    customerName: "Sarah Johnson",
    status: "in-progress",
    type: "takeout",
    timeReceived: new Date(Date.now() - 12 * 60000),
    estimatedTime: 8,
    total: 18.75,
    items: [
      { id: "i4", name: "Latte", quantity: 1, price: 5.25, modifications: ["Oat milk"] },
      { id: "i5", name: "Blueberry Muffin", quantity: 2, price: 6.75, modifications: [] },
    ],
  },
  {
    id: "3",
    orderNumber: "#003",
    customerName: "Mike Davis",
    status: "ready",
    type: "delivery",
    timeReceived: new Date(Date.now() - 20 * 60000),
    estimatedTime: 5,
    total: 32.25,
    specialInstructions: "Ring doorbell twice",
    items: [
      { id: "i6", name: "Americano", quantity: 1, price: 3.75, modifications: [] },
      { id: "i7", name: "Club Sandwich", quantity: 1, price: 14.5, modifications: ["No tomato"] },
      { id: "i8", name: "Caesar Salad", quantity: 1, price: 12.0, modifications: ["Dressing on side"] },
    ],
  },
  {
    id: "4",
    orderNumber: "#004",
    customerName: "Emily Brown",
    status: "completed",
    type: "dine-in",
    tableNumber: "2",
    timeReceived: new Date(Date.now() - 50 * 60000),
    estimatedTime: 0,
    total: 9.0,
    items: [
      { id: "i9", name: "Espresso", quantity: 2, price: 4.5, modifications: [] },
    ],
  },
  {
    id: "5",
    orderNumber: "#005",
    customerName: "Daniel Lee",
    status: "new",
    type: "takeout",
    timeReceived: new Date(Date.now() - 3 * 60000),
    estimatedTime: 12,
    total: 27.5,
    items: [
      { id: "i10", name: "Mocha", quantity: 1, price: 5.5, modifications: ["Whipped cream"] },
      { id: "i11", name: "Bagel with Cream Cheese", quantity: 2, price: 11.0, modifications: [] },
      { id: "i12", name: "Orange Juice", quantity: 1, price: 6.0, modifications: ["No ice"] },
    ],
  },
]

export const mockupMenuItems: MenuItem[] = [
  { id: "m1", name: "Cappuccino", category: "coffee", price: 4.5, description: "Rich espresso with steamed milk and foam", available: true, preparationTime: 5, ingredients: [] },
  { id: "m2", name: "Latte", category: "coffee", price: 5.25, description: "Smooth espresso with steamed milk", available: true, preparationTime: 4, ingredients: [] },
  { id: "m3", name: "Americano", category: "coffee", price: 3.75, description: "Espresso with hot water", available: true, preparationTime: 3, ingredients: [] },
  { id: "m4", name: "Croissant", category: "pastries", price: 3.5, description: "Buttery, flaky French pastry", available: true, preparationTime: 2, ingredients: [] },
  { id: "m5", name: "Blueberry Muffin", category: "pastries", price: 6.75, description: "Fresh baked muffin with blueberries", available: true, preparationTime: 3, ingredients: [] },
  { id: "m6", name: "Avocado Toast", category: "food", price: 12.0, description: "Sourdough toast with fresh avocado", available: true, preparationTime: 8, ingredients: [] },
  { id: "m7", name: "Club Sandwich", category: "food", price: 14.5, description: "Triple-decker with turkey, bacon, lettuce", available: false, preparationTime: 12, ingredients: [] },
  { id: "m8", name: "Caesar Salad", category: "food", price: 12.0, description: "Romaine lettuce with Caesar dressing", available: true, preparationTime: 6, ingredients: [] },
  { id: "m9", name: "Mocha", category: "coffee", price: 5.5, description: "Espresso with chocolate and steamed milk", available: true, preparationTime: 5, ingredients: [] },
  { id: "m10", name: "Bagel with Cream Cheese", category: "pastries", price: 5.5, description: "Freshly toasted bagel with cream cheese", available: true, preparationTime: 4, ingredients: [] },
  { id: "m11", name: "Orange Juice", category: "drinks", price: 6.0, description: "Freshly squeezed orange juice", available: true, preparationTime: 2, ingredients: [] },
  { id: "m12", name: "Espresso", category: "coffee", price: 4.5, description: "Strong and bold espresso shot", available: true, preparationTime: 2, ingredients: [] },
]

export const mockupNotifications: Notification[] = [
  { id: "n1", title: "New Order Received", message: "Order #001 from John Smith - Table 5", type: "order", priority: "high", timestamp: new Date(Date.now() - 2 * 60000), read: false },
  { id: "n2", title: "Low Stock Alert", message: "Blueberry muffins running low (3 remaining)", type: "alert", priority: "medium", timestamp: new Date(Date.now() - 30 * 60000), read: false },
  { id: "n3", title: "System Update", message: "New features available in v2.1.0", type: "system", priority: "low", timestamp: new Date(Date.now() - 2 * 60 * 60000), read: true },
  { id: "n4", title: "Order Ready for Pickup", message: "Order #002 for Sarah Johnson is ready", type: "order", priority: "high", timestamp: new Date(Date.now() - 5 * 60000), read: false },
  { id: "n5", title: "Maintenance Notice", message: "Scheduled downtime tonight at 11 PM", type: "system", priority: "low", timestamp: new Date(Date.now() - 6 * 60 * 60000), read: false },
]

export const mockupTrainingSteps: TrainingStep[] = [
  { id: "t1", title: "View New Orders", description: "Learn how to see incoming orders", action: "Click on the 'New' tab to see pending orders", completed: false },
  { id: "t2", title: "Start Order Preparation", description: "Mark an order as in-progress", action: "Click 'Start Order' on a new order", completed: false },
  { id: "t3", title: "Mark Order Ready", description: "Update order status when food is ready", action: "Click 'Mark Ready' when order is prepared", completed: false },
  { id: "t4", title: "Complete Order", description: "Finalize the order process", action: "Click 'Complete' when customer receives order", completed: false },
  { id: "t5", title: "Check Inventory", description: "Monitor stock levels and get alerts", action: "Navigate to 'Inventory' in the admin panel", completed: false },
]

export const mockupLanguages: Language[] = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "kh", name: "ភាសាខ្មែរ", flag: "🇰🇭" },
]
