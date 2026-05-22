import axios from 'axios';

const BASE_URL = 'https://rickandmortyapi.com/api';

export function listCharacters() {
  return axios.get(`${BASE_URL}/character`).then(response => response.data.results);
}
