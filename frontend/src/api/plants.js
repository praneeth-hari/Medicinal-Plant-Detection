/**
 * Plants API module.
 *
 * Provides functions for fetching plant data from the backend,
 * including listing, detail retrieval, and search.
 *
 * In demo mode there is no backend, so these return the bundled records in
 * data/demoPlants.json (a copy of the backend's seed data) in the same shape.
 */
import client from './client';
import config from '../config/config';
import demoPlants from '../data/demoPlants.json';

/**
 * Fetch a paginated list of plants.
 * @param {object} [params] - Query parameters (page, limit, etc.)
 * @returns {Promise<import('axios').AxiosResponse>}
 */
export async function getPlants(params = {}) {
  if (config.DEMO_MODE) return { data: demoPlants };
  return client.get('/plants', { params });
}

/**
 * Fetch a single plant by ID.
 * @param {string} plantId
 * @returns {Promise<import('axios').AxiosResponse>}
 */
export async function getPlant(plantId) {
  if (config.DEMO_MODE) {
    const plant = demoPlants.find((p) => String(p.id) === String(plantId));
    if (!plant) throw new Error(`No demo plant with id ${plantId}`);
    return { data: plant };
  }
  return client.get(`/plants/${plantId}`);
}

/**
 * Search plants by query string.
 * @param {string} query
 * @param {object} [params] - Additional filters
 * @returns {Promise<Array>} Array of PlantResponse objects
 */
export async function searchPlants(query, params = {}) {
  if (config.DEMO_MODE) {
    // Same rule as the backend: match part of either name, ordered by common name
    const q = query.trim().toLowerCase();
    return demoPlants
      .filter((p) => p.common_name.toLowerCase().includes(q) || p.scientific_name.toLowerCase().includes(q))
      .sort((a, b) => a.common_name.localeCompare(b.common_name));
  }
  const response = await client.get('/plants/search', { params: { q: query, ...params } });
  return response.data;
}
