import axios from 'axios';

const http = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
});

export async function listCharacters() {
  const response = await rmApi.get('/character');
  return response.data.results;
}

export async function getCharacter(id) {
  const response = await rmApi.get(`/character/${id}`);
  return response.data;
}
