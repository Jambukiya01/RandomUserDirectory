# React Native User Directory App

A simple **React Native CLI** app that demonstrates a real-world user directory with multiple screens, API integration, Redux state management, infinite scrolling, search functionality, and session storage. Built entirely with **TypeScript** and core React Native components (no third-party UI libraries).  

---

## 🚀 Features

### Screens
1. **Home** – Landing page with navigation buttons
2. **Profile** – Browse users fetched from [Random User API](https://randomuser.me/)
   - Infinite scroll / pagination
   - Search users by name with **debounced input**
   - Click a user to view detailed profile
3. **ProfileDetail** – Detailed view for a selected user
4. **SavedUsers** – View users stored in Redux session
   - Search functionality
   - Memoized rendering for performance

### Navigation
- Built with **React Navigation Stack**
- Custom `navigationRef` helper functions for `navigate`, `goBack`, `push`, and `reset`
- Back button works automatically (except on Home, which hides header)

### State Management
- **Redux Toolkit** for session management
- Users, last loaded page, and pagination state stored in Redux
- Session is structured and stable to avoid unnecessary re-renders

### Performance Optimizations
- Infinite scroll with `FlatList`
- `React.memo` for user cards
- Debounced search in `SearchBar` component
- Memoized filtered lists with `useMemo`  
- Lazy rendering via `FlatList` props (`initialNumToRender`, `windowSize`, `removeClippedSubviews`)

---

## 🛠 Tech Stack

- **React Native CLI** (Android & iOS)
- **TypeScript**
- **Redux Toolkit**
- **React Navigation Stack**
- Core React Native components only

---

## 📂 Project Structure
/src
├─ /Components
│ ├─ SearchBar.tsx
│ └─ UserCard.tsx
├─ /Model
│ └─ UserModel.ts
├─ /Screens
│ ├─ Home.tsx
│ ├─ Profile.tsx
│ ├─ ProfileDetail.tsx
│ └─ SavedUsers.tsx
├─ /Navigation
│ ├─ Navigation.ts # navigationRef + helper functions
│ └─ StackNavigationRoutes.tsx
└─ /Storage
└─ sessionSlice.ts