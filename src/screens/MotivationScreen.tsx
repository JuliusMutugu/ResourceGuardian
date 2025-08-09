import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
import {
  Card,
  Text,
  Surface,
  Button,
  Chip,
  IconButton,
  Divider,
  FAB,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, MOTIVATIONAL_QUOTES } from '../constants';
import type { MotivationalContent, EducationalContent } from '../types';

interface MotivationStats {
  quotesViewedToday: number;
  lessonsCompleted: number;
  currentStreak: number;
  favoriteQuotes: number;
}

const MotivationScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState<MotivationStats>({
    quotesViewedToday: 5,
    lessonsCompleted: 2,
    currentStreak: 12,
    favoriteQuotes: 8,
  });

  const [currentQuote, setCurrentQuote] = useState<MotivationalContent | null>(null);
  const [recentQuotes, setRecentQuotes] = useState<MotivationalContent[]>([]);
  const [educationalContent, setEducationalContent] = useState<EducationalContent[]>([
    {
      id: '1',
      title: 'Understanding M-Pesa for Better Financial Tracking',
      description: 'Learn how to effectively use M-Pesa statements to track your spending patterns and identify areas for improvement.',
      content: '',
      category: 'budgeting',
      difficulty: 'beginner',
      readTime: 5,
      isOfflineAvailable: true,
      lastUpdated: new Date(),
      tags: ['mpesa', 'budgeting', 'tracking'],
    },
    {
      id: '2',
      title: 'Building an Emergency Fund in Kenya',
      description: 'Step-by-step guide to building a robust emergency fund using Kenyan financial instruments and savings accounts.',
      content: '',
      category: 'savings',
      difficulty: 'intermediate',
      readTime: 8,
      isOfflineAvailable: true,
      lastUpdated: new Date(),
      tags: ['emergency fund', 'savings', 'financial planning'],
    },
    {
      id: '3',
      title: 'Investment Opportunities at the NSE',
      description: 'Beginner\'s guide to investing in the Nairobi Securities Exchange and understanding the Kenyan stock market.',
      content: '',
      category: 'investment',
      difficulty: 'intermediate',
      readTime: 12,
      isOfflineAvailable: false,
      lastUpdated: new Date(),
      tags: ['NSE', 'stocks', 'investment'],
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState<'all' | 'biblical' | 'philosophical' | 'financial'>('all');

  useEffect(() => {
    loadMotivationalContent();
    loadNewQuote();
  }, []);

  const loadMotivationalContent = async () => {
    // TODO: Load saved quotes and educational content
    console.log('Loading motivational content...');
    
    // Load recent quotes from constants
    const allQuotes = [...MOTIVATIONAL_QUOTES.biblical, ...MOTIVATIONAL_QUOTES.philosophical];
    const recent = allQuotes.slice(0, 3).map((quote, index) => ({
      id: (index + 1).toString(),
      type: MOTIVATIONAL_QUOTES.biblical.includes(quote as any) ? 'biblical' : 'philosophical',
      content: quote.content,
      author: 'author' in quote ? quote.author : undefined,
      reference: 'reference' in quote ? quote.reference : undefined,
      category: quote.category,
      language: 'en',
    } as MotivationalContent));
    
    setRecentQuotes(recent);
  };

  const loadNewQuote = () => {
    const allQuotes = [...MOTIVATIONAL_QUOTES.biblical, ...MOTIVATIONAL_QUOTES.philosophical];
    const randomQuote = allQuotes[Math.floor(Math.random() * allQuotes.length)];
    
    setCurrentQuote({
      id: Date.now().toString(),
      type: MOTIVATIONAL_QUOTES.biblical.includes(randomQuote as any) ? 'biblical' : 'philosophical',
      content: randomQuote.content,
      author: 'author' in randomQuote ? randomQuote.author : undefined,
      reference: 'reference' in randomQuote ? randomQuote.reference : undefined,
      category: randomQuote.category,
      language: 'en',
    });
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    Promise.all([loadMotivationalContent(), loadNewQuote()]).then(() => {
      setRefreshing(false);
    });
  }, []);

  const shareQuote = (quote: MotivationalContent) => {
    Alert.alert(
      'Share Quote',
      'How would you like to share this inspirational quote?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Copy to Clipboard', onPress: () => console.log('Copy quote') },
        { text: 'Share', onPress: () => console.log('Share quote') },
      ]
    );
  };

  const saveQuote = (quote: MotivationalContent) => {
    Alert.alert('Quote Saved', 'This quote has been added to your favorites.');
    // TODO: Save to favorites
  };

  const getDifficultyColor = (difficulty: string): string => {
    switch (difficulty) {
      case 'beginner': return COLORS.success;
      case 'intermediate': return COLORS.warning;
      case 'advanced': return COLORS.error;
      default: return COLORS.placeholder;
    }
  };

  const getCategoryIcon = (category: string): string => {
    switch (category) {
      case 'budgeting': return 'account-balance-wallet';
      case 'savings': return 'savings';
      case 'investment': return 'trending-up';
      case 'entrepreneurship': return 'business';
      case 'financial_planning': return 'event-note';
      default: return 'school';
    }
  };

  const getQuoteTypeIcon = (type: string): string => {
    switch (type) {
      case 'biblical': return 'menu-book';
      case 'philosophical': return 'psychology';
      case 'financial': return 'attach-money';
      default: return 'format-quote';
    }
  };

  const filteredQuotes = selectedCategory === 'all' 
    ? recentQuotes 
    : recentQuotes.filter(quote => quote.type === selectedCategory);

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Daily Inspiration Stats */}
        <Card style={styles.statsCard} mode="elevated">
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Your Inspiration Journey
            </Text>
            <Divider style={styles.divider} />
            
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Icon name="format-quote" size={24} color={COLORS.primary} />
                <Text variant="bodySmall" style={styles.statLabel}>Quotes Today</Text>
                <Text variant="headlineSmall" style={[styles.statValue, { color: COLORS.primary }]}>
                  {stats.quotesViewedToday}
                </Text>
              </View>
              
              <View style={styles.statItem}>
                <Icon name="school" size={24} color={COLORS.success} />
                <Text variant="bodySmall" style={styles.statLabel}>Lessons Done</Text>
                <Text variant="headlineSmall" style={[styles.statValue, { color: COLORS.success }]}>
                  {stats.lessonsCompleted}
                </Text>
              </View>
              
              <View style={styles.statItem}>
                <Icon name="local-fire-department" size={24} color={COLORS.warning} />
                <Text variant="bodySmall" style={styles.statLabel}>Day Streak</Text>
                <Text variant="headlineSmall" style={[styles.statValue, { color: COLORS.warning }]}>
                  {stats.currentStreak}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Current Quote of the Day */}
        {currentQuote && (
          <Card style={styles.quoteCard} mode="elevated">
            <Card.Content>
              <View style={styles.quoteHeader}>
                <View style={styles.quoteTypeSection}>
                  <Icon name={getQuoteTypeIcon(currentQuote.type)} size={24} color={COLORS.primary} />
                  <Text variant="labelLarge" style={styles.quoteTypeLabel}>
                    {currentQuote.type === 'biblical' ? 'Biblical Wisdom' : 'Philosophical Insight'}
                  </Text>
                </View>
                <Chip icon="auto-awesome" style={styles.dailyChip}>
                  Quote of the Day
                </Chip>
              </View>
              
              <Text variant="headlineSmall" style={styles.quoteText}>
                "{currentQuote.content}"
              </Text>
              
              {(currentQuote.author || currentQuote.reference) && (
                <Text variant="bodyMedium" style={styles.quoteAuthor}>
                  — {currentQuote.author || currentQuote.reference}
                </Text>
              )}
              
              <View style={styles.quoteActions}>
                <Button
                  mode="text"
                  icon="favorite-border"
                  onPress={() => saveQuote(currentQuote)}
                  textColor={COLORS.primary}
                >
                  Save
                </Button>
                <Button
                  mode="text"
                  icon="share"
                  onPress={() => shareQuote(currentQuote)}
                  textColor={COLORS.primary}
                >
                  Share
                </Button>
                <Button
                  mode="text"
                  icon="refresh"
                  onPress={loadNewQuote}
                  textColor={COLORS.primary}
                >
                  New Quote
                </Button>
              </View>
            </Card.Content>
          </Card>
        )}

        {/* Financial Education */}
        <Card style={styles.educationCard} mode="elevated">
          <Card.Content>
            <View style={styles.educationHeader}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Financial Education
              </Text>
              <Chip icon="school" style={styles.educationChip}>
                {educationalContent.filter(c => c.isOfflineAvailable).length} offline
              </Chip>
            </View>
            <Divider style={styles.divider} />
            
            {educationalContent.map((content) => (
              <Surface key={content.id} style={styles.lessonItem} elevation={1}>
                <View style={styles.lessonHeader}>
                  <View style={styles.lessonIcon}>
                    <Icon 
                      name={getCategoryIcon(content.category)} 
                      size={24} 
                      color={COLORS.primary} 
                    />
                  </View>
                  <View style={styles.lessonInfo}>
                    <Text variant="bodyLarge" style={styles.lessonTitle}>
                      {content.title}
                    </Text>
                    <Text variant="bodySmall" style={styles.lessonDescription}>
                      {content.description}
                    </Text>
                    
                    <View style={styles.lessonMeta}>
                      <Chip 
                        icon="schedule" 
                        textStyle={{ fontSize: 10 }}
                        style={styles.metaChip}
                      >
                        {content.readTime}min
                      </Chip>
                      <Chip 
                        textStyle={{ fontSize: 10, color: getDifficultyColor(content.difficulty) }}
                        style={[styles.metaChip, { backgroundColor: getDifficultyColor(content.difficulty) + '20' }]}
                      >
                        {content.difficulty}
                      </Chip>
                      {!content.isOfflineAvailable && (
                        <Chip 
                          icon="wifi" 
                          textStyle={{ fontSize: 10 }}
                          style={[styles.metaChip, styles.onlineChip]}
                        >
                          Online
                        </Chip>
                      )}
                    </View>
                  </View>
                  <IconButton
                    icon="play-circle-filled"
                    iconColor={COLORS.primary}
                    size={32}
                    onPress={() => {
                      if (!content.isOfflineAvailable) {
                        Alert.alert('Online Content', 'This lesson requires an internet connection to access.');
                        return;
                      }
                      console.log('Start lesson:', content.title);
                    }}
                  />
                </View>
              </Surface>
            ))}
            
            <Button
              mode="outlined"
              icon="library-books"
              onPress={() => console.log('Browse more lessons')}
              style={styles.browseButton}
            >
              Browse More Lessons
            </Button>
          </Card.Content>
        </Card>

        {/* Recent Quotes */}
        <Card style={styles.recentCard} mode="elevated">
          <Card.Content>
            <View style={styles.recentHeader}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Recent Inspiration
              </Text>
              <View style={styles.categoryFilters}>
                <Chip
                  selected={selectedCategory === 'all'}
                  onPress={() => setSelectedCategory('all')}
                  style={styles.filterChip}
                  textStyle={{ fontSize: 10 }}
                >
                  All
                </Chip>
                <Chip
                  selected={selectedCategory === 'biblical'}
                  onPress={() => setSelectedCategory('biblical')}
                  style={styles.filterChip}
                  textStyle={{ fontSize: 10 }}
                >
                  Biblical
                </Chip>
                <Chip
                  selected={selectedCategory === 'philosophical'}
                  onPress={() => setSelectedCategory('philosophical')}
                  style={styles.filterChip}
                  textStyle={{ fontSize: 10 }}
                >
                  Philosophy
                </Chip>
              </View>
            </View>
            <Divider style={styles.divider} />
            
            {filteredQuotes.length > 0 ? (
              filteredQuotes.map((quote) => (
                <Surface key={quote.id} style={styles.recentQuoteItem} elevation={1}>
                  <View style={styles.recentQuoteHeader}>
                    <Icon 
                      name={getQuoteTypeIcon(quote.type)} 
                      size={20} 
                      color={COLORS.primary} 
                    />
                    <Text variant="bodySmall" style={styles.recentQuoteType}>
                      {quote.type === 'biblical' ? 'Biblical' : 'Philosophical'}
                    </Text>
                  </View>
                  
                  <Text variant="bodyMedium" style={styles.recentQuoteText}>
                    "{quote.content}"
                  </Text>
                  
                  {(quote.author || quote.reference) && (
                    <Text variant="bodySmall" style={styles.recentQuoteAuthor}>
                      — {quote.author || quote.reference}
                    </Text>
                  )}
                  
                  <View style={styles.recentQuoteActions}>
                    <IconButton
                      icon="favorite-border"
                      iconColor={COLORS.placeholder}
                      size={20}
                      onPress={() => saveQuote(quote)}
                    />
                    <IconButton
                      icon="share"
                      iconColor={COLORS.placeholder}
                      size={20}
                      onPress={() => shareQuote(quote)}
                    />
                  </View>
                </Surface>
              ))
            ) : (
              <View style={styles.noDataContainer}>
                <Icon name="format-quote" size={48} color={COLORS.placeholder} />
                <Text variant="bodyLarge" style={styles.noDataText}>
                  No quotes in this category yet.
                </Text>
              </View>
            )}
          </Card.Content>
        </Card>

        {/* Add some bottom padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon="auto-awesome"
        style={styles.fab}
        onPress={loadNewQuote}
        label="Inspire Me"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  statsCard: {
    margin: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  sectionTitle: {
    fontWeight: '600',
    color: COLORS.onSurface,
    marginBottom: SIZES.sm,
  },
  divider: {
    marginBottom: SIZES.md,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    color: COLORS.placeholder,
    marginTop: SIZES.xs,
    marginBottom: SIZES.xs,
  },
  statValue: {
    fontWeight: '700',
  },
  quoteCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  quoteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.lg,
  },
  quoteTypeSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quoteTypeLabel: {
    marginLeft: SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  dailyChip: {
    backgroundColor: COLORS.warning + '20',
  },
  quoteText: {
    fontStyle: 'italic',
    lineHeight: 32,
    marginBottom: SIZES.lg,
    color: COLORS.onSurface,
    textAlign: 'center',
  },
  quoteAuthor: {
    textAlign: 'right',
    color: COLORS.placeholder,
    fontWeight: '500',
    marginBottom: SIZES.lg,
  },
  quoteActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  educationCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  educationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  educationChip: {
    backgroundColor: COLORS.success + '20',
  },
  lessonItem: {
    padding: SIZES.md,
    borderRadius: SIZES.buttonRadius,
    marginBottom: SIZES.md,
    backgroundColor: COLORS.surface,
  },
  lessonHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  lessonIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonTitle: {
    fontWeight: '600',
    color: COLORS.onSurface,
    marginBottom: SIZES.xs,
    lineHeight: 20,
  },
  lessonDescription: {
    color: COLORS.placeholder,
    lineHeight: 18,
    marginBottom: SIZES.sm,
  },
  lessonMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.xs,
  },
  metaChip: {
    height: 20,
    marginRight: SIZES.xs,
  },
  onlineChip: {
    backgroundColor: COLORS.info + '20',
  },
  browseButton: {
    marginTop: SIZES.sm,
  },
  recentCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  recentHeader: {
    marginBottom: SIZES.sm,
  },
  categoryFilters: {
    flexDirection: 'row',
    gap: SIZES.xs,
    marginTop: SIZES.sm,
  },
  filterChip: {
    height: 24,
  },
  recentQuoteItem: {
    padding: SIZES.md,
    borderRadius: SIZES.buttonRadius,
    marginBottom: SIZES.sm,
    backgroundColor: COLORS.surface,
  },
  recentQuoteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  recentQuoteType: {
    marginLeft: SIZES.sm,
    color: COLORS.primary,
    fontWeight: '500',
  },
  recentQuoteText: {
    fontStyle: 'italic',
    lineHeight: 20,
    marginBottom: SIZES.sm,
    color: COLORS.onSurface,
  },
  recentQuoteAuthor: {
    textAlign: 'right',
    color: COLORS.placeholder,
    fontSize: 12,
    marginBottom: SIZES.sm,
  },
  recentQuoteActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  noDataContainer: {
    alignItems: 'center',
    paddingVertical: SIZES.xl,
  },
  noDataText: {
    marginTop: SIZES.md,
    textAlign: 'center',
    color: COLORS.placeholder,
  },
  fab: {
    position: 'absolute',
    margin: SIZES.md,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.primary,
  },
  bottomPadding: {
    height: 100,
  },
});

export default MotivationScreen;
