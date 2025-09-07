import { useQuery } from "@tanstack/react-query";

export const useCreatePokemons = () => {
    return useQuery({
        queryKey: ['pokemons'],
        queryFn: async () => {
            const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
            return response.json();
        }
    })
}