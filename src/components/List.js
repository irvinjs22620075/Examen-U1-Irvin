import * as React from 'react';
import { List } from 'react-native-paper';
import { View, SafeAreaView } from 'react-native';
import AppBar from './AppBar';
import Contador from './Contador';

export default function Listas() {
    const [expanded, setExpanded] = React.useState(true);

    const handlePress = () => setExpanded(!expanded);
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View>
                <AppBar/>
            </View>
            <View>


                <List.Section title="Accordions">
                    <List.Accordion
                        title="Uncontrolled Accordion"
                        left={props => <List.Icon {...props} icon="folder" />}>
                        <List.Item title="First item" />
                        <List.Item title="Second item" />
                    </List.Accordion>

                    <List.Accordion
                        title="Controlled Accordion"
                        left={props => <List.Icon {...props} icon="folder" />}
                        expanded={expanded}
                        onPress={handlePress}>
                        <List.Item title="First item" />
                        <List.Item title="Second item" />
                    </List.Accordion>
                </List.Section>
            </View>
            <View>
                <Contador/>
            </View>
        </SafeAreaView>
    )

};

