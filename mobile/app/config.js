// Change ton IP une seule fois ici !
const SERVER_IP = '192.168.100.38'; 

export const API_BASE = `http://${SERVER_IP}:8000/api`;
export const STORAGE_URL = `http://${SERVER_IP}:8000/storage/`;

// Les liens pour les Caftans
export const CAFTANS_URL = `${API_BASE}/caftans`;
export const RESERVATIONS_URL = `${API_BASE}/reservations`;

// 👇 LES LIGNES QUI MANQUAIENT POUR L'AUTH
export const LOGIN_URL = `${API_BASE}/login`;
export const REGISTER_URL = `${API_BASE}/register`;
export const USER_URL = `${API_BASE}/user`;
export const LOGOUT_URL = `${API_BASE}/logout`;