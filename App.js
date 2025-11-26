import { StyleSheet, Text, View, ScrollView, Linking, TouchableOpacity, TextInput, Alert } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStaticNavigation } from '@react-navigation/native'
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
function HomeScreen() {
  const [codigo, setCodigo] = useState('');
  const [nombre, setNombre] = useState('');
  const [unidad, setUnidad] = useState('');
  const [gramos, setGramos] = useState('');
  const [precio, setPrecio] = useState('');
  const [producto, setProducto] = useState(null);
  const [productoEncontrado, setProductoEncontrado] = useState(null);
  const limpiarCampos = () => {
    setCodigo('');
    setNombre('');
    setUnidad('');
    setGramos('');
    setPrecio('');
    setProducto(null);
    setProductoEncontrado(null);
  };
  const agregarProducto = async () => {
    try {
      const response = await fetch('https://mi-api.com.mx/API.php?action=productos', {
        method:'POST',
        headers: {'Content-Type' : 'application/json'},
        body: JSON.stringify({
          codigo,
          nombre,
          unidad,
          gramos,
          precio,
        }),
      });
      const data = await response.json();
      Alert.alert('Exito', `Producto agregado correctamente`);
      limpiarCampos();
    } catch(error) {
      console.error(error);
      Alert.alert('Codigo vacio', 'Completa todos los campos antes de continuar');
    }
  };
  return (
    <View style={styles.container}>
      <TextInput
      style={styles.input}
      placeholder='Codigo del producto'
      value={codigo}
      onChangeText={setCodigo}
      />
      <TextInput
      style={styles.input}
      placeholder='Nombre del producto'
      value={nombre}
      onChangeText={setNombre}
      />
      <TextInput
      style={styles.input}
      placeholder='Unidad del producto'
      value={unidad}
      onChangeText={setUnidad}
      keyboardType='numeric'
      />
      <TextInput
      style={styles.input}
      placeholder='Gramos del producto'
      value={gramos}
      onChangeText={setGramos}
      keyboardType='numeric'
      />
      <TextInput
      style={styles.input}
      placeholder='Precio del producto'
      value={precio}
      onChangeText={setPrecio}
      keyboardType='numeric'
      />
      <View style={styles.buttonRow}>
      <TouchableOpacity style={styles.button} onPress={agregarProducto}>
          <Ionicons name='save-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Registrar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button}>
          <Ionicons name='search-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Buscar</Text>
        </TouchableOpacity>
        </View>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button}>
            <Ionicons name='create-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Modificar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Ionicons name='trash-outline' size={24} color='white'/>
          <Text style={styles.additionalText}>Eliminar</Text>
          </TouchableOpacity>
        </View>
    </View>
  );
}

function NotificationsScreen() {
  const handlePress =()=>{
    Linking.openURL('https://drive.google.com/drive/folders/1tQ52Yy1NTXgHPUJUAsebQ7iKVb5_HSWV?usp=sharing')
  };
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Manual de Usuario</Text>
      <Text style={styles.content}>
        En la pantalla de inventario tienes cinco espacios 
donde de acuerdo a lo que dice vas a meter, como el nombre, 
codigo, precio, etc... 
        tienes 4 botones que te ayudan, cada nombre es lo que 
hace, con los espacios y los botones vas a poder llevar el 4
inventario
        {"\n\n"}
        Al igual que el inventario, tienes cinco espacios 
donde vas a meter lo que te piden, pero esta vez es para 
registrar las ventas
        en este caso tienes 4 botones donde te ayudaran a 
registrar las ventas
        {"\n\n"}
        Aqui esta el manual de usuario para ayudarte mejor ya 
que en este espacio no podre explicarte todo, aqui es para 
recordar pequeñas cosas:
      </Text>
      <TouchableOpacity onPress={handlePress}>
        <Text style={styles.link}>Aqui esta el manual</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const Drawer = createDrawerNavigator({
  screens: {
    Home: HomeScreen,
    Notifications: NotificationsScreen,
  },
});

const DrawerNav = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <DrawerNav.Navigator  
        screenOptions={{
          headerStyle: {
            backgroundColor: "#5E1BFA",   // 🔵 COLOR DEL HEADER
          },
          headerTintColor: "#fff",      // 🔵 COLOR DEL TEXTO DEL HEADER
          drawerActiveTintColor: "#F8BE00", // 🔵 COLOR al seleccionar
          drawerInactiveTintColor: "#999",  // gris
          drawerStyle: {
            backgroundColor: "#7135FB", // 🔵 COLOR DEL DRAWER
          },
        }}
      >
        <DrawerNav.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "Inventario",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home" size={size} color={color} />
            ),
          }}
        />

        <DrawerNav.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{
            title: "Ayuda",
            drawerIcon: ({ color, size }) => (
              <Ionicons name="notifications" size={size} color={color} />
            ),
          }}
        />

      </DrawerNav.Navigator>
    </NavigationContainer>
  );
}
const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: '#F8BE00',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    paddingTop: 40,
  },
  title:{
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2B2B2B',
  },
    content: {
        fontSize: 16,
        color: '#2B2B2B',
        textAlign: 'justify',
    },
    link: {
        fontSize: 16,
        color: '#0000EE',
        textDecorationLine: 'underline',
        marginTop: 20,
    },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginTop: 20,
    paddingHorizontal: 10,
    width: '80%',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginTop: 20,
  },
  button: {
    backgroundColor: "#4A00F8",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginHorizontal: 5,
    height: 70,
  },
  additionalText:{
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});