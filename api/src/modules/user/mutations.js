// Imports
import { GraphQLString, GraphQLInt } from 'graphql'

// App Imports
import { UserType, UpdateUserType } from './types'
import { create, remove, update } from './resolvers'

// Create
export const userSignup = {
  type: UserType,
  args: {
    name: {
      name: 'name',
      type: GraphQLString
    },

    email: {
      name: 'email',
      type: GraphQLString
    },

    password: {
      name: 'password',
      type: GraphQLString
    }
  },
  resolve: create
}

// Update
export const updateRole = {
  type: UpdateUserType,
  args: {
    id: {
      name: 'id',
      type: GraphQLInt
    },

    role: {
      name: 'role',
      type: GraphQLString
    },
  },
  resolve: update
}

// Remove
export const userRemove = {
  type: UserType,
  args: {
    id: {
      name: 'id',
      type: GraphQLInt
    }
  },
  resolve: remove
}