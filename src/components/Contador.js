import React, { useState, useContext } from 'react';
import { View, ScrollView, StyleSheet, Image, Text } from 'react-native';
import { Card, Title, Paragraph, Button } from 'react-native-paper';
// import { TemaContext } from './components/TemaContext'; 

export default function Contador(){
    // const { colorFondo } = useContext(TemaContext);
    const [contador, setContador] = useState(0);

    const incrementarContador = () => {
        setContador(prevContador => prevContador + 1);
    };

    return (
        <ScrollView style={styles.contenedor}>
            <Card style={styles.card}>
                <Card.Content style={styles.content}>
                    <Title style={styles.welcomeTitle}>¡Bienvenido a tu Gestor de Tareas y Alumnos!</Title>
                    <Paragraph style={styles.welcomeParagraph}>
                        Aquí podrás administrar tus tareas y la información de tus alumnos de manera eficiente y sencilla.
                    </Paragraph>
                </Card.Content>
                <Card.Cover 
                    source={{ uri: 'https://st5.depositphotos.com/19075028/62503/v/450/depositphotos_625034422-stock-illustration-stack-colored-books-illustration.jpg' }} 
                    style={styles.coverImage} 
                />
                <Card.Content style={styles.counterSection}>
                    <Title style={styles.counterTitle}>Contador Interactivo</Title>
                    <Paragraph style={styles.counterValue}>Has presionado el botón {contador} veces.</Paragraph>
                    <Button 
                        mode="contained" 
                        onPress={incrementarContador}
                        style={styles.counterButton}
                        labelStyle={styles.counterButtonText}
                    >
                        Incrementar Contador
                    </Button>
                </Card.Content>
            </Card>
        </ScrollView>
    );
};

const styles=StyleSheet.create({

});