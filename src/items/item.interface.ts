export interface Item {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  latitude: number;
  longitude: number;
  isFavorite: boolean;

  // Champs IRVE
  operateur?: string;
  puissance?: string;
  accessibilite?: string;
  raccordement?: string;
}
