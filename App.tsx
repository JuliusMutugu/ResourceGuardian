import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';

// Simple app component for testing
function App(): React.JSX.Element {
  return (
    <PaperProvider theme={MD3LightTheme}>
      <View style={styles.container}>
        <Text style={styles.title}>🛡️ Resource Guardian</Text>
        <Text style={styles.subtitle}>Your Personal Resource Management Companion</Text>
        <Text style={styles.description}>
          Ready to help you manage finances, control behavior, and achieve your goals!
        </Text>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#1976D2',
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default App;
