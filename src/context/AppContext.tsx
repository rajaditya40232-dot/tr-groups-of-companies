import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  MainView, 
  Product, 
  CartItem, 
  Order, 
  WarehouseNode, 
  ServiceItem, 
  ServiceRequest, 
  PartnerApplication, 
  JobOpening, 
  JobApplication, 
  ContactMessage, 
  SupportTicket, 
  ToastMessage,
  OrderStatus
} from '../types';
import { 
  INITIAL_PRODUCTS, 
  WAREHOUSE_NODES, 
  SERVICES_CATALOG, 
  CAREER_POSITIONS, 
  VALID_COUPONS 
} from '../data/mockData';
import confetti from 'canvas-confetti';

interface AppContextType {
  // Navigation & Views
  currentView: MainView;
  setCurrentView: (view: MainView) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Products
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;

  // Cart & Wishlist
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  appliedCoupon: string | null;
  couponCode?: string | null;
  couponDiscount: number;
  discountAmount?: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  cartSubtotal: number;
  getCartSubtotal?: () => number;
  deliveryFee: number;
  taxes: number;
  cartTotal: number;
  getCartTotal?: () => number;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Orders
  orders: Order[];
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
  placeOrder: (
    address: Order['address'], 
    paymentMethod: Order['paymentMethod']
  ) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;

  // Warehouses
  warehouses: WarehouseNode[];
  selectedWarehouse: WarehouseNode | null;
  setSelectedWarehouse: (node: WarehouseNode | null) => void;
  updateWarehouseStatus: (id: string, status: WarehouseNode['status']) => void;

  // Services
  services: ServiceItem[];
  selectedService: ServiceItem | null;
  setSelectedService: (service: ServiceItem | null) => void;
  serviceRequests: ServiceRequest[];
  submitServiceRequest: (request: Omit<ServiceRequest, 'id' | 'submittedAt' | 'status'>) => void;
  updateServiceRequestStatus: (id: string, status: ServiceRequest['status']) => void;

  // Partners
  partnerApplications: PartnerApplication[];
  submitPartnerApplication: (application: Omit<PartnerApplication, 'id' | 'submittedAt' | 'status'>) => void;
  updatePartnerStatus: (id: string, status: PartnerApplication['status']) => void;

  // Careers
  jobOpenings: JobOpening[];
  selectedJob: JobOpening | null;
  setSelectedJob: (job: JobOpening | null) => void;
  jobApplications: JobApplication[];
  submitJobApplication: (application: Omit<JobApplication, 'id' | 'appliedAt' | 'status'>) => void;

  // Contact & Support
  contactMessages: ContactMessage[];
  submitContactMessage: (msg: Omit<ContactMessage, 'id' | 'submittedAt' | 'status'>) => void;
  supportTickets: SupportTicket[];
  submitSupportTicket: (ticket: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'status'>) => string;

  // Modals & Drawers
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isOrderSuccessOpen: boolean;
  setIsOrderSuccessOpen: (open: boolean) => void;
  isServiceModalOpen: boolean;
  setIsServiceModalOpen: (open: boolean) => void;
  isPartnerModalOpen: boolean;
  setIsPartnerModalOpen: (open: boolean) => void;
  isJobModalOpen: boolean;
  setIsJobModalOpen: (open: boolean) => void;

  // Toasts
  toasts: ToastMessage[];
  addToast: (title: string, description: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;

  // Direct Quick Navigation Helpers
  navigateToShopCategory: (category: string) => void;
  trackSpecificOrder: (orderId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<MainView>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Products
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('tr_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart & Wishlist
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('tr_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('tr_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  // Warehouses
  const [warehouses, setWarehouses] = useState<WarehouseNode[]>(() => {
    const saved = localStorage.getItem('tr_warehouses');
    return saved ? JSON.parse(saved) : WAREHOUSE_NODES;
  });
  const [selectedWarehouse, setSelectedWarehouse] = useState<WarehouseNode | null>(null);

  // Services & Inquiries
  const [services] = useState<ServiceItem[]>(SERVICES_CATALOG);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(() => {
    const saved = localStorage.getItem('tr_service_requests');
    return saved ? JSON.parse(saved) : [
      {
        id: 'SR-801',
        name: 'Siddharth Mehra',
        email: 'siddharth@novacorp.in',
        phone: '+91 9811234567',
        company: 'Nova Enterprises Ltd',
        serviceId: 'srv-02',
        serviceName: 'Digital Solutions & Web Platforms',
        budget: '₹2.5L - ₹5L',
        timeline: '1-2 Months',
        message: 'Looking to re-architect our corporate digital headquarters with an interactive client portal.',
        submittedAt: '2026-08-18 11:30 AM',
        status: 'In Review'
      }
    ];
  });

  // Partners
  const [partnerApplications, setPartnerApplications] = useState<PartnerApplication[]>(() => {
    const saved = localStorage.getItem('tr_partner_applications');
    return saved ? JSON.parse(saved) : [
      {
        id: 'PART-501',
        businessName: 'Royal Spice Cloud Kitchen',
        ownerName: 'Vikram Joshi',
        phone: '+91 9876543210',
        email: 'royalspice.noida@gmail.com',
        partnerType: 'Restaurant',
        city: 'Noida',
        address: 'Sector 76 Central Commercial Hub, Shop 14',
        businessDescription: 'Cloud kitchen specializing in Mughlai curries and tandoori specials.',
        submittedAt: '2026-08-19 03:45 PM',
        status: 'Approved'
      }
    ];
  });

  // Careers
  const [jobOpenings] = useState<JobOpening[]>(CAREER_POSITIONS);
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [jobApplications, setJobApplications] = useState<JobApplication[]>(() => {
    const saved = localStorage.getItem('tr_job_applications');
    return saved ? JSON.parse(saved) : [];
  });

  // Contacts & Support
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const saved = localStorage.getItem('tr_contact_messages');
    return saved ? JSON.parse(saved) : [
      {
        id: 'MSG-301',
        name: 'Pooja Verma',
        email: 'pooja.verma@apexventures.com',
        phone: '+91 9910022334',
        company: 'Apex Ventures',
        subject: 'Institutional Logistics Partnership with TR Groups',
        message: 'We are interested in exploring supply chain node integrations in Noida Sector 132.',
        submittedAt: '2026-08-19 10:15 AM',
        status: 'Unread'
      }
    ];
  });

  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem('tr_support_tickets');
    return saved ? JSON.parse(saved) : [];
  });

  // Orders
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('tr_orders');
    if (saved) return JSON.parse(saved);
    // Initial sample demo order
    return [
      {
        id: 'TR-EH-98210',
        items: [
          {
            product: INITIAL_PRODUCTS[0], // Awadhi Biryani
            quantity: 1
          },
          {
            product: INITIAL_PRODUCTS[1], // Paneer Butter Masala
            quantity: 1
          }
        ],
        subtotal: 638,
        discount: 100,
        deliveryFee: 0,
        taxes: 32,
        total: 570,
        status: 'Preparing / Packing',
        createdAt: '2026-08-20 10:45 AM',
        estimatedDelivery: '25 mins (11:10 AM)',
        address: {
          fullName: 'Aditya Raj',
          phone: '+91 9263770577',
          email: 'aditya.raj.bba.2025@mitmeerut.ac.in',
          flatPlot: 'Tower 4, Flat 1202',
          street: 'Sector 62 Institutional Belt',
          landmark: 'Near Metro Station',
          sectorArea: 'Sector 62',
          city: 'Noida',
          pincode: '201301',
          addressType: 'Work'
        },
        paymentMethod: 'UPI',
        paymentStatus: 'Paid (Demo)',
        couponCode: 'EATOHUB100',
        assignedWarehouse: 'TR-WH-01 (Sector 62)',
        trackingHistory: [
          { status: 'Order Placed', timestamp: '10:45 AM', description: 'Order received and logged in Eatohub central cloud.', completed: true },
          { status: 'Confirmed', timestamp: '10:47 AM', description: 'Confirmed by kitchen & dispatched to Dark Store TR-WH-01.', completed: true },
          { status: 'Preparing / Packing', timestamp: '10:52 AM', description: 'Chefs are packing fresh hot meal in thermal tamper-evident containers.', completed: true },
          { status: 'Dispatched', timestamp: '11:00 AM (Est)', description: 'Assigned to nearest electric delivery rider.', completed: false },
          { status: 'Out for Delivery', timestamp: '11:05 AM (Est)', description: 'Rider is on the way to Sector 62.', completed: false },
          { status: 'Delivered', timestamp: '11:10 AM (Est)', description: 'Delivered with contactless OTP confirmation.', completed: false }
        ]
      }
    ];
  });
  const [activeOrder, setActiveOrder] = useState<Order | null>(orders[0] || null);

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('tr_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('tr_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('tr_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('tr_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('tr_warehouses', JSON.stringify(warehouses));
  }, [warehouses]);

  useEffect(() => {
    localStorage.setItem('tr_service_requests', JSON.stringify(serviceRequests));
  }, [serviceRequests]);

  useEffect(() => {
    localStorage.setItem('tr_partner_applications', JSON.stringify(partnerApplications));
  }, [partnerApplications]);

  useEffect(() => {
    localStorage.setItem('tr_job_applications', JSON.stringify(jobApplications));
  }, [jobApplications]);

  useEffect(() => {
    localStorage.setItem('tr_contact_messages', JSON.stringify(contactMessages));
  }, [contactMessages]);

  useEffect(() => {
    localStorage.setItem('tr_support_tickets', JSON.stringify(supportTickets));
  }, [supportTickets]);

  const addToast = (title: string, description: string, type: ToastMessage['type'] = 'success') => {
    const newToast: ToastMessage = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      title,
      description,
      type
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      removeToast(newToast.id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart Calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  let couponDiscount = 0;
  if (appliedCoupon && VALID_COUPONS[appliedCoupon]) {
    const couponInfo = VALID_COUPONS[appliedCoupon];
    if (cartSubtotal >= couponInfo.minOrder) {
      couponDiscount = Math.min(
        Math.round((cartSubtotal * couponInfo.discountPercent) / 100),
        couponInfo.maxDiscount
      );
    }
  }

  const deliveryFee = cartSubtotal > 399 || cartSubtotal === 0 ? 0 : 35;
  const taxes = Math.round(cartSubtotal * 0.05); // 5% GST on food/grocery average
  const cartTotal = Math.max(0, cartSubtotal - couponDiscount + deliveryFee + (cartSubtotal > 0 ? taxes : 0));

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity
        };
        return updated;
      } else {
        return [...prev, { product, quantity }];
      }
    });
    addToast('Added to Eatohub Cart', `${product.name} (x${quantity}) added to your basket.`, 'success');
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    addToast('Item Removed', 'Product was removed from your cart.', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const upper = code.trim().toUpperCase();
    if (!VALID_COUPONS[upper]) {
      return { success: false, message: 'Invalid coupon code. Try WELCOME50, EATOHUB100 or TRGROUPS' };
    }
    const couponInfo = VALID_COUPONS[upper];
    if (cartSubtotal < couponInfo.minOrder) {
      return {
        success: false,
        message: `Minimum order value of ₹${couponInfo.minOrder} required for ${upper}. Current cart is ₹${cartSubtotal}.`
      };
    }
    setAppliedCoupon(upper);
    addToast('Promo Applied!', `${upper} applied successfully. You saved money!`, 'success');
    return { success: true, message: `${upper} applied! Saved ₹${Math.min(Math.round((cartSubtotal * couponInfo.discountPercent) / 100), couponInfo.maxDiscount)}.` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    addToast('Coupon Removed', 'Promo code removed from your order.', 'info');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast('Removed from Saved Items', 'Item removed from your wishlist.', 'info');
        return prev.filter((id) => id !== productId);
      } else {
        addToast('Saved to Wishlist', 'Item saved to your favorites list.', 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  // Place Order (Demo Flow)
  const placeOrder = (
    address: Order['address'], 
    paymentMethod: Order['paymentMethod']
  ): Order => {
    const orderId = `TR-EH-${Math.floor(10000 + Math.random() * 90000)}`;
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateString = now.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });

    // Pick nearest warehouse based on sector or default to TR-WH-01
    const nearestWh = warehouses[0]?.name ? `${warehouses[0].code} (${warehouses[0].sector})` : 'TR-WH-01 (Sector 62)';

    const newOrder: Order = {
      id: orderId,
      items: [...cart],
      subtotal: cartSubtotal,
      discount: couponDiscount,
      deliveryFee,
      taxes,
      total: cartTotal,
      status: 'Order Placed',
      createdAt: `${dateString} at ${timeString}`,
      estimatedDelivery: '25 - 35 mins',
      address,
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending COD' : 'Paid (Demo)',
      couponCode: appliedCoupon || undefined,
      assignedWarehouse: nearestWh,
      trackingHistory: [
        { status: 'Order Placed', timestamp: timeString, description: 'Order confirmed and routed to nearest Noida fulfillment node.', completed: true },
        { status: 'Confirmed', timestamp: 'Just Now', description: 'Store & kitchen notified of items.', completed: true },
        { status: 'Preparing / Packing', timestamp: 'In ~5 mins', description: 'Items will be packed in temperature-safe packaging.', completed: false },
        { status: 'Dispatched', timestamp: 'In ~15 mins', description: 'Assigned to nearest Eatohub fleet rider.', completed: false },
        { status: 'Out for Delivery', timestamp: 'In ~20 mins', description: 'Rider en route to customer location.', completed: false },
        { status: 'Delivered', timestamp: 'In ~30 mins', description: 'Delivered at doorstep.', completed: false }
      ]
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    clearCart();
    setIsCheckoutOpen(false);
    setIsOrderSuccessOpen(true);

    // Fire celebratory confetti!
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore in headless
    }

    addToast('Order Placed Successfully!', `Your order #${orderId} is confirmed in Demo Mode.`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== orderId) return ord;
        
        const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const updatedHistory = ord.trackingHistory.map((step) => {
          if (step.status === newStatus) {
            return { ...step, completed: true, timestamp: now };
          }
          return step;
        });

        const updatedOrder = {
          ...ord,
          status: newStatus,
          trackingHistory: updatedHistory
        };

        if (activeOrder?.id === orderId) {
          setActiveOrder(updatedOrder);
        }

        return updatedOrder;
      })
    );
    addToast('Order Status Updated', `Order ${orderId} is now marked as "${newStatus}".`, 'info');
  };

  // Product CRUD (Admin)
  const addProduct = (newProd: Omit<Product, 'id'>) => {
    const id = `prod-${Date.now()}`;
    const productWithId: Product = { ...newProd, id };
    setProducts((prev) => [productWithId, ...prev]);
    addToast('Product Added', `${newProd.name} was added to Eatohub inventory.`, 'success');
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
    addToast('Product Updated', 'Product details saved successfully.', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    addToast('Product Deleted', 'Product removed from catalog.', 'info');
  };

  // Warehouse status update (Admin)
  const updateWarehouseStatus = (id: string, status: WarehouseNode['status']) => {
    setWarehouses((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status } : w))
    );
    addToast('Warehouse Node Updated', `Node status changed to ${status}.`, 'info');
  };

  // Service Requests
  const submitServiceRequest = (req: Omit<ServiceRequest, 'id' | 'submittedAt' | 'status'>) => {
    const id = `SR-${Math.floor(100 + Math.random() * 900)}`;
    const newReq: ServiceRequest = {
      ...req,
      id,
      submittedAt: new Date().toLocaleString(),
      status: 'New'
    };
    setServiceRequests((prev) => [newReq, ...prev]);
    setIsServiceModalOpen(false);
    addToast('Service Request Received', `Thank you ${req.name}! Ref ID: ${id}. Our business consulting team will contact you shortly.`, 'success');
  };

  const updateServiceRequestStatus = (id: string, status: ServiceRequest['status']) => {
    setServiceRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    addToast('Status Updated', `Service request ${id} updated to ${status}.`, 'info');
  };

  // Partner Applications
  const submitPartnerApplication = (app: Omit<PartnerApplication, 'id' | 'submittedAt' | 'status'>) => {
    const id = `PART-${Math.floor(100 + Math.random() * 900)}`;
    const newApp: PartnerApplication = {
      ...app,
      id,
      submittedAt: new Date().toLocaleString(),
      status: 'Pending Review'
    };
    setPartnerApplications((prev) => [newApp, ...prev]);
    setIsPartnerModalOpen(false);
    addToast('Partner Application Submitted!', `Thank you ${app.ownerName}. Your application for ${app.businessName} (Ref: ${id}) is in review.`, 'success');
  };

  const updatePartnerStatus = (id: string, status: PartnerApplication['status']) => {
    setPartnerApplications((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    );
    addToast('Partner Status Updated', `Application ${id} marked as ${status}.`, 'info');
  };

  // Job Applications
  const submitJobApplication = (app: Omit<JobApplication, 'id' | 'appliedAt' | 'status'>) => {
    const id = `JOB-APP-${Math.floor(100 + Math.random() * 900)}`;
    const newApp: JobApplication = {
      ...app,
      id,
      appliedAt: new Date().toLocaleString(),
      status: 'Submitted'
    };
    setJobApplications((prev) => [newApp, ...prev]);
    setIsJobModalOpen(false);
    addToast('Application Received!', `Thank you ${app.applicantName}. Your application for ${app.jobTitle} has been logged.`, 'success');
  };

  // Contact & Support
  const submitContactMessage = (msg: Omit<ContactMessage, 'id' | 'submittedAt' | 'status'>) => {
    const id = `MSG-${Math.floor(100 + Math.random() * 900)}`;
    const newMsg: ContactMessage = {
      ...msg,
      id,
      submittedAt: new Date().toLocaleString(),
      status: 'Unread'
    };
    setContactMessages((prev) => [newMsg, ...prev]);
    addToast('Message Sent Successfully', `Thank you ${msg.name}. Your enquiry has been received at TR Groups Corporate desk.`, 'success');
  };

  const submitSupportTicket = (tkt: Omit<SupportTicket, 'id' | 'ticketNumber' | 'createdAt' | 'status'>): string => {
    const num = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket: SupportTicket = {
      ...tkt,
      id: `tkt-${Date.now()}`,
      ticketNumber: num,
      createdAt: new Date().toLocaleString(),
      status: 'Open'
    };
    setSupportTickets((prev) => [newTicket, ...prev]);
    addToast('Support Ticket Created', `Ticket ${num} opened. An Eatohub support specialist will respond shortly.`, 'success');
    return num;
  };

  // Quick navigation helpers
  const navigateToShopCategory = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const trackSpecificOrder = (orderId: string) => {
    const found = orders.find((o) => o.id === orderId);
    if (found) {
      setActiveOrder(found);
    }
    setCurrentView('order-tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        selectedProduct,
        setSelectedProduct,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        appliedCoupon,
        couponCode: appliedCoupon,
        couponDiscount,
        discountAmount: couponDiscount,
        applyCoupon,
        removeCoupon,
        cartSubtotal,
        getCartSubtotal: () => cartSubtotal,
        deliveryFee,
        taxes,
        cartTotal,
        getCartTotal: () => cartTotal,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        activeOrder,
        setActiveOrder,
        placeOrder,
        updateOrderStatus,
        warehouses,
        selectedWarehouse,
        setSelectedWarehouse,
        updateWarehouseStatus,
        services,
        selectedService,
        setSelectedService,
        serviceRequests,
        submitServiceRequest,
        updateServiceRequestStatus,
        partnerApplications,
        submitPartnerApplication,
        updatePartnerStatus,
        jobOpenings,
        selectedJob,
        setSelectedJob,
        jobApplications,
        submitJobApplication,
        contactMessages,
        submitContactMessage,
        supportTickets,
        submitSupportTicket,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isOrderSuccessOpen,
        setIsOrderSuccessOpen,
        isServiceModalOpen,
        setIsServiceModalOpen,
        isPartnerModalOpen,
        setIsPartnerModalOpen,
        isJobModalOpen,
        setIsJobModalOpen,
        toasts,
        addToast,
        removeToast,
        navigateToShopCategory,
        trackSpecificOrder
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
