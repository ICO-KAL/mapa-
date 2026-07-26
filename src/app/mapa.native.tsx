// isaac concepcion peralta 2023-1932
import {useEffect, useState} from 'react';
import{ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import * as Location from 'expo-location';
import MapView,{Callout,Marker,Region} from 'react-native-maps';
import { useLocalSearchParams } from 'expo-router/build/hooks/useLocalSearchParams';

const DEFAULT_LOCATION = 'Ubicacion no disponible';

export default function MapaScreen(){
     const { nombre='', apellido='', latitud='', longitud='' } = useLocalSearchParams<{ nombre: string; apellido: string; latitud: string; longitud: string }>();
     const latitude = Number(latitud);
     const longitude = Number(longitud);
     const [ubicacion, setUbicacion] = useState(DEFAULT_LOCATION);
     const [cargandoUbicacion, setCargandoUbicacion] = useState(true);
     const coordenadasValidas = Number.isFinite(latitude) && Number.isFinite(longitude);

     useEffect(() => {
        async function obtenerDireccion() {
            if (!coordenadasValidas) {
                setCargandoUbicacion(false);
                return;
            }
            try{
                const permiso = await Location.requestForegroundPermissionsAsync();
                if(permiso.status !== 'granted'){
                    setUbicacion('Permiso de ubicacion no concedido');
                    return;
                }
                const [direccion] = await Location.reverseGeocodeAsync({ latitude, longitude });
                if(direccion){
                    const lugar = direccion.city ?? direccion.region ?? '';
                    const resultado = [lugar, direccion.country].filter(Boolean).join(', ');
                    setUbicacion(resultado || DEFAULT_LOCATION);
                }
            }catch{
                setUbicacion(DEFAULT_LOCATION);
            }
            finally{
                setCargandoUbicacion(false);
            }
        }
        obtenerDireccion();
    }, [coordenadasValidas, latitude, longitude]);
    if(!coordenadasValidas){
        return <View style={styles.messageContainer}><Text style={styles.message}>Las coordenadas recibidas no son validas.</Text></View>;
    }
    const region: Region = { latitude, longitude, latitudeDelta: 0.03, longitudeDelta: 0.03 };
    const nombreCompleto = `${nombre} ${apellido}`.trim();
    return(
        <View style={styles.container}>
            <MapView initialRegion={region} style={styles.map}>
                <Marker coordinate={{ latitude, longitude }}>
                    <Callout>
                        <View style = {styles.callout}>
                            <Text style ={styles.calloutTitle}>{nombreCompleto || 'Ubicacion'}</Text>
                            <Text style={styles.calloutDescripcion}>{ubicacion}</Text>
                        </View>
                    </Callout>
                </Marker>
            </MapView>

            <View style={styles.locationBar}>
                {cargandoUbicacion ? <ActivityIndicator color="#00069D9" />: null}
                <Text style={styles.locationText}>{cargandoUbicacion ? 'Cargando ubicación...' : ubicacion}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    map: { flex: 1 },
    callout: { maxWidth: 200 },
    calloutTitle: { fontWeight: 'bold', fontSize: 16 },
    calloutDescripcion: { fontSize: 14 },
    locationBar: { flexDirection: 'row', alignItems: 'center', padding: 8, backgroundColor: '#f0f0f0' },
    locationText: { marginLeft: 8, fontSize: 14 },
    messageContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
    message: { fontSize: 16, color: 'red', textAlign: 'center' },
});
         