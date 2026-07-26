// isaac concepcion peralta 2023-1932
import {useState} from 'react';
import {Alert, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {router} from 'expo-router';

export default function FormularioScreen(){
   const [nombre, setNombre] = useState('');
   const [apellido, setApellido] = useState('');
   const [latitud, setLatitud] = useState('');
   const [longitud, setLongitud] = useState('');

  function irAlMapa(){
    const latitude = Number(latitud.trim());
    const longitude = Number(longitud.trim());

    if(!nombre.trim() || !apellido.trim() || !latitud.trim() || !longitud.trim()){
      Alert.alert('Campos incompletos', 'Completa todos los campos para continuar.');
      return;
    }
    
    if(latitude < -90 || latitude > 90){
      Alert.alert('Latitud invalida', 'La latitud debe estar entre -90 y 90.');
      return;
    }

    if(longitude < -180 || longitude > 180){
      Alert.alert('Longitud invalida', 'La longitud debe estar entre -180 y 180.');
      return;
    }

    router.push({
      pathname: '/mapa',
      params: {
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        latitud: latitude.toString(),
        longitud: longitude.toString(),
      },
    });
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Consulta una ubicacion</Text>
        <Text style={styles.subtitle}>Ingresa tus datos y las coordenadas que deseas ver en el mapa.</Text>

        <TextInput accessibilityLabel="Nombre" autoCapitalize="words" onChangeText={setNombre} placeholder="Nombre" style={styles.input} value={nombre} />
        <TextInput accessibilityLabel="Apellido" autoCapitalize="words" onChangeText={setApellido} placeholder="Apellido" style={styles.input} value={apellido} />
        <TextInput accessibilityLabel="Latitud" keyboardType="decimal-pad" onChangeText={setLatitud} placeholder="Latitud, por ejemplo: 18.4861" style={styles.input} value={latitud} />
        <TextInput accessibilityLabel="Longitud" keyboardType="decimal-pad" onChangeText={setLongitud} placeholder="Longitud, por ejemplo: -69.9312" style={styles.input} value={longitud} />

        <Pressable onPress={irAlMapa} style={styles.button}>
          <Text style={styles.buttonText}>Siguiente</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 24 },
    content: { gap: 14 },
    title: { fontSize: 28, fontWeight: '700', color: '#172033' },
    subtitle: { fontSize: 16, color: '#172033' },
    input: { backgroundColor: '#FFFFFF', borderColor: '#D1D5DB', borderRadius: 8, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
    button: { backgroundColor: '#2563EB', borderRadius: 8, paddingVertical: 12, alignItems: 'center' },
    buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
});