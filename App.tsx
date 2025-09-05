import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Ionicons} from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

//create screens for our app
function HomeScreen(){
  return (
    <View style ={styles.container}>
      <StatusBar style = 'auto'/>
      <Text style ={styles.title}>📱Welcome to our book app</Text>
      <Text style ={styles.subtitle}>A minimal example of the book app</Text>
    </View>
  );
}

//book screen here below
function BookScreen(){
  return (
    <View style ={styles.container}>
      <StatusBar style = 'auto'/>
      <Text style ={styles.title}>📱Book page is currently in progress...</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name = "Home" component = {HomeScreen}/>
        <Tab.Screen name = "Books" component = {BookScreen}/>
      </Tab.Navigator>
      <StatusBar style = 'auto' />
    </NavigationContainer>
  );
}
    

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#f47ae6e7',
    padding: 20,
  },
  title:{
    fontSize: 26,
    fontStyle: 'italic',
    fontWeight: 'bold',
    color: '#007bffd5',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 22,
    marginBottom: 8,
    textAlign: 'center',
  },
});
