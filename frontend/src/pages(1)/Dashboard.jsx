import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscriptionService } from '../services/subscriptionService';
import { formatCurrency, formatDate, getDaysUntil } from '../utils/format';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';
import { Calendar, DollarSign, Package, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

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
    if (user?._id) {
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

        // Calculate stats
        const activeSubs = subs.filter((sub) => sub.status === 'active');
        const monthlyTotal = activeSubs.reduce((sum, sub) => {
          const multiplier = {
            daily: 30,
            weekly: 4.33,
            monthly: 1,
            yearly: 0.083,
          };
          return sum + sub.price * (multiplier[sub.frequency] || 1);
        }, 0);

        const today = new Date();
        const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
        const upcoming = activeSubs.filter((sub) => {
          const renewalDate = new Date(sub.renewalDate);
          return renewalDate >= today && renewalDate <= nextWeek;
        });

        setStats({
          total: activeSubs.length,
          monthlySpending: monthlyTotal,
          upcomingRenewals: upcoming.length,
        });
      }
    } catch (error) {
      console.error('Error loading subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loading size="lg" />
      </div>
    );
  }

  const upcomingSubscriptions = subscriptions
    .filter((sub) => sub.status === 'active')
    .sort((a, b) => new Date(a.renewalDate) - new Date(b.renewalDate))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome back, {user?.name}!
          </h1>
          <p className="mt-2 text-gray-600">Here's an overview of your subscriptions</p>
        </div>
        <Link to="/subscriptions/new">
          <Button>Add Subscription</Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Subscriptions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Monthly Spending</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(stats.monthlySpending)}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Upcoming Renewals</p>
              <p className="text-2xl font-bold text-gray-900">{stats.upcomingRenewals}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Upcoming Renewals */}
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Upcoming Renewals</h2>
          <Link to="/subscriptions" className="text-sm text-primary hover:text-primary-dark">
            View all
          </Link>
        </div>
        {upcomingSubscriptions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No upcoming renewals in the next 7 days</p>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingSubscriptions.map((sub) => {
              const daysUntil = getDaysUntil(sub.renewalDate);
              return (
                <div
                  key={sub._id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">{sub.name}</h3>
                    <p className="text-sm text-gray-600">
                      Renews on {formatDate(sub.renewalDate)} • {formatCurrency(sub.price, sub.currency)}/{sub.frequency}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${daysUntil <= 3 ? 'text-red-600' : 'text-gray-900'}`}>
                      {daysUntil === 0 ? 'Today' : daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;

