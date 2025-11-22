import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

export const formatDate = (date) => {
  return dayjs(date).format('MMM D, YYYY');
};

export const formatDateTime = (date) => {
  return dayjs(date).format('MMM D, YYYY h:mm A');
};

export const getDaysUntil = (date) => {
  const days = dayjs(date).diff(dayjs(), 'day');
  return days;
};

export const getRelativeTime = (date) => {
  return dayjs(date).fromNow();
};

export const formatFrequency = (frequency) => {
  const map = {
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
    yearly: 'Yearly',
  };
  return map[frequency] || frequency;
};

export const formatCategory = (category) => {
  return category.charAt(0).toUpperCase() + category.slice(1);
};
