# HeroSearcher

**A hero search that ended up being a card game.**

CODE4JOBS · January 2022 · Solo · React, Express, Prisma, SQLite · In Spanish, Basque and English

![The cards of a player: five heroes with their portraits and powers](.github/cover.webp)

## Where it comes from

The idea was simple: ask an external service for superhero data and show it well. You typed a name and got their powers.

A search box runs out of tricks quickly, so it grew. The same figures for strength, speed or intelligence are good for playing: now
you collect cards, buy and sell them, and fight with them to win coins.

## Try it

You only need [Docker](https://docs.docker.com/get-started/get-docker/): Docker Desktop on Windows and macOS, or Docker Engine on Linux.

```bash
git clone https://github.com/enekomb/HeroSearcher.git
cd HeroSearcher
docker compose up
```

The first time it takes a few minutes. Then open <http://localhost:8080>. You can play as a guest, and your cards stay in your computer. `docker compose down -v` deletes everything.

Is port 8080 busy? `PORT=9090 docker compose up`. It is made to try it on your computer: before putting it on the internet, limit the
requests that each visitor can make.

## How it is built

The first heroes came from comics, through an external service. Now the catalogue is my own: 201 characters of the public domain,
from Hercules to Sherlock Holmes, by way of the Basque Mari and Basajaun. You can search for them in Spanish, Basque or English, and
the code draws each portrait from the name.

Passwords are protected with bcrypt and the session travels in a signed token.

Coins and cards are decided on the server. If the browser said how many coins you have, opening the console would be enough to get
rich.

## How a battle is decided

Cards fight from best to worst. The score of a card is the sum of its 6 statistics, changed by up to 15 % of luck:

```js
Math.round(strength * (MIN_LUCK + random() * LUCK_RANGE)); // 0.85 to 1.15
```

The server does all of it: the browser only says "play". Coins are checked and paid in a single step, so ten purchases at the
same time cannot spend the same coins twice.

## Without Docker

Needs Node.js 22 or later. On Windows, write it in [WSL](https://learn.microsoft.com/windows/wsl/install) or in Git Bash.

```bash
npm run install:all
cp api/.env.example api/.env      # then set JWT_SECRET
cd api
npm run db:push                   # creates the database
npm run dev
```

And, in another terminal, `npm start --prefix client`. The client runs on port 3000 and the API on 3001.

```bash
npm test                          # rules of the game and the whole API, on a temporary database
```

## API

Everything except signing in needs the header `Authorization: Bearer <token>`.

| Method     | Path                                     |                              |
| ---------- | ---------------------------------------- | ---------------------------- |
| POST       | `/api/auth/register` · `login` · `guest` | Open a session               |
| GET        | `/api/me`                                | Current player               |
| GET        | `/api/heroes/search?name=` · `random`    | Search · six random heroes   |
| GET        | `/api/cards`                             | Cards of the player          |
| POST       | `/api/cards/buy` · `/api/cards/:id/sell` | Buy a pack · sell a card     |
| PUT        | `/api/deck`                              | Choose the cards of the deck |
| GET · POST | `/api/matches`                           | History · play a match       |
| GET · POST | `/api/favourites`                        | List · save a favourite      |
| DELETE     | `/api/favourites/:id`                    | Remove a favourite           |

## The code

```
api/
  source/     server: accounts, game rules, battle, catalogue of heroes and routes
  prisma/     database schema
  test/       tests of the API
docker/       how the containers start
client/src/
  pages/      one file for each screen
  components/ cards, statistics and navigation
  i18n/       texts and language switch
```

---

Since the bootcamp I have gone over it with the help of AI (Claude Code).

[ISC](LICENSE) · Eneko Muñoz Bordona
