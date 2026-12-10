import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const UiContext = createContext(null);

export function UiProvider({ children }) {
  const [orderDialogProduct, setOrderDialogProduct] = useState(null);
  const [successText, setSuccessText] = useState('');
  const [isSuccessVisible, setIsSuccessVisible] = useState(false);
  const timerRef = useRef(null);

  const openOrderDialog = useCallback((productTitle) => {
    setOrderDialogProduct(productTitle);
  }, []);

  const closeOrderDialog = useCallback(() => {
    setOrderDialogProduct(null);
  }, []);

  const showSuccess = useCallback((message = 'Заявка успешно отправлена!') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSuccessText(message);
    setIsSuccessVisible(true);
    timerRef.current = setTimeout(() => {
      setIsSuccessVisible(false);
    }, 5000);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <UiContext.Provider
      value={{
        orderDialogProduct,
        openOrderDialog,
        closeOrderDialog,
        successText,
        isSuccessVisible,
        showSuccess,
      }}
    >
      {children}
    </UiContext.Provider>
  );
}

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error('useUi must be used within UiProvider');
  return ctx;
}
