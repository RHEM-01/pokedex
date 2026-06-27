import { capitalizeTxt, getPokemonImage, getTypeColor } from "@/lib/utils";
import clsx from "clsx";
import { Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function PokemonDetails() {
  const params = useLocalSearchParams();
  const pokemonName = Array.isArray(params.name)
    ? params.name[0]
    : (params.name ?? "");
  const [pokemonDetail, setPokemonDetail] = useState<PokemonDetail>();
  const [gender, setGender] = useState<"male" | "female">("male");

  useEffect(() => {
    if (pokemonName) {
      fetchPokemonDetails();
    }
  }, [pokemonName]);

  async function fetchPokemonDetails() {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName}`,
      );
      const data = await response.json();
      setPokemonDetail(data);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <>
      <Stack.Screen options={{ title: capitalizeTxt(pokemonName) }} />
      <ScrollView contentContainerClassName="p-6">
        <View
          className={clsx(
            getTypeColor(pokemonDetail?.types[0].type.name ?? ""),
            "items-center justify-center rounded-4xl pb-6",
          )}
        >
          {pokemonDetail && (
            <Pressable
              onPress={() => setGender(gender === "male" ? "female" : "male")}
              className="self-start mt-4 ml-4 px-6 py-3 bg-gray-600 rounded-full"
            >
              <Text className="text-xl text-white">
                Switch Gender ({gender})
              </Text>
            </Pressable>
          )}
          <ScrollView
            contentContainerClassName="p-6 items-center"
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          >
            {pokemonDetail && getPokemonImage(gender, pokemonDetail)}
          </ScrollView>
          <Text className="text-6xl font-bold">
            {capitalizeTxt(pokemonName)}
          </Text>
          <Text className="text-3xl text-gray-500">
            {pokemonDetail?.types[0].type.name}
          </Text>
        </View>

        <View className="mt-8 flex flex-row justify-around items-center">
          <View className="flex-col justify-between items-center bg-gray-200 py-2 px-4 rounded-2xl">
            <Text className="text-xl text-gray-500">Base Experience</Text>
            <Text className="text-4xl font-bold">
              {pokemonDetail?.base_experience}
            </Text>
          </View>
          <View className="flex-col justify-between items-center bg-gray-200 py-2 px-4 rounded-2xl">
            <Text className="text-xl text-gray-500">Height</Text>
            <Text className="text-4xl font-bold">{pokemonDetail?.height}</Text>
          </View>
          <View className="flex-col justify-between items-center bg-gray-200 py-2 px-4 rounded-2xl">
            <Text className="text-xl text-gray-500">Weight</Text>
            <Text className="text-4xl font-bold">{pokemonDetail?.weight}</Text>
          </View>
        </View>

        <View className="mt-8 bg-gray-200 py-2 px-4 rounded-2xl">
          <Text className="text-xl text-gray-700 mb-4 p-2 border-b-gray-300 border-b">
            Base Stats
          </Text>
          <View className="p-2">
            {pokemonDetail?.stats.map((stat) => (
              <View
                key={stat.stat.name}
                className="flex-row justify-between items-center"
              >
                <Text className="text-xl text-gray-500">
                  {capitalizeTxt(stat.stat.name)}
                </Text>
                <Text className="text-4xl font-bold">{stat.base_stat}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-8 bg-gray-200 py-2 px-4 rounded-2xl">
          <Text className="text-xl text-gray-700 mb-4 p-2 border-b-gray-300 border-b">
            Abilities
          </Text>
          <View className="p-2">
            {pokemonDetail?.abilities.map((ability) => (
              <View
                key={ability.ability.name}
                className="flex-row justify-between items-center mb-2"
              >
                <Text className="text-4xl">
                  {capitalizeTxt(ability.ability.name)}
                </Text>
                <Text className="text-xl text-gray-600 font-bold bg-amber-100/80 p-2 rounded-lg">{ability.is_hidden ? "Hidden Ability" : "Normal Ability"}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-8 bg-gray-200 py-2 px-4 rounded-2xl">
          <Text className="text-xl text-gray-700 mb-4 p-2 border-b-gray-300 border-b">
            Held Items
          </Text>
          <View className="p-2">
            {pokemonDetail?.held_items.map((item) => (
              <View
                key={item.item.name}
                className="flex-col mb-2"
              >
                <Text className="text-4xl">
                  {capitalizeTxt(item.item.name)}
                </Text>
                <Text className="text-xl text-gray-500 mt-4">Details</Text>
                <ScrollView
                  horizontal
                  contentContainerClassName="gap-4"
                >
                  {item.version_details.map((detail, i) => (
                    <View
                      key={`${i}-${item.item.name}`}
                      className="bg-blue-200/30 py-2 px-4 rounded-xl items-center"
                    >
                      <Text className="text-2xl">{capitalizeTxt(detail.version.name)}</Text>
                      <Text className="text-xl text-gray-500">{detail.rarity}</Text>
                    </View>
                  ))}
                </ScrollView>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </>
  );
}
