# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important Rule

**Always update this CLAUDE.md file when making significant code changes** including:
- Adding new pages, components, or major features
- Modifying the routing structure or architecture
- Changing the mock data structure or adding new data types
- Adding new development commands or build processes
- Updating the chatbot conversation flows or template system

Keep the architectural documentation current so future Claude instances can work effectively.

## Project Overview

This is a **DSP (Demand-Side Platform) mockup** called "AdsPro" designed for small and medium businesses (SMBs). It's a professional React application that simulates advertising campaign management with built-in AI assistance.

**Key Business Context:**
- Target users are non-technical SMB owners (cafes, gyms, salons, etc.)
- Emphasizes template-based campaign creation to reduce complexity
- Features an intelligent chatbot that guides users through campaign creation
- All functionality is simulated with mock data - no real ad serving or payments

## Common Commands

```bash
# Development
npm run dev          # Start development server on http://localhost:5173
npm run build        # Create production build in /dist
npm run preview      # Preview production build locally
npm run lint         # Run ESLint on all files

# Note: No test runner is configured in this project
```

## Architecture & Project Structure

### Core Architecture Pattern
- **React Router-based SPA** with nested routing
- **Layout component** wraps all pages and provides consistent navigation
- **Global chatbot** renders outside the route system for persistence
- **Mock data system** in `/src/data/mockData.js` drives all functionality

### Key Architectural Components

**`/src/App.jsx`** - Main routing configuration:
```jsx
<Layout> (wraps all pages with sidebar/header)
  ├── / (Dashboard)
  ├── /campaigns (Campaign listing)
  ├── /campaign/new (Multi-step campaign builder)
  ├── /reports (Placeholder)
  └── /settings (Account settings)
<Chatbot /> (floating, always visible)
```

**`/src/components/Layout.jsx`** - Provides:
- Fixed sidebar navigation with business branding
- Top header with search and action buttons
- Consistent page structure using React Router `<Outlet>`

**`/src/pages/CampaignForm.jsx`** - Multi-step wizard:
- 4-step process: Basics → Template → Ad Creation → Launch
- State-managed form with step navigation
- Integration with creative templates system

**`/src/components/Chatbot.jsx`** - AI Assistant:
- Floating bottom-right widget
- State machine for conversation flow
- Business type detection and template recommendations
- Suggestion-based interactions (clickable quick replies)

**`/src/components/AIFieldHelper.jsx`** - Field-Level AI Assistance:
- Floating help buttons attached to form fields
- Field-specific AI prompts and responses
- Context-aware suggestions based on business type and current form state
- Quick suggestion buttons and custom prompt input
- Real-time AI thinking animation and response display

### Mock Data Architecture

**`/src/data/mockData.js`** contains:
- `campaignMetrics` - KPI data for dashboard
- `chartData` - Time series data for performance graphs
- `campaigns` - Array of sample campaigns with realistic metrics
- `creativeTemplates` - Business-specific ad templates with examples
- `chatbotResponses` - Conversation flows and scripted responses

### UI Component System

**Custom shadcn/ui-inspired components** in `/src/components/ui/`:
- Built with Tailwind CSS v3.4 and standard color classes
- `Button`, `Card`, `Input` components with variant support
- Uses `clsx` + `tailwind-merge` for conditional styling
- Colors: blue-600 (primary), gray-100 (secondary), red-600 (destructive)

### Styling Approach
- **Tailwind CSS v3.4** with simplified design system
- Professional SaaS-style design inspired by Google Ads/Meta
- Responsive design (desktop + tablet focus)
- Standard Tailwind color palette (blue-600, gray-100, etc.)
- Inter font for professional typography
- Note: Uses standard Tailwind classes, not custom CSS variable-based theming

## Development Guidelines

### Adding New Campaign Templates
1. Add template object to `creativeTemplates` in `mockData.js`
2. Update chatbot responses in `chatbotResponses.businessTypes`
3. Template structure requires: `name`, `description`, `examples[]`

### Extending Mock Data
- Campaign objects need: `id`, `name`, `status`, `budget`, `spend`, `impressions`, `clicks`, `conversions`, `ctr`, `template`, `dateCreated`, `location`
- Chart data uses format: `{ date, spend, impressions, clicks }`

### Chatbot Conversation Flow
The chatbot uses keyword detection and pattern matching:
- Business type detection → Template recommendation → Customization guidance
- Suggestion-based interactions reduce typing for users
- Responses can include clickable suggestion arrays
- Navigation integration: can redirect to campaign builder

### Component Patterns
- Pages use consistent header structure with title/description/actions
- Tables use hover states and responsive design
- Forms use multi-step wizards for complex workflows
- All navigation uses React Router `NavLink` for active states
- **AI-Guided Forms**: Every form field has floating AI help button using `AIFieldHelper`

### AI Integration Patterns
- **Field-specific AI assistance**: Each form field has contextual AI help
- **Progressive disclosure**: AI suggestions appear on demand via floating buttons
- **Context awareness**: AI responses consider business type, current field, and form state
- **Suggestion-driven UX**: Users can click suggested responses or type custom prompts
- **Simulated AI thinking**: 1.5s delay with animated dots for realistic AI interaction

### Mock vs Real Functionality
- Campaign "creation" shows success toast but doesn't persist
- Status toggles (pause/resume) log to console
- Charts display mock performance data
- Search/filtering works on mock campaign data
- All monetary values are simulated