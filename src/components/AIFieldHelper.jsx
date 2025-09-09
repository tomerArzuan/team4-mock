import React, { useState } from 'react';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { Bot, X, Sparkles, Send } from 'lucide-react';
import { Input } from './ui/Input';

const AIFieldHelper = ({ fieldName, fieldType, onSuggestion, currentValue, businessContext = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [userPrompt, setUserPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isThinking, setIsThinking] = useState(false);

  // Field-specific AI assistance prompts and responses
  const fieldPrompts = {
    campaignName: {
      defaultPrompt: "Help me create a compelling campaign name",
      suggestions: [
        "Create a catchy name",
        "Make it seasonal",
        "Include my business type",
        "Make it promotional"
      ],
      responses: {
        "Create a catchy name": [
          "Here are some catchy campaign name ideas:\n• 'Grand Opening Special'\n• 'Customer Love Campaign'\n• 'Local Heroes Unite'\n• 'Community Choice Awards'",
          "Try these attention-grabbing names:\n• 'Discover Something Amazing'\n• 'Your New Favorite Spot'\n• 'Exclusive VIP Experience'\n• 'Limited Time Magic'"
        ],
        "Make it seasonal": [
          "Perfect seasonal campaign names:\n• 'Spring Into Savings'\n• 'Summer Vibes Campaign'\n• 'Back to School Special'\n• 'Holiday Magic 2024'",
          "Seasonal ideas for your campaign:\n• 'Fresh Start February'\n• 'March Madness Deals'\n• 'April Showers Specials'\n• 'May Day Celebration'"
        ],
        "Include my business type": businessContext.businessType ? [
          `For a ${businessContext.businessType} business, try:\n• '${businessContext.businessType} Excellence Campaign'\n• 'Best ${businessContext.businessType} in Town'\n• 'Premium ${businessContext.businessType} Experience'\n• '${businessContext.businessType} Appreciation Week'`
        ] : [
          "Tell me your business type first, and I'll create targeted name suggestions!"
        ]
      }
    },
    dailyBudget: {
      defaultPrompt: "Help me set an optimal daily budget",
      suggestions: [
        "What's a good starting budget?",
        "Budget for local business",
        "Maximize ROI budget",
        "Conservative approach"
      ],
      responses: {
        "What's a good starting budget?": [
          "For most small businesses, I recommend:\n• $25-50/day for local reach\n• $50-100/day for city-wide\n• $10-25/day to test initially\n\nStart small and scale up based on results!"
        ],
        "Budget for local business": [
          "Local business budget recommendations:\n• Coffee shop: $30-60/day\n• Restaurant: $50-100/day\n• Salon/Spa: $25-50/day\n• Retail store: $40-80/day\n\nAdjust based on your profit margins!"
        ],
        "Conservative approach": [
          "Conservative budget strategy:\n• Start with $15-25/day\n• Monitor for 1 week\n• Increase by 50% if profitable\n• Focus on high-converting times\n\nThis minimizes risk while testing effectiveness."
        ]
      }
    },
    location: {
      defaultPrompt: "Help me define my target location",
      suggestions: [
        "Local area targeting",
        "City-wide reach",
        "Competitor analysis",
        "Travel distance"
      ],
      responses: {
        "Local area targeting": [
          "Local targeting tips:\n• Target 3-5 miles from your location\n• Include nearby neighborhoods\n• Consider commuter routes\n• Add zip codes of regular customers"
        ],
        "City-wide reach": [
          "City-wide targeting strategy:\n• Start with your metro area\n• Include suburbs if you deliver\n• Exclude areas too far to serve\n• Consider traffic patterns"
        ]
      }
    },
    businessType: {
      defaultPrompt: "Help me choose the right business type",
      suggestions: [
        "What's my category?",
        "Multiple business types",
        "Not sure which fits",
        "Industry best practices"
      ],
      responses: {
        "What's my category?": [
          "Business category guide:\n• Restaurant/Cafe: Food & beverage service\n• Retail: Physical/online product sales\n• Service Provider: Professional services\n• Fitness/Wellness: Health & wellness\n• Healthcare: Medical services\n• Beauty/Salon: Personal care services"
        ],
        "Multiple business types": [
          "If you fit multiple categories:\n• Choose your PRIMARY service\n• Consider your main revenue source\n• Think about your target customers\n• You can always run separate campaigns later"
        ],
        "Industry best practices": [
          "Each business type has unique advantages:\n• Restaurants: Focus on local targeting\n• Retail: Product showcase works well\n• Services: Trust & expertise messaging\n• Pick the one that matches your main offering"
        ]
      }
    },
    adHeadline: {
      defaultPrompt: "Help me write a compelling headline",
      suggestions: [
        "Create urgency",
        "Highlight benefits",
        "Use power words",
        "Local appeal"
      ],
      responses: {
        "Create urgency": [
          "Urgency-driven headlines:\n• 'Limited Time: 50% Off Today Only'\n• 'Last 3 Days - Don't Miss Out'\n• 'While Supplies Last'\n• 'This Weekend Only - Special Pricing'"
        ],
        "Highlight benefits": [
          "Benefits-focused headlines:\n• 'Save Time & Money With Us'\n• 'Get Professional Results'\n• 'Transform Your [Problem] Today'\n• 'Experience the Difference'"
        ],
        "Use power words": [
          "Power word headlines:\n• 'Exclusive VIP Access'\n• 'Guaranteed Results'\n• 'Premium Quality Service'\n• 'Instant Transformation'"
        ]
      }
    },
    adDescription: {
      defaultPrompt: "Help me write compelling ad copy",
      suggestions: [
        "Focus on benefits",
        "Include call to action",
        "Social proof",
        "Address pain points"
      ],
      responses: {
        "Focus on benefits": [
          "Benefit-focused copy structure:\n1. Start with the main benefit\n2. Add supporting details\n3. End with next step\n\nExample: 'Get professional results in half the time. Our expert team delivers quality service with a 100% satisfaction guarantee.'"
        ],
        "Social proof": [
          "Add social proof like:\n• '500+ Happy Customers'\n• 'Rated #1 in [City]'\n• '5-Star Reviews'\n• 'Trusted Since [Year]'\n\nThis builds instant credibility!"
        ],
        "Address pain points": [
          "Address common pain points:\n• 'Tired of waiting for results?'\n• 'Skip the hassle, we handle everything'\n• 'No more expensive mistakes'\n• 'Finally, a solution that works'\n\nConnect with your audience's frustrations!"
        ]
      }
    },
    duration: {
      defaultPrompt: "Help me choose the right campaign duration",
      suggestions: [
        "Testing new campaigns",
        "Seasonal promotions",
        "Long-term brand building",
        "Event promotion"
      ],
      responses: {
        "Testing new campaigns": [
          "For new campaign testing:\n• Start with 7-14 days\n• Gather initial performance data\n• Optimize based on results\n• Then extend successful campaigns"
        ],
        "Seasonal promotions": [
          "Seasonal campaign duration:\n• Holiday sales: 2-4 weeks\n• Back-to-school: 3-6 weeks\n• Summer specials: 6-8 weeks\n• Plan for pre-season buildup"
        ],
        "Event promotion": [
          "Event promotion timing:\n• Start 2-4 weeks before event\n• Increase intensity closer to date\n• End 1-2 days before event\n• Consider follow-up campaigns"
        ]
      }
    },
    templateSelection: {
      defaultPrompt: "Help me choose the best template",
      suggestions: [
        "Best for my business type",
        "High-converting templates",
        "Template comparison",
        "Industry recommendations"
      ],
      responses: {
        "Best for my business type": [
          "Template recommendations by business:\n• Restaurants: Local Business Promotion\n• Retail: E-commerce Product Ads\n• Services: Service Provider Ads\n• Seasonal businesses: Seasonal Offer\n• Sales/promotions: Discount Campaign"
        ],
        "High-converting templates": [
          "Top-performing templates:\n• Local Business Promotion: Great for community appeal\n• Discount Campaign: Drives immediate action\n• Service Provider Ads: Builds trust & expertise\n\nChoose based on your primary goal!"
        ],
        "Template comparison": [
          "Template comparison:\n• Local Business: Community-focused, relationship building\n• Discount: Price-driven, urgency-focused\n• Seasonal: Time-sensitive, event-driven\n• Service Provider: Trust & expertise focused\n• E-commerce: Product showcase, feature-driven"
        ]
      }
    },
    audienceAge: {
      defaultPrompt: "Help me choose the right age targeting",
      suggestions: [
        "Best age for my business",
        "Broader vs narrow targeting",
        "Age group behaviors",
        "Budget considerations"
      ],
      responses: {
        "Best age for my business": [
          "Age targeting by business type:\n• Restaurants/Cafes: 25-54 (main dining/spending power)\n• Retail Fashion: 18-34 (trend-conscious)\n• Professional Services: 35-64 (established needs)\n• Fitness: 25-44 (health-conscious peak)"
        ],
        "Broader vs narrow targeting": [
          "Age targeting strategy:\n• Broader (25-54): More reach, lower competition\n• Narrow (25-34): Higher relevance, more expensive\n• Start broader, then narrow based on performance data"
        ],
        "Budget considerations": [
          "Age targeting & budget:\n• Younger audiences (18-34): Higher competition/cost\n• Middle-aged (35-54): Good balance of reach & cost\n• 55+: Lower cost but may have different preferences"
        ]
      }
    }
  };

  const handleAIRequest = async (prompt) => {
    setIsThinking(true);
    setUserPrompt('');

    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const fieldData = fieldPrompts[fieldName];
    let response = "I'd be happy to help with that! Let me think about the best approach for your specific situation.";

    if (fieldData && fieldData.responses[prompt]) {
      const responses = fieldData.responses[prompt];
      response = responses[Math.floor(Math.random() * responses.length)];
    } else if (userPrompt) {
      // Handle custom prompts
      response = `Based on your question about ${fieldName}, here are my recommendations:\n\n• Consider your target audience\n• Keep it clear and compelling\n• Test different approaches\n• Monitor performance and adjust\n\nWould you like more specific suggestions for this field?`;
    }

    setAiResponse(response);
    setIsThinking(false);
  };

  const handleCustomPrompt = () => {
    if (userPrompt.trim()) {
      handleAIRequest(userPrompt);
    }
  };

  const applySuggestion = (suggestion) => {
    onSuggestion(suggestion);
    setIsOpen(false);
    setAiResponse('');
  };

  const fieldData = fieldPrompts[fieldName] || {
    defaultPrompt: `Help me with ${fieldName}`,
    suggestions: ["Give me suggestions", "Best practices", "Examples"]
  };

  return (
    <div className="relative inline-block">
      {/* AI Help Button */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="h-6 w-6 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200"
        title={`Get AI help for ${fieldName}`}
      >
        <Bot className="h-3 w-3" />
      </Button>

      {/* AI Helper Popup */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/10 z-[9998]"
            onClick={() => setIsOpen(false)}
          />
          {/* Popup */}
          <div className="fixed top-16 left-1/2 transform -translate-x-1/2 z-[9999] max-w-[calc(100vw-2rem)]">
            <Card className="w-80 max-w-full shadow-xl border-blue-200">
            <CardContent className="p-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <Sparkles className="h-3 w-3 text-blue-600" />
                  </div>
                  <h4 className="font-medium text-gray-900">AI Assistant</h4>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="h-6 w-6"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>

              {/* Current Value Context */}
              {currentValue && (
                <div className="mb-3 p-2 bg-gray-50 rounded text-sm">
                  <span className="text-gray-600">Current: </span>
                  <span className="font-medium">{currentValue}</span>
                </div>
              )}

              {/* Quick Suggestions */}
              <div className="space-y-2 mb-3">
                <p className="text-sm text-gray-600">Quick help:</p>
                {fieldData.suggestions.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleAIRequest(suggestion)}
                    className="w-full justify-start text-xs h-8"
                    disabled={isThinking}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>

              {/* Custom Prompt */}
              <div className="space-y-2 mb-3">
                <div className="flex space-x-2">
                  <Input
                    placeholder={fieldData.defaultPrompt}
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleCustomPrompt()}
                    className="text-xs"
                    disabled={isThinking}
                  />
                  <Button
                    size="sm"
                    onClick={handleCustomPrompt}
                    disabled={isThinking || !userPrompt.trim()}
                  >
                    <Send className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {/* AI Response */}
              {isThinking && (
                <div className="flex items-center space-x-2 text-blue-600 text-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span>Thinking...</span>
                </div>
              )}

              {aiResponse && !isThinking && (
                <div className="space-y-3">
                  <div className="bg-blue-50 border border-blue-200 rounded p-3">
                    <div className="flex items-start space-x-2">
                      <Bot className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div className="text-sm text-gray-800 whitespace-pre-line">
                        {aiResponse}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setAiResponse('')}
                      className="text-xs"
                    >
                      Ask Another Question
                    </Button>
                    {aiResponse.includes('•') && (
                      <Button
                        size="sm"
                        onClick={() => {
                          // Extract the first suggestion as an example
                          const suggestions = aiResponse.match(/• '([^']+)'/g);
                          if (suggestions && suggestions[0]) {
                            const suggestion = suggestions[0].replace(/• '|'/g, '');
                            applySuggestion(suggestion);
                          }
                        }}
                        className="text-xs"
                      >
                        Use First Suggestion
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default AIFieldHelper;