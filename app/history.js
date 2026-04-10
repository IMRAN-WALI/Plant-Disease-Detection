import { StyleSheet, Text, View } from 'react-native';
import ScreenBackground from '../components/ScreenBackground';

export default function History() {
  return (
    <ScreenBackground>
      <View style={styles.container}>
        <Text style={styles.heading}>Detection History</Text>

        <View style={styles.card}>
          <Text style={styles.cardText}>Tomato - Early Blight</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardText}>Capsicum - Late Blight</Text>
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent', // ⭐ REQUIRED for bg image
    padding: 20,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
  },
  cardText: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '500',
  },
});
