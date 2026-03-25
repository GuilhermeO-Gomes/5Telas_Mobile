import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';


export default function AssetExample() {
  const navigation = useNavigation();

  return (

    <View style={styles.container}>
      <Text style={styles.paragraph1}>
        Home
      </Text>
      <Text style={styles.paragraph}>
        Essa é a nossa Home, a tela principal de nosso aplicativo
      </Text>
    
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate("About")}>
      <Text style={styles.btnText}> Ir para sobre nós </Text>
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
    backgroundColor: "#0d6aff"

  }
});