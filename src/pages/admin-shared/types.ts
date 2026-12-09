// src/pages/admin-shared/types.ts

export interface RecentQuoteItem {
  id: string;
  no: number;
  reference: string;
  customerName: string;
  hospitalClinic: string;
  phone: string;
  priority: "STANDARD" | "URGENT";
  status: "NEW" | "CONTACTED" | "QUOTED" | "FULFILLED" | "CANCELLED";
  itemsCount: number;
  dateCreated: string;
}

export type NotificationCategory = "general" | "system";

export type GeneralNotificationIconType =
  | "quote"
  | "urgent"
  | "product"
  | "manager";

export type SystemNotificationIconType = "system-db" | "system-shield";

interface BaseNotificationItem {
  id: string;
  day: "Today" | "Yesterday";
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  metadata?: Record<string, unknown> | null;
}

export type NotificationItem =
  | (BaseNotificationItem & {
      category: "general";
      iconType: GeneralNotificationIconType;
    })
  | (BaseNotificationItem & {
      category: "system";
      iconType: SystemNotificationIconType;
    });

