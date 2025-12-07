import * as React from 'react';
import { Appbar } from 'react-native-paper';
import {View} from 'react-native';

export default function AppBar() {
    return (
        <View>
            <Appbar.Header>
                <Appbar.BackAction onPress={() => { }} />
                <Appbar.Content title="Lista de alumnos" />
                <Appbar.Action icon="calendar" onPress={() => { }} />
                <Appbar.Action icon="magnify" onPress={() => { }} />
            </Appbar.Header>

        </View>

    )
}



