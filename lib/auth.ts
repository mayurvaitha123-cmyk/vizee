export type LoginResult = { ok: true } | { ok: false; message: string }

export async function authenticate(email: string, password: string): Promise<LoginResult> {
  await new Promise((r) => setTimeout(r, 400))
  if (!email.includes('@')) {
    return { ok: false, message: 'Invalid email' }
  }
  if (password.length < 6) {
    return { ok: false, message: 'Password too short' }
  }
  return { ok: true }
}
