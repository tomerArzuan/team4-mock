import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { 
  Target, 
  Play, 
  Pause, 
  Edit, 
  Trash2, 
  Filter, 
  Search,
  ChevronDown,
  MoreHorizontal
} from 'lucide-react';
import { campaigns } from '../data/mockData';

const Campaigns = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const statusOptions = ['All', 'Active', 'Paused', 'Draft'];

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.template.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || campaign.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sortedCampaigns = [...filteredCampaigns].sort((a, b) => {
    switch (sortBy) {
      case 'spend':
        return b.spend - a.spend;
      case 'impressions':
        return b.impressions - a.impressions;
      case 'ctr':
        return b.ctr - a.ctr;
      case 'date':
        return new Date(b.dateCreated) - new Date(a.dateCreated);
      default:
        return a.name.localeCompare(b.name);
    }
  });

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
    return `px-3 py-1 text-xs font-medium rounded-full ${colors[status]}`;
  };

  const handleStatusToggle = (campaignId, currentStatus) => {
    // Mock status toggle functionality
    console.log(`Toggling status for campaign ${campaignId} from ${currentStatus}`);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campaigns</h1>
          <p className="text-gray-600">Manage and monitor your advertising campaigns</p>
        </div>
        <NavLink to="/campaign/new">
          <Button>
            <Target className="h-4 w-4 mr-2" />
            Create Campaign
          </Button>
        </NavLink>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search campaigns..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {statusOptions.map(status => (
                  <option key={status} value={status}>{status} Status</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>

            {/* Sort */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-md px-4 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="name">Sort by Name</option>
                <option value="spend">Sort by Spend</option>
                <option value="impressions">Sort by Impressions</option>
                <option value="ctr">Sort by CTR</option>
                <option value="date">Sort by Date</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Campaigns Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Campaigns ({sortedCampaigns.length})</CardTitle>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Campaign</th>
                  <th className="text-left py-4 px-6 font-medium text-gray-600">Status</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-600">Budget</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-600">Spend</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-600">Impressions</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-600">Clicks</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-600">CTR</th>
                  <th className="text-right py-4 px-6 font-medium text-gray-600">Conversions</th>
                  <th className="text-center py-4 px-6 font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedCampaigns.map((campaign) => (
                  <tr key={campaign.id} className="border-b hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">{campaign.name}</div>
                        <div className="text-sm text-gray-600">{campaign.template}</div>
                        <div className="text-xs text-gray-500 mt-1">{campaign.location}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(campaign.status)}
                        <span className={getStatusBadge(campaign.status)}>
                          {campaign.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right font-medium">
                      ${campaign.budget.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right font-medium">
                      ${campaign.spend.toFixed(2)}
                      <div className="text-xs text-gray-500">
                        {((campaign.spend / campaign.budget) * 100).toFixed(1)}% of budget
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      {campaign.impressions.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right">
                      {campaign.clicks.toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-right">
                      {campaign.ctr.toFixed(2)}%
                    </td>
                    <td className="py-4 px-6 text-right">
                      {campaign.conversions}
                      <div className="text-xs text-gray-500">
                        {campaign.clicks > 0 ? ((campaign.conversions / campaign.clicks) * 100).toFixed(1) : 0}% rate
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleStatusToggle(campaign.id, campaign.status)}
                          className={campaign.status === 'Active' ? 'text-yellow-600 hover:text-yellow-700' : 'text-green-600 hover:text-green-700'}
                        >
                          {campaign.status === 'Active' ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </Button>
                        <Button variant="outline" size="sm" className="text-gray-400 hover:text-gray-600">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {sortedCampaigns.length === 0 && (
            <div className="text-center py-12">
              <Target className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-medium text-gray-900">No campaigns found</h3>
              <p className="mt-2 text-gray-600">
                {searchTerm || statusFilter !== 'All' 
                  ? 'Try adjusting your search or filter criteria.' 
                  : 'Get started by creating your first campaign.'
                }
              </p>
              <div className="mt-6">
                <NavLink to="/campaign/new">
                  <Button>
                    <Target className="h-4 w-4 mr-2" />
                    Create Your First Campaign
                  </Button>
                </NavLink>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Campaigns;