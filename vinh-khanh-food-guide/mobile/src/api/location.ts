import API from './api';
import { Location } from '../types/Location';

export const getLocations = async (): Promise<Location[]> => {
  const response = await API.get<Location[]>('/locations');
  return response.data;
};

export const getLocationById = async (id: number): Promise<Location> => {
  const response = await API.get<Location>(`/locations/${id}`);
  return response.data;
};

export const createLocation = async (data: Location): Promise<Location> => {
  const response = await API.post<Location>('/locations', data);
  return response.data;

  
};