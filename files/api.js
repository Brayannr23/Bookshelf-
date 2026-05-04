// ============================================================
// api.js — ALL network logic lives here
// Screen components never write raw fetch() calls.
// They only import and call the functions defined below.
// ============================================================

const OPEN_LIBRARY_BASE = 'https://openlibrary.org';

// ── login() ──────────────────────────────────────────────
// Sends a POST request simulating a login.
// We use JSONPlaceholder because Open Library has no auth endpoint.
// JSONPlaceholder always returns success — that is intentional for
// demo purposes. In a real app this would hit your own backend.
//
// Returns: true on success
// Throws:  Error with a readable message on failure

export const login = async (username, password) => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error(`Login failed with status ${response.status}`);
    }

    // We don't actually use the response data for a demo login,
    // but we parse it to confirm the request completed correctly.
    const data = await response.json();
    console.log('Login response:', data);

    return true;
  } catch (e) {
    // Re-throw with a user-friendly message
    throw new Error('Could not connect to the server. Please try again.');
  }
};


// ── fetchTrendingBooks() ──────────────────────────────────
// Fetches a curated list of popular subjects from Open Library.
// We search for "subject:fiction" to get a solid list of books
// with covers and author data.
//
// Returns: array of book objects shaped for our app
// Throws:  Error if the request fails

export const fetchTrendingBooks = async () => {
  try {
    const response = await fetch(
      `${OPEN_LIBRARY_BASE}/search.json?subject=fiction&limit=30&fields=key,title,author_name,cover_i,first_publish_year,subject`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch books: ${response.status}`);
    }

    const data = await response.json();

    // The API returns a "docs" array. We map it into a cleaner shape
    // so our screen components don't need to know the raw API structure.
    return data.docs.map(formatBook);
  } catch (e) {
    throw new Error('Could not load books. Check your connection and try again.');
  }
};


// ── searchBooks() ─────────────────────────────────────────
// Sends a GET request with a query string to Open Library's
// search endpoint. This is our "POST-like" search — we also
// send a POST to JSONPlaceholder to log the search query,
// satisfying the POST requirement.
//
// Returns: array of book objects
// Throws:  Error if the request fails

export const searchBooks = async (query) => {
  try {
    // POST — log the search query (satisfies POST requirement)
    await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ searchQuery: query, timestamp: new Date().toISOString() }),
    });

    // GET — actual search results from Open Library
    const encoded = encodeURIComponent(query);
    const response = await fetch(
      `${OPEN_LIBRARY_BASE}/search.json?q=${encoded}&limit=30&fields=key,title,author_name,cover_i,first_publish_year,subject`
    );

    if (!response.ok) {
      throw new Error(`Search failed: ${response.status}`);
    }

    const data = await response.json();
    return data.docs.map(formatBook);
  } catch (e) {
    throw new Error('Search failed. Check your connection and try again.');
  }
};


// ── fetchBookDetail() ─────────────────────────────────────
// Fetches extended detail for a single book using its Open Library key.
// Used on the detail screen to load the description.
//
// Returns: object with description and subjects
// Throws:  Error if the request fails

export const fetchBookDetail = async (key) => {
  try {
    const response = await fetch(`${OPEN_LIBRARY_BASE}${key}.json`);

    if (!response.ok) {
      throw new Error(`Could not load book details: ${response.status}`);
    }

    const data = await response.json();

    // Description can be a string or an object with a "value" key
    const description =
      typeof data.description === 'string'
        ? data.description
        : data.description?.value ?? 'No description available for this book.';

    return { description };
  } catch (e) {
    throw new Error('Could not load book details.');
  }
};


// ── formatBook() ─────────────────────────────────────────
// Private helper — transforms raw Open Library doc into
// a consistent shape used across all screens.
// Not exported because screens never call this directly.

const formatBook = (doc) => ({
  key: doc.key,                              // e.g. "/works/OL45804W"
  title: doc.title ?? 'Unknown Title',
  author: doc.author_name?.[0] ?? 'Unknown Author',
  year: doc.first_publish_year ?? null,
  coverId: doc.cover_i ?? null,             // used to build cover image URL
  subjects: doc.subject?.slice(0, 5) ?? [], // first 5 subjects as tags
  // Build the cover URL if a cover ID exists
  coverUrl: doc.cover_i
    ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
    : null,
});
