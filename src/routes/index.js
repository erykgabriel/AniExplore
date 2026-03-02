import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home';
import Details from '../screens/Details';

const Stack = createStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} options={{ title: 'AniExplore' }} />
      <Stack.Screen name="Details" component={Details} options={{ title: 'Detalhes' }} />
    </Stack.Navigator>
  );
}