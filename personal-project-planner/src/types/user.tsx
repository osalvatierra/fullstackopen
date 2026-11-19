export interface User {
  name: string
  username: string
  token: string
  address?: string
  avatarUrl?: string
}

export interface RegisterCredentials {
  name: string
  email: string
  address: string
  password: string
}
