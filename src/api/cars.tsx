import axios from 'axios';

const API_BASE = 'https://parallelum.com.br/fipe/api/v1/carros';

export async function getBrands() {
  const res = await axios.get(`${API_BASE}/marcas`);
  return res.data;
}

export async function getModels(marcaCodigo: string | number) {
  const res = await axios.get(`${API_BASE}/marcas/${marcaCodigo}/modelos`);
  return res.data;
}

export default {
  getBrands,
  getModels,
};
