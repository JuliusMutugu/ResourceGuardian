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
  Button,
  Divider,
  FAB,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SIZES, EXPENSE_CATEGORIES } from '../constants';
import type { Transaction, SavingsGoal } from '../types';

const { width } = Dimensions.get('window');

interface FinancialSummary {
  totalBalance: number;
  monthlySpending: number;
  monthlyBudget: number;
  savingsTotal: number;
  lastTransactions: Transaction[];
  topCategories: { category: string; amount: number; percentage: number }[];
}

const FinancesScreen: React.FC = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [summary, setSummary] = useState<FinancialSummary>({
    totalBalance: 45000,
    monthlySpending: 32500,
    monthlyBudget: 50000,
    savingsTotal: 125000,
    lastTransactions: [
      {
        id: '1',
        amount: 850,
        category: 'food',
        description: 'Lunch at Java House',
        date: new Date(),
        type: 'expense',
        source: 'mpesa',
        mpesaCode: 'QBK123456'
      },
      {
        id: '2',
        amount: 200,
        category: 'transport',
        description: 'Matatu fare',
        date: new Date(Date.now() - 3600000),
        type: 'expense',
        source: 'manual'
      }
    ],
    topCategories: [
      { category: 'food', amount: 12500, percentage: 38 },
      { category: 'transport', amount: 8200, percentage: 25 },
      { category: 'entertainment', amount: 5800, percentage: 18 },
    ]
  });

  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([
    {
      id: '1',
      name: 'Emergency Fund',
      targetAmount: 100000,
      currentAmount: 65000,
      deadline: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      isLocked: true,
      category: 'emergency'
    },
    {
      id: '2',
      name: 'New Laptop',
      targetAmount: 80000,
      currentAmount: 32000,
      deadline: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
      isLocked: false,
      category: 'purchase'
    }
  ]);

  useEffect(() => {
    loadFinancialData();
  }, []);

  const loadFinancialData = async () => {
    // TODO: Load real data from storage and M-Pesa integration
    console.log('Loading financial data...');
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    loadFinancialData().then(() => {
      setRefreshing(false);
    });
  }, []);

  const getBudgetStatus = (spent: number, budget: number) => {
    const percentage = spent / budget;
    if (percentage <= 0.7) return { color: COLORS.success, text: 'Good' };
    if (percentage <= 0.9) return { color: COLORS.warning, text: 'Careful' };
    return { color: COLORS.error, text: 'Overspent' };
  };

  const getCategoryIcon = (category: string) => {
    const categoryData = EXPENSE_CATEGORIES.find(c => c.key === category);
    return categoryData?.icon || 'category';
  };

  const getCategoryColor = (category: string) => {
    const categoryData = EXPENSE_CATEGORIES.find(c => c.key === category);
    return categoryData?.color || COLORS.placeholder;
  };

  const formatCurrency = (amount: number) => {
    return `KES ${amount.toLocaleString()}`;
  };

  return (
    <View style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Financial Overview */}
        <Card style={styles.overviewCard} mode="elevated">
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Financial Overview
            </Text>
            <Divider style={styles.divider} />
            
            <View style={styles.balanceContainer}>
              <View style={styles.balanceItem}>
                <Text variant="bodySmall" style={styles.balanceLabel}>
                  Available Balance
                </Text>
                <Text variant="headlineMedium" style={[styles.balanceValue, { color: COLORS.success }]}>
                  {formatCurrency(summary.totalBalance)}
                </Text>
              </View>
              
              <View style={styles.balanceItem}>
                <Text variant="bodySmall" style={styles.balanceLabel}>
                  Total Savings
                </Text>
                <Text variant="headlineMedium" style={[styles.balanceValue, { color: COLORS.primary }]}>
                  {formatCurrency(summary.savingsTotal)}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Monthly Budget Progress */}
        <Card style={styles.budgetCard} mode="elevated">
          <Card.Content>
            <View style={styles.budgetHeader}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Monthly Budget
              </Text>
              <Chip
                icon="trending-up"
                style={[styles.statusChip, { 
                  backgroundColor: getBudgetStatus(summary.monthlySpending, summary.monthlyBudget).color + '20' 
                }]}
              >
                {getBudgetStatus(summary.monthlySpending, summary.monthlyBudget).text}
              </Chip>
            </View>
            
            <View style={styles.budgetProgress}>
              <View style={styles.budgetAmounts}>
                <Text variant="bodyLarge" style={styles.spentAmount}>
                  {formatCurrency(summary.monthlySpending)}
                </Text>
                <Text variant="bodyMedium" style={styles.budgetTotal}>
                  of {formatCurrency(summary.monthlyBudget)}
                </Text>
              </View>
              
              <ProgressBar
                progress={summary.monthlySpending / summary.monthlyBudget}
                color={getBudgetStatus(summary.monthlySpending, summary.monthlyBudget).color}
                style={styles.budgetProgressBar}
              />
              
              <Text variant="bodySmall" style={styles.remainingAmount}>
                {formatCurrency(summary.monthlyBudget - summary.monthlySpending)} remaining
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Top Spending Categories */}
        <Card style={styles.categoriesCard} mode="elevated">
          <Card.Content>
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Top Spending Categories
            </Text>
            <Divider style={styles.divider} />
            
            {summary.topCategories.map((category, index) => (
              <View key={category.category} style={styles.categoryItem}>
                <View style={styles.categoryInfo}>
                  <Surface style={[styles.categoryIcon, { backgroundColor: getCategoryColor(category.category) + '20' }]}>
                    <Icon 
                      name={getCategoryIcon(category.category)} 
                      size={24} 
                      color={getCategoryColor(category.category)} 
                    />
                  </Surface>
                  <View style={styles.categoryDetails}>
                    <Text variant="bodyLarge" style={styles.categoryName}>
                      {EXPENSE_CATEGORIES.find(c => c.key === category.category)?.label || category.category}
                    </Text>
                    <Text variant="bodySmall" style={styles.categoryAmount}>
                      {formatCurrency(category.amount)}
                    </Text>
                  </View>
                </View>
                <Text variant="bodyMedium" style={styles.categoryPercentage}>
                  {category.percentage}%
                </Text>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Savings Goals */}
        <Card style={styles.savingsCard} mode="elevated">
          <Card.Content>
            <View style={styles.savingsHeader}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Savings Goals
              </Text>
              <IconButton
                icon="add"
                iconColor={COLORS.primary}
                size={20}
                onPress={() => {/* TODO: Add new savings goal */}}
              />
            </View>
            <Divider style={styles.divider} />
            
            {savingsGoals.map((goal) => (
              <Surface key={goal.id} style={styles.goalItem} elevation={1}>
                <View style={styles.goalHeader}>
                  <View style={styles.goalInfo}>
                    <Text variant="bodyLarge" style={styles.goalName}>
                      {goal.name}
                    </Text>
                    {goal.isLocked && (
                      <Icon name="lock" size={16} color={COLORS.warning} style={styles.lockIcon} />
                    )}
                  </View>
                  <Text variant="bodyMedium" style={styles.goalProgress}>
                    {formatCurrency(goal.currentAmount)} / {formatCurrency(goal.targetAmount)}
                  </Text>
                </View>
                
                <ProgressBar
                  progress={goal.currentAmount / goal.targetAmount}
                  color={COLORS.success}
                  style={styles.goalProgressBar}
                />
                
                <View style={styles.goalFooter}>
                  <Text variant="bodySmall" style={styles.goalPercentage}>
                    {Math.round((goal.currentAmount / goal.targetAmount) * 100)}% complete
                  </Text>
                  {goal.deadline && (
                    <Text variant="bodySmall" style={styles.goalDeadline}>
                      Due: {goal.deadline.toLocaleDateString()}
                    </Text>
                  )}
                </View>
              </Surface>
            ))}
          </Card.Content>
        </Card>

        {/* Recent Transactions */}
        <Card style={styles.transactionsCard} mode="elevated">
          <Card.Content>
            <View style={styles.transactionsHeader}>
              <Text variant="titleMedium" style={styles.sectionTitle}>
                Recent Transactions
              </Text>
              <Button mode="text" onPress={() => {/* TODO: View all transactions */}}>
                View All
              </Button>
            </View>
            <Divider style={styles.divider} />
            
            {summary.lastTransactions.map((transaction) => (
              <View key={transaction.id} style={styles.transactionItem}>
                <Surface style={[styles.transactionIcon, { backgroundColor: getCategoryColor(transaction.category) + '20' }]}>
                  <Icon 
                    name={getCategoryIcon(transaction.category)} 
                    size={20} 
                    color={getCategoryColor(transaction.category)} 
                  />
                </Surface>
                
                <View style={styles.transactionDetails}>
                  <Text variant="bodyMedium" style={styles.transactionDescription}>
                    {transaction.description}
                  </Text>
                  <View style={styles.transactionMeta}>
                    <Text variant="bodySmall" style={styles.transactionTime}>
                      {transaction.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </Text>
                    {transaction.source === 'mpesa' && (
                      <Chip icon="phone" textStyle={{ fontSize: 10 }} style={styles.mpesaChip}>
                        M-Pesa
                      </Chip>
                    )}
                  </View>
                </View>
                
                <Text variant="bodyLarge" style={[styles.transactionAmount, { 
                  color: transaction.type === 'expense' ? COLORS.error : COLORS.success 
                }]}>
                  {transaction.type === 'expense' ? '-' : '+'}{formatCurrency(transaction.amount)}
                </Text>
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Add some bottom padding */}
        <View style={styles.bottomPadding} />
      </ScrollView>

      {/* Floating Action Button */}
      <FAB
        icon="add"
        style={styles.fab}
        onPress={() => {/* TODO: Add new transaction */}}
        label="Add Transaction"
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
  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  balanceItem: {
    flex: 1,
    alignItems: 'center',
  },
  balanceLabel: {
    color: COLORS.placeholder,
    marginBottom: SIZES.xs,
  },
  balanceValue: {
    fontWeight: '700',
  },
  budgetCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  budgetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusChip: {
    alignSelf: 'flex-start',
  },
  budgetProgress: {
    marginTop: SIZES.sm,
  },
  budgetAmounts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: SIZES.sm,
  },
  spentAmount: {
    fontWeight: '700',
    color: COLORS.onSurface,
  },
  budgetTotal: {
    color: COLORS.placeholder,
  },
  budgetProgressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: SIZES.sm,
  },
  remainingAmount: {
    textAlign: 'center',
    color: COLORS.placeholder,
  },
  categoriesCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.sm,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  categoryDetails: {
    flex: 1,
  },
  categoryName: {
    fontWeight: '500',
    color: COLORS.onSurface,
  },
  categoryAmount: {
    color: COLORS.placeholder,
  },
  categoryPercentage: {
    fontWeight: '600',
    color: COLORS.onSurface,
  },
  savingsCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  savingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  goalItem: {
    padding: SIZES.md,
    borderRadius: SIZES.buttonRadius,
    marginBottom: SIZES.sm,
    backgroundColor: COLORS.surface,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.sm,
  },
  goalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  goalName: {
    fontWeight: '500',
    color: COLORS.onSurface,
  },
  lockIcon: {
    marginLeft: SIZES.xs,
  },
  goalProgress: {
    color: COLORS.placeholder,
    fontSize: 12,
  },
  goalProgressBar: {
    height: 6,
    borderRadius: 3,
    marginBottom: SIZES.sm,
  },
  goalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  goalPercentage: {
    color: COLORS.success,
    fontWeight: '500',
  },
  goalDeadline: {
    color: COLORS.placeholder,
  },
  transactionsCard: {
    marginHorizontal: SIZES.md,
    marginBottom: SIZES.md,
    borderRadius: SIZES.cardRadius,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.sm,
  },
  transactionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SIZES.md,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontWeight: '500',
    color: COLORS.onSurface,
    marginBottom: SIZES.xs,
  },
  transactionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionTime: {
    color: COLORS.placeholder,
    marginRight: SIZES.sm,
  },
  mpesaChip: {
    height: 20,
    backgroundColor: COLORS.success + '20',
  },
  transactionAmount: {
    fontWeight: '600',
    fontSize: 16,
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

export default FinancesScreen;
