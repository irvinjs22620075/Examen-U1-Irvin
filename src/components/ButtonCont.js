import {View, SafeAreaView, Text, StyleSheet,TouchableOpacity} from 'react-native';
import {useState} from 'react';
export default function BotonContador(){
    const [contador, setContador]= useState(0);

    const IncrementarContador=()=>{
        setContador(prevContador=>prevContador+1)
    }

    return(
        <SafeAreaView>
            <View>
                <Text>Has presionado el boton {contador} veces</Text>
                <TouchableOpacity style={styles.button} onPress={IncrementarContador}>
                    <Text style={{alignSelf:'center', color:'#fff', fontWeight:'bold'}}>Press me!!</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    )
}
const styles =StyleSheet.create({
    button:{
        borderRadius:30,
        backgroundColor:'#3b73e4ff',
        width:100,
        height:50,
        padding:15,

    }
})