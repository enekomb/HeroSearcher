import React, { useRef, useState } from "react";
import { api } from "../api";
import HeroCard from "../components/HeroCard";
import HeroGrid from "../components/HeroGrid";
import HeroPortrait from "../components/HeroPortrait";
import { TEXTS, describeError } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import useLoadedData from "../useLoadedData";
import "./SearchPage.css";

const MIN_SEARCH_LENGTH = 2;

function FeaturedHeroes() {
  const translate = useTranslate();
  const { data: heroes, reload } = useLoadedData(api.fetchFeaturedHeroes);
  const renderHero = (hero) => (
    <figure>
      <HeroPortrait name={hero.name} />
      <figcaption>{translate(hero.name)}</figcaption>
    </figure>
  );
  if (!heroes) return null;
  return (
    <section className="featured" aria-labelledby="featured-title">
      <header>
        <h2 id="featured-title">{translate(TEXTS.search.featured)}</h2>
        <button type="button" className="secondary-button" onClick={reload}>
          {translate(TEXTS.search.shuffle)}
        </button>
      </header>
      <HeroGrid heroes={heroes} renderHero={renderHero} isSmall />
    </section>
  );
}

/** Searches heroes and keeps only the answer to the last search. */
function useHeroSearch() {
  const [search, setSearch] = useState({ name: "", heroes: null, isSearching: false, error: null });
  const lastSearch = useRef(0);

  const searchHeroes = async (name) => {
    lastSearch.current += 1;
    const thisSearch = lastSearch.current;
    setSearch({ name, heroes: null, isSearching: true, error: null });
    const result = await api.searchHeroes(name).then(
      (heroes) => ({ heroes, error: null }),
      (error) => ({ heroes: null, error }),
    );
    if (thisSearch === lastSearch.current) setSearch({ name, isSearching: false, ...result });
  };

  return { ...search, searchHeroes };
}

function SearchResults({ name, heroes }) {
  const translate = useTranslate();
  const { data: favourites, reload } = useLoadedData(api.fetchFavourites);
  const [error, setError] = useState(null);
  const favouriteIds = favourites?.map(({ heroId }) => heroId) ?? [];

  const addFavourite = async (hero) => {
    setError(null);
    await api.addFavourite(hero.id).catch(setError);
    reload();
  };

  const renderHero = (hero) => {
    const isFavourite = favouriteIds.includes(hero.id);
    return (
      <HeroCard hero={hero}>
        <button
          type="button"
          className="card-button"
          disabled={isFavourite}
          onClick={() => addFavourite(hero)}
        >
          {translate(isFavourite ? TEXTS.search.isFavourite : TEXTS.search.addFavourite)}
        </button>
      </HeroCard>
    );
  };

  return (
    <section aria-labelledby="results-title">
      <h2 id="results-title" role="status">
        {translate(TEXTS.search.results, { name, count: heroes.length })}
      </h2>
      {error && (
        <p className="notice error" role="alert">
          {describeError(error, translate)}
        </p>
      )}
      <HeroGrid heroes={heroes} renderHero={renderHero} />
    </section>
  );
}

export default function SearchPage() {
  const translate = useTranslate();
  const { name, heroes, isSearching, error, searchHeroes } = useHeroSearch();
  const [typedName, setTypedName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    searchHeroes(typedName.trim());
  };

  return (
    <div className="page search-page">
      <header>
        <h1>{translate(TEXTS.search.title)}</h1>
        <p>{translate(TEXTS.search.introduction)}</p>
        <form role="search" onSubmit={handleSubmit}>
          <input
            type="search"
            aria-label={translate(TEXTS.search.name)}
            placeholder={translate(TEXTS.search.example)}
            value={typedName}
            onChange={(event) => setTypedName(event.target.value)}
            minLength={MIN_SEARCH_LENGTH}
            required
          />
          <button type="submit" className="primary-button">
            {translate(TEXTS.search.submit)}
          </button>
        </form>
      </header>

      {isSearching && <p role="status">{translate(TEXTS.search.searching)}</p>}
      {error && (
        <p className="notice error" role="alert">
          {describeError(error, translate)}
        </p>
      )}
      {heroes && <SearchResults name={name} heroes={heroes} />}
      <FeaturedHeroes />
    </div>
  );
}
