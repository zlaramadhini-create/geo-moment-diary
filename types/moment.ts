export type MomentCategory =
  | "Personal"
  | "Place"
  | "Activity"
  | "Other";

export interface Moment {
  id: number;

  title: string;

  story: string;

  category: MomentCategory;

  imageUri: string;

  latitude: number;

  longitude: number;

  address: string;

  createdAt: string;
}