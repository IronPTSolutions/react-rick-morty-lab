import axios from 'axios';

const http = axios.create({
  baseURL: 'https://rickandmortyapi.com/api',
});

export async function listCharacters() {
  const { data } = await http.get('/character');
  return data?.results ?? [];
}

export async function getCharacter(id) {
  const { data } = await http.get(`/character/${id}`);
  return data;
}
