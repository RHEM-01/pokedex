declare global {
  interface Pokemon {
    name: string;
    url: string;
    image: string;
    imageBack: string;
    types: PokemonType[];
  }

  interface PokemonType {
    type: NamedApiResource;
  }

  interface PokemonDetail {
    abilities: AbilitySlot[];
    base_experience: number;
    cries: Cries;
    forms: NamedApiResource[];
    game_indices: GameIndex[];
    height: number;
    held_items: HeldItem[];
    id: number;
    is_default: boolean;
    location_area_encounters: string;
    moves: MoveSlot[];
    name: string;
    order: number;
    past_abilities: PastAbility[];
    past_types: PastType[];
    species: NamedApiResource;
    sprites: Sprites;
    stats: StatSlot[];
    types: TypeSlot[];
    weight: number;
  }

  interface NamedApiResource {
    name: string;
    url: string;
  }

  interface VersionDetail {
    rarity?: number;
    version: NamedApiResource;
  }

  interface AbilitySlot {
    ability: NamedApiResource;
    is_hidden: boolean;
    slot: number;
  }

  interface Cries {
    latest: string;
    legacy: string;
  }

  interface GameIndex {
    game_index: number;
    version: NamedApiResource;
  }

  interface HeldItem {
    item: NamedApiResource;
    version_details: HeldItemVersionDetail[];
  }

  interface HeldItemVersionDetail {
    rarity: number;
    version: NamedApiResource;
  }

  interface MoveSlot {
    move: NamedApiResource;
    version_group_details: MoveVersionDetail[];
  }

  interface MoveVersionDetail {
    level_learned_at: number;
    move_learn_method: NamedApiResource;
    order: number | null;
    version_group: NamedApiResource;
  }

  interface PastAbility {
    abilities: AbilitySlot[];
    generation: NamedApiResource;
  }

  interface PastType {
    generation: NamedApiResource;
    types: TypeSlot[];
  }

  interface StatSlot {
    base_stat: number;
    effort: number;
    stat: NamedApiResource;
  }

  interface TypeSlot {
    slot: number;
    type: NamedApiResource;
  }

  interface Sprites {
    back_default: string | null;
    back_female: string | null;
    back_shiny: string | null;
    back_shiny_female: string | null;

    front_default: string | null;
    front_female: string | null;
    front_shiny: string | null;
    front_shiny_female: string | null;

    other: OtherSprites;
    versions: SpriteVersions;
  }

  interface OtherSprites {
    dream_world: DreamWorldSprites;
    home: HomeSprites;
    "official-artwork": OfficialArtworkSprites;
    showdown: ShowdownSprites;
  }

  interface DreamWorldSprites {
    front_default: string | null;
    front_female: string | null;
  }

  interface HomeSprites {
    front_default: string | null;
    front_female: string | null;
    front_shiny: string | null;
    front_shiny_female: string | null;
  }

  interface OfficialArtworkSprites {
    front_default: string | null;
    front_shiny: string | null;
  }

  interface ShowdownSprites {
    back_default: string | null;
    back_female: string | null;
    back_shiny: string | null;
    back_shiny_female: string | null;

    front_default: string | null;
    front_female: string | null;
    front_shiny: string | null;
    front_shiny_female: string | null;
  }

  interface SpriteVersions {
    [generation: string]: Record<string, SpriteSet>;
  }

  interface SpriteSet {
    back_default?: string | null;
    back_female?: string | null;
    back_gray?: string | null;
    back_shiny?: string | null;
    back_shiny_female?: string | null;

    front_default?: string | null;
    front_female?: string | null;
    front_gray?: string | null;
    front_shiny?: string | null;
    front_shiny_female?: string | null;

    animated?: SpriteSet;
  }
}

export {};