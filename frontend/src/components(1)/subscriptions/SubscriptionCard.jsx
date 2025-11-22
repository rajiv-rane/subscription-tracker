import { formatCurrency, formatDate, getDaysUntil, formatCategory } from '../../utils/format';
import { CATEGORY_COLORS, STATUS_COLORS } from '../../utils/constants';
import { Calendar, DollarSign, MoreVertical } from 'lucide-react';
import Card from '../common/Card';
import { useState } from 'react';

const SubscriptionCard = ({ subscription, onEdit, onDelete, onCancel }) => {
  const [showMenu, setShowMenu] = useState(false);
  const daysUntil = getDaysUntil(subscription.renewalDate);
  const categoryColor = CATEGORY_COLORS[subscription.category] || CATEGORY_COLORS.other;
  const statusColor = STATUS_COLORS[subscription.status] || STATUS_COLORS.active;

  return (
    <Card className="hover:shadow-md transition-shadow relative">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{subscription.name}</h3>
            <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColor}`}>
              {subscription.status}
            </span>
          </div>
          <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${categoryColor} mb-2`}>
            {formatCategory(subscription.category)}
          </span>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
              <button
                onClick={() => {
                  onEdit(subscription);
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                Edit
              </button>
              {subscription.status === 'active' && (
                <button
                  onClick={() => {
                    onCancel(subscription._id);
                    setShowMenu(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-orange-600 hover:bg-gray-100"
                >
                  Cancel
                </button>
              )}
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this subscription?')) {
                    onDelete(subscription._id);
                  }
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center text-gray-600">
          <DollarSign className="w-4 h-4 mr-2" />
          <span className="font-semibold text-gray-900">
            {formatCurrency(subscription.price, subscription.currency)}
          </span>
          <span className="ml-2 text-sm">/{subscription.frequency}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <Calendar className="w-4 h-4 mr-2" />
          <span>Renews: {formatDate(subscription.renewalDate)}</span>
          {subscription.status === 'active' && (
            <span className={`ml-2 text-sm font-medium ${daysUntil <= 3 ? 'text-red-600' : 'text-gray-900'}`}>
              ({daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`})
            </span>
          )}
        </div>
        <div className="text-sm text-gray-500">
          Payment: {subscription.paymentMethod}
        </div>
      </div>
    </Card>
  );
};

export default SubscriptionCard;

