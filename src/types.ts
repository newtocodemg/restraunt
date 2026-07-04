/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags?: string[];
  isSignature?: boolean;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  items: MenuItem[];
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  rating: number;
  text: string;
  date?: string;
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface EventInfo {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  pricePerPerson?: number;
  image?: string;
}

export interface ChefProfile {
  name: string;
  role: string;
  bio: string;
  quote?: string;
  signatureDish?: string;
}
