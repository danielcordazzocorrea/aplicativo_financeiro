import { Title } from '@/components/title';
import { StatusBar } from 'expo-status-bar';
import { Text, View, ScrollView } from 'react-native';
import { styles } from './styles';
import { Button } from '@/components/button';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Title title="New Age" />
        <Text style={styles.title}>
          Welcome to the New Age App!
        </Text>
        <Button
          title="Sign In"
          onPress={() => router.push('/login')}
        />

        <Button
          title="Sign Up"
          onPress={() => router.push('/registrer')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
