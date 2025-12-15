import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './store/ThemeContext';
import Layout from './Layout';
import SplashScreen from './screens/SplashScreen';
import Welcome from './screens/Welcome';
import Profession from './screens/onboarding/Profession';
import Vibe from './screens/onboarding/Vibe';
import AccentColor from './screens/onboarding/AccentColor';
import Complete from './screens/onboarding/Complete';
import HomeScreen from './screens/HomeScreen';
import SettingsHome from './screens/settings/SettingsHome';
import Customization from './screens/settings/Customization';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/onboarding/profession" element={<Profession />} />
            <Route path="/onboarding/accent" element={<AccentColor />} />
            <Route path="/onboarding/vibe" element={<Vibe />} />
            <Route path="/onboarding/complete" element={<Complete />} />
            {/* Main App Routes */}
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/settings" element={<SettingsHome />} />
            <Route path="/settings/customization" element={<Customization />} />
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;