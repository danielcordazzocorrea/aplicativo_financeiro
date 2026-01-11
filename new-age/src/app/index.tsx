import { Title } from '@/components/title';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { styles } from './styles';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1A237E" style="light" />
        <View>
            <Title title="New Age" />
        </View>
        <Text style={styles.title}>Welcome to the New Age App!</Text>
    </View>
    );
}