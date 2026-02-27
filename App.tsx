/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import StackNavigationRoutes from './src/Nabigation/StackNavigationRoutes';
import { Provider } from 'react-redux';
import store from './src/Storage/store';


function App() {

  return (
    <Provider store={store}>
      <StackNavigationRoutes />
    </Provider>
  );
}

export default App;
