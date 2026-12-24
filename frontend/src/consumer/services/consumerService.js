// The ONLY file that supplies data. Replace these with real API calls later.
import { PRODUCTS, SAMPLE_NOTIFICATIONS } from './mockData';

export const getProducts = async () => PRODUCTS;
export const getNotifications = async () => SAMPLE_NOTIFICATIONS;
export const DELIVERY_FEE = 100; // demo value, confirm with your team
