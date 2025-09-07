// Imports
import { GraphQLObjectType, GraphQLString, GraphQLInt } from 'graphql'

// Stash type
const StashType = new GraphQLObjectType({
  name: 'stash',
  description: 'Stash Type',

  fields: () => ({
    id: { type: GraphQLInt },
    name: { type: GraphQLString },
    description: { type: GraphQLString },
    createdAt: { type: GraphQLString },
    updatedAt: { type: GraphQLString }
  })
})

export default StashType