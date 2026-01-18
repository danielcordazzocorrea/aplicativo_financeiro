import { Button } from '@/components/button';
import { Input } from '@/components/input';
import { Title } from '@/components/title';
import { MaterialIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { TouchableOpacity, View, ScrollView } from 'react-native';
import { styles } from './styles';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
    return (
        <SafeAreaView style={styles.screen}>
            <TouchableOpacity onPress={() => router.back()}>
                    <MaterialIcons name="arrow-back" size={35} color="white">
                    </MaterialIcons>
                </TouchableOpacity>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <View>
                        <Title title="Sign Up your account!" />
                    </View>
                    <Input placeholder="Email" keyboardType="email-address" />
                    <Input placeholder="Username" />
                    <Input placeholder="Password" secureTextEntry={true} />
                    <Input placeholder="Confirm Password" secureTextEntry={true} />
                    <Button title="Sign Up" onPress={ () => router.push('/home') }/>
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}
         