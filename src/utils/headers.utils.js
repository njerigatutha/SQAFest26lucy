export const defaultHeaders = () => ({
  'Accept': 'application/json, text/plain, */*',
  'Content-Type': 'application/json',
});

export const authHeaders = (token) => ({
  ...defaultHeaders(),
  Authorization: `Bearer ${token}`,
})