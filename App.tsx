import { Roboto_400Regular, Roboto_700Bold, useFonts } from '@expo-google-fonts/roboto';
import { ThemeProvider } from 'styled-components/native';

import { Groups } from '@screens/Groups';

import theme from './src/theme';
import { ActivityIndicator, StatusBar } from 'react-native';
import { Loading } from '@components/Loading/index';
import { Players } from '@screens/Players/Index';

export default function App() {
  const [fontsLoaded] = useFonts({ Roboto_400Regular,Roboto_700Bold })
  return (
    <ThemeProvider theme={theme}>
      <StatusBar 
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      {/* { fontsLoaded ? <Groups /> : <Loading  />} */}
      {/* { fontsLoaded ? <NewGroup /> : <Loading  />} */}
      { fontsLoaded ? <Players /> : <Loading  />}
      
    </ThemeProvider>
  );
}


