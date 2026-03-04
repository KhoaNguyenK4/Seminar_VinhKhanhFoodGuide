import API from './api';
import { Food } from '../types/Food';

export const getFoods = async (): Promise<Food[]> => {
  const response = await API.get('/foods');
  return response.data;
};