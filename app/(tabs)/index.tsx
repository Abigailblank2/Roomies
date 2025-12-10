import { View, Text, StyleSheet, Button } from 'react-native';

export default function HomeScreen() {
  return (
    // 1. The Main Container (The "Box" holding everything)
    <View style={styles.container}>

      {/* 2. Text Elements */}
      <Text style={styles.title}>Hello!</Text>
      <Text style={styles.subtitle}>This is your home screen.</Text>

      {/* 3. A Button */}
      <View style={styles.buttonBox}>
        <Button
          title="Press Me"
          color="#6B408F"
          onPress={() => alert('you win!')}
        />
        <Button
          title="No! Press Me"
          color="#6B408F"
          onPress={() => alert('you lose!')}
          />
      </View>

    </View>
  );
}

// 4. The Styles (The "Makeup")
const styles = StyleSheet.create({
  container: {
    flex: 1,                 // Fill the whole screen
    backgroundColor: '#FFF9E5', // White background
    alignItems: 'center',    // Center items horizontally (left/right)
    justifyContent: 'center',// Center items vertically (up/down)
  },
  title: {
    fontSize: 32,            // Big text
    fontWeight: 'bold',      // Bold text
    marginBottom: 10,        // Space below the title
  },
  subtitle: {
    fontSize: 18,
    color: 'gray',
    marginBottom: 20,        // Space below the subtitle
  },
  buttonBox: {
    marginTop: 10,
  }
});