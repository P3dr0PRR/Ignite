export interface Author {
  avatar_url: string;
  name: string;
  role: string;
  email: string;
  phone: string;
  location: string;
}

export interface Content {
  type: 'paragraph' | 'link' | 'hashtags';
  content: string;
  url?: string;
}

export interface Post {
  id: number;
  author: Author;
  content: Content[];
  publishedAt: Date;
}
