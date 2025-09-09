import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BarChart3, TrendingUp, Download, Calendar } from 'lucide-react';

const Reports = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600">Analyze your campaign performance and ROI</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Coming Soon */}
      <Card>
        <CardContent className="py-16">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced Reports Coming Soon</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              We're building comprehensive reporting features including ROI analysis, 
              audience insights, and performance comparisons across campaigns.
            </p>
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <TrendingUp className="h-4 w-4 mr-1" />
                ROI Analytics
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-1" />
                Custom Date Ranges
              </div>
              <div className="flex items-center">
                <BarChart3 className="h-4 w-4 mr-1" />
                Advanced Charts
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;