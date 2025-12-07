import { View, Text, StyleSheet, Platform, TouchableOpacity, ScrollView } from 'react-native';
import BotonContador from '../components/ButtonCont';



export default function Home(navigation) {
    return (
        <View style={styles.container}>
            <Text style={{ padding: 10, fontSize: 40, fontWeight: 'bold', textAlign: 'center', marginTop: 10, fontFamily: 'serif' }}>Paseme inge</Text>
            {/* TEXTO */}
            <View style={styles.cardText}>
                <Text style={styles.textContet}>
                    Examen de segundas oportunidades
                </Text>
                <Text style={styles.textContet}>
                    Por favor paseme inge, le presento una prima
                </Text>
            </View>
            {/* Card */}
            <View style={styles.cardContent}>
                <Text style={{ color: '#fff', textAlign: 'justify', padding: 10 }}>
                    Usage
                    Wrap your root component in PaperProvider from react-native-paper(if you are using versions prior to 5.8.0 you need to use Provider). If you have a vanilla React Native project, it's a good idea to add it in the component which is passed to AppRegistry.registerComponent. This will usually be in the index.js file. If you have an Expo project, you can do this inside the exported component in the App.js file.
                </Text>

            </View>
            {/* card con scrollView */}
            <View style={styles.cardScroll}>
                <ScrollView style={{ padding: 10 }}>
                    <Text style={styles.textContet}>
                        Scrollea
                    </Text>
                    <Text style={{ color: '#fff', textAlign: 'justify' }}>
                        Toda la informacion mostrada se visualizara
                        To get smaller bundle size by excluding modules you don't use, you can use our optional babel plugin. The plugin automatically rewrites the import statements so that only the modules you use are imported instead of the whole library. Add react-native-paper/babel to the plugins section in your babel.config.js for production environment. It should look like this:
                    </Text>
                    <Text style={{ color: '#fff', textAlign: 'justify' }}>
                        Toda la informacion mostrada se visualizara
                        To get smaller bundle size by excluding modules you don't use, you can use our optional babel plugin. The plugin automatically rewrites the import statements so that only the modules you use are imported instead of the whole library. Add react-native-paper/babel to the plugins section in your babel.config.js for production environment. It should look like this:
                    </Text>
                </ScrollView>
            </View>

            <View styles={styles.button1}>
                <TouchableOpacity style={{ borderRadius: 15, backgroundColor: '#caa734ff', padding: 10, marginTop: 15, width: 100, height: 40 }} >
                    <Text syle={styles.colorText}>
                        Guardar
                    </Text>
                </TouchableOpacity>
            </View>

            <BotonContador/>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
    },
    textContet: {
        fontSize: 20,
        fontWeight: 'bold',

    },
    cardContent: {
        backgroundColor: '#40588eff',
        borderRadius: 10,
        width: 'auto',
        height: 200,
    },
    cardScroll: {
        padding: 5,
        backgroundColor: '#a8a6a6ff',
        borderRadius: 10,
        width: 'auto',
        height: 200,
        marginTop: 15,

    },
    button1: {
        padding: 10,
    },
    colorText: {
        color: '#fff',
    }

})