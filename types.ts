
export interface Course {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  price: number;
}

export interface Coach {
  id: number;
  name: string;
  specialty: string;
  bio: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  name: string;
  quote: string;
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface UserProfile {
  name: string;
  goal: 'gut-health' | 'weight-management' | 'energy' | 'stress-reduction';
}
