import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingScreen from './screens/LandingScreen';
import DashboardScreen from './screens/DashboardScreen';
import WorkoutsScreen from './screens/WorkoutsScreen';
import ActiveWorkoutScreen from './screens/ActiveWorkoutScreen';
import SummaryScreen from './screens/SummaryScreen';
import QuoteLibraryScreen from './screens/QuoteLibraryScreen';
import RecommendationsScreen from './screens/RecommendationsScreen';
import { AppRoute } from './types';

const App: React.FC = () => {
  return (
    <Router>
      <div className="max-w-md mx-auto min-h-screen bg-background shadow-2xl overflow-hidden relative font-sans">
        <Routes>
          <Route path={AppRoute.LANDING} element={<LandingScreen />} />
          <Route path={AppRoute.DASHBOARD} element={<DashboardScreen />} />
          <Route path={AppRoute.WORKOUTS} element={<WorkoutsScreen />} />
          <Route path={AppRoute.ACTIVE_WORKOUT} element={<ActiveWorkoutScreen />} />
          <Route path={AppRoute.SUMMARY} element={<SummaryScreen />} />
          <Route path={AppRoute.QUOTES} element={<QuoteLibraryScreen />} />
          <Route path={AppRoute.RECOMMENDATIONS} element={<RecommendationsScreen />} />
          <Route path="*" element={<Navigate to={AppRoute.LANDING} replace />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;