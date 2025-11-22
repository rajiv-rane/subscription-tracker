import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscriptionService } from '../services/subscriptionService';
import { Link, useNavigate } from 'react-router-dom';
import SubscriptionList from '../components/subscriptions/SubscriptionList';
import SubscriptionForm from '../components/subscriptions/SubscriptionForm';
import Modal from '../components/common/Modal';
import Button from '../components/common/Button';
import Alert from '../components/common/Alert';
import Loading from '../components/common/Loading';
import { Plus, Search } from 'lucide-react';

const Subscriptions = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [subscriptions, setSubscriptions] = useState([]);
  const [filteredSubscriptions, setFilteredSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [alert, setAlert] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      loadSubscriptions();
    }
  }, [user]);

  useEffect(() => {
    filterSubscriptions();
  }, [subscriptions, searchTerm, filterCategory, filterStatus]);

  const loadSubscriptions = async () => {
    try {
      setLoading(true);
      const response = await subscriptionService.getAll(user._id);
      if (response.success) {
        setSubscriptions(response.data || []);
      }
    } catch (error) {
      console.error('Error loading subscriptions:', error);
      setAlert({ type: 'error', message: 'Failed to load subscriptions' });
    } finally {
      setLoading(false);
    }
  };

  const filterSubscriptions = () => {
    let filtered = [...subscriptions];

    if (searchTerm) {
      filtered = filtered.filter((sub) =>
        sub.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterCategory) {
      filtered = filtered.filter((sub) => sub.category === filterCategory);
    }

    if (filterStatus) {
      filtered = filtered.filter((sub) => sub.status === filterStatus);
    }

    setFilteredSubscriptions(filtered);
  };

  const handleCreate = () => {
    setEditingSubscription(null);
    setIsModalOpen(true);
  };

  const handleEdit = (subscription) => {
    setEditingSubscription(subscription);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      if (editingSubscription) {
        await subscriptionService.update(editingSubscription._id, data);
        setAlert({ type: 'success', message: 'Subscription updated successfully' });
      } else {
        await subscriptionService.create(data);
        setAlert({ type: 'success', message: 'Subscription created successfully' });
      }
      setIsModalOpen(false);
      setEditingSubscription(null);
      await loadSubscriptions();
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.response?.data?.error || 'Failed to save subscription',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this subscription?')) {
      try {
        await subscriptionService.delete(id);
        setAlert({ type: 'success', message: 'Subscription deleted successfully' });
        await loadSubscriptions();
      } catch (error) {
        setAlert({
          type: 'error',
          message: error.response?.data?.error || 'Failed to delete subscription',
        });
      }
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this subscription?')) {
      try {
        await subscriptionService.cancel(id);
        setAlert({ type: 'success', message: 'Subscription cancelled successfully' });
        await loadSubscriptions();
      } catch (error) {
        setAlert({
          type: 'error',
          message: error.response?.data?.error || 'Failed to cancel subscription',
        });
      }
    }
  };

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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loading size="lg" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Subscriptions</h1>
        <Button onClick={handleCreate}>
          <Plus size={20} className="mr-2" />
          Add Subscription
        </Button>
      </div>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          onClose={() => setAlert(null)}
          className="mb-4"
        />
      )}

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search subscriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="cancelled">Cancelled</option>
            <option value="expired">Expired</option>
          </select>

          {(filterCategory || filterStatus || searchTerm) && (
            <Button
              variant="outline"
              onClick={() => {
                setFilterCategory('');
                setFilterStatus('');
                setSearchTerm('');
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>
      </div>

      <SubscriptionList
        subscriptions={filteredSubscriptions}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCancel={handleCancel}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSubscription(null);
        }}
        title={editingSubscription ? 'Edit Subscription' : 'Add Subscription'}
      >
        <SubscriptionForm
          subscription={editingSubscription}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingSubscription(null);
          }}
          loading={submitting}
        />
      </Modal>
    </div>
  );
};

export default Subscriptions;

