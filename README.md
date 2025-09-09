# DSP Mockup - AdsPro

A professional Demand-Side Platform (DSP) mockup designed for small and medium businesses (SMBs) in the United States. This application provides an intuitive interface for creating and managing advertising campaigns with built-in AI assistance.

## 🚀 Features

### Core Functionality
- **Professional Dashboard** - KPI cards, performance charts, and campaign overview
- **Campaign Management** - Create, edit, pause/resume campaigns with advanced filtering
- **Template-Based Creation** - Pre-designed templates for different business types
- **AI Campaign Assistant** - Intelligent chatbot that guides users through campaign creation
- **Responsive Design** - Works seamlessly on desktop and tablet devices

### Business Templates
- **Local Business Promotion** - Perfect for restaurants, cafes, salons
- **Discount Campaigns** - Drive sales with special offers
- **Seasonal Offers** - Capitalize on holidays and trends
- **Service Provider Ads** - For contractors, consultants, and services
- **E-commerce Product Ads** - Showcase products and drive online sales

### AI Assistant Capabilities
- Business type detection and template recommendations
- Step-by-step campaign creation guidance
- Creative copy suggestions and optimization tips
- Interactive conversation flow with pre-scripted responses

## 🛠 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Custom shadcn/ui compatible components
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 📦 Installation & Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Local Development
```bash
# Clone the repository
git clone <repository-url>
cd dsp-mockup

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production
```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy with default settings (Vite is automatically detected)

### Netlify
1. Run `npm run build` to create the `dist` folder
2. Upload the `dist` folder to [Netlify](https://netlify.com)
3. Configure redirects by creating `dist/_redirects` file:
   ```
   /*    /index.html   200
   ```

### Manual Deployment
1. Run `npm run build`
2. Upload the `dist` folder contents to any static web hosting service
3. Ensure your hosting service supports client-side routing (SPA mode)

## 💡 Usage Guide

### For SMB Owners
1. **Start at Dashboard** - View your campaign performance overview
2. **Create Campaign** - Click "Create Campaign" to launch the wizard
3. **Choose Template** - Select from business-specific templates
4. **Use AI Assistant** - Chat with the assistant for guidance and suggestions
5. **Launch & Monitor** - Launch campaigns and track performance

### AI Assistant Flow
The chatbot guides users through:
- Business type identification
- Template selection and customization
- Ad copy creation and optimization
- Campaign settings and targeting
- Launch preparation and tips

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6) - Trust and professionalism
- **Success**: Green (#10b981) - Positive metrics and actions
- **Warning**: Yellow (#f59e0b) - Alerts and attention
- **Error**: Red (#ef4444) - Critical issues
- **Gray Scale**: Modern neutral tones for text and backgrounds

### Typography
- **Font**: Inter - Clean, professional, highly readable
- **Hierarchy**: Clear heading levels with consistent spacing
- **Accessibility**: Proper contrast ratios maintained

## 📊 Mock Data

The application includes realistic sample data:
- **5 Sample Campaigns** across different business types
- **Performance Metrics** with realistic KPIs
- **Chart Data** showing spend and impressions over time
- **Creative Templates** with example headlines and descriptions

## 🤖 AI Assistant Details

### Conversation Flow
- **Greeting & Business Type Detection**
- **Template Recommendation**
- **Customization Guidance**
- **Campaign Creation Assistance**
- **Success Tips and Best Practices**

### Response Categories
- Business type responses
- Template explanations
- Help and support
- Campaign creation guidance
- General conversation handling

## 🔧 Customization

### Adding New Templates
1. Edit `src/data/mockData.js`
2. Add template to `creativeTemplates` object
3. Update chatbot responses in `chatbotResponses`

### Modifying UI Components
- Components are in `src/components/ui/`
- Use Tailwind utility classes for styling
- Follow shadcn/ui patterns for consistency

### Extending Mock Data
- Campaign data in `src/data/mockData.js`
- Add new sample campaigns, metrics, or chart data
- Update type definitions if using TypeScript

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🐛 Known Limitations

- This is a mockup with simulated functionality
- No real ad serving or payment processing
- Campaign creation stores data locally only
- Charts use mock data, not real-time metrics

## 📄 License

This project is for demonstration purposes. See LICENSE file for details.

## 🤝 Contributing

This is a demo project, but suggestions and improvements are welcome via issues and pull requests.

---

**Note**: This is a mockup application designed to demonstrate DSP functionality for SMBs. All data and functionality are simulated for demonstration purposes.