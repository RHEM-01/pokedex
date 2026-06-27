import { capitalizeTxt, getTypeColor } from "@/lib/utils";
import clsx from "clsx";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, Image, Text, View } from "react-native";
import "./global.css";

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    // Fetch Pokemons
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=150");
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();

          return {
            ...pokemon,
            image: details.sprites.front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          };
        }),
      );

      setPokemons(detailedPokemons);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <FlatList
      contentContainerClassName="gap-6 p-6 items-center justify-between"
      data={pokemons}
      renderItem={({ item: pokemon }) => {
        let type = pokemon.types[0].type.name;

        return (
          <Link href={{ pathname: "/details", params: { name: pokemon.name } }}>
            <View
              className={clsx(
                getTypeColor(type),
                "rounded-2xl p-6 flex flex-col items-center",
              )}
            >
              <View className="flex flex-col items-center">
                <Text className="text-2xl font-bold">
                  {capitalizeTxt(pokemon.name)}
                </Text>
                <Text className="text-lg text-gray-500">
                  {capitalizeTxt(type)}
                </Text>
              </View>

              <View>
                <Image
                  source={{ uri: pokemon.image }}
                  style={{ width: 150, height: 150 }}
                />
              </View>
            </View>
          </Link>
        );
      }}
      keyExtractor={(pokemon) => pokemon.name}
      numColumns={2}
      columnWrapperStyle={{ gap: 24, justifyContent: "center" }}
    />
  );
}
