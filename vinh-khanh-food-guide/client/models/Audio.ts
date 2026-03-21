export interface Audio {
  audioId: number;
  audioUrl: string;
  locationId: number;
  language: string;
  createdDate?: string;
}

export interface AudioCreateRequest {
  locationId: number;
  language: string;
  audioUrl: string;
}