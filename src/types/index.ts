export interface ServiceItem {
  id: string;
  title: string;
  category: 'bridal' | 'events' | 'care' | 'styling';
  startingPrice?: string;
  priceNote?: string;
  description: string;
  inclusions: string[];
  recommendedFor: string;
  tag?: string;
  ctaLabel?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'bridal' | 'party' | 'hd' | 'side' | 'hair' | 'transformation';
  categoryLabel: string;
  subtitle: string;
  description: string;
  aspectRatio: string;
  isBeforeAfter?: boolean;
  beforeDetails?: string;
  afterDetails?: string;
  tags: string[];
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  eventDate: string;
  eventType: string;
  requiredService: string;
  locationType: 'home_studio' | 'on_location';
  eventVenue: string;
  guestCount: string;
  additionalNotes: string;
}
