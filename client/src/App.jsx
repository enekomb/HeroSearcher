import React, { useEffect } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { BASE_PATH } from "./basePath";
import Navigation from "./components/Navigation";
import { TEXTS, describeError } from "./i18n/texts";
import useTranslate from "./i18n/useTranslate";
import AboutPage from "./pages/AboutPage";
import CollectionPage from "./pages/CollectionPage";
import FavouritesPage from "./pages/FavouritesPage";
import HistoryPage from "./pages/HistoryPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import PlayPage from "./pages/PlayPage";
import SearchPage from "./pages/SearchPage";
import SignInPage from "./pages/SignInPage";
import { SessionProvider, useSession } from "./session";

/** Pages for people who have signed in. */
function PrivatePages() {
  const { user } = useSession();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

function Pages() {
  const translate = useTranslate();
  const { user, error, isLoading } = useSession();

  if (isLoading) {
    return (
      <p className="notice" role="status">
        {translate(TEXTS.app.loading)}
      </p>
    );
  }
  if (error) {
    return (
      <div className="notice error" role="alert">
        <p>{describeError(error, translate)}</p>
        <button type="button" className="primary-button" onClick={() => window.location.reload()}>
          {translate(TEXTS.app.tryAgain)}
        </button>
      </div>
    );
  }
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/login" element={user ? <Navigate to="/cards" replace /> : <SignInPage />} />
      <Route element={<PrivatePages />}>
        <Route path="/cards" element={<CollectionPage />} />
        <Route path="/play" element={<PlayPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/favourites" element={<FavouritesPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default function App() {
  const translate = useTranslate();
  useEffect(() => {
    document.title = translate(TEXTS.app.title);
  });

  return (
    <SessionProvider>
      <BrowserRouter basename={BASE_PATH}>
        <a className="skip-link" href="#content">
          {translate(TEXTS.navigation.skipToContent)}
        </a>
        <Navigation />
        <main id="content" tabIndex={-1}>
          <Pages />
        </main>
      </BrowserRouter>
    </SessionProvider>
  );
}
