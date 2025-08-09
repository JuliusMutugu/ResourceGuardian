import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Text,
  Surface,
  Button,
  Chip,
  ProgressBar,
  IconButton,
  Divider,
  FAB,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES } from '../constants';
import type { Goal, DailyProgress } from '../types';

interface GoalsStats {
  totalGoals: number;
  completedGoals: number;
  activeStreaks: number;
  weeklyCompletion: number;
}

const GoalsScreen: React.FC = () => {
  const [stats, setStats] = useState<GoalsStats>({
    totalGoals: 8,
    completedGoals: 5,
    activeStreaks: 3,
    weeklyCompletion: 78,
  });

  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Daily Savings Goal',
      description: 'Save at least KES 500 every day',
      type: 'financial',
      targetValue: 500,
      currentValue: 350,
      unit: 'KES',
      deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
      isActive: true,
      streakCount: 7,
      lastUpdated: new Date(),
    },
    {
      id: '2',
      title: 'Social Media Limit',
      description: 'Stay under 30 minutes of social media',
      type: 'behavioral',
      targetValue: 30,
      currentValue: 18,
      unit: 'minutes',
      deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
      isActive: true,
      streakCount: 3,
      lastUpdated: new Date(),
    },
    {
      id: '3',
      title: 'Monthly Budget',
      description: 'Stay within KES 50,000 monthly budget',
      type: 'financial',
      targetValue: 50000,
      currentValue: 32500,
      unit: 'KES',
      deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      isActive: true,
      streakCount: 1,
      lastUpdated: new Date(),
    },
    {
      id: '4',
      title: 'Read Financial Education',
      description: 'Complete one financial lesson daily',
      type: 'personal',
      targetValue: 1,
      currentValue: 0,
      unit: 'lesson',
      deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
      isActive: true,
      streakCount: 0,
      lastUpdated: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
    {
      id: '5',
      title: 'Emergency Fund',
      description: 'Build emergency fund to KES 100,000',
      type: 'financial',
      targetValue: 100000,
      currentValue: 65000,
      unit: 'KES',
      deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      isActive: true,
      streakCount: 12,
      lastUpdated: new Date(),
    },
  ]);

  const [dailyProgress, setDailyProgress] = useState<DailyProgress>({
    id: Date.now().toString(),
    date: new Date(),
    spendingTotal: 2350,
    timeOnSocialMedia: 18,
    goalsCompleted: 3,
    totalGoals: 4,
    motivationalQuotesViewed: 2,
    behaviorScore: 78,
    notes: 'Good day overall, stayed within budget',
  });

  useEffect(() => {
    loadGoalsData();
  }, []);

  const loadGoalsData = async () => {
    // TODO: Load real goals data from storage
    console.log('Loading goals data...');
  };

  const getGoalProgress = (goal: Goal): number => {
    if (goal.type === 'behavioral' && goal.title.includes('Limit')) {
      // For limits, lower is better
      return Math.max(0, 1 - (goal.currentValue / goal.targetValue));
    }
    return Math.min(1, goal.currentValue / goal.targetValue);
  };

  const getGoalStatus = (goal: Goal): { color: string; text: string; icon: string } => {
    const progress = getGoalProgress(goal);
    const isOverdue = goal.deadline && new Date() > goal.deadline;
    
    if (isOverdue) {
      return { color: COLORS.error, text: 'Overdue', icon: 'schedule' };
    }
    
    if (progress >= 1) {
      return { color: COLORS.success, text: 'Completed', icon: 'check-circle' };
    }
    
    if (progress >= 0.8) {
      return { color: COLORS.warning, text: 'Almost There', icon: 'trending-up' };
    }
    
    if (progress >= 0.5) {
      return { color: COLORS.info, text: 'In Progress', icon: 'play-circle-filled' };
    }
    
    return { color: COLORS.placeholder, text: 'Not Started', icon: 'radio-button-unchecked' };
  };

  const getStreakColor = (streak: number): string => {
    if (streak >= 7) return COLORS.success;
    if (streak >= 3) return COLORS.warning;
    if (streak >= 1) return COLORS.info;
    return COLORS.placeholder;
  };

  const getGoalTypeIcon = (type: string): string => {
    switch (type) {
      case 'financial': return 'account-balance-wallet';
      case 'behavioral': return 'psychology';
      case 'personal': return 'person';
      default: return 'flag';
    }
  };

  const markGoalComplete = (goalId: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const isCompleted = getGoalProgress(goal) >= 1;
        if (!isCompleted) {
          return {
            ...goal,
            currentValue: goal.targetValue,
            lastUpdated: new Date(),
            streakCount: goal.streakCount + 1,
          };
        }
      }
      return goal;
    }));
  };

  const updateGoalProgress = (goalId: string, newValue: number) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        return {
          ...goal,
          currentValue: Math.min(newValue, goal.targetValue),
          lastUpdated: new Date(),
        };
      }
      return goal;
    }));
  };

  const deleteGoal = (goalId: string) => {
    Alert.alert(
      'Delete Goal',
      'Are you sure you want to delete this goal? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setGoals(prev => prev.filter(goal => goal.id !== goalId));
          },
        },
      ]
    );
  };

  const formatValue = (value: number, unit: string): string => {
    if (unit === 'KES') {
      return `KES ${value.toLocaleString()}`;
    }
    return `${value} ${unit}${value !== 1 ? 's' : ''}`;
  };

  const formatDeadline = (deadline?: Date): string => {
    if (!deadline) return '';
    
    const now = new Date();
    const diffTime = deadline.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays <= 7) return `${diffDays} days left`;
    if (diffDays <= 30) return `${Math.ceil(diffDays / 7)} weeks left`;
    return `${Math.ceil(diffDays / 30)} months left`;
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Goals Overview */}
        <Card style={styles.overviewCard} mode="elevated">
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Today's Progress
            </Text>
            <Divider style={styles.divider} />
            
            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Icon name="flag" size={24} color={COLORS.primary} />
                <Text variant="bodySmall" style={styles.statLabel}>Total Goals</Text>
                <Text variant="headlineSmall" style={[styles.statValue, { color: COLORS.primary }]}>
                  {stats.totalGoals}
                </Text>
              </View>
              
              <View style={styles.statItem}>
                <Icon name="check-circle" size={24} color={COLORS.success} />
                <Text variant="bodySmall" style={styles.statLabel}>Completed</Text>
                <Text variant="headlineSmall" style={[styles.statValue, { color: COLORS.success }]}>
                  {stats.completedGoals}
                </Text>
              </View>
              
              <View style={styles.statItem}>
                <Icon name="local-fire-department" size={24} color={COLORS.warning} />
                <Text variant="bodySmall" style={styles.statLabel}>Streaks</Text>
                <Text variant="headlineSmall" style={[styles.statValue, { color: COLORS.warning }]}>
                  {stats.activeStreaks}
                </Text>
              </View>
            </View>

            <View style={styles.overallProgress}>
              <View style={styles.progressHeader}>
                <Text variant="bodyMedium" style={styles.progressLabel}>
                  Weekly Completion Rate
                </Text>
                <Text variant="bodyMedium" style={[styles.progressValue, { color: COLORS.success }]}>
                  {stats.weeklyCompletion}%
                </Text>
              </View>
              <ProgressBar
                progress={stats.weeklyCompletion / 100}
                color={COLORS.success}
                style={styles.progressBar}
              />
            </View>
          </Card.Content>
        </Card>

        {/* Active Goals */}
        <Card style={styles.goalsCard} mode="elevated">
          <Card.Content>
            <View style={styles.goalsHeader}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Active Goals
              </Text>
              <Chip icon="trending-up" style={styles.activeChip}>
                {goals.filter(g => g.isActive).length} active
              </Chip>
            </View>
            <Divider style={styles.divider} />
            
            {goals.filter(goal => goal.isActive).map((goal) => {
              const status = getGoalStatus(goal);
              const progress = getGoalProgress(goal);
              
              return (
                <Surface key={goal.id} style={styles.goalItem} elevation={1}>
                  <View style={styles.goalHeader}>
                    <View style={styles.goalTitleSection}>
                      <View style={styles.goalTitleRow}>
                        <Icon 
                          name={getGoalTypeIcon(goal.type)} 
                          size={20} 
                          color={COLORS.primary} 
                          style={styles.goalTypeIcon}
                        />
                        <Text variant="bodyLarge" style={styles.goalTitle}>
                          {goal.title}
                        </Text>
                        {goal.streakCount > 0 && (
                          <Chip 
                            icon="local-fire-department" 
                            textStyle={{ fontSize: 10 }}
                            style={[styles.streakChip, { backgroundColor: getStreakColor(goal.streakCount) + '20' }]}
                          >
                            {goal.streakCount}d
                          </Chip>
                        )}
                      </View>
                      <Text variant="bodySmall" style={styles.goalDescription}>
                        {goal.description}
                      </Text>
                    </View>
                    
                    <IconButton
                      icon="more-vert"
                      iconColor={COLORS.placeholder}
                      size={20}
                      onPress={() => {
                        Alert.alert(
                          'Goal Actions',
                          `What would you like to do with "${goal.title}"?`,
                          [
                            { text: 'Cancel', style: 'cancel' },
                            { text: 'Edit', onPress: () => console.log('Edit goal') },
                            { text: 'Delete', style: 'destructive', onPress: () => deleteGoal(goal.id) },
                          ]
                        );
                      }}
                    />
                  </View>
                  
                  <View style={styles.goalProgress}>
                    <View style={styles.goalProgressHeader}>
                      <Text variant="bodyMedium" style={styles.goalProgressText}>
                        {formatValue(goal.currentValue, goal.unit)} / {formatValue(goal.targetValue, goal.unit)}
                      </Text>
                      <View style={styles.goalStatus}>
                        <Icon name={status.icon} size={16} color={status.color} />
                        <Text variant="bodySmall" style={[styles.goalStatusText, { color: status.color }]}>
                          {status.text}
                        </Text>
                      </View>
                    </View>
                    
                    <ProgressBar
                      progress={progress}
                      color={status.color}
                      style={styles.goalProgressBar}
                    />
                    
                    <View style={styles.goalFooter}>
                      <Text variant="bodySmall" style={styles.goalDeadline}>
                        {formatDeadline(goal.deadline)}
                      </Text>
                      {progress < 1 && (
                        <Button
                          mode="text"
                          compact
                          onPress={() => markGoalComplete(goal.id)}
                          textColor={COLORS.primary}
                        >
                          Mark Complete
                        </Button>
                      )}
                    </View>
                  </View>
                </Surface>
              );
            })}
          </Card.Content>
        </Card>

        {/* Today's Summary */}
        <Card style={styles.summaryCard} mode="elevated">
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Today's Summary
            </Text>
            <Divider style={styles.divider} />
            
            <View style={styles.summaryGrid}>
              <View style={styles.summaryItem}>
                <Icon name="account-balance-wallet" size={20} color={COLORS.primary} />
                <Text variant="bodySmall" style={styles.summaryLabel}>Spending</Text>
                <Text variant="bodyLarge" style={styles.summaryValue}>
                  KES {dailyProgress.spendingTotal.toLocaleString()}
                </Text>
              </View>
              
              <View style={styles.summaryItem}>
                <Icon name="schedule" size={20} color={COLORS.warning} />
                <Text variant="bodySmall" style={styles.summaryLabel}>Social Media</Text>
                <Text variant="bodyLarge" style={styles.summaryValue}>
                  {dailyProgress.timeOnSocialMedia}min
                </Text>
              </View>
              
              <View style={styles.summaryItem}>
                <Icon name="psychology" size={20} color={COLORS.success} />
                <Text variant="bodySmall" style={styles.summaryLabel}>Behavior Score</Text>
                <Text variant="bodyLarge" style={styles.summaryValue}>
                  {dailyProgress.behaviorScore}%
                </Text>
              </View>
            </View>

            {dailyProgress.notes && (
              <View style={styles.notesSection}>
                <Text variant="bodyMedium" style={styles.notesLabel}>Notes:</Text>
                <Text variant="bodyMedium" style={styles.notesText}>
                  "{dailyProgress.notes}"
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
        icon="add"
        style={styles.fab}
        onPress={() => {/* TODO: Add new goal */}}
        label="New Goal"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  overviewCard: {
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
    marginBottom: SIZES.lg,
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
  overallProgress: {
    marginTop: SIZES.md,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  progressLabel: {
    fontWeight: '500',
    color: COLORS.onSurface,
  },
  progressValue: {
    fontWeight: '600',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
  goalsCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  goalsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activeChip: {
    backgroundColor: COLORS.primary + '20',
  },
  goalItem: {
    padding: SIZES.md,
    borderRadius: SIZES.buttonRadius,
    marginBottom: SIZES.md,
    backgroundColor: COLORS.surface,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SIZES.md,
  },
  goalTitleSection: {
    flex: 1,
  },
  goalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.xs,
  },
  goalTypeIcon: {
    marginRight: SIZES.sm,
  },
  goalTitle: {
    fontWeight: '600',
    color: COLORS.onSurface,
    flex: 1,
  },
  streakChip: {
    height: 20,
    marginLeft: SIZES.sm,
  },
  goalDescription: {
    color: COLORS.placeholder,
    lineHeight: 18,
  },
  goalProgress: {
    marginTop: SIZES.sm,
  },
  goalProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  goalProgressText: {
    fontWeight: '500',
    color: COLORS.onSurface,
  },
  goalStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalStatusText: {
    marginLeft: SIZES.xs,
    fontSize: 12,
    fontWeight: '500',
  },
  goalProgressBar: {
    height: 6,
    borderRadius: 3,
    marginBottom: SIZES.sm,
  },
  goalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalDeadline: {
    color: COLORS.placeholder,
  },
  summaryCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SIZES.md,
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryLabel: {
    color: COLORS.placeholder,
    marginVertical: SIZES.xs,
  },
  summaryValue: {
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  notesSection: {
    marginTop: SIZES.md,
    padding: SIZES.md,
    backgroundColor: COLORS.background,
    borderRadius: SIZES.buttonRadius,
  },
  notesLabel: {
    fontWeight: '500',
    color: COLORS.onSurface,
    marginBottom: SIZES.xs,
  },
  notesText: {
    color: COLORS.placeholder,
    fontStyle: 'italic',
    lineHeight: 20,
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

export default GoalsScreen;
