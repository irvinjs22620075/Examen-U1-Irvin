import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Home from './src/pages/Home';
import { PaperProvider } from 'react-native-paper';
import PaperUi from './src/pages/PaperUi';
import NavBar from './src/components/NavBar';
import { NavigationContainer } from '@react-navigation/native';


import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Listas from './src/components/List';


export default function App() {
  return (
    // <View style={styles.container}>
    //   <Home/>
    // </View>
    <PaperProvider>
    // {/* <PaperUi/> */}
      <NavBar />
    </PaperProvider>



  );
}

