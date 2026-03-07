import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

interface PokemonCardProps {
    name: string;
    imageUrl: string;
}

export default function PokemonCard(props: PokemonCardProps) {
        const urlPartida = props.imageUrl.split("/");
        console.log("URL partida:", urlPartida);
        const filtro = urlPartida.filter((blanco) => blanco !== "");
        console.log("URL filtrada:", filtro);
        const id = filtro.at(5);//Selecciona el caracter 4 del string dividido
        //const id = filtro.at(-1);
        const finalImageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    return (
        <View style={styles.cardContainer}>
            <Image 
                source={{ uri: finalImageUrl}} 
                style={styles.pokemonImage} 
            />
            <Text style={styles.pokemonName}>{props.name}{"\n"} {props.imageUrl}</Text>
        </View>
    );
}




















const styles = StyleSheet.create({
    cardContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#8c8c8c',
        borderRadius: 10,
        padding: 10,
        margin: 5,
        elevation: 3,
        shadowColor: '#350090',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
    },
    pokemonImage: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
    },
    pokemonName: {
        fontSize: 16,
        fontWeight: 'bold',
        textTransform: 'capitalize',
        marginTop: 5,
    },
});