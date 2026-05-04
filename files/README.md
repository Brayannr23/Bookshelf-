# 📚 BookShelf


## What the app does

BookShelf has four screens: a Login screen that authenticates via a POST request, a Browse screen that loads popular fiction books in a scrollable list, a Search screen where you can type any query and get live results from Open Library, and a Detail screen that shows the full book info including cover art, author, publish year, subjects, and description. All API logic lives in a dedicated `api.js` file — screen components never write raw fetch calls.

## Screens

- **Login** — Enter any username and password. The credentials are POSTed to JSONPlaceholder (a demo endpoint). On success you enter the app.
- **Browse** — A FlatList of popular fiction books from Open Library with cover images, authors, and subject tags. Supports pull-to-refresh.
- **Search** — Type a book title, author, or subject. Results appear in the same card format. Each search also sends a POST to log the query.
- **Detail** — Tap any book to see the full detail screen. A second API call loads the book description. Data is passed between screens via React Navigation params.

## How to run

```bash
# Install dependencies
npm install

# Start the Expo dev server
npx expo start
```

Then scan the QR code with the Expo Go app on your phone, or press `i` for iOS simulator / `a` for Android emulator.

## Technical requirements covered

| Requirement | Where |
|---|---|
| `fetch()` with `async/await` | `api.js` — all functions |
| GET request | `fetchTrendingBooks()`, `searchBooks()`, `fetchBookDetail()` |
| POST request | `login()` and `searchBooks()` both POST to JSONPlaceholder |
| `try/catch` | Every async function in `api.js` |
| `api.js` separation | All fetch logic isolated — screens only call functions |
| `ActivityIndicator` | LoginScreen (button), BookListScreen (full screen), BookDetailScreen (description) |
| Error state | BookListScreen and SearchScreen both show readable error messages with retry |
| `FlatList` | BookListScreen and SearchScreen |
| Navigation params | BookDetail receives the book object via `route.params.book` |
| `StyleSheet` | `styles.js` shared tokens + local StyleSheet in each screen |

## File structure

```
BookShelf/
├── App.js                        ← navigator setup
├── api.js                        ← all fetch logic
├── styles.js                     ← shared design tokens
├── package.json
└── screens/
    ├── LoginScreen.js
    ├── BookListScreen.js
    ├── SearchScreen.js
    └── BookDetailScreen.js
```
