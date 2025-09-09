export const campaignMetrics = {
  totalSpend: 2450.75,
  totalImpressions: 125430,
  totalClicks: 3240,
  totalConversions: 86,
  ctr: 2.58,
  cpc: 0.76,
  conversionRate: 2.65
};

export const chartData = [
  { date: '2024-01-01', spend: 120, impressions: 5400, clicks: 140 },
  { date: '2024-01-02', spend: 180, impressions: 6200, clicks: 160 },
  { date: '2024-01-03', spend: 150, impressions: 5800, clicks: 145 },
  { date: '2024-01-04', spend: 220, impressions: 7100, clicks: 185 },
  { date: '2024-01-05', spend: 190, impressions: 6500, clicks: 170 },
  { date: '2024-01-06', spend: 210, impressions: 6800, clicks: 175 },
  { date: '2024-01-07', spend: 165, impressions: 6000, clicks: 155 }
];

export const campaigns = [
  {
    id: 1,
    name: 'Local Coffee Shop Promotion',
    status: 'Active',
    budget: 500,
    spend: 324.50,
    impressions: 15420,
    clicks: 412,
    conversions: 18,
    ctr: 2.67,
    template: 'Local Business Promotion',
    dateCreated: '2024-01-15',
    location: 'Downtown Seattle'
  },
  {
    id: 2,
    name: 'Holiday Sale Campaign',
    status: 'Paused',
    budget: 800,
    spend: 156.25,
    impressions: 8200,
    clicks: 190,
    conversions: 12,
    ctr: 2.32,
    template: 'Seasonal Offer',
    dateCreated: '2024-01-10',
    location: 'Seattle Metro Area'
  },
  {
    id: 3,
    name: 'New Menu Launch',
    status: 'Active',
    budget: 300,
    spend: 198.75,
    impressions: 12500,
    clicks: 285,
    conversions: 8,
    ctr: 2.28,
    template: 'Product Launch',
    dateCreated: '2024-01-12',
    location: 'Capitol Hill, Seattle'
  },
  {
    id: 4,
    name: 'Gym Membership Drive',
    status: 'Active',
    budget: 600,
    spend: 445.80,
    impressions: 22800,
    clicks: 520,
    conversions: 15,
    ctr: 2.28,
    template: 'Service Provider Ads',
    dateCreated: '2024-01-08',
    location: 'Bellevue, WA'
  },
  {
    id: 5,
    name: 'Summer Collection Sale',
    status: 'Draft',
    budget: 1000,
    spend: 0,
    impressions: 0,
    clicks: 0,
    conversions: 0,
    ctr: 0,
    template: 'E-commerce Product Ads',
    dateCreated: '2024-01-18',
    location: 'Pacific Northwest'
  }
];

export const creativeTemplates = {
  'Local Business Promotion': {
    name: 'Local Business Promotion',
    description: 'Perfect for restaurants, cafes, salons, and local services',
    examples: [
      {
        headline: 'Best Coffee in Downtown Seattle',
        description: 'Fresh roasted daily. Come try our signature blends!',
        cta: 'Visit Us Today'
      },
      {
        headline: 'Your Neighborhood Hair Salon',
        description: 'Expert stylists, premium products, great prices.',
        cta: 'Book Appointment'
      }
    ]
  },
  'Discount Campaign': {
    name: 'Discount Campaign',
    description: 'Drive sales with special offers and limited-time deals',
    examples: [
      {
        headline: '30% Off All Menu Items',
        description: 'Limited time offer. Valid through this weekend only!',
        cta: 'Order Now'
      },
      {
        headline: 'Flash Sale - 50% Off',
        description: 'Our biggest sale of the year. Hurry, while supplies last!',
        cta: 'Shop Now'
      }
    ]
  },
  'Seasonal Offer': {
    name: 'Seasonal Offer',
    description: 'Capitalize on holidays and seasonal trends',
    examples: [
      {
        headline: 'Holiday Catering Specials',
        description: 'Make your holiday party memorable with our catering.',
        cta: 'Get Quote'
      },
      {
        headline: 'Spring Cleaning Services',
        description: 'Professional cleaning for the new season.',
        cta: 'Schedule Service'
      }
    ]
  },
  'Service Provider Ads': {
    name: 'Service Provider Ads',
    description: 'For contractors, consultants, and service businesses',
    examples: [
      {
        headline: 'Professional Plumbing Services',
        description: 'Fast, reliable, and affordable. Available 24/7.',
        cta: 'Call Now'
      },
      {
        headline: 'Expert Tax Preparation',
        description: 'Maximize your refund with our certified professionals.',
        cta: 'Schedule Consultation'
      }
    ]
  },
  'E-commerce Product Ads': {
    name: 'E-commerce Product Ads',
    description: 'Showcase products and drive online sales',
    examples: [
      {
        headline: 'Premium Organic Skincare',
        description: 'Natural ingredients, proven results. Free shipping!',
        cta: 'Shop Collection'
      },
      {
        headline: 'Handcrafted Artisan Jewelry',
        description: 'Unique pieces made with love. Perfect for gifts.',
        cta: 'Browse Catalog'
      }
    ]
  }
};

export const chatbotResponses = {
  greetings: [
    "Hi there! I'm your campaign assistant. I'm here to help you create amazing ads that drive results for your business. What type of business are you promoting?",
    "Welcome! Let's create a campaign that brings customers through your door. Tell me about your business first."
  ],
  businessTypes: {
    restaurant: "Great! For restaurants, I recommend our 'Local Business Promotion' template. It's perfect for showcasing your cuisine and atmosphere. Would you like to see some examples?",
    retail: "Perfect! For retail businesses, our 'E-commerce Product Ads' or 'Discount Campaign' templates work wonderfully. Which sounds more appealing?",
    service: "Excellent! Service businesses do great with our 'Service Provider Ads' template. It focuses on trust and reliability. Shall we explore this option?",
    gym: "Awesome! Fitness businesses see great results with our 'Local Business Promotion' template, especially when highlighting community and results. Ready to dive in?"
  },
  templateSuggestions: [
    "Based on what you've told me, I'd recommend starting with the 'Local Business Promotion' template. It's designed specifically for businesses like yours that serve their local community.",
    "For your business type, the 'Discount Campaign' template could be very effective. People love a good deal, and it's great for driving immediate action.",
    "The 'Seasonal Offer' template might be perfect timing for your business. Are you planning any special promotions for upcoming holidays or seasons?"
  ],
  helpfulTips: [
    "Pro tip: Include your location in the ad to attract nearby customers who are most likely to visit.",
    "Remember: The best ads tell a story about how your business solves a problem or fulfills a need.",
    "Success tip: Use action words in your call-to-action button like 'Visit Today', 'Call Now', or 'Book Appointment'."
  ],
  nextSteps: [
    "Great choice! Now let's customize this template for your business. I'll help you craft the perfect headline and description.",
    "Perfect! Let's make this template work for your specific business. We'll start with a compelling headline that grabs attention.",
    "Excellent selection! Now I'll guide you through personalizing this template to match your brand and goals."
  ]
};