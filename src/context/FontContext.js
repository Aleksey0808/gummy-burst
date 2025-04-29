import React, { createContext, useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useFonts, LilitaOne_400Regular, LilitaOne_700Bold, LilitaOne_900Bold } from '@expo-google-fonts/lilita-one'; 

const FontContext = createContext();

export const FontProvider = ({ children }) => {
  const [fontsLoaded] = useFonts({
    LilitaOne_400Regular,
    // LilitaOne_700Bold,
    // LilitaOne_900Bold
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <FontContext.Provider
      value={{
        regular: 'LilitaOne_400Regular', 
        medium: 'LilitaOne_700Bold', 
        bold: 'LilitaOne_900Bold', 
      }}
    >
      {children}
    </FontContext.Provider>
  );
};

export const useFont = () => useContext(FontContext);
