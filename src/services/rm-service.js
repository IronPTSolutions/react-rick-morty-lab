import axios from 'axios';

const rmApi = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
});

export async function listCharacters() {
  const response = await rmApi.get('/character');
  return response.data.results;
}
