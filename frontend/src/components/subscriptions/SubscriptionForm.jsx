import { useForm } from 'react-hook-form';
import Input from '../common/Input';
import Button from '../common/Button';
import dayjs from 'dayjs';

const SubscriptionForm = ({ subscription, onSubmit, onCancel, loading = false }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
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

  const categories = [
    'entertainment',
    'technology',
    'sports',
    'news',
    'lifestyle',
    'finance',
    'politics',
    'other',
  ];

  const frequencies = ['daily', 'weekly', 'monthly', 'yearly'];
  const currencies = ['USD', 'EUR', 'GBP'];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Subscription Name"
        type="text"
        {...register('name', {
          required: 'Name is required',
          minLength: { value: 2, message: 'Name must be at least 2 characters' },
          maxLength: { value: 100, message: 'Name must be less than 100 characters' },
        })}
        error={errors.name?.message}
      />

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Price"
          type="number"
          step="0.01"
          {...register('price', {
            required: 'Price is required',
            min: { value: 0, message: 'Price must be greater than 0' },
            valueAsNumber: true,
          })}
          error={errors.price?.message}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Currency
          </label>
          <select
            {...register('currency')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {currencies.map((curr) => (
              <option key={curr} value={curr}>
                {curr}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Frequency
          </label>
          <select
            {...register('frequency', { required: 'Frequency is required' })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {frequencies.map((freq) => (
              <option key={freq} value={freq}>
                {freq.charAt(0).toUpperCase() + freq.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            {...register('category', { required: 'Category is required' })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Input
        label="Payment Method"
        type="text"
        {...register('paymentMethod', {
          required: 'Payment method is required',
        })}
        error={errors.paymentMethod?.message}
      />

      <Input
        label="Start Date"
        type="date"
        {...register('startDate', {
          required: 'Start date is required',
        })}
        error={errors.startDate?.message}
      />

      <div className="flex gap-3 pt-4">
        <Button type="submit" className="flex-1" disabled={loading}>
          {loading ? 'Saving...' : subscription ? 'Update' : 'Create'}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};

export default SubscriptionForm;

