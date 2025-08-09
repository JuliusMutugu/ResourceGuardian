import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  RefreshControl,
} from 'react-native';
import {
  Card,
  Text,
  Surface,
  IconButton,
  Chip,
  ProgressBar,
  Divider,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, MOTIVATIONAL_QUOTES } from '../constants';
import type { DailyProgress, MotivationalContent } from '../types';

const { width } = Dimensions.get('window');

interface DashboardStats {
  todaySpending: number;
  budgetUsed: number;
  socialMediaTime: number;
  goalsCompleted: number;
  totalGoals: number;
  behaviorScore: number;
}

const DashboardScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState<DashboardStats>({
    todaySpending: 2850,
    budgetUsed: 0.65,
    socialMediaTime: 18,
    goalsCompleted: 2,
    totalGoals: 4,
    behaviorScore: 78,
  });
  
  const [dailyQuote, setDailyQuote] = useState<MotivationalContent | null>(null);

  useEffect(() => {
    loadDashboardData();
    loadDailyQuote();
  }, []);

  const loadDashboardData = async () => {
    // TODO: Load real data from storage
    // This is mock data for now
    console.log('Loading dashboard data...');
  };

  const loadDailyQuote = () => {
    const allQuotes = [...MOTIVATIONAL_QUOTES.biblical, ...MOTIVATIONAL_QUOTES.philosophical];
    const randomQuote = allQuotes[Math.floor(Math.random() * allQuotes.length)];
    
    setDailyQuote({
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
    Promise.all([loadDashboardData(), loadDailyQuote()]).then(() => {
      setRefreshing(false);
    });
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 80) return COLORS.success;
    if (score >= 60) return COLORS.warning;
    return COLORS.error;
  };

  const getSpendingStatus = (used: number) => {
    if (used <= 0.7) return { color: COLORS.success, text: 'On Track' };
    if (used <= 0.9) return { color: COLORS.warning, text: 'Watch Out' };
    return { color: COLORS.error, text: 'Over Budget' };
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      showsVerticalScrollIndicator={false}
    >
      {/* Welcome Section */}
      <Surface style={styles.welcomeCard} elevation={2}>
        <View style={styles.welcomeContent}>
          <View style={styles.welcomeText}>
            <Text variant="headlineSmall" style={styles.welcomeTitle}>
              Good {getTimeOfDay()}, Champion! 👋
            </Text>
            <Text variant="bodyMedium" style={styles.welcomeSubtitle}>
              Let's make today count toward your future
            </Text>
          </View>
          <IconButton
            icon="notifications"
            iconColor={COLORS.primary}
            size={28}
            onPress={() => {/* TODO: Open notifications */}}
          />
        </View>
      </Surface>

      {/* Daily Quote */}
      {dailyQuote && (
        <Card style={styles.quoteCard} mode="elevated">
          <Card.Content>
            <View style={styles.quoteHeader}>
              <Icon name="format-quote" size={24} color={COLORS.primary} />
              <Text variant="labelLarge" style={styles.quoteLabel}>
                Daily Inspiration
              </Text>
            </View>
            <Text variant="bodyLarge" style={styles.quoteText}>
              "{dailyQuote.content}"
            </Text>
            {(dailyQuote.author || dailyQuote.reference) && (
              <Text variant="bodySmall" style={styles.quoteAuthor}>
                — {dailyQuote.author || dailyQuote.reference}
              </Text>
            )}
          </Card.Content>
        </Card>
      )}

      {/* Quick Stats Grid */}
      <View style={styles.statsGrid}>
        {/* Behavior Score */}
        <Card style={styles.statCard} mode="elevated">
          <Card.Content style={styles.statContent}>
            <View style={styles.statHeader}>
              <Icon name="psychology" size={24} color={getScoreColor(stats.behaviorScore)} />
              <Text variant="labelMedium" style={styles.statLabel}>
                Behavior Score
              </Text>
            </View>
            <Text variant="headlineMedium" style={[styles.statValue, { color: getScoreColor(stats.behaviorScore) }]}>
              {stats.behaviorScore}%
            </Text>
            <ProgressBar
              progress={stats.behaviorScore / 100}
              color={getScoreColor(stats.behaviorScore)}
              style={styles.progressBar}
            />
          </Card.Content>
        </Card>

        {/* Today's Spending */}
        <Card style={styles.statCard} mode="elevated">
          <Card.Content style={styles.statContent}>
            <View style={styles.statHeader}>
              <Icon name="account-balance-wallet" size={24} color={COLORS.primary} />
              <Text variant="labelMedium" style={styles.statLabel}>
                Today's Spending
              </Text>
            </View>
            <Text variant="headlineMedium" style={styles.statValue}>
              KES {stats.todaySpending.toLocaleString()}
            </Text>
            <Chip
              icon="trending-up"
              textStyle={{ fontSize: 12 }}
              style={[styles.statusChip, { backgroundColor: getSpendingStatus(stats.budgetUsed).color + '20' }]}
            >
              {getSpendingStatus(stats.budgetUsed).text}
            </Chip>
          </Card.Content>
        </Card>

        {/* Social Media Time */}
        <Card style={styles.statCard} mode="elevated">
          <Card.Content style={styles.statContent}>
            <View style={styles.statHeader}>
              <Icon name="schedule" size={24} color={COLORS.warning} />
              <Text variant="labelMedium" style={styles.statLabel}>
                Social Media
              </Text>
            </View>
            <Text variant="headlineMedium" style={styles.statValue}>
              {stats.socialMediaTime}min
            </Text>
            <Text variant="bodySmall" style={styles.statSubtext}>
              {30 - stats.socialMediaTime}min remaining
            </Text>
          </Card.Content>
        </Card>

        {/* Goals Progress */}
        <Card style={styles.statCard} mode="elevated">
          <Card.Content style={styles.statContent}>
            <View style={styles.statHeader}>
              <Icon name="flag" size={24} color={COLORS.success} />
              <Text variant="labelMedium" style={styles.statLabel}>
                Goals Today
              </Text>
            </View>
            <Text variant="headlineMedium" style={styles.statValue}>
              {stats.goalsCompleted}/{stats.totalGoals}
            </Text>
            <ProgressBar
              progress={stats.goalsCompleted / stats.totalGoals}
              color={COLORS.success}
              style={styles.progressBar}
            />
          </Card.Content>
        </Card>
      </View>

      {/* Quick Actions */}
      <Card style={styles.actionsCard} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Quick Actions
          </Text>
          <Divider style={styles.divider} />
          
          <View style={styles.actionsGrid}>
            <Surface style={styles.actionButton} elevation={1}>
              <IconButton icon="add" iconColor={COLORS.primary} size={24} />
              <Text variant="bodySmall" style={styles.actionLabel}>
                Add Expense
              </Text>
            </Surface>
            
            <Surface style={styles.actionButton} elevation={1}>
              <IconButton icon="savings" iconColor={COLORS.success} size={24} />
              <Text variant="bodySmall" style={styles.actionLabel}>
                Save Money
              </Text>
            </Surface>
            
            <Surface style={styles.actionButton} elevation={1}>
              <IconButton icon="flag" iconColor={COLORS.warning} size={24} />
              <Text variant="bodySmall" style={styles.actionLabel}>
                Set Goal
              </Text>
            </Surface>
            
            <Surface style={styles.actionButton} elevation={1}>
              <IconButton icon="school" iconColor={COLORS.info} size={24} />
              <Text variant="bodySmall" style={styles.actionLabel}>
                Learn
              </Text>
            </Surface>
          </View>
        </Card.Content>
      </Card>

      {/* Add some bottom padding */}
      <View style={styles.bottomPadding} />
    </ScrollView>
  );
};

const getTimeOfDay = (): string => {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  welcomeCard: {
    margin: SIZES.md,
    borderRadius: SIZES.cardRadius,
    backgroundColor: COLORS.surface,
  },
  welcomeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SIZES.lg,
  },
  welcomeText: {
    flex: 1,
  },
  welcomeTitle: {
    fontWeight: '700',
    color: COLORS.onSurface,
    marginBottom: SIZES.xs,
  },
  welcomeSubtitle: {
    color: COLORS.placeholder,
  },
  quoteCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  quoteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  quoteLabel: {
    marginLeft: SIZES.sm,
    color: COLORS.primary,
    fontWeight: '600',
  },
  quoteText: {
    fontStyle: 'italic',
    lineHeight: 24,
    marginBottom: SIZES.sm,
    color: COLORS.onSurface,
  },
  quoteAuthor: {
    textAlign: 'right',
    color: COLORS.placeholder,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: SIZES.md,
    marginBottom: SIZES.md,
  },
  statCard: {
    width: (width - SIZES.md * 3) / 2,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  statContent: {
    alignItems: 'center',
    padding: SIZES.md,
  },
  statHeader: {
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  statLabel: {
    marginTop: SIZES.xs,
    textAlign: 'center',
    color: COLORS.placeholder,
  },
  statValue: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: SIZES.sm,
    color: COLORS.onSurface,
  },
  statSubtext: {
    textAlign: 'center',
    color: COLORS.placeholder,
  },
  progressBar: {
    width: '100%',
    height: 6,
    borderRadius: 3,
  },
  statusChip: {
    alignSelf: 'center',
  },
  actionsCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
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
  actionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  actionButton: {
    alignItems: 'center',
    padding: SIZES.md,
    borderRadius: SIZES.buttonRadius,
    minWidth: 70,
    backgroundColor: COLORS.surface,
  },
  actionLabel: {
    marginTop: SIZES.xs,
    textAlign: 'center',
    fontSize: 11,
    color: COLORS.onSurface,
  },
  bottomPadding: {
    height: SIZES.xl,
  },
});

export default DashboardScreen;
