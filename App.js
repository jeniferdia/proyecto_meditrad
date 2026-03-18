import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import ListaUsuario from './screens/ListaUsuario';
import Pantalla1 from "./screens/pantalla1";
import NuevaContrasena from "./screens/nueva_contrasena";
import NuevoUsuario from "./screens/nuevo_usuario"; 
import Pantalla2 from "./screens/pantalla2";
import Pantalla3 from "./screens/pantalla3";
import Pantalla4 from "./screens/pantalla4";
import Pantalla5 from "./screens/pantalla5";
import DetalleUsuario from './screens/DetalleUsuario';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName='pantalla1'
        screenOptions={{ headerShown: false }} 
      >
        <Stack.Screen name="pantalla1" component={Pantalla1}/>
        
        {}
        <Stack.Screen name="nueva_contrasena" component={NuevaContrasena}/>
        <Stack.Screen name="nuevo_usuario" component={NuevoUsuario} />
        
        <Stack.Screen name="pantalla2" component={Pantalla2}/>
        <Stack.Screen name="pantalla3" component={Pantalla3}/>
        <Stack.Screen name="pantalla4" component={Pantalla4}/>
        <Stack.Screen name="pantalla5" component={Pantalla5}/>
        
        <Stack.Screen name="ListaUsuario" component={ListaUsuario} />
        <Stack.Screen name="DetalleUsuario" component={DetalleUsuario}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}