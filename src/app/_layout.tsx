import {View, Text} from 'react-native'
import {Slot, Tabs,Stack} from 'expo-router'
import {FontAwesome} from '@expo/vector-icons'

export default function Layout() {
    return (
       < Stack>
            <Stack.Screen name="index" options={{headerShown: false}}/>
            <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
       </Stack>

        
    )
}