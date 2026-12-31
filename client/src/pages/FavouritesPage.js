import React, { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import HeroCard from "../components/HeroCard";
import HeroGrid from "../components/HeroGrid";
import { TEXTS, describeError } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import useLoadedData from "../useLoadedData";

export default function FavouritesPage() {
  const translate = useTranslate();
  const { data: favourites, error: loadingError, reload } = useLoadedData(api.fetchFavourites);
  const [removalError, setRemovalError] = useState(null);
  const error = removalError ?? loadingError;

  const removeFavourite = async (id) => {
    setRemovalError(null);
    await api.removeFavourite(id).catch(setRemovalError);
    reload();
  };

  const renderFavourite = (favourite) => (
    <HeroCard hero={favourite}>
      <button type="button" className="card-button" onClick={() => removeFavourite(favourite.id)}>
        {translate(TEXTS.favourites.remove)}
      </button>
    </HeroCard>
  );

  return (
    <div className="page">
      <header className="page-header">
        <h1>{translate(TEXTS.favourites.title)}</h1>
      </header>
      {error && (
        <p className="notice error" role="alert">
          {describeError(error, translate)}
        </p>
      )}
      {!favourites && !error && <p role="status">{translate(TEXTS.app.loading)}</p>}
      {favourites?.length === 0 && (
        <div className="notice">
          <p>{translate(TEXTS.favourites.empty)}</p>
          <Link className="primary-button" to="/search">
            {translate(TEXTS.search.submit)}
          </Link>
        </div>
      )}
      {favourites && <HeroGrid heroes={favourites} renderHero={renderFavourite} />}
    </div>
  );
}
