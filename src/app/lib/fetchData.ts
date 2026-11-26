export const fetchData = async <T>(api: string): Promise<T> => {
  const res = await fetch(api);
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  const data = await res.json();
  return data as T;
};
