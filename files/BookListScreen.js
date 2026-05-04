// ============================================================
// screens/BookListScreen.js
// Shows a FlatList of popular books fetched from Open Library.
// Handles loading, error, and pull-to-refresh states.
// Tapping a book navigates to BookDetail, passing the book object.
// ============================================================

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
  RefreshControl,
} from 'react-native';

import { fetchTrendingBooks } from '../api';
import { COLORS, FONTS, SPACING, shared } from '../styles';

// ── BookListScreen Component ──────────────────────────────
export default function BookListScreen({ navigation }) {

  // books: the array returned by the API — renders in FlatList
  const [books, setBooks]       = useState([]);

  // loading: true on initial load (shows full-screen spinner)
  const [loading, setLoading]   = useState(true);

  // refreshing: true only during pull-to-refresh (shows small spinner in list)
  const [refreshing, setRefreshing] = useState(false);

  // error: string message if the fetch fails
  const [error, setError]       = useState(null);

  // ── loadBooks() ─────────────────────────────────────────
  // Fetches the book list. Called on mount and on pull-to-refresh.
  // isRefresh flag controls which spinner is shown.

  const loadBooks = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const data = await fetchTrendingBooks();
      setBooks(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // ── useEffect ───────────────────────────────────────────
  // Runs loadBooks() once when the component first mounts.
  // The empty [] dependency array means "run once on mount only".

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  // ── renderBook() ────────────────────────────────────────
  // Called by FlatList for each item in the books array.
  // item is a single book object shaped by formatBook() in api.js.

  const renderBook = ({ item }) => (
    <TouchableOpacity
      style={styles.bookCard}
      // Navigate to BookDetail and pass the entire book object as a param
      onPress={() => navigation.navigate('BookDetail', { book: item })}
      activeOpacity={0.75}
    >
      {/* Cover image — shows placeholder if no cover exists */}
      <View style={styles.coverWrapper}>
        {item.coverUrl ? (
          <Image
            source={{ uri: item.coverUrl }}
            style={styles.cover}
            resizeMode="cover"
          />
        ) : (
          // Placeholder when no cover image is available
          <View style={styles.coverPlaceholder}>
            <Text style={styles.coverPlaceholderText}>📖</Text>
          </View>
        )}
      </View>

      {/* Book info */}
      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.bookAuthor}>{item.author}</Text>
        {item.year ? (
          <Text style={styles.bookYear}>{item.year}</Text>
        ) : null}

        {/* Subject tags */}
        {item.subjects.length > 0 && (
          <View style={styles.tagsRow}>
            {item.subjects.slice(0, 2).map((subject, i) => (
              <View key={i} style={shared.tag}>
                <Text style={shared.tagText} numberOfLines={1}>{subject}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* Chevron arrow */}
      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );

  // ── Loading State ────────────────────────────────────────
  // Shown while the first fetch is in progress
  if (loading) {
    return (
      <View style={shared.centered}>
        <ActivityIndicator size="large" color={COLORS.accent} />
        <Text style={[shared.subtitle, { marginTop: SPACING.md }]}>
          Loading books…
        </Text>
      </View>
    );
  }

  // ── Error State ──────────────────────────────────────────
  // Shown if the fetch threw an error
  if (error) {
    return (
      <View style={shared.centered}>
        <Text style={{ fontSize: 40, marginBottom: SPACING.md }}>📡</Text>
        <Text style={shared.errorText}>{error}</Text>
        <TouchableOpacity
          style={shared.retryBtn}
          onPress={() => loadBooks()}
        >
          <Text style={shared.retryBtnText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // ── Success State ────────────────────────────────────────
  return (
    <View style={shared.screen}>
      <FlatList
        data={books}
        keyExtractor={(item) => item.key}
        renderItem={renderBook}

        // Pull-to-refresh: pulls down on the list triggers onRefresh
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadBooks(true)}
            tintColor={COLORS.accent}
          />
        }

        // Header shown above the list items
        ListHeaderComponent={
          <View style={styles.listHeader}>
            <Text style={shared.title}>Popular Books</Text>
            <Text style={shared.subtitle}>{books.length} books loaded</Text>
          </View>
        }

        // Empty state — shown if API returns 0 results
        ListEmptyComponent={
          <View style={shared.centered}>
            <Text style={shared.errorText}>No books found.</Text>
          </View>
        }

        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

// ── Local Styles ──────────────────────────────────────────
const styles = StyleSheet.create({
  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },

  listHeader: {
    marginBottom: SPACING.lg,
    paddingTop: SPACING.sm,
  },

  bookCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    marginBottom: SPACING.sm,
    padding: SPACING.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  coverWrapper: {
    marginRight: SPACING.md,
  },

  cover: {
    width: 60,
    height: 85,
    borderRadius: 6,
    backgroundColor: COLORS.surfaceAlt,
  },

  coverPlaceholder: {
    width: 60,
    height: 85,
    borderRadius: 6,
    backgroundColor: COLORS.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
  },

  coverPlaceholderText: {
    fontSize: 28,
  },

  bookInfo: {
    flex: 1,
  },

  bookTitle: {
    fontFamily: FONTS.display,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 20,
    marginBottom: 4,
  },

  bookAuthor: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: COLORS.accent,
    marginBottom: 2,
  },

  bookYear: {
    fontFamily: FONTS.mono,
    fontSize: 11,
    color: COLORS.textDim,
    marginBottom: 6,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },

  chevron: {
    fontSize: 24,
    color: COLORS.textDim,
    marginLeft: SPACING.sm,
  },
});
