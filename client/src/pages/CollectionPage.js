import React, { useState } from "react";
import { api } from "../api";
import Coins from "../components/Coins";
import HeroCard from "../components/HeroCard";
import HeroGrid from "../components/HeroGrid";
import { DECK_SIZE, PACK_PRICE } from "../game";
import { TEXTS, describeError } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import { useSession } from "../session";
import useLoadedData from "../useLoadedData";
import "./CollectionPage.css";

function DeckStatus({ count }) {
  const translate = useTranslate();
  const isReady = count === DECK_SIZE;
  return (
    <p className={`deck-status ${isReady ? "ready" : ""}`} role="status">
      <strong>{translate(TEXTS.collection.deckCount, { count, size: DECK_SIZE })}</strong>{" "}
      {isReady
        ? translate(TEXTS.collection.deckReady)
        : translate(TEXTS.collection.deckIncomplete, { missing: DECK_SIZE - count })}
    </p>
  );
}

function CardActions({ card, isDeckFull, canSell, isBusy, onToggle, onSell }) {
  const translate = useTranslate();
  const cannotAdd = !card.inDeck && isDeckFull;

  let deckText = TEXTS.collection.addToDeck;
  if (card.inDeck) deckText = TEXTS.collection.removeFromDeck;
  else if (cannotAdd) deckText = TEXTS.collection.deckFull;

  let sellingProblem;
  if (card.inDeck) sellingProblem = TEXTS.collection.sellAfterRemoving;
  else if (!canSell) sellingProblem = TEXTS.collection.tooFewToSell;

  return (
    <>
      <button type="button" className="card-button" disabled={isBusy || cannotAdd} onClick={onToggle}>
        {translate(deckText)}
      </button>
      <button
        type="button"
        className="card-button"
        disabled={isBusy || Boolean(sellingProblem)}
        title={sellingProblem && translate(sellingProblem, { size: DECK_SIZE })}
        onClick={onSell}
      >
        {translate(TEXTS.collection.sell, { price: card.sellingPrice })}
      </button>
    </>
  );
}

export default function CollectionPage() {
  const translate = useTranslate();
  const { user, setCoins } = useSession();
  const { data: cards, error: loadingError, reload } = useLoadedData(api.fetchCards);
  const [notice, setNotice] = useState(null); // { text, card, price } of what has just happened
  const [actionError, setActionError] = useState(null);
  const [isBusy, setIsBusy] = useState(false);
  const deck = cards?.filter((card) => card.inDeck) ?? [];
  const error = actionError ?? loadingError;

  /** Runs one action at a time and shows the cards as the server has left them. */
  const runAction = async (action) => {
    setIsBusy(true);
    setNotice(null);
    setActionError(null);
    try {
      await action();
    } catch (failure) {
      setActionError(failure);
    }
    reload();
    setIsBusy(false);
  };

  const buyPack = () =>
    runAction(async () => {
      const { card, coins } = await api.buyPack();
      setCoins(coins);
      setNotice({ text: TEXTS.collection.bought, card });
    });

  const sellCard = (card) =>
    runAction(async () => {
      const { coins, price } = await api.sellCard(card.id);
      setCoins(coins);
      setNotice({ text: TEXTS.collection.sold, card, price });
    });

  const toggleCard = (card) =>
    runAction(async () => {
      const chosenCards = card.inDeck ? deck.filter(({ id }) => id !== card.id) : [...deck, card];
      await api.saveDeck(chosenCards.map(({ id }) => id));
    });

  const renderCard = (card) => (
    <HeroCard hero={card} isInDeck={card.inDeck}>
      <CardActions
        card={card}
        isDeckFull={deck.length >= DECK_SIZE}
        canSell={cards.length > DECK_SIZE}
        isBusy={isBusy}
        onToggle={() => toggleCard(card)}
        onSell={() => sellCard(card)}
      />
    </HeroCard>
  );

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>{translate(TEXTS.collection.title)}</h1>
          <p>{translate(TEXTS.collection.introduction, { size: DECK_SIZE })}</p>
        </div>
        <div className="shop">
          <Coins amount={user.coins} />
          <button
            type="button"
            className="primary-button"
            disabled={isBusy || user.coins < PACK_PRICE}
            onClick={buyPack}
          >
            {translate(TEXTS.collection.buyPack, { price: PACK_PRICE })}
          </button>
        </div>
      </header>

      {cards && <DeckStatus count={deck.length} />}
      {notice && (
        <p className="notice" role="status">
          {translate(notice.text, {
            name: translate(notice.card.name),
            average: notice.card.average,
            price: notice.price,
          })}
        </p>
      )}
      {error && (
        <p className="notice error" role="alert">
          {describeError(error, translate)}
        </p>
      )}
      {cards && <HeroGrid heroes={cards} renderHero={renderCard} />}
      {!cards && !error && <p role="status">{translate(TEXTS.app.loading)}</p>}
    </div>
  );
}
