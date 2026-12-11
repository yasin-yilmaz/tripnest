import { useMutation, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/api/apiClient";

type Params = {
  propertyId: string;
  currentFavoriteStatus: boolean;
};

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ propertyId }: Params) => {
      const { data } = await apiClient.post(`/favorites/${propertyId}`);
      return data;
    },
    onMutate: async ({ currentFavoriteStatus, propertyId }: Params) => {
      await queryClient.cancelQueries({
        queryKey: ["properties"],
      });
      const previousProperties = queryClient.getQueryData<TProperty[]>([
        "properties",
      ]);
      queryClient.setQueryData<TProperty[]>(["properties"], (old) => {
        if (!old) {
          return [];
        }
        return old.map((property) => {
          if (property.id === propertyId) {
            return {
              ...property,
              is_favorite: !currentFavoriteStatus,
            };
          }
          return property;
        });
      });
      return {
        previousProperties,
      };
    },

    onError: (err, variables, context) => {
      if (context?.previousProperties) {
        queryClient.setQueryData(["properties"], context.previousProperties);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["properties"],
      });
    },
  });
};
