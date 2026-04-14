import api from './api.js'

export const authService = {
  async signup(data) {
    const res = await api.post('/auth/signup', data)
    if (res.data.token) localStorage.setItem('rc_token', res.data.token)
    return res.data
  },
  async login(email, password) {
    const res = await api.post('/auth/login', { email, password })
    if (res.data.token) localStorage.setItem('rc_token', res.data.token)
    return res.data
  },
  logout()    { localStorage.removeItem('rc_token') },
  isLoggedIn(){ return !!localStorage.getItem('rc_token') },
  async me()  { return (await api.get('/auth/me')).data },
}
