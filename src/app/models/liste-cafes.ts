export interface ListeCafes {
  id: string;
  nom: string;
  localisation: string;
  photo: string;
  dateCreaction: string;
  specialite: string;
  budget: number;
  likes: number;
  ouvert: boolean;
  latitude?: number;
  longitude?: number;
  comments?: { nom: string; prenom: string; text: string }[];

  meteo?: {
    temperature: number;
    windspeed: number;
    winddirection: number;
    weathercode?: number;
    time?: string;
  };
}
