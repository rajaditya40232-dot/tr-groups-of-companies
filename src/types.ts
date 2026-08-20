export type MainView = 
  | 'home'
  | 'about'
  | 'eatohub'
  | 'shop'
  | 'warehouses'
  | 'services'
  | 'partners'
  | 'projects'
  | 'careers'
  | 'contact'
  | 'support'
  | 'order-tracking'
  | 'admin';

export type ProductCategory = 'all' | 'food' | 'grocery' | 'essentials' | 'beverages' | 'bakery';

export interface Product {
  id: string;
  name: string;
  category: 'food' | 'grocery' | 'essentials' | 'beverages' | 'bakery';
  subcategory: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  rating: number;
  reviewsCount: number;
  image: string;
  additionalImages?: string[];
  description: string;
  shortDescription: string;
  isVeg?: boolean;
  isBestseller?: boolean;
  stock: number;
  unit: string;
  estimatedDeliveryMin: string;
  warehouseNode: string;
  tags: string[];
  specifications?: Record<string, string>;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedOptions?: Record<string, string>;
}

export type OrderStatus = 
  | 'Order Placed'
  | 'Confirmed'
  | 'Preparing / Packing'
  | 'Dispatched'
  | 'Out for Delivery'
  | 'Delivered';

export interface OrderAddress {
  fullName: string;
  phone: string;
  email: string;
  flatPlot: string;
  street: string;
  landmark: string;
  sectorArea: string;
  city: string;
  pincode: string;
  addressType: 'Home' | 'Work' | 'Other';
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  taxes: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
  address: OrderAddress;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking' | 'Wallet' | 'Cash on Delivery';
  paymentStatus: 'Paid (Demo)' | 'Pending COD';
  couponCode?: string;
  assignedWarehouse: string;
  trackingHistory: {
    status: OrderStatus;
    timestamp: string;
    description: string;
    completed: boolean;
  }[];
}

export interface WarehouseNode {
  id: string;
  number: number;
  code: string;
  name: string;
  sector: string;
  zone: 'Noida Central' | 'Noida Expressway' | 'Greater Noida' | 'Noida Phase II' | 'Noida Extension';
  capacitySqFt: string;
  hubType: 'Micro-Fulfillment Dark Store' | 'Central Hub' | 'Cold Chain Node' | 'Express Sort Facility';
  status: 'Operational Node' | 'Hub in Setup' | 'Planned Expansion';
  fulfillmentRadius: string;
  activeSKUs: number;
  image: string;
  manager: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'Business' | 'Digital & Tech' | 'Commerce & Supply' | 'Management & Growth';
  iconName: string;
  tagline: string;
  description: string;
  benefits: string[];
  workflow: string[];
  deliverables: string[];
}

export interface ServiceRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  serviceId: string;
  serviceName: string;
  budget: string;
  timeline: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'In Review' | 'Contacted';
}

export interface PartnerApplication {
  id: string;
  businessName: string;
  ownerName: string;
  phone: string;
  email: string;
  partnerType: 'Restaurant' | 'Grocery Store' | 'Retail Brand' | 'Logistics & Fleet' | 'Supplier';
  city: string;
  address: string;
  businessDescription: string;
  submittedAt: string;
  status: 'Pending Review' | 'Approved' | 'Onboarding';
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Part-time';
  experience: string;
  description: string;
  requirements: string[];
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  education: string;
  experienceYears: string;
  resumeSummary: string;
  message: string;
  appliedAt: string;
  status: 'Submitted' | 'Shortlisted' | 'Reviewed';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
  submittedAt: string;
  status: 'Unread' | 'Replied';
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  name: string;
  email: string;
  orderId?: string;
  category: 'Order Status' | 'Payment Issue' | 'Delivery Inquiry' | 'Partner Support' | 'General';
  message: string;
  createdAt: string;
  status: 'Open' | 'In Progress' | 'Resolved';
}

export interface ToastMessage {
  id: string;
  title: string;
  description: string;
  type: 'success' | 'info' | 'warning' | 'error';
}
