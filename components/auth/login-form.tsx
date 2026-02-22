\"use client\"
import { useState } from 'react'
import { Card, CardContent, CardHeader } from '../../components/ui/card'
import { Label } from '../../components/ui/label'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      if (!res.ok) {
        const data = await res.json()
        setError(data?.message ?? 'Login failed')
      } else {
        setSuccess(true)
      }
    } catch (err) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className=\"flex min-h-screen items-center justify-center p-4\">
      <div className=\"w-full max-w-md\">
        <Card className=\"border-0 shadow-lg\">
          <CardHeader>
            <h1 className=\"text-xl font-semibold\">Sign in</h1>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className=\"flex flex-col gap-4\">
              <div className=\"flex flex-col gap-2\">
                <Label htmlFor=\"email\">Email</Label>
                <Input
                  id=\"email\"
                  type=\"email\"
                  placeholder=\"you@company.com.au\"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className=\"flex flex-col gap-2\">
                <div className=\"flex items-center justify-between\">
                  <Label htmlFor=\"password\">Password</Label>
                  <Button
                    type=\"button\"
                    variant=\"ghost\"
                    size=\"sm\"
                    className=\"h-auto px-2 py-1\"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((s) => !s)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </Button>
                </div>
                <div className=\"relative\">
                  <Input
                    id=\"password\"
                    type={showPassword ? 'text' : 'password'}
                    placeholder=\"Enter your password\"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
              {error ? (
                <div className=\"text-sm text-red-600\" role=\"alert\" suppressHydrationWarning>
                  {error}
                </div>
              ) : null}
              {success ? (
                <div className=\"text-sm text-green-600\" role=\"status\" suppressHydrationWarning>
                  Logged in
                </div>
              ) : null}
              <Button type=\"submit\" className=\"w-full mt-2\" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
