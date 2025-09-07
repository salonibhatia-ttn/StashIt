// Imports
import { GraphQLInt, GraphQLString, GraphQLList } from 'graphql'

// App Imports
import StashType from './types'
import { getAll, getById } from './resolvers'

// Stashes All
export const stashes = {
  type: new GraphQLList(StashType),
  args: {
    orderBy: { type: GraphQLString }
  },
  resolve: getAll
}

// Stash By ID
export const stashById = {
  type: StashType,
  args: {
    stashId: { type: GraphQLInt }
  },
  resolve: getById
}
