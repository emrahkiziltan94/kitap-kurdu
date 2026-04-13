import { useState, useEffect } from 'react';

const useLocalstorage = (key, initialValue) => {
  // statei başlat eğer local storage da varsa onu kullan yoksa initial value kullan
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('localstorage okuma hatası: ', error);
      return initialValue;
    }
  });
  // state her değiştiğinde localstorage a yazmayı sağlıyor.
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error('localstorage yazma hatası: ', error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};

export default useLocalstorage;
