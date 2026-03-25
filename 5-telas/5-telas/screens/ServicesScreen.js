import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function AssetExample() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.paragraph1}>
        Serviços
      </Text>
      <Text style={styles.paragraph}>
        Essa é a nossa tela de Serviços, a tela que fala sobre nossos serviços oferecidos
      </Text>
    
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("Contact")}>
      <Text style={styles.btnText}> Ir para Contato </Text>
       </TouchableOpacity>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  paragraph: {
    margin: 24,
    marginTop: 0,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',

  },

    paragraph1: {
    margin: 24,
    marginTop: 0,
    fontSize: 50,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  btnText: {
    color: "white",
    fontWeight: "bold"
  },

  btn: {
    padding: 12,
    borderRadius: 5,
    backgroundColor: "#cfcf04"

  }
});