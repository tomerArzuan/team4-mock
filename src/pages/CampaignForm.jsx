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
    generatedTemplates: [],
    selectedGeneratedTemplate: null,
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
    // Validation for step 3: ensure user has selected a generated template
    if (currentStep === 3 && !formData.selectedGeneratedTemplate) {
      alert('Please generate AI templates and select one before proceeding.');
      return;
    }
    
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

  const generateAITemplates = () => {
    // Simulate AI template generation based on user input
    const { adHeadline, adDescription, callToAction, businessType } = formData;
    
    if (!adHeadline || !adDescription) {
      return;
    }

    // Get business-specific images and styling
    const getBusinessImages = (businessType) => {
      const imageMap = {
        restaurant: [
          'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop'
        ],
        retail: [
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=300&fit=crop'
        ],
        fitness: [
          'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1583500178690-5ea6aed3a0cd?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=400&h=300&fit=crop'
        ],
        beauty: [
          'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1581391528803-54be77ce23e3?w=400&h=300&fit=crop'
        ],
        service: [
          'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1618477247222-acbdb0e159b3?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1585076641399-5c06d1b3365f?w=400&h=300&fit=crop'
        ],
        healthcare: [
          'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=300&fit=crop',
          'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=400&h=300&fit=crop'
        ]
      };
      return imageMap[businessType] || imageMap.service;
    };

    const businessImages = getBusinessImages(businessType);

    // Simulate AI processing delay
    const templates = [
      {
        id: 1,
        headline: `${adHeadline} - Special Offer!`,
        description: `${adDescription} Don't miss out on this limited-time deal.`,
        cta: callToAction,
        variant: "promotional",
        image: businessImages[0],
        backgroundColor: "bg-red-50",
        accentColor: "text-red-600",
        borderColor: "border-red-200"
      },
      {
        id: 2,
        headline: `Why Choose Us? ${adHeadline}`,
        description: `Experience the difference with our service. ${adDescription}`,
        cta: callToAction,
        variant: "trust-building",
        image: businessImages[1],
        backgroundColor: "bg-blue-50",
        accentColor: "text-blue-600",
        borderColor: "border-blue-200"
      },
      {
        id: 3,
        headline: `${adHeadline} - Available Now`,
        description: `Get started today! ${adDescription} Perfect for ${businessType === 'restaurant' ? 'food lovers' : businessType === 'fitness' ? 'fitness enthusiasts' : 'customers like you'}.`,
        cta: callToAction,
        variant: "urgency",
        image: businessImages[2],
        backgroundColor: "bg-orange-50",
        accentColor: "text-orange-600",
        borderColor: "border-orange-200"
      },
      {
        id: 4,
        headline: `Transform Your Experience: ${adHeadline}`,
        description: `${adDescription} Join thousands of satisfied customers.`,
        cta: callToAction,
        variant: "transformation",
        image: businessImages[3],
        backgroundColor: "bg-purple-50",
        accentColor: "text-purple-600",
        borderColor: "border-purple-200"
      },
      {
        id: 5,
        headline: `${adHeadline} - Local Favorite`,
        description: `Trusted by your community. ${adDescription} Come see why everyone is talking about us!`,
        cta: callToAction,
        variant: "social-proof",
        image: businessImages[4],
        backgroundColor: "bg-green-50",
        accentColor: "text-green-600",
        borderColor: "border-green-200"
      }
    ];

    handleInputChange('generatedTemplates', templates);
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
        return (
          <div className="space-y-8">
            {/* Section 1: User Input */}
            <div>
              <h3 className="text-lg font-semibold mb-2">Create Your Ad - Step 1</h3>
              <p className="text-gray-600 mb-6">
                Enter your basic ad information. The AI will use this to generate 5 customized templates for you.
              </p>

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
                    placeholder="e.g., Fresh Organic Coffee Daily"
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
                    placeholder="e.g., Start your morning right with our premium blend coffee made from locally sourced beans"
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

                <div className="pt-4">
                  <Button 
                    onClick={generateAITemplates}
                    disabled={!formData.adHeadline || !formData.adDescription}
                    className="bg-purple-600 hover:bg-purple-700"
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate AI Templates
                  </Button>
                </div>
              </div>
            </div>

            {/* Section 2: AI Generated Templates */}
            {formData.generatedTemplates.length > 0 && (
              <div className="border-t pt-8">
                <h3 className="text-lg font-semibold mb-2">Create Your Ad - Step 2</h3>
                <p className="text-gray-600 mb-6">
                  Choose one of these AI-generated templates. Each offers a different marketing approach.
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {formData.generatedTemplates.map((template) => (
                    <div
                      key={template.id}
                      onClick={() => handleInputChange('selectedGeneratedTemplate', template.id)}
                      className={`cursor-pointer rounded-xl border-2 overflow-hidden transition-all duration-200 ${
                        formData.selectedGeneratedTemplate === template.id
                          ? 'border-blue-500 shadow-lg scale-[1.02]'
                          : `${template.borderColor} hover:shadow-md hover:scale-[1.01]`
                      }`}
                    >
                      {/* Template Image */}
                      <div className="relative h-48 overflow-hidden">
                        <img 
                          src={template.image} 
                          alt={template.variant}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          <span className={`text-xs px-3 py-1 rounded-full font-medium capitalize bg-white/90 backdrop-blur-sm ${template.accentColor}`}>
                            {template.variant.replace('-', ' ')}
                          </span>
                        </div>
                        {formData.selectedGeneratedTemplate === template.id && (
                          <div className="absolute top-3 right-3 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </div>

                      {/* Template Content */}
                      <div className={`p-4 ${template.backgroundColor}`}>
                        <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{template.headline}</h4>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{template.description}</p>
                        
                        <div className="flex justify-between items-center">
                          <Button size="sm" variant="outline" className={`${template.accentColor} border-current hover:bg-current hover:text-white`}>
                            {template.cta}
                          </Button>
                          <div className="text-xs text-gray-500">
                            {template.headline.length}/60 • {template.description.length}/150
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Selected Template Preview */}
                {formData.selectedGeneratedTemplate && (
                  <div className="mt-8 border-t pt-6">
                    <h4 className="font-medium text-gray-900 mb-4">Final Ad Preview</h4>
                    <p className="text-sm text-gray-600 mb-4">This is how your ad will appear to customers:</p>
                    
                    <div className="max-w-sm mx-auto">
                      {(() => {
                        const selectedTemplate = formData.generatedTemplates.find(t => t.id === formData.selectedGeneratedTemplate);
                        return (
                          <div className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                            {/* Ad Header */}
                            <div className="flex items-center space-x-3 p-4 bg-gray-50">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                <Target className="h-5 w-5 text-white" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900">
                                  {formData.businessType ? 
                                    formData.businessType.charAt(0).toUpperCase() + formData.businessType.slice(1) : 
                                    'Your Business'
                                  }
                                </div>
                                <div className="text-xs text-gray-500 flex items-center">
                                  <span>Sponsored</span>
                                  <span className="ml-2 w-1 h-1 bg-gray-300 rounded-full"></span>
                                  <span className="ml-2">{formData.location || 'Your Location'}</span>
                                </div>
                              </div>
                              <div className="text-gray-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                                </svg>
                              </div>
                            </div>
                            
                            {/* Ad Image */}
                            <div className="relative">
                              <img 
                                src={selectedTemplate?.image} 
                                alt="Ad visual"
                                className="w-full h-56 object-cover"
                              />
                              <div className="absolute top-3 right-3">
                                <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize bg-white/90 backdrop-blur-sm ${selectedTemplate?.accentColor}`}>
                                  {selectedTemplate?.variant.replace('-', ' ')}
                                </span>
                              </div>
                            </div>

                            {/* Ad Content */}
                            <div className="p-4">
                              <h5 className="font-bold text-gray-900 text-lg mb-2 leading-tight">
                                {selectedTemplate?.headline}
                              </h5>
                              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                {selectedTemplate?.description}
                              </p>
                              
                              <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center space-x-4 text-xs text-gray-500">
                                  <div className="flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                    <span>24</span>
                                  </div>
                                  <div className="flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                    </svg>
                                    <span>5</span>
                                  </div>
                                  <div className="flex items-center">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                                    </svg>
                                    <span>Share</span>
                                  </div>
                                </div>
                              </div>

                              <Button className={`w-full font-semibold ${selectedTemplate?.accentColor.replace('text-', 'bg-').replace('-600', '-500')} hover:${selectedTemplate?.accentColor.replace('text-', 'bg-').replace('-600', '-600')} text-white border-0`}>
                                {selectedTemplate?.cta}
                              </Button>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                )}
              </div>
            )}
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