import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import LanguageSwitch from "../i18n/LanguageSwitch";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { useSession } from "../session";
import Coins from "./Coins";
import "./Navigation.css";

const PLAYER_PAGES = ["cards", "play", "history", "search", "favourites", "about"];

function PlayerMenu({ onChoose }) {
  const translate = useTranslate();
  const { user, closeSession } = useSession();
  return (
    <>
      <ul>
        {PLAYER_PAGES.map((page) => (
          <li key={page}>
            <NavLink to={`/${page}`} onClick={onChoose}>
              {translate(TEXTS.navigation[page])}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="player">
        <Coins amount={user.coins} />
        <span className="nickname">{user.nickname}</span>
        <button type="button" onClick={closeSession}>
          {translate(TEXTS.navigation.signOut)}
        </button>
      </div>
    </>
  );
}

export default function Navigation() {
  const translate = useTranslate();
  const { user } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <header className="site-header">
      <Link to="/" className="brand" onClick={close}>
        <span aria-hidden="true">🦸</span>
        <span className="brand-name">HeroSearcher</span>
      </Link>
      <LanguageSwitch />
      {user && (
        <button
          type="button"
          className="menu-button"
          aria-label={translate(TEXTS.navigation.menu)}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      )}
      <nav
        id="main-navigation"
        className={`${user ? "player-navigation" : "visitor-navigation"} ${isOpen ? "open" : ""}`}
        aria-label={translate(TEXTS.navigation.main)}
      >
        {user ? (
          <PlayerMenu onChoose={close} />
        ) : (
          <ul>
            <li>
              <NavLink to="/about">{translate(TEXTS.navigation.about)}</NavLink>
            </li>
            <li>
              <NavLink to="/login">{translate(TEXTS.navigation.signIn)}</NavLink>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
