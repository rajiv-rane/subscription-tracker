import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { subscriptionService } from '../../services/subscriptionService';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { CATEGORIES, FREQUENCIES, CURRENCIES } from '../../utils/constants';
import dayjs from 'dayjs';

const SubscriptionForm = ({ subscription, onClose, userId }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: subscription || {
      name: '',
      price: '',
      currency: 'USD',
      frequency: 'monthly',
      category: 'entertainment',
      paymentMethod: '',
      startDate: dayjs().format('YYYY-MM-DD'),
    },
  });

  useEffect(() => {
    if (subscription) {
      setValue('name', subscription.name);
      setValue('price', subscription.price);
      setValue('currency', subscription.currency);
      setValue('frequency', subscription.frequency);
      setValue('category', subscription.category);
      setValue('paymentMethod', subscription.paymentMethod);
      setValue('startDate', dayjs(subscription.startDate).format('YYYY-MM-DD'));
    }
  }, [subscription, setValue]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError('');

      const subscriptionData = {
        ...data,
        price: parseFloat(data.price),
        startDate: new Date(data.startDate).toISOString(),
        user: userId,
      };

      if (subscription) {
        await subscriptionService.update(subscription._id, subscriptionData);
      } else {
        await subscriptionService.create(subscriptionData);
      }

      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save subscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={true}
      onClose={onClose}
      title={subscription ? 'Edit Subscription' : 'Add New Subscription'}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <Input
          label="Subscription Name"
          {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })}
          error={errors.name?.message}
          placeholder="e.g., Netflix"
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price"
            type="number"
            step="0.01"
            {...register('price', { required: 'Price is required', min: { value: 0.01, message: 'Price must be greater than 0' } })}
            error={errors.price?.message}
            placeholder="0.00"
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
            <select
              {...register('currency')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {CURRENCIES.map((curr) => (
                <option key={curr} value={curr}>
                  {curr}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
            <select
              {...register('frequency', { required: true })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {FREQUENCIES.map((freq) => (
                <option key={freq} value={freq}>
                  {freq.charAt(0).toUpperCase() + freq.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              {...register('category', { required: true })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Input
          label="Payment Method"
          {...register('paymentMethod', { required: 'Payment method is required' })}
          error={errors.paymentMethod?.message}
          placeholder="e.g., Credit Card, PayPal"
        />

        <Input
          label="Start Date"
          type="date"
          {...register('startDate', { required: 'Start date is required' })}
          error={errors.startDate?.message}
        />

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? 'Saving...' : subscription ? 'Update' : 'Create'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default SubscriptionForm;

