import React, { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CATEGORIES } from './data/wrappedData';
import { HomePage } from './pages/HomePage';
import { TitleDetailPage } from './pages/TitleDetailPage';

export default function App() {
  const [activeCategoryId, setActiveCategoryId] = useState(CATEGORIES[0].id);

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                activeCategoryId={activeCategoryId}
                onSelectCategory={setActiveCategoryId}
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
