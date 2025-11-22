import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { Calendar, DollarSign, CreditCard, MoreVertical } from 'lucide-react';
import Card from '../common/Card';

dayjs.extend(relativeTime);

const SubscriptionCard = ({ subscription, onEdit, onDelete, onCancel }) => {
  const renewalDate = dayjs(subscription.renewalDate);
  const daysUntilRenewal = renewalDate.diff(dayjs(), 'day');
  const isExpired = daysUntilRenewal < 0;
  const isUpcoming = daysUntilRenewal <= 7 && daysUntilRenewal >= 0;

  const categoryColors = {
    entertainment: 'bg-purple-100 text-purple-800',
    technology: 'bg-blue-100 text-blue-800',
    sports: 'bg-green-100 text-green-800',
    news: 'bg-red-100 text-red-800',
    lifestyle: 'bg-pink-100 text-pink-800',
    finance: 'bg-yellow-100 text-yellow-800',
    politics: 'bg-indigo-100 text-indigo-800',
    other: 'bg-gray-100 text-gray-800',
  };

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    cancelled: 'bg-gray-100 text-gray-800',
    expired: 'bg-red-100 text-red-800',
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {subscription.name}
          </h3>
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${categoryColors[subscription.category] || categoryColors.other}`}>
              {subscription.category}
            </span>
            <span className={`px-2 py-1 rounded-md text-xs font-medium ${statusColors[subscription.status] || statusColors.active}`}>
              {subscription.status}
            </span>
          </div>
        </div>
        <div className="relative">
          <button className="p-1 hover:bg-gray-100 rounded">
            <MoreVertical size={18} className="text-gray-500" />
          </button>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <DollarSign size={16} />
          <span className="text-sm font-medium">
            {subscription.currency} {subscription.price.toFixed(2)} / {subscription.frequency}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <Calendar size={16} />
          <span className="text-sm">
            Renews {renewalDate.format('MMM D, YYYY')}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <CreditCard size={16} />
          <span className="text-sm">{subscription.paymentMethod}</span>
        </div>
      </div>

      {isUpcoming && !isExpired && (
        <div className="mb-4 p-2 bg-yellow-50 border border-yellow-200 rounded-md">
          <p className="text-xs text-yellow-800 font-medium">
            ⚠️ Renews in {daysUntilRenewal} {daysUntilRenewal === 1 ? 'day' : 'days'}
          </p>
        </div>
      )}

      {isExpired && (
        <div className="mb-4 p-2 bg-red-50 border border-red-200 rounded-md">
          <p className="text-xs text-red-800 font-medium">
            ⚠️ Expired {Math.abs(daysUntilRenewal)} {Math.abs(daysUntilRenewal) === 1 ? 'day' : 'days'} ago
          </p>
        </div>
      )}

      <div className="flex gap-2 pt-4 border-t border-gray-200">
        {subscription.status === 'active' && (
          <button
            onClick={() => onCancel(subscription._id)}
            className="flex-1 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          onClick={() => onEdit(subscription)}
          className="flex-1 px-3 py-1.5 text-sm text-primary hover:bg-primary/10 rounded-md transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(subscription._id)}
          className="flex-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
        >
          Delete
        </button>
      </div>
    </Card>
  );
};

export default SubscriptionCard;

