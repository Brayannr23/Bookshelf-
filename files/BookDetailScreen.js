// ============================================================
// screens/BookDetailScreen.js
// Receives a book object via navigation params (passed from
// BookListScreen or SearchScreen when the user taps a card).
// Also fetches extended details (description) from the API.
// ============================================================

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';

import { fetchBookDetail } from '../api';
import { COLORS, FONTS, SPACING, shared } from '../styles';

// ── BookDetailScreen Component ────────────────────────────
// route.params.book is the book object passed via navigation.navigate()
export default function BookDetailScreen({ route }) {

  // Destructure the book out of navigation params
  const { book } = route.params;

  // description loaded from the secondary API call
  const [description, setDescription] = useState(null);
  const [detailLoading, setDetailLoading] = useState(true);

  // ── useEffect ───────────────────────────────────────────
  // Fetch the extended book details when the screen mounts.
  // We already have the core data (title, author, cover) from params —
  // this only loads the description which requires a separate request.

  useEffect(() => {
    const loadDetail = async () => {
      try {
        const detail = await fetchBookDetail(book.key);
        setDescription(detail.description);
      } catch (e) {
        setDescription('No description available for this book.');
      } finally {
        setDetailLoading(false);
      }
    };

    loadDetail();
  }, [book.key]);

  return (
    <ScrollView
      style={shared.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >

      {/* ── Hero Section ── */}
      <View style={styles.hero}>
        {/* Large cover image */}
        {book.coverUrl ? (
          <Image
            // Use the large (-L) version of the cover on the detail screen
            source={{ uri: book.coverUrl.replace('-M.jpg', '-L.jpg') }}
            style={styles.coverLarge}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.coverLargePlaceholder}>
            <Text style={{ fontSize: 64 }}>📖</Text>
          </View>
        )}
      </View>

      {/* ── Book Header ── */}
      <View style={styles.bookHeader}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>by {book.author}</Text>
        {book.year ? (
          <Text style={styles.year}>First published {book.year}</Text>
        ) : null}
      </View>

      {/* ── Subjects / Tags ── */}
      {book.subjects.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>SUBJECTS</Text>
          <View style={styles.tagsRow}>
            {book.subjects.map((subject, i) => (
              <View key={i} style={shared.tag}>
                <Text style={shared.tagText}>{subject}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* ── Description ── */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>ABOUT THIS BOOK</Text>

        {/* Ternary: show spinner while loading, then the description text */}
        {detailLoading ? (
          <ActivityIndicator
            color={COLORS.accent}
            style={{ marginTop: SPACING.md }}
          />
        ) : (
          <Text style={styles.description}>{description}</Text>
        )}
      </View>

      {/* ── Open Library Key (debug info) ── */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>OPEN LIBRARY KEY</Text>
        <Text style={styles.keyText}>{book.key}</Text>
      </View>

    </ScrollView>
  );
}

// ── Local Styles ──────────────────────────────────────────
const styles = StyleSheet.create({
  content: {
    paddingBottom: SPACING.xxl,
  },

  hero: {
    alignItems: 'center',
    paddingVertical: SPACING.xl,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  coverLarge: {
    width: 160,
    height: 230,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceAlt,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },

  coverLargePlaceholder: {
    width: 160,
    height: 230,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
  },

  bookHeader: {
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  title: {
    fontFamily: FONTS.display,
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    lineHeight: 32,
    marginBottom: SPACING.sm,
  },

  author: {
    fontFamily: FONTS.body,
    fontSize: 16,
    color: COLORS.accent,
    marginBottom: 4,
  },

  year: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    color: COLORS.textDim,
  },

  section: {
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  sectionLabel: {
    fontFamily: FONTS.body,
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textDim,
    letterSpacing: 1.5,
    marginBottom: SPACING.sm,
  },

  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  description: {
    fontFamily: FONTS.body,
    fontSize: 15,
    color: COLORS.textMuted,
    lineHeight: 24,
  },

  keyText: {
    fontFamily: FONTS.mono,
    fontSize: 13,
    color: COLORS.textDim,
  },
});
