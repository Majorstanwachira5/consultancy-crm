export function setToken(t){ localStorage.setItem('token', t) }
export function getToken(){ return localStorage.getItem('token') }
export function isAuthenticated(){ return !!getToken() }
export function logout(){ localStorage.removeItem('token'); location.href='/login' }
