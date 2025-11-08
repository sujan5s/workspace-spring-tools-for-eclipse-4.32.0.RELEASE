import api from './api'

export const fetchPlants = async () => (await api.get('/plants')).data
export const getPlant = async (id) => (await api.get(`/plants/${id}`)).data