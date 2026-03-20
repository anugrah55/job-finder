# Job Portal - React Project 💼

A modern, responsive job listing portal built with React and Vite. This application allows users to browse, search, and save job listings from top tech companies.

## 🚀 Features

### Core Functionality
- **Dynamic Job Fetching** - Uses JSONPlaceholder API to fetch and display job listings
- **Real Company Data** - Features authentic logos and job roles from Google, Apple, Meta, Microsoft, Amazon, Netflix, Tesla, Spotify, Uber, and Airbnb
- **Smart Search** - Real-time search functionality by job role/title
- **Save Jobs** - Bookmark interesting positions with visual feedback
- **Dual View Modes** - Toggle between "All Jobs" and "Saved Jobs"
- **Job Counter** - Shows total jobs and saved jobs count

### User Experience
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Modern UI** - Clean, professional interface with smooth transitions
- **Loading States** - Proper loading indicators for better UX
- **Empty States** - Helpful messages when no jobs match criteria

## 🛠️ Technology Stack

- **React** (with Hooks - useState, useEffect)
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with Flexbox
- **Lucide React** - Modern icons
- **JSONPlaceholder API** - Mock data source

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/03-project.git
   cd 03-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`

## 🎯 Key Learning Outcomes

This project demonstrates:
- **State Management** - Multiple state variables (jobs, search, saved jobs, view mode)
- **API Integration** - Fetching and transforming external data
- **Array Operations** - Filtering, mapping, and mutations
- **Event Handling** - Search, save/remove, view switching
- **Conditional Rendering** - Different views based on state
- **Component Architecture** - Reusable Card components with props

## 💡 Features in Detail

### Search Functionality
- Type in the search bar to filter jobs by title/role
- Real-time filtering as you type
- Case-insensitive search

### Save System
- Click "Save" button to bookmark jobs
- Visual feedback with color change and icon swap
- Click "Saved" to remove from bookmarks
- Persistent during session (resets on refresh)

## 👨‍💻 Author

Built as part of React learning journey - demonstrating practical application of React concepts including hooks, state management, API integration, and component architecture.
