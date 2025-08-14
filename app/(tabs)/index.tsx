import { useState } from 'react';
import { TextInput, TouchableOpacity, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  const [score, setScore] = useState('');
  const [grade, setGrade] = useState('');

  const gradeRanges = [
    { letter: 'A+', min: 99},
    { letter: 'A', min: 90},
    { letter: 'B', min: 85 },
    { letter: 'C', min: 80 },
    { letter: 'D', min: 75 },
    { letter: 'F', min: 0 },
  ];

  const calculateGrade = () => {
    const numericScore = parseInt(score);

    if (isNaN(numericScore) || numericScore < 0 || numericScore > 100) {
      setGrade('❌ Invalid score. Please enter a number between 0 and 100.');
      return;
    }

    for (const range of gradeRanges) {
      if (numericScore >= range.min) {
        setGrade(`✅ Your grade is: ${range.letter}`);
        break;
      }
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#fce4ec', dark: '#8B004B' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }
    >
      {/* Header */}
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title" style={styles.headerText}>
          🎀 Grade Calculator 🎀
        </ThemedText>
      </ThemedView>

      {/* Main Card */}
      <View style={styles.card}>
        <Text style={styles.label}>Enter your grade (0-100):</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 85"
          placeholderTextColor="#b56c7c"
          keyboardType="numeric"
          value={score}
          onChangeText={setScore}
        />

        <TouchableOpacity style={styles.button} onPress={calculateGrade}>
          <Text style={styles.buttonText}>Calculate Grade</Text>
        </TouchableOpacity>

        {grade ? <Text style={styles.result}>{grade}</Text> : null}
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f8bbd0',
    marginBottom: 15,
  },
  headerText: {
    color: '#e91e63', // Pink version of Facebook's blue
    fontWeight: 'bold',
    fontSize: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
    marginHorizontal: 15,
    marginBottom: 20,
  },
  label: {
    fontWeight: '600',
    marginBottom: 8,
    color: '#8B004B',
  },
  input: {
    borderWidth: 1,
    borderColor: '#f8bbd0',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 15,
    color: '#333',
  },
  button: {
    backgroundColor: '#e91e63',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  result: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8B004B',
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
