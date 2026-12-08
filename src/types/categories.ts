export type FeaturedCategory = {
  name: string;
  description: string | null;
  imageUrl: string | null;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CategoryList = Category[];
