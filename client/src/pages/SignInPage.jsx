import React, { useState } from "react";
import { api } from "../api";
import { TEXTS, describeError } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { useSession } from "../session";
import "./SignInPage.css";

const MIN_PASSWORD_LENGTH = 8;
const MAX_NICKNAME_LENGTH = 20;

function ModeButton({ isActive, onClick, children }) {
  return (
    <button type="button" aria-pressed={isActive} onClick={onClick}>
      {children}
    </button>
  );
}

export default function SignInPage() {
  const translate = useTranslate();
  const { openSession } = useSession();
  const [isNewPlayer, setIsNewPlayer] = useState(false);
  const [credentials, setCredentials] = useState({ nickname: "", password: "" });
  const [error, setError] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const title = translate(isNewPlayer ? TEXTS.signIn.register : TEXTS.signIn.signIn);

  // If it works, this page disappears: App takes the player to their cards.
  const enter = async (sendCredentials) => {
    setError(null);
    setIsSending(true);
    try {
      openSession(await sendCredentials(credentials));
    } catch (failure) {
      setError(failure);
      setIsSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    enter(isNewPlayer ? api.register : api.signIn);
  };

  const handleChange = ({ target }) => setCredentials({ ...credentials, [target.name]: target.value });

  const chooseMode = (newPlayer) => {
    setIsNewPlayer(newPlayer);
    setError(null);
  };

  return (
    <div className="page sign-in-page">
      <section aria-labelledby="sign-in-title">
        <h1 id="sign-in-title">{title}</h1>
        <div className="modes" role="group" aria-label={translate(TEXTS.signIn.mode)}>
          <ModeButton isActive={!isNewPlayer} onClick={() => chooseMode(false)}>
            {translate(TEXTS.signIn.haveAccount)}
          </ModeButton>
          <ModeButton isActive={isNewPlayer} onClick={() => chooseMode(true)}>
            {translate(TEXTS.signIn.newPlayer)}
          </ModeButton>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="nickname">{translate(TEXTS.signIn.nickname)}</label>
          <input
            id="nickname"
            name="nickname"
            value={credentials.nickname}
            onChange={handleChange}
            autoComplete="username"
            maxLength={MAX_NICKNAME_LENGTH}
            aria-describedby={isNewPlayer ? "nickname-hint" : undefined}
            required
          />
          {isNewPlayer && <small id="nickname-hint">{translate(TEXTS.signIn.nicknameHint)}</small>}

          <label htmlFor="password">{translate(TEXTS.signIn.password)}</label>
          <input
            id="password"
            name="password"
            type="password"
            value={credentials.password}
            onChange={handleChange}
            autoComplete={isNewPlayer ? "new-password" : "current-password"}
            minLength={isNewPlayer ? MIN_PASSWORD_LENGTH : undefined}
            aria-describedby={isNewPlayer ? "password-hint" : undefined}
            required
          />
          {isNewPlayer && <small id="password-hint">{translate(TEXTS.signIn.passwordHint)}</small>}

          {error && (
            <p className="form-error" role="alert">
              {describeError(error, translate)}
            </p>
          )}
          <button type="submit" className="primary-button" disabled={isSending}>
            {isSending ? translate(TEXTS.signIn.wait) : title}
          </button>
        </form>

        <p className="separator">{translate(TEXTS.signIn.or)}</p>
        <button
          type="button"
          className="secondary-button"
          disabled={isSending}
          onClick={() => enter(api.enterAsGuest)}
        >
          {translate(TEXTS.signIn.guest)}
        </button>
        <p className="small-print">{translate(TEXTS.signIn.note)}</p>
      </section>
    </div>
  );
}
