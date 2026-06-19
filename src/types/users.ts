export interface User {
  id: string;
  name: string;
  email: string;
  photoURL?: string;
  theme?: "light" | "dark";
  createdAt: Date;
  updatedAt: Date;
}