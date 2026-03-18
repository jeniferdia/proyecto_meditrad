import React,{useState} from 'react';
import { View,Text,TouchableOpacity, TextInput, StyleSheet,Image} from 'react-native';




export default function nuevo_usuario({navigation}) {
  const[Usuario,setUsuario]=useState('');
   const[password,setPassword]=useState('');

   const handlelogin = () =>{
    console.log("Usuario:",usuario);
    console.log("Contraseña",password);
   }}