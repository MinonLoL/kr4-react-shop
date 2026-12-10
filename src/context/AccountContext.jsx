import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const PROFILE_KEY = 'compendium_profile';
const ORDERS_KEY = 'compendium_orders';

const DEFAULT_PROFILE = {
  name: 'Алексей Михайлов',
  email: 'alexey@example.ru',
  phone: '+7 (916) 538-42-19',
  preferredFormat: 'PDF + EPUB + веб',
};

const DEFAULT_ORDERS = [
  {
    id: 'CMP-1042',
    date: '2026-11-18',
    dateLabel: '18 ноября 2026',
    title: 'AI Engineering: базовый сборник',
    format: 'Электронная выдача на e-mail',
    total: 1341,
    status: 'Выдан',
  },
];

const loadProfile = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(PROFILE_KEY));
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PROFILE;
    return { ...DEFAULT_PROFILE, ...parsed };
  } catch {
    return DEFAULT_PROFILE;
  }
};

const loadOrders = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(ORDERS_KEY));
    if (!Array.isArray(parsed)) return DEFAULT_ORDERS;
    return parsed;
  } catch {
    return DEFAULT_ORDERS;
  }
};

const AccountContext = createContext(null);

export function AccountProvider({ children }) {
  const [profile, setProfile] = useState(loadProfile);
  const [orders, setOrders] = useState(loadOrders);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.warn('Профиль: не удалось сохранить localStorage:', error);
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (error) {
      console.warn('Заказы: не удалось сохранить localStorage:', error);
    }
  }, [orders]);

  const updateProfile = useCallback((nextProfile) => {
    setProfile((prev) => ({ ...prev, ...nextProfile }));
  }, []);

  const addOrder = useCallback(({ title, format = 'Электронная выдача на e-mail', total = null }) => {
    const now = new Date();
    const newOrder = {
      id: `CMP-${Math.floor(1050 + Math.random() * 8900)}`,
      date: now.toISOString().slice(0, 10),
      dateLabel: now.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      title,
      format,
      total,
      status: 'В обработке',
    };
    setOrders((prev) => [newOrder, ...prev]);
  }, []);

  return (
    <AccountContext.Provider value={{ profile, updateProfile, orders, addOrder }}>
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount() {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error('useAccount must be used within AccountProvider');
  return ctx;
}
