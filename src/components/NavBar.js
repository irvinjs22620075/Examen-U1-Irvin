import React from 'react';
import { useState } from 'react';
import { View } from 'react-native';
import { BottomNavigation, Text, Provider } from 'react-native-paper';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';

import Home from '../pages/Home';
import PaperUi from '../pages/PaperUi';
import Listas from './List';



function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Home/>
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={{ flex:1, }}>
      
      <PaperUi/>
  </View>
  );
}


export default function NavBar() {
  const [index, setIndex] = useState(0);

  const routes = [
    { key: 'home', title: 'Home', icon: 'home' },
    { key: 'news', title: 'News', icon: 'newspaper' },
    
  ];

  const renderScene = ({ route }) => {

    switch (route.key) {

      case 'home':
        return <HomeScreen />;
        
      case 'news':
        return <SettingsScreen />;


      default:
        return null;
    }
  };

  return (
    <Provider>
      {renderScene({ route: routes[index] })}
      <BottomNavigation.Bar
        navigationState={{ index, routes }}
        onTabPress={({ route }) => {
          const newIndex = routes.findIndex((r) => r.key === route.key);
          if (newIndex !== -1) {
            setIndex(newIndex);
          }
        }}
        renderIcon={({ route, color }) => (
          <Icon name={route.icon} size={24} color={color} />
        )}
        getLabelText={({ route }) => route.title}
      />
    </Provider>
  );
}