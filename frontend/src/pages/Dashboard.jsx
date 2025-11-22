import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscriptionService } from '../services/subscriptionService';
import { Link } from 'react-router-dom';
import dayjs from 'dayjs';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Loading from '../components/common/Loading';
import { Plus, Calendar, DollarSign, TrendingUp } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    monthlySpending: 0,
    upcomingRenewals: 0,
  });

  useEffect(() => {
    if (user) {
      loadSubscriptions();
    }
  }, [user]);

  const loadSubscriptions = async () => {
    try {
      setLoading(true);
      const response = await subscriptionService.getAll(user._id);
      if (response.success) {
        const subs = response.data || [];
        setSubscriptions(subs);
        calculateStats(subs);
      }
    } catch (error) {
      console.error('Error loading subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (subs) => {
    const activeSubs = subs.filter((s) => s.status === 'active');
    const total = activeSubs.length;

    let monthlySpending = 0;
    activeSubs.forEach((sub) => {
      if (sub.frequency === 'monthly') {
        monthlySpending += sub.price;
      } else if (sub.frequency === 'yearly') {
        monthlySpending += sub.price / 12;
      } else if (sub.frequency === 'weekly') {
        monthlySpending += sub.price * 4;
      } else if (sub.frequency === 'daily') {
        monthlySpending += sub.price * 30;
      }
    });

    const today = dayjs();
    const nextWeek = today.add(7, 'day');
    const upcomingRenewals = activeSubs.filter((sub) => {
      const renewalDate = dayjs(sub.renewalDate);
      return renewalDate.isAfter(today) && renewalDate.isBefore(nextWeek);
    }).length;

    setStats({ total, monthlySpending, upcomingRenewals });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loading size="lg" />
      </div>
    );
  }

  const upcomingSubscriptions = subscriptions
    .filter((s) => s.status === 'active')
    .sort((a, b) => dayjs(a.renewalDate).diff(dayjs(b.renewalDate)))
    .slice(0, 5);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-1">Here's an overview of your subscriptions</p>
        </div>
        <Link to="/subscriptions/new">
          <Button>
            <Plus size={20} className="mr-2" />
            Add Subscription
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Subscriptions</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg">
              <TrendingUp className="text-primary" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Monthly Spending</p>
              <p className="text-3xl font-bold text-gray-900">
                ${stats.monthlySpending.toFixed(2)}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="text-green-600" size={24} />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Upcoming Renewals</p>
              <p className="text-3xl font-bold text-gray-900">{stats.upcomingRenewals}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Calendar className="text-yellow-600" size={24} />
            </div>
          </div>
        </Card>
      </div>

      {/* Upcoming Renewals */}
      {upcomingSubscriptions.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Upcoming Renewals</h2>
            <Link to="/subscriptions" className="text-primary hover:underline text-sm">
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingSubscriptions.map((sub) => {
              const daysUntil = dayjs(sub.renewalDate).diff(dayjs(), 'day');
              return (
                <div
                  key={sub._id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-gray-900">{sub.name}</p>
                    <p className="text-sm text-gray-600">
                      {sub.currency} {sub.price.toFixed(2)} • {sub.frequency}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {dayjs(sub.renewalDate).format('MMM D, YYYY')}
                    </p>
                    <p className="text-xs text-gray-500">
                      {daysUntil === 0
                        ? 'Today'
                        : daysUntil === 1
                        ? 'Tomorrow'
                        : `${daysUntil} days`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {upcomingSubscriptions.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No upcoming renewals</p>
            <Link to="/subscriptions/new">
              <Button>Add Your First Subscription</Button>
            </Link>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;

