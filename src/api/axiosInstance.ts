import axios from 'axios';

export const instance = axios.create({
    baseURL: '/api/v1/admin',
    timeout: 25000,
    headers: {'Content-Type': 'multipart/form-data', 'Authorization' : 'Bearer 6|cPqvFygh4Pos4gnj5hx05dLmV3Aj1n72klkDUC0R11fa1e43'},
  });