import axios from 'axios';
import {API_BASE_URL} from './apiConfig';

const getLocationData = async (path, token) => {
  const response = await axios.get(`${API_BASE_URL}${path}`, {
    headers: {Authorization: `Bearer ${token}`},
  });
  return response.data;
};

export const getCountries = token => getLocationData('/locations/countries', token);

export const getStates = (countryCode, token) =>
  getLocationData(
    `/locations/countries/${encodeURIComponent(countryCode)}/states`,
    token,
  );

export const getCities = (countryCode, stateCode, token) =>
  getLocationData(
    `/locations/countries/${encodeURIComponent(countryCode)}/states/${encodeURIComponent(stateCode)}/cities`,
    token,
  );
