import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { 
  ArrowLeft, 
  ArrowRight, 
  Target, 
  DollarSign, 
  MapPin, 
  Calendar, 
  Smartphone, 
  Monitor,
  Users,
  Sparkles,
  Edit
} from 'lucide-react';
import { creativeTemplates } from '../data/mockData';
import AIFieldHelper from '../components/AIFieldHelper';

const CampaignForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    campaignName: '',
    dailyBudget: '',
    duration: '30',
    location: '',
    businessType: '',
    selectedTemplate: '',
    adHeadline: '',
    adDescription: '',
    callToAction: 'Learn More',
    targetAudience: {
      ageRange: '25-54',
      interests: '',
      deviceTypes: ['mobile', 'desktop']
    }
  });

  const steps = [
    { id: 1, name: 'Campaign Basics', icon: Target },
    { id: 2, name: 'Choose Template', icon: Sparkles },
    { id: 3, name: 'Create Ad', icon: Edit },
    { id: 4, name: 'Audience & Launch', icon: Users }
  ];

  const businessTypes = [
    { value: 'restaurant', label: 'Restaurant/Cafe', description: 'Food & beverage establishments' },
    { value: 'retail', label: 'Retail Store', description: 'Physical or online retail business' },
    { value: 'service', label: 'Service Provider', description: 'Professional services, repairs, consulting' },
    { value: 'fitness', label: 'Fitness/Wellness', description: 'Gyms, yoga studios, spas' },
    { value: 'healthcare', label: 'Healthcare', description: 'Clinics, dental offices, medical services' },
    { value: 'beauty', label: 'Beauty/Salon', description: 'Hair salons, nail studios, beauty services' }
  ];

  const ctaOptions = [
    'Learn More', 'Shop Now', 'Call Now', 'Book Appointment', 'Get Quote', 
    'Visit Today', 'Order Online', 'Schedule Service', 'Sign Up', 'Download'
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    console.log('Campaign created:', formData);
    // Show success toast and redirect
    alert('Campaign created successfully! 🎉');
  };

  const handleAISuggestion = (field, suggestion) => {
    handleInputChange(field, suggestion);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Campaign Basics</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Campaign Name
                    </label>
                    <AIFieldHelper
                      fieldName="campaignName"
                      fieldType="text"
                      onSuggestion={(suggestion) => handleAISuggestion('campaignName', suggestion)}
                      currentValue={formData.campaignName}
                      businessContext={{ businessType: formData.businessType }}
                    />
                  </div>
                  <Input
                    placeholder="e.g., Spring Sale 2024"
                    value={formData.campaignName}
                    onChange={(e) => handleInputChange('campaignName', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Daily Budget
                      </label>
                      <AIFieldHelper
                        fieldName="dailyBudget"
                        fieldType="number"
                        onSuggestion={(suggestion) => handleAISuggestion('dailyBudget', suggestion.replace(/\D/g, ''))}
                        currentValue={formData.dailyBudget ? `$${formData.dailyBudget}/day` : ''}
                        businessContext={{ businessType: formData.businessType }}
                      />
                    </div>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="number"
                        placeholder="50"
                        value={formData.dailyBudget}
                        onChange={(e) => handleInputChange('dailyBudget', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Campaign Duration (days)
                      </label>
                      <AIFieldHelper
                        fieldName="duration"
                        fieldType="number"
                        onSuggestion={(suggestion) => handleAISuggestion('duration', suggestion.replace(/\D/g, ''))}
                        currentValue={formData.duration ? `${formData.duration} days` : ''}
                      />
                    </div>
                    <Input
                      type="number"
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Target Location
                    </label>
                    <AIFieldHelper
                      fieldName="location"
                      fieldType="text"
                      onSuggestion={(suggestion) => handleAISuggestion('location', suggestion)}
                      currentValue={formData.location}
                      businessContext={{ businessType: formData.businessType }}
                    />
                  </div>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="e.g., Seattle, WA or 10 miles from your business"
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Business Type
                    </label>
                    <AIFieldHelper
                      fieldName="businessType"
                      fieldType="selection"
                      onSuggestion={(suggestion) => {
                        // Extract business type from suggestion if it contains one
                        const businessType = businessTypes.find(bt => 
                          suggestion.toLowerCase().includes(bt.label.toLowerCase())
                        );
                        if (businessType) {
                          handleAISuggestion('businessType', businessType.value);
                        }
                      }}
                      currentValue={formData.businessType ? 
                        businessTypes.find(bt => bt.value === formData.businessType)?.label : ''}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {businessTypes.map((type) => (
                      <div
                        key={type.value}
                        onClick={() => handleInputChange('businessType', type.value)}
                        className={`cursor-pointer rounded-lg border-2 p-4 transition-colors ${
                          formData.businessType === type.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="font-medium text-gray-900">{type.label}</div>
                        <div className="text-sm text-gray-600">{type.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        const availableTemplates = Object.values(creativeTemplates);
        return (
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">Choose Your Template</h3>
                <AIFieldHelper
                  fieldName="templateSelection"
                  fieldType="selection"
                  onSuggestion={(suggestion) => {
                    const templateNames = Object.keys(creativeTemplates);
                    const matchedTemplate = templateNames.find(name => 
                      suggestion.toLowerCase().includes(name.toLowerCase())
                    );
                    if (matchedTemplate) {
                      handleAISuggestion('selectedTemplate', matchedTemplate);
                    }
                  }}
                  currentValue={formData.selectedTemplate}
                  businessContext={{ businessType: formData.businessType }}
                />
              </div>
              <p className="text-gray-600 mb-6">
                Select a template that best fits your campaign goals. Each template is optimized for specific business types.
              </p>
              
              <div className="grid grid-cols-1 gap-4">
                {availableTemplates.map((template) => (
                  <div
                    key={template.name}
                    onClick={() => handleInputChange('selectedTemplate', template.name)}
                    className={`cursor-pointer rounded-lg border-2 p-6 transition-colors ${
                      formData.selectedTemplate === template.name
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold text-gray-900">{template.name}</h4>
                      {formData.selectedTemplate === template.name && (
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </div>
                    <p className="text-gray-600 mb-4">{template.description}</p>
                    
                    <div className="space-y-3">
                      <div className="text-sm font-medium text-gray-700">Example ads:</div>
                      {template.examples.slice(0, 2).map((example, idx) => (
                        <div key={idx} className="bg-white rounded-md p-3 border">
                          <div className="font-medium text-sm">{example.headline}</div>
                          <div className="text-xs text-gray-600 mt-1">{example.description}</div>
                          <Button size="sm" variant="outline" className="mt-2 text-xs">
                            {example.cta}
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        const selectedTemplate = creativeTemplates[formData.selectedTemplate];
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Create Your Ad</h3>
              <p className="text-gray-600 mb-6">
                Customize your ad copy using the {formData.selectedTemplate} template.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Form */}
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Headline (60 characters max)
                      </label>
                      <AIFieldHelper
                        fieldName="adHeadline"
                        fieldType="text"
                        onSuggestion={(suggestion) => handleAISuggestion('adHeadline', suggestion)}
                        currentValue={formData.adHeadline}
                        businessContext={{ 
                          businessType: formData.businessType,
                          template: formData.selectedTemplate 
                        }}
                      />
                    </div>
                    <Input
                      placeholder={selectedTemplate?.examples[0]?.headline || "Enter your headline"}
                      value={formData.adHeadline}
                      onChange={(e) => handleInputChange('adHeadline', e.target.value)}
                      maxLength={60}
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {formData.adHeadline.length}/60 characters
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Description (150 characters max)
                      </label>
                      <AIFieldHelper
                        fieldName="adDescription"
                        fieldType="text"
                        onSuggestion={(suggestion) => handleAISuggestion('adDescription', suggestion)}
                        currentValue={formData.adDescription}
                        businessContext={{ 
                          businessType: formData.businessType,
                          template: formData.selectedTemplate 
                        }}
                      />
                    </div>
                    <textarea
                      rows={3}
                      placeholder={selectedTemplate?.examples[0]?.description || "Describe your offer"}
                      value={formData.adDescription}
                      onChange={(e) => handleInputChange('adDescription', e.target.value)}
                      maxLength={150}
                      className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    />
                    <div className="text-xs text-gray-500 mt-1">
                      {formData.adDescription.length}/150 characters
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Call to Action
                    </label>
                    <select
                      value={formData.callToAction}
                      onChange={(e) => handleInputChange('callToAction', e.target.value)}
                      className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    >
                      {ctaOptions.map(cta => (
                        <option key={cta} value={cta}>{cta}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Preview */}
                <div>
                  <h4 className="font-medium text-gray-900 mb-4">Ad Preview</h4>
                  <div className="border rounded-lg p-4 bg-white shadow-sm">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                          <Target className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <div className="text-sm font-medium">Your Business</div>
                          <div className="text-xs text-gray-500">Sponsored</div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-100 h-32 rounded flex items-center justify-center">
                        <div className="text-gray-400 text-sm">Ad Image Placeholder</div>
                      </div>

                      <div>
                        <h5 className="font-semibold text-gray-900">
                          {formData.adHeadline || 'Your headline will appear here'}
                        </h5>
                        <p className="text-sm text-gray-600 mt-1">
                          {formData.adDescription || 'Your description will appear here'}
                        </p>
                      </div>

                      <Button className="w-full">
                        {formData.callToAction}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Final Settings & Launch</h3>
              <p className="text-gray-600 mb-6">
                Review your campaign settings and launch when ready.
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Settings */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Target Audience</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Age Range
                          </label>
                          <AIFieldHelper
                            fieldName="audienceAge"
                            fieldType="selection"
                            onSuggestion={(suggestion) => {
                              // Extract age range from suggestion
                              const ageRanges = ['18-24', '25-34', '25-54', '35-64', '55+'];
                              const suggestedAge = ageRanges.find(age => suggestion.includes(age));
                              if (suggestedAge) {
                                handleInputChange('targetAudience', {
                                  ...formData.targetAudience,
                                  ageRange: suggestedAge
                                });
                              }
                            }}
                            currentValue={formData.targetAudience.ageRange}
                            businessContext={{ businessType: formData.businessType }}
                          />
                        </div>
                        <select
                          value={formData.targetAudience.ageRange}
                          onChange={(e) => handleInputChange('targetAudience', {
                            ...formData.targetAudience,
                            ageRange: e.target.value
                          })}
                          className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm"
                        >
                          <option value="18-24">18-24</option>
                          <option value="25-34">25-34</option>
                          <option value="25-54">25-54</option>
                          <option value="35-64">35-64</option>
                          <option value="55+">55+</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Device Types
                        </label>
                        <div className="space-y-2">
                          <label className="flex items-center">
                            <input type="checkbox" checked className="mr-2" />
                            <Smartphone className="h-4 w-4 mr-2" />
                            Mobile devices
                          </label>
                          <label className="flex items-center">
                            <input type="checkbox" checked className="mr-2" />
                            <Monitor className="h-4 w-4 mr-2" />
                            Desktop computers
                          </label>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Campaign Summary */}
                <div>
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Campaign Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Campaign Name:</span>
                        <span className="font-medium">{formData.campaignName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Daily Budget:</span>
                        <span className="font-medium">${formData.dailyBudget}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Duration:</span>
                        <span className="font-medium">{formData.duration} days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Total Budget:</span>
                        <span className="font-medium text-blue-600">
                          ${(parseFloat(formData.dailyBudget || 0) * parseInt(formData.duration || 0)).toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Template:</span>
                        <span className="font-medium">{formData.selectedTemplate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Location:</span>
                        <span className="font-medium">{formData.location}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <NavLink to="/campaigns">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Campaigns
          </Button>
        </NavLink>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create Campaign</h1>
          <p className="text-gray-600">Launch your advertising campaign in just a few steps</p>
        </div>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                      currentStep >= step.id
                        ? 'border-blue-500 bg-blue-500 text-white'
                        : 'border-gray-300 text-gray-400'
                    }`}
                  >
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div className="ml-3 hidden md:block">
                    <div
                      className={`text-sm font-medium ${
                        currentStep >= step.id ? 'text-blue-600' : 'text-gray-400'
                      }`}
                    >
                      {step.name}
                    </div>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 ${
                      currentStep > step.id ? 'bg-blue-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step Content */}
      <Card>
        <CardContent className="py-8">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentStep === 1}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {currentStep < 4 ? (
          <Button onClick={handleNext}>
            Next
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        ) : (
          <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
            Launch Campaign
            <Target className="h-4 w-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default CampaignForm;