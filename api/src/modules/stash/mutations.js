// Imports
import { GraphQLString, GraphQLInt } from "graphql";

// App Imports
import StashType from "./types";
import { create, remove, update } from "./resolvers";

// Stash create
export const stashCreate = {
  type: StashType,
  args: {
    name: {
      name: "name",
      type: GraphQLString,
    },

    description: {
      name: "description",
      type: GraphQLString,
    },
  },
  resolve: create,
};

// Stash update
export const stashUpdate = {
  type: StashType,
  args: {
    id: {
      name: "id",
      type: GraphQLInt,
    },

    name: {
      name: "name",
      type: GraphQLString,
    },

    description: {
      name: "description",
      type: GraphQLString,
    },
  },
  resolve: update,
};

// Stash remove
export const stashRemove = {
  type: StashType,
  args: {
    id: {
      name: "id",
      type: GraphQLInt,
    },
  },
  resolve: remove,
};
