import React from "react";
import { Image } from "react-native";

export function getTypeColor(type: string) {
  switch (type) {
    case "grass":
      return "bg-green-300/40";
    case "fire":
      return "bg-orange-300/40";
    case "water":
      return "bg-blue-300/40";
    case "bug":
      return "bg-lime-300/40";
    case "normal":
      return "bg-gray-300/40";
    case "electric":
      return "bg-yellow-300/40";
    case "ice":
      return "bg-cyan-300/40";
    case "poison":
      return "bg-purple-300/40";
    case "ground":
      return "bg-amber-400/40";
    case "flying":
      return "bg-sky-300/40";
    case "psychic":
      return "bg-pink-300/40";
    case "rock":
      return "bg-stone-400/40";
    case "ghost":
      return "bg-indigo-400/40";
    case "dragon":
      return "bg-violet-400/40";
    case "dark":
      return "bg-slate-500/40";
    case "steel":
      return "bg-slate-300/40";
    case "fairy":
      return "bg-rose-300/40";
    case "fighting":
      return "bg-red-400/40";
    default:
      return "bg-gray-300/40";
  }
}

export function capitalizeTxt(name: string) {
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function getPokemonImage(gender: string, pokemonDetail: PokemonDetail) {
  if (gender === "female") {
    return (
      <>
        {pokemonDetail?.sprites?.front_female && (
          <Image source={{ uri: pokemonDetail.sprites.front_female }} style={{ width: 350, height: 350 }} />
        )}
        {pokemonDetail?.sprites?.back_female && (
          <Image source={{ uri: pokemonDetail.sprites.back_female }} style={{ width: 350, height: 350 }} />
        )}
        {pokemonDetail?.sprites?.front_shiny_female && (
          <Image source={{ uri: pokemonDetail.sprites.front_shiny_female }} style={{ width: 350, height: 350 }} />
        )}
        {pokemonDetail?.sprites?.back_shiny_female && (
          <Image source={{ uri: pokemonDetail.sprites.back_shiny_female }} style={{ width: 350, height: 350 }} />
        )}
      </>
    );
  } else {
    return (
      <>
        {pokemonDetail?.sprites?.front_default && (
          <Image
            source={{ uri: pokemonDetail.sprites.front_default }}
            style={{ width: 350, height: 350 }}
          />
        )}
        {pokemonDetail?.sprites?.back_default && (
          <Image
            source={{ uri: pokemonDetail.sprites.back_default }}
            style={{ width: 350, height: 350 }}
          />
        )}
        {pokemonDetail?.sprites?.front_shiny && (
          <Image
            source={{ uri: pokemonDetail.sprites.front_shiny }}
            style={{ width: 350, height: 350 }}
          />
        )}
        {pokemonDetail?.sprites?.back_shiny && (
          <Image
            source={{ uri: pokemonDetail.sprites.back_shiny }}
            style={{ width: 350, height: 350 }}
          />
        )}
      </>
    );
  }
}