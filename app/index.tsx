import { ScrollView, Text, View, StyleSheet } from "react-native";
import { useState, useEffect } from "react";
import PokemonCard from "../components/PokemonCard";
interface Pokemon {
  name: string;
  url: string;
}

export default function Index() {
  const [results, setResults] = useState<Pokemon[]>([]);

  useEffect(() => {
    console.log("Entre en pantalla");
    getPokemons();
  }, []);

  const getPokemons = async () => {
    const URL = "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0";
    try {
      const response = await fetch(URL, {
        method: "GET",
      });
      const data = await response.json();
      //const resultadosOrdenados = data.results.sort((a: Pokemon, b: Pokemon) => {
        //return a.name.localeCompare(b.name);
      //});

      setResults(data.results);
    } catch (e) {
      console.error("Error al obtener pokemons:", e);
    }
  };
return (
    <View style={styles.container}>
      <ScrollView>
        {results.map((pokemon) => { 
          return (
            <PokemonCard 
              key={pokemon.name} 
              name={pokemon.name}
              imageUrl={pokemon.url}
            />
          );
        })}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50, 
  }
});