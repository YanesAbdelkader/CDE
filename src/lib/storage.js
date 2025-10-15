
const getStoredData = (key, defaultValue) => {
  const storedData = localStorage.getItem(key);
  try {
    return storedData ? JSON.parse(storedData) : defaultValue;
  } catch (error) {
    console.error("Error parsing stored data:", error);
    return defaultValue;
  }
};

const storeData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error("Error storing data:", error);
  }
};

export { getStoredData, storeData };
