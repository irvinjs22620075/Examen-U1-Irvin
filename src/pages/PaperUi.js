import { Avatar, Card, IconButton, Button, Text } from 'react-native-paper';
import { View, SafeAreaView, ScrollView } from 'react-native';
import AppBar from '../components/AppBar';
export default function PaperUi(navigation) {
    return (
        <SafeAreaView style={{flex:1, pading:10}}>
            <ScrollView>
            <AppBar/>
            <View style={{marginTop:15,}}>
                <Card.Title
                    title="Alumno"
                    subtitle="Irvin Jimenez Sanchez"
                    left={(props) => <Avatar.Icon {...props} icon="folder" />}
                    right={(props) => <IconButton {...props} icon="dots-vertical" onPress={() => { }} />}
                />
            </View>
            <View style={{marginTop:15,}}>
                <Card.Title
                    title="Alumno"
                    subtitle="Pedro Garcia Garcia"
                    left={(props) => <Avatar.Icon {...props} icon="folder" />}
                    right={(props) => <IconButton {...props} icon="dots-vertical" onPress={() => { }} />}
                />
            </View>

            <View style={{padding:10}}>
                <Card >
                    <Card.Title title="Card Title"  />
                    <Card.Content>
                        <Text variant="titleLarge">Card title</Text>
                        <Text variant="bodyMedium">Card content</Text>
                    </Card.Content>
                    <Card.Cover source={{ uri: 'https://picsum.photos/700' }} />
                    <Card.Actions>
                        <Button>Cancel</Button>
                        <Button>Ok</Button>
                    </Card.Actions>
                </Card>
                <Card style={{marginTop:10}}>
                    <Card.Title title="Card Title"  />
                    <Card.Content>
                        <Text variant="titleLarge">Card title</Text>
                        <Text variant="bodyMedium">Card content</Text>
                    </Card.Content>
                    <Card.Cover source={{ uri: 'https://picsum.photos/700' }} />
                    <Card.Actions>
                        <Button>Cancel</Button>
                        <Button>Ok</Button>
                    </Card.Actions>
                </Card>
            </View>
            </ScrollView>
        </SafeAreaView>

    )

}
