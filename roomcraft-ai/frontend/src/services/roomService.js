import api from './api.js'

export const roomService = {
  list()           { return api.get('/room').then(r => r.data) },
  get(id)          { return api.get(`/room/${id}`).then(r => r.data) },
  create(data)     { return api.post('/room', data).then(r => r.data) },
  update(id, data) { return api.put(`/room/${id}`, data).then(r => r.data) },
  delete(id)       { return api.delete(`/room/${id}`) },
  saveDesign(roomId, design) { return api.put(`/design/${roomId}`, design).then(r => r.data) },
}
