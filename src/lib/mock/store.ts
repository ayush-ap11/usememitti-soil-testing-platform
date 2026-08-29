import {
  INITIAL_ORDERS,
  INITIAL_ORDER_PHOTOS,
  INITIAL_PLOTS,
  INITIAL_TRACKING,
  INITIAL_USER,
  MOCK_AGENTS,
  ON_SITE_STAGES,
  PICKUP_STAGES,
} from "./data";
import {
  generateReportForOrder,
  INITIAL_REPORTS,
  SoilReport,
} from "./report-data";
export type { SoilReport };
import type { Order, OrderPhoto, Plot, User } from "@/db/schema";

interface MockState {
  user: User;
  plots: Plot[];
  orders: Order[];
  orderPhotos: Record<number, OrderPhoto[]>;
  tracking: typeof INITIAL_TRACKING;
  reports: SoilReport[];
}

let state: MockState = {
  user: INITIAL_USER,
  plots: [...INITIAL_PLOTS],
  orders: [...INITIAL_ORDERS],
  orderPhotos: { ...INITIAL_ORDER_PHOTOS },
  tracking: JSON.parse(JSON.stringify(INITIAL_TRACKING)),
  reports: [...INITIAL_REPORTS],
};

export function getUser(): User {
  return state.user;
}

export function updateUser(updates: Partial<User>): User {
  state.user = { ...state.user, ...updates, updatedAt: new Date() };
  return state.user;
}

export function getPlots(): Plot[] {
  return state.plots;
}

export function addPlot(plot: Omit<Plot, "id" | "createdAt" | "updatedAt">): Plot {
  const newPlot: Plot = {
    ...plot,
    id: state.plots.length > 0 ? Math.max(...state.plots.map((p) => p.id)) + 1 : 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  state.plots.push(newPlot);
  return newPlot;
}

export function getOrders(): Order[] {
  return state.orders;
}

export function getOrder(id: number): Order | undefined {
  return state.orders.find((o) => o.id === id);
}

export function createOrder(
  data: Omit<Order, "id" | "createdAt" | "updatedAt">
): Order {
  const newOrder: Order = {
    ...data,
    id: state.orders.length > 0 ? Math.max(...state.orders.map((o) => o.id)) + 1 : 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  state.orders.push(newOrder);

  // Initialize tracking for new order
  const stages = data.serviceOption === "PICKUP" ? PICKUP_STAGES : ON_SITE_STAGES;
  state.tracking[newOrder.id] = {
    currentStageId: stages[0].id,
    notifications: [
      {
        stageId: stages[0].id,
        message: `Order #${newOrder.id} placed successfully`,
        at: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      },
    ],
  };

  return newOrder;
}

export function updateOrder(id: number, updates: Partial<Order>): Order | undefined {
  const idx = state.orders.findIndex((o) => o.id === id);
  if (idx === -1) return undefined;
  state.orders[idx] = { ...state.orders[idx], ...updates, updatedAt: new Date() };
  return state.orders[idx];
}

export function getOrderPhotos(orderId: number): OrderPhoto[] {
  return state.orderPhotos[orderId] ?? [];
}

export function addOrderPhoto(
  orderId: number,
  photo: Omit<OrderPhoto, "id" | "orderId" | "capturedAt">
): OrderPhoto {
  const newPhoto: OrderPhoto = {
    ...photo,
    id: (state.orderPhotos[orderId]?.length ?? 0) + 1,
    orderId,
    capturedAt: new Date(),
  };
  if (!state.orderPhotos[orderId]) {
    state.orderPhotos[orderId] = [];
  }
  state.orderPhotos[orderId].push(newPhoto);
  return newPhoto;
}

export function getTracking(orderId: number) {
  return state.tracking[orderId];
}

export function updateTrackingStage(orderId: number, stageId: string) {
  if (!state.tracking[orderId]) return;
  state.tracking[orderId].currentStageId = stageId;
  const stageName = stageId.replace(/_/g, " ");
  state.tracking[orderId].notifications.unshift({
    stageId,
    message: `Order #${orderId} status updated: ${stageName}`,
    at: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
  });
}

export function getPlot(id: number): Plot | undefined {
  return state.plots.find((p) => p.id === id);
}

export function getReports(): SoilReport[] {
  return state.reports;
}

export const getAllReports = getReports;

export function getReportById(id: string): SoilReport | undefined {
  const found = state.reports.find((r) => r.id.toLowerCase() === id.toLowerCase());
  if (found) return found;

  // Try matching with number
  const numId = parseInt(id.replace(/\D/g, ""), 10);
  if (numId) {
    const fromOrder = getReportByOrderId(numId);
    if (fromOrder) return fromOrder;
  }
  return state.reports[0];
}

export function getReportByOrderId(orderId: number): SoilReport {
  const existing = state.reports.find((r) => r.orderId === orderId);
  if (existing) return existing;

  const order = getOrder(orderId);
  if (order) {
    const plot = getPlot(order.plotId);
    const user = getUser();
    const generated = generateReportForOrder(order, plot, user);
    state.reports.unshift(generated);
    return generated;
  }

  // Create on-demand report for this orderId if not in initial list
  const plot = state.plots[0] || INITIAL_PLOTS[0];
  const user = state.user || INITIAL_USER;
  const mockOrder: Order = {
    id: orderId,
    farmerId: user.id,
    plotId: plot.id,
    packageType: "BASIC",
    serviceOption: "PICKUP",
    status: "COMPLETED",
    price: "499",
    paymentMethod: "CASH_ON_SERVICE",
    paymentStatus: "PAID",
    scheduledSlot: new Date(),
    selectedSteps: ["site_photo", "sample_collection"],
    addOns: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const generated = generateReportForOrder(mockOrder, plot, user);
  state.reports.unshift(generated);
  return generated;
}


export { MOCK_AGENTS, ON_SITE_STAGES, PICKUP_STAGES };
