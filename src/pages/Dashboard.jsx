import React from 'react';
import { NavLink } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, Eye, MousePointer, TrendingUp, Target, Play, Pause } from 'lucide-react';
import { campaignMetrics, chartData, campaigns } from '../data/mockData';

const Dashboard = () => {
  const kpiCards = [
    {
      title: 'Total Spend',
      value: `$${campaignMetrics.totalSpend.toLocaleString()}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Impressions',
      value: campaignMetrics.totalImpressions.toLocaleString(),
      change: '+18.2%',
      icon: Eye,
      color: 'text-blue-600'
    },
    {
      title: 'Clicks',
      value: campaignMetrics.totalClicks.toLocaleString(),
      change: '+8.7%',
      icon: MousePointer,
      color: 'text-purple-600'
    },
    {
      title: 'Conversions',
      value: campaignMetrics.totalConversions,
      change: '+15.3%',
      icon: TrendingUp,
      color: 'text-orange-600'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Active':
        return <Play className="h-4 w-4 text-green-600" />;
      case 'Paused':
        return <Pause className="h-4 w-4 text-yellow-600" />;
      default:
        return <Target className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Active: 'bg-green-100 text-green-800',
      Paused: 'bg-yellow-100 text-yellow-800',
      Draft: 'bg-gray-100 text-gray-800'
    };
    return `px-2 py-1 text-xs font-medium rounded-full ${colors[status]}`;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Overview of your advertising performance</p>
        </div>
        <NavLink to="/campaign/new">
          <Button>
            <Target className="h-4 w-4 mr-2" />
            Create Campaign
          </Button>
        </NavLink>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {card.title}
              </CardTitle>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{card.value}</div>
              <p className="text-xs text-gray-600 mt-1">
                <span className={card.color}>{card.change}</span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <p className="text-sm text-gray-600">Spend and impressions over the last 7 days</p>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis yAxisId="spend" orientation="left" />
                  <YAxis yAxisId="impressions" orientation="right" />
                  <Tooltip 
                    labelFormatter={(value) => new Date(value).toLocaleDateString()}
                    formatter={(value, name) => [
                      name === 'spend' ? `$${value}` : value.toLocaleString(),
                      name === 'spend' ? 'Spend' : 'Impressions'
                    ]}
                  />
                  <Line 
                    yAxisId="spend"
                    type="monotone" 
                    dataKey="spend" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                  <Line 
                    yAxisId="impressions"
                    type="monotone" 
                    dataKey="impressions" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Campaigns */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Campaigns</CardTitle>
            <p className="text-sm text-gray-600">Your latest advertising campaigns</p>
          </div>
          <Button variant="outline" size="sm">
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 font-medium text-gray-600">Campaign</th>
                  <th className="text-left py-3 font-medium text-gray-600">Status</th>
                  <th className="text-right py-3 font-medium text-gray-600">Spend</th>
                  <th className="text-right py-3 font-medium text-gray-600">Impressions</th>
                  <th className="text-right py-3 font-medium text-gray-600">CTR</th>
                  <th className="text-right py-3 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.slice(0, 5).map((campaign) => (
                  <tr key={campaign.id} className="border-b hover:bg-gray-50">
                    <td className="py-4">
                      <div>
                        <div className="font-medium text-gray-900">{campaign.name}</div>
                        <div className="text-sm text-gray-600">{campaign.template}</div>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(campaign.status)}
                        <span className={getStatusBadge(campaign.status)}>
                          {campaign.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 text-right font-medium">
                      ${campaign.spend.toFixed(2)}
                    </td>
                    <td className="py-4 text-right">
                      {campaign.impressions.toLocaleString()}
                    </td>
                    <td className="py-4 text-right">
                      {campaign.ctr.toFixed(2)}%
                    </td>
                    <td className="py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <Button variant="outline" size="sm">
                          Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className={campaign.status === 'Active' ? 'text-yellow-600' : 'text-green-600'}
                        >
                          {campaign.status === 'Active' ? 'Pause' : 'Resume'}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;