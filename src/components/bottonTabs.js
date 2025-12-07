import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../pages/Home';
import PaperUi from '../pages/PaperUi';
import Listas from './List';

const Tab = createBottomTabNavigator();

export default function bottomTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name='Home' component={Home} />
      <Tab.Screen name='Profile' component={PaperUi} />
      <Tab.Screen name='Profile' component={Listas} />

    </Tab.Navigator>
  );
}