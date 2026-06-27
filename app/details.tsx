import { Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function PokemonDetails() {
  const params = useLocalSearchParams();
  const [ pokemonDetail, setPokemonDetail ] = useState<PokemonDetail[]>([]);

  useEffect(() => {
    fetchPokemonDetails();
  }, []);

  async function fetchPokemonDetails() {
    try {
        const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${params.name}`,
        );
        const data = await response.json();
        setPokemonDetail(data);
    } catch (e) {
        console.log(e);
    }
  }


  return (
    <>
        <Stack.Screen options={{ title: `${params.name}`, }} />
        <ScrollView>
            
        </ScrollView>
    </>
  );
}
