import axios from "axios";

const API_URL = "http://localhost:5000/api/users/";

export const getUsers = async () => {
  return await axios.get(API_URL);
};

export const addUser = async (data) => {
  return await axios.post(API_URL, data);
};

export const deleteUser = async (id) => {
  return await axios.delete(API_URL + id);
};

export const updateUser = async (id, data) => {
  return await axios.put(API_URL + id, data);
};
