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
  Switch,
  Button,
  Chip,
  ProgressBar,
  List,
  Divider,
  IconButton,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, SOCIAL_MEDIA_APPS } from '../constants';
import type { AppUsage, ContentBlockRule, BehaviorControlSettings } from '../types';

interface BehaviorStats {
  todayScreenTime: number;
  socialMediaTime: number;
  blockedAttempts: number;
  longestStreak: number;
  appsBlocked: string[];
  weeklyAverage: number;
}

const BehaviorControlScreen: React.FC = () => {
  const [settings, setSettings] = useState<BehaviorControlSettings>({
    socialMediaTimeLimit: 30,
    contentBlockingEnabled: true,
    strictMode: false,
    warningThreshold: 75,
  });

  const [stats, setStats] = useState<BehaviorStats>({
    todayScreenTime: 245,
    socialMediaTime: 18,
    blockedAttempts: 3,
    longestStreak: 5,
    appsBlocked: ['Instagram', 'TikTok', 'Facebook'],
    weeklyAverage: 22,
  });

  const [appUsage, setAppUsage] = useState<AppUsage[]>([
    {
      id: '1',
      appName: 'Instagram',
      packageName: 'com.instagram.android',
      duration: 12,
      date: new Date(),
      category: 'social_media',
      blocked: false,
      warningShown: true,
    },
    {
      id: '2',
      appName: 'TikTok',
      packageName: 'com.zhiliaoapp.musically',
      duration: 6,
      date: new Date(),
      category: 'social_media',
      blocked: false,
      warningShown: false,
    },
  ]);

  useEffect(() => {
    loadBehaviorData();
  }, []);

  const loadBehaviorData = async () => {
    // TODO: Load real app usage data and settings
    console.log('Loading behavior control data...');
  };

  const updateTimeLimit = (newLimit: number) => {
    if (newLimit <= 60 && newLimit >= 0) {
      setSettings(prev => ({
        ...prev,
        socialMediaTimeLimit: newLimit,
      }));
      // TODO: Save to storage
    }
  };

  const toggleContentBlocking = () => {
    setSettings(prev => ({
      ...prev,
      contentBlockingEnabled: !prev.contentBlockingEnabled,
    }));
    // TODO: Save to storage and update blocking rules
  };

  const toggleStrictMode = () => {
    if (!settings.strictMode) {
      Alert.alert(
        'Enable Strict Mode?',
        'Strict mode will completely block access to flagged content and apps. This cannot be easily disabled.',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Enable', 
            style: 'destructive',
            onPress: () => {
              setSettings(prev => ({
                ...prev,
                strictMode: true,
              }));
            }
          },
        ]
      );
    } else {
      Alert.alert(
        'Disable Strict Mode?',
        'This will allow you to access blocked content with warnings instead of complete blocks.',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Disable', 
            onPress: () => {
              setSettings(prev => ({
                ...prev,
                strictMode: false,
              }));
            }
          },
        ]
      );
    }
  };

  const resetDailyStats = () => {
    Alert.alert(
      'Reset Daily Stats?',
      'This will reset your today\'s usage statistics. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reset', 
          style: 'destructive',
          onPress: () => {
            setStats(prev => ({
              ...prev,
              todayScreenTime: 0,
              socialMediaTime: 0,
              blockedAttempts: 0,
            }));
          }
        },
      ]
    );
  };

  const getUsageColor = (time: number, limit: number) => {
    const percentage = time / limit;
    if (percentage <= 0.7) return COLORS.success;
    if (percentage <= 0.9) return COLORS.warning;
    return COLORS.error;
  };

  const getStreakColor = (streak: number) => {
    if (streak >= 7) return COLORS.success;
    if (streak >= 3) return COLORS.warning;
    return COLORS.placeholder;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Today's Overview */}
      <Card style={styles.overviewCard} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Today's Control Status
          </Text>
          <Divider style={styles.divider} />
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Icon name="access-time" size={24} color={getUsageColor(stats.socialMediaTime, settings.socialMediaTimeLimit)} />
              <Text variant="bodySmall" style={styles.statLabel}>Social Media</Text>
              <Text variant="headlineSmall" style={[styles.statValue, { color: getUsageColor(stats.socialMediaTime, settings.socialMediaTimeLimit) }]}>
                {stats.socialMediaTime}min
              </Text>
              <Text variant="bodySmall" style={styles.statSubtext}>
                of {settings.socialMediaTimeLimit}min
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Icon name="block" size={24} color={COLORS.error} />
              <Text variant="bodySmall" style={styles.statLabel}>Blocked</Text>
              <Text variant="headlineSmall" style={[styles.statValue, { color: COLORS.error }]}>
                {stats.blockedAttempts}
              </Text>
              <Text variant="bodySmall" style={styles.statSubtext}>
                attempts today
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Icon name="trending-up" size={24} color={getStreakColor(stats.longestStreak)} />
              <Text variant="bodySmall" style={styles.statLabel}>Streak</Text>
              <Text variant="headlineSmall" style={[styles.statValue, { color: getStreakColor(stats.longestStreak) }]}>
                {stats.longestStreak}
              </Text>
              <Text variant="bodySmall" style={styles.statSubtext}>
                days strong
              </Text>
            </View>
          </View>

          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text variant="bodyMedium" style={styles.progressLabel}>
                Social Media Usage
              </Text>
              <Text variant="bodySmall" style={styles.progressPercentage}>
                {Math.round((stats.socialMediaTime / settings.socialMediaTimeLimit) * 100)}%
              </Text>
            </View>
            <ProgressBar
              progress={stats.socialMediaTime / settings.socialMediaTimeLimit}
              color={getUsageColor(stats.socialMediaTime, settings.socialMediaTimeLimit)}
              style={styles.progressBar}
            />
            <Text variant="bodySmall" style={styles.remainingTime}>
              {Math.max(0, settings.socialMediaTimeLimit - stats.socialMediaTime)} minutes remaining
            </Text>
          </View>
        </Card.Content>
      </Card>

      {/* Control Settings */}
      <Card style={styles.settingsCard} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Control Settings
          </Text>
          <Divider style={styles.divider} />
          
          {/* Content Blocking Toggle */}
          <List.Item
            title="Content Blocking"
            description="Block inappropriate content across all apps"
            left={(props) => <Icon {...props} name="security" size={24} color={COLORS.primary} />}
            right={() => (
              <Switch
                value={settings.contentBlockingEnabled}
                onValueChange={toggleContentBlocking}
                thumbColor={settings.contentBlockingEnabled ? COLORS.primary : COLORS.disabled}
                trackColor={{ false: COLORS.border, true: COLORS.primary + '40' }}
              />
            )}
            style={styles.listItem}
          />
          
          {/* Strict Mode Toggle */}
          <List.Item
            title="Strict Mode"
            description="Complete blocking with no override options"
            left={(props) => <Icon {...props} name="gpp-bad" size={24} color={settings.strictMode ? COLORS.error : COLORS.placeholder} />}
            right={() => (
              <Switch
                value={settings.strictMode}
                onValueChange={toggleStrictMode}
                thumbColor={settings.strictMode ? COLORS.error : COLORS.disabled}
                trackColor={{ false: COLORS.border, true: COLORS.error + '40' }}
              />
            )}
            style={styles.listItem}
          />
          
          {/* Time Limit Adjustment */}
          <View style={styles.timeLimitSection}>
            <Text variant="bodyLarge" style={styles.timeLimitLabel}>
              Daily Social Media Limit
            </Text>
            <View style={styles.timeLimitControls}>
              <IconButton
                icon="remove"
                iconColor={COLORS.primary}
                size={20}
                onPress={() => updateTimeLimit(Math.max(0, settings.socialMediaTimeLimit - 5))}
                disabled={settings.socialMediaTimeLimit <= 0}
              />
              <Surface style={styles.timeLimitDisplay} elevation={1}>
                <Text variant="headlineSmall" style={styles.timeLimitValue}>
                  {settings.socialMediaTimeLimit}
                </Text>
                <Text variant="bodySmall" style={styles.timeLimitUnit}>
                  minutes
                </Text>
              </Surface>
              <IconButton
                icon="add"
                iconColor={COLORS.primary}
                size={20}
                onPress={() => updateTimeLimit(Math.min(60, settings.socialMediaTimeLimit + 5))}
                disabled={settings.socialMediaTimeLimit >= 60}
              />
            </View>
            <Text variant="bodySmall" style={styles.timeLimitNote}>
              Maximum allowed: 60 minutes
            </Text>
          </View>
        </Card.Content>
      </Card>

      {/* App Usage Today */}
      <Card style={styles.usageCard} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            App Usage Today
          </Text>
          <Divider style={styles.divider} />
          
          {appUsage.length > 0 ? (
            appUsage.map((app) => (
              <View key={app.id} style={styles.appUsageItem}>
                <View style={styles.appInfo}>
                  <Surface style={[styles.appIcon, { backgroundColor: COLORS.primary + '20' }]}>
                    <Icon name="smartphone" size={20} color={COLORS.primary} />
                  </Surface>
                  <View style={styles.appDetails}>
                    <Text variant="bodyMedium" style={styles.appName}>
                      {app.appName}
                    </Text>
                    <View style={styles.appMeta}>
                      <Text variant="bodySmall" style={styles.appTime}>
                        {app.duration} minutes
                      </Text>
                      {app.warningShown && (
                        <Chip icon="warning" textStyle={{ fontSize: 10 }} style={styles.warningChip}>
                          Warning Shown
                        </Chip>
                      )}
                    </View>
                  </View>
                </View>
                <ProgressBar
                  progress={app.duration / settings.socialMediaTimeLimit}
                  color={getUsageColor(app.duration, settings.socialMediaTimeLimit)}
                  style={styles.appProgressBar}
                />
              </View>
            ))
          ) : (
            <View style={styles.noDataContainer}>
              <Icon name="check-circle" size={48} color={COLORS.success} />
              <Text variant="bodyLarge" style={styles.noDataText}>
                Great job! No social media usage today.
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Blocked Apps & Content */}
      <Card style={styles.blockedCard} mode="elevated">
        <Card.Content>
          <View style={styles.blockedHeader}>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Blocked Today
            </Text>
            <Chip icon="shield-check" style={styles.blockedChip}>
              {stats.appsBlocked.length} blocked
            </Chip>
          </View>
          <Divider style={styles.divider} />
          
          {stats.appsBlocked.length > 0 ? (
            <View style={styles.blockedApps}>
              {stats.appsBlocked.map((appName, index) => (
                <Chip
                  key={index}
                  icon="block"
                  textStyle={{ fontSize: 12 }}
                  style={styles.blockedAppChip}
                >
                  {appName}
                </Chip>
              ))}
            </View>
          ) : (
            <View style={styles.noDataContainer}>
              <Icon name="verified-user" size={48} color={COLORS.success} />
              <Text variant="bodyLarge" style={styles.noDataText}>
                No blocked attempts today. Keep it up!
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Quick Actions */}
      <Card style={styles.actionsCard} mode="elevated">
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Quick Actions
          </Text>
          <Divider style={styles.divider} />
          
          <View style={styles.actionButtons}>
            <Button
              mode="outlined"
              icon="refresh"
              onPress={resetDailyStats}
              style={styles.actionButton}
            >
              Reset Stats
            </Button>
            
            <Button
              mode="outlined"
              icon="settings"
              onPress={() => {/* TODO: Open detailed settings */}}
              style={styles.actionButton}
            >
              Settings
            </Button>
          </View>
          
          <Button
            mode="contained"
            icon="psychology"
            onPress={() => {/* TODO: Open motivation/tips */}}
            style={styles.motivationButton}
          >
            Get Motivation Tips
          </Button>
        </Card.Content>
      </Card>

      {/* Add some bottom padding */}
      <View style={styles.bottomPadding} />
    </ScrollView>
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
    marginBottom: SIZES.xs,
  },
  statSubtext: {
    color: COLORS.placeholder,
    textAlign: 'center',
  },
  progressSection: {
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
  progressPercentage: {
    color: COLORS.placeholder,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: SIZES.sm,
  },
  remainingTime: {
    textAlign: 'center',
    color: COLORS.placeholder,
  },
  settingsCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  listItem: {
    paddingVertical: SIZES.sm,
  },
  timeLimitSection: {
    marginTop: SIZES.md,
    alignItems: 'center',
  },
  timeLimitLabel: {
    fontWeight: '500',
    color: COLORS.onSurface,
    marginBottom: SIZES.md,
  },
  timeLimitControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  timeLimitDisplay: {
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
    borderRadius: SIZES.buttonRadius,
    marginHorizontal: SIZES.md,
    alignItems: 'center',
    minWidth: 80,
  },
  timeLimitValue: {
    fontWeight: '700',
    color: COLORS.primary,
  },
  timeLimitUnit: {
    color: COLORS.placeholder,
  },
  timeLimitNote: {
    color: COLORS.placeholder,
    textAlign: 'center',
  },
  usageCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  appUsageItem: {
    marginBottom: SIZES.md,
  },
  appInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  appIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  appDetails: {
    flex: 1,
  },
  appName: {
    fontWeight: '500',
    color: COLORS.onSurface,
    marginBottom: SIZES.xs,
  },
  appMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appTime: {
    color: COLORS.placeholder,
    marginRight: SIZES.sm,
  },
  warningChip: {
    height: 20,
    backgroundColor: COLORS.warning + '20',
  },
  appProgressBar: {
    height: 4,
    borderRadius: 2,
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
  blockedCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  blockedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  blockedChip: {
    backgroundColor: COLORS.error + '20',
  },
  blockedApps: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.sm,
  },
  blockedAppChip: {
    backgroundColor: COLORS.error + '10',
    marginBottom: SIZES.sm,
  },
  actionsCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SIZES.md,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: SIZES.xs,
  },
  motivationButton: {
    backgroundColor: COLORS.primary,
  },
  bottomPadding: {
    height: SIZES.xl,
  },
});

export default BehaviorControlScreen;
