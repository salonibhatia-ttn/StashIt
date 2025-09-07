// App Imports
import models from '../../setup/models'
import params from '../../config/params'

// Get stash by ID
export async function getById(parentValue, { stashId }) {
  const stash = await models.Stash.findOne({ where: { id: stashId } })

  if (!stash) {
    // Stash does not exists
    throw new Error('The stash you are looking for does not exists or has been discontinued.')
  } else {
    return stash
  }
}

// Get all stashes
export async function getAll(parentValue, { orderBy }) {
  return await models.Stash.findAll({ order: [['id', orderBy]] })
}

// Create stash
export async function create(parentValue, { name, description }, { auth }) {
  if(auth.user && auth.user.role === params.user.roles.ADMIN) {
    return await models.Stash.create({
      name,
      description
    })
  } else {
    throw new Error('Operation denied.')
  }
}

// Update stash
export async function update(parentValue, { id, name, description }, { auth }) {
  if(auth.user && auth.user.role === params.user.roles.ADMIN) {
    return await models.Stash.update(
      {
        name,
        description
      },
      {where: {id}}
    )
  } else {
    throw new Error('Operation denied.')
  }
}

// Delete stash
export async function remove(parentValue, { id }, { auth }) {
  if(auth.user && auth.user.role === params.user.roles.ADMIN) {
    return await models.Stash.destroy({where: {id}})
  } else {
    throw new Error('Operation denied.')
  }
}
