export interface BuilderItem {
  id: string;
  name: string;
  description: string;
  price: number; // in MXN
  category: 'mobiliario' | 'decoracion' | 'extras';
  imageUrl?: string;
  icon?: string;
  minQty?: number;
  maxQty?: number;
  unitLabel?: string;
}

export interface SelectedItem {
  item: BuilderItem;
  quantity: number;
}

export interface BookingData {
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  eventType: string;
  notes?: string;
}
