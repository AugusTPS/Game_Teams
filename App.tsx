import { Roboto_400Regular, Roboto_700Bold, useFonts } from '@expo-google-fonts/roboto';
import { ThemeProvider } from 'styled-components/native';
import { Groups } from '@screens/Groups';

import theme from './src/theme';
import { ActivityIndicator, Platform, SafeAreaViewBase, StatusBar, View } from 'react-native';
import { Loading } from '@components/Loading/index';
import { Players } from '@screens/Players';
import { SafeAreaView } from 'react-native';
import { Container } from '@components/Header/styles';

export default function App() {
  const [fontsLoaded] = useFonts({ Roboto_400Regular,Roboto_700Bold })

  const containerStyle = { 
    flex: 1,
    backGroundColor: theme.COLORS.GRAY_600,
    paddingTop: 12,
  }

  return (

    <ThemeProvider theme={theme}>
      <StatusBar 
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />
      
      <View style={containerStyle}>
      {/* { fontsLoaded ? <Groups /> : <Loading  />} */}
      {/* { fontsLoaded ? <NewGroup /> : <Loading  />} */}
      { fontsLoaded ? <Players /> : <Loading  />}
      </View>
      
    </ThemeProvider>
  )
  }



