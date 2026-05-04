// ============================================================
// screens/SearchScreen.js
// Lets the user type a query and search the Open Library API.
// The search triggers a POST to log the query + a GET for results.
// Results display in a FlatList identical in structure to BookList.
// ============================================================

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
} from 'react-native';

import { searchBooks } from '../api';
import { COLORS, FONTS, SPACING, shared } from '../styles';

// ── SearchScreen Component ────────────────────────────────
export default function SearchScreen({ navigation }) {

  const [query, setQuery]       = useState('');
  const [results, setResults]   = useState([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  // hasSearched: true after the first search so we can show
  // "no results" vs the initial empty state differently
  const [hasSearched, setHasSearched] = useState(false);

  // inputRef lets us dismiss the keyboard after submitting
  const inputRef = useRef(null);

  // ── handleSearch() ──────────────────────────────────────
  // Called when the user taps Search or submits the keyboard.
  // Calls searchBooks() from api.js — which does both a POST
  // (to log the query) and a GET (to fetch results).

  const handleSearch = async () => {
    if (!query.trim()) return;

    inputRef.current?.blur(); // dismiss keyboard
    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const data = await searchBooks(query.trim());
      setResults(data);
    } catch (e) {
      setError(e.message);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  // ── renderResult() ──────────────────────────────────────
  // Same card design as BookListScreen for visual consistency.

  const renderResult = ({ item }) => (
    <TouchableOpacity
      style={styles.bookCard}
      onPress={() => navigation.navigate('BookDetail', { book: item })}
      activeOpacity={0.75}
    >
      <View style={styles.coverWrapper}>
        {item.coverUrl ? (
          <Image
            source={{ uri: item.coverUrl }}
            style={styles.cover}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.coverPlaceholder}>
            <Text style={styles.coverPlaceholderText}>📖</Text>
          </View>
        )}
      </View>

      <View style={styles.bookInfo}>
        <Text style={styles.bookTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.bookAuthor}>{item.author}</Text>
        {item.year ? (
          <Text style={styles.bookYear}>{item.year}</Text>
        ) : null}
      </View>

      <Text style={styles.chevron}>›</Text>
    </TouchableOpacity>
  );

  return (
    <View style={shared.screen}>

      {/* ── Search Bar ── */}
      <View style={styles.searchBar}>
        <TextInput
          ref={inputRef}
          style={styles.searchInput}
          placeholder="Search books, authors, subjects…"
          placeholderTextColor={COLORS.textDim}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          onSubmitEditing={handleSearch}  // triggers search on keyboard "Search" key
          autoCorrect={false}
        />

        {/* Search button — disabled while loading */}
        <TouchableOpacity
          style={[styles.searchBtn, loading ? shared.disabledBtn : null]}
          onPress={handleSearch}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color={COLORS.bg} />
          ) : (
            <Text style={styles.searchBtnText}>Search</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Error State ── */}
      {error ? (
        <View style={styles.centerMessage}>
          <Text style={shared.errorText}>{error}</Text>
        </View>
      ) : null}

      {/* ── Results FlatList ── */}
      <FlatList
        data={results}
        keyExtractor={(item) => item.key}
        renderItem={renderResult}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}

        ListHeaderComponent={
          results.length > 0 ? (
            <Text style={styles.resultsCount}>
              {results.length} results for "{query}"
            </Text>
          ) : null
        }

        // Empty state shown only after a search has been attempted
        ListEmptyComponent={
          !loading && hasSearched && !error ? (
            <View style={styles.centerMessage}>
              <Text style={{ fontSize: 40, marginBottom: SPACING.md }}>🔍</Text>
              <Text style={shared.errorText}>No results found for "{query}"</Text>
            </View>
          ) : !hasSearched ? (
            <View style={styles.centerMessage}>
              <Text style={{ fontSize: 48, marginBottom: SPACING.md }}>📚</Text>
              <Text style={shared.subtitle}>Search for any book or author above</Text>
            </View>
          ) : null
        }
      />

    </View>
  );
}

// ── Local Styles ──────────────────────────────────────────
const styles = StyleSheet.create({
  searchBar: {
    flexDirection: 'row',
    padding: SPACING.md,
    paddingBottom: SPACING.sm,
    gap: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  searchInput: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    fontSize: 15,
    fontFamily: FONTS.body,
    color: COLORS.text,
  },

  searchBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    justifyContent: 'center',
    minWidth: 72,
    alignItems: 'center',
  },

  searchBtnText: {
    fontFamily: FONTS.body,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.bg,
  },

  listContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
    flexGrow: 1,
  },

  resultsCount: {
    fontFamily: FONTS.body,
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
  },

  centerMessage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
    marginTop: SPACING.xxl,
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
  },

  chevron: {
    fontSize: 24,
    color: COLORS.textDim,
    marginLeft: SPACING.sm,
  },
});
