import React, { useCallback, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CATEGORIES } from './data/wrappedData';
import { InteractiveBackground } from './components/InteractiveBackground';
import { HomePage } from './pages/HomePage';
import { TitleDetailPage } from './pages/TitleDetailPage';

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState(CATEGORIES[0].id);
  const [expandedSections, setExpandedSections] = useState({});

  const handleToggleSection = useCallback((categoryId, sectionKey) => {
    const key = `${categoryId}:${sectionKey}`;
    setExpandedSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  const handleSetCategorySectionsExpanded = useCallback((categoryId, sectionKeys, expanded) => {
    setExpandedSections((prev) => {
      const next = { ...prev };
      for (const sectionKey of sectionKeys) {
        next[`${categoryId}:${sectionKey}`] = expanded;
      }
      return next;
    });
  }, []);

  return (
    <ThemeProvider>
      <InteractiveBackground />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                activeCategoryId={activeCategoryId}
                onSelectCategory={setActiveCategoryId}
                expandedSections={expandedSections}
                onToggleSection={handleToggleSection}
                onSetCategorySectionsExpanded={handleSetCategorySectionsExpanded}
              />
            }
          />
          <Route
            path="/title/:id"
            element={<TitleDetailPage onSelectCategory={setActiveCategoryId} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
