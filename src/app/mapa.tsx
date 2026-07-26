// isaac concepcion peralta 2023-1932
import {createElement} from 'react';
import {StyleSheet,Text,View} from 'react-native';
import{ useLocalSearchParams} from 'expo-router';

function escapeScriptValue(value:string){
    return JSON.stringify(value).replace(/</g,'\\u003c');
}

function crearMapaHtml(latitude:number,longitude:number,nombreCompleto:string){
     const nombreSeguro = escapeScriptValue(nombreCompleto || 'Sin nombre');
     return `<!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
            <style> html,body,#map{height: 100%; margin: 0;} .leaflet-popup-content{font: 15px Arial, sans-serif; line-height: 1.4;}</style>
        </head>
        <body>
            <div id="map"></div>
            <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
            <script>
                const latitude = ${latitude};
                const longitude = ${longitude};
                const nombre = ${nombreSeguro};
                const map = L.map('map').setView([latitude, longitude], 14);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; OpenStreetMap contributors',
                    maxZoom: 19,
                }).addTo(map);
               const marker  = L.marker([latitude, longitude]).addTo(map);
               const escaparHtml = (value) => value.replace(/[&<>'"]/g, (character) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;'})[character]);
               const mostrarInformacion = (ubicacion) => {
                    marker.bindPopup('<strong>' + escaparHtml(nombre) + '</strong><br>' + escaparHtml(ubicacion));
               };
               mostrarInformacion('Buscando ubicacion...');
               fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=' + latitude + '&lon=' + longitude)
                   .then((response) => response.ok ? response.json() : Promise.reject())
                   .then((resultado) => {
                       const direccion = resultado.address || {};
                       const ciudad = direccion.city || direccion.town || direccion.village || direccion.state || '';
                       const ubicacion = [ciudad, direccion.country].filter(Boolean).join(', ') || 'Ubicacion no disponible';
                       mostrarInformacion(ubicacion);
                   })
                   .catch(() => mostrarInformacion('Ubicacion no disponible'));
            </script>
        </body>
        </html>`
}

export default function MapaWebScreen(){
    const {nombre='',apellido='',latitud='',longitud=''} = useLocalSearchParams<{
        nombre:string;
        apellido:string;
        latitud:string;
        longitud:string
    }>();
    const latitude = Number(latitud);
    const longitude = Number(longitud);
    const coordenadasValidas = Number.isFinite(latitude) && Number.isFinite(longitude);
    
    if(!coordenadasValidas){
        return <View style={styles.messageContainer}>
            <Text style={styles.message}>Las coordenadas recibidas no son validas.</Text>
        </View>;
    }

    const mapaHtml = crearMapaHtml(latitude, longitude, `${nombre} ${apellido}`.trim());
    
    return(
        <View style = {styles.container}>
             {createElement('iframe', {
                'aria-label': 'Mapa de ubicacion',
                sandbox: 'allow-scripts',
                srcDoc: mapaHtml,
                style: styles.iframe as unknown as Record<string, string | number>,
                title: 'Mapa de la ubicacion indicada',
             })} 
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    iframe: { borderWidth: 0, flex: 1, height: '100%', width: '100%' },
    messageContainer: { alignItems: 'center', flex: 1, justifyContent: 'center', padding: 24 },
    message: { color: '#B42318', fontSize: 16, textAlign: 'center' },
});