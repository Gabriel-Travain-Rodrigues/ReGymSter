import {Tabs} from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function TabsLayout() {
    return (
        
        <Tabs screenOptions={{headerShown: false, tabBarLabelPosition:"beside-icon"}}>
            <Tabs.Screen name="index" options={{title:"Exercícios",tabBarItemStyle:{flex:1}, tabBarIcon:()=><MaterialIcons name='list' />}}/>
            <Tabs.Screen name="user" options={{title:"User",tabBarItemStyle:{flex:1}, tabBarIcon:()=><MaterialIcons name='person' />}}/>
        </Tabs>
        
    );
}