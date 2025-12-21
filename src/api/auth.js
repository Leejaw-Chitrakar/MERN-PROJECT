// Example: src/api/auth.js

const BASE_URL = "http://localhost:5000/api/auth";

export async function loginUser(email, password) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();
  return data; // { authtoken: "..." } or error
}

export async function getAllUsers(token) {
  const response = await fetch(`${BASE_URL}/getallUser`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'auth-token': token
    }
  });

  const data = await response.json();
  return data;
}

export async function getProfile(token) {
  const response = await fetch(`${BASE_URL}/getuser`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'auth-token': token
    }
  });

  const data = await response.json();
  return data;
}