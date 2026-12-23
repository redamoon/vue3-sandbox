import { defineStore } from 'pinia'

type User = {
  id?: number
  name?: string
}

export const useUsersStore = defineStore('users', {
  state: () => ({
    user: {} as User
  }),
  getters: {
    getUser: ({ user }) => user
  },
  actions: {
    async fetchUser() {
      try {
        await fetch('https://jsonplaceholder.typicode.com/users/1')
          .then((response) => response.json())
          .then((data) => data)
        const dummy = { id: 1, name: 'dummy' }
        this.user = { ...dummy }
        console.log(this.user)
      } catch (e) {
        console.error(e)
      }
    }
  }
})
