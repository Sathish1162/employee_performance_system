
import { useState } from 'react'

import {
  BrainCircuit,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Users,
  TrendingUp,
  UserRound
} from 'lucide-react'

function App() {
  const [isRegister, setIsRegister] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    if (isRegister) {
      alert(`Welcome ${fullName}! Registration UI is ready. Backend integration will be added next.`)
    } else {
      alert('Login UI is ready. Backend authentication will be added next.')
    }
  }

  const switchMode = () => {
    setIsRegister(!isRegister)
    setShowPassword(false)
    setFullName('')
    setEmail('')
    setPassword('')
  }

  return (
    <main className="app-container">

      {/* BACKGROUND DECORATIONS */}
      <div className="background-circle circle-one"></div>
      <div className="background-circle circle-two"></div>

      <div className="page-layout">

        {/* LEFT SECTION */}
        <section className="left-section">

          {/* BRAND */}
          <div className="brand">
            <div className="brand-icon">
              <BrainCircuit size={25} />
            </div>

            <div className="brand-name">
              Workforce<span>IQ</span>
            </div>
          </div>

          {/* INTRODUCTION */}
          <div className="left-content">

            <div className="eyebrow">
              <Sparkles size={15} />
              AI-POWERED WORKFORCE INTELLIGENCE
            </div>

            <h1>
              Understand your people.

              <span className="gradient-text">
                Unlock their potential.
              </span>
            </h1>

            <p className="description">
              Bring performance, skills and workforce insights
              together in one intelligent platform. Make better
              decisions and build a stronger workplace.
            </p>

          </div>

          {/* FEATURES */}
          <div className="feature-panel">

            <div className="feature-item">
              <div className="feature-icon">
                <Users size={21} />
              </div>

              <div>
                <h3>People analytics</h3>
                <p>Understand your workforce</p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">
                <TrendingUp size={21} />
              </div>

              <div>
                <h3>Performance</h3>
                <p>Track growth and goals</p>
              </div>
            </div>

          </div>

          <p className="copyright">
            © 2026 WorkforceIQ. All rights reserved.
          </p>

        </section>

        {/* RIGHT SECTION */}
        <section className="right-section">

          <div className="login-card">

            {/* FORM ICON */}
            <div className="login-icon">
              {isRegister ? (
                <UserRound size={25} />
              ) : (
                <LockKeyhole size={25} />
              )}
            </div>

            {/* HEADING */}
            <h2>
              {isRegister ? 'Create your account' : 'Welcome back'}
            </h2>

            <p className="login-subtitle">
              {isRegister
                ? 'Join WorkforceIQ and unlock intelligent workforce insights.'
                : 'Sign in to access your workforce intelligence dashboard.'}
            </p>

            {/* AUTHENTICATION FORM */}
            <form onSubmit={handleSubmit}>

              {/* FULL NAME - REGISTER ONLY */}
              {isRegister && (
                <div className="form-group">

                  <label htmlFor="fullName">
                    Full name
                  </label>

                  <div className="input-wrapper">

                    <UserRound className="input-icon" size={18} />

                    <input
                      id="fullName"
                      type="text"
                      className="form-input"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />

                  </div>

                </div>
              )}

              {/* EMAIL */}
              <div className="form-group">

                <label htmlFor="email">
                  Work email
                </label>

                <div className="input-wrapper">

                  <Mail className="input-icon" size={18} />

                  <input
                    id="email"
                    type="email"
                    className="form-input"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                </div>

              </div>

              {/* PASSWORD */}
              <div className="form-group">

                <label htmlFor="password">
                  Password
                </label>

                <div className="input-wrapper">

                  <LockKeyhole className="input-icon" size={18} />

                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    minLength={8}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

                {isRegister && (
                  <p className="password-hint">
                    Use at least 8 characters.
                  </p>
                )}

              </div>

              {/* REMEMBER ME - LOGIN ONLY */}
              {!isRegister && (
                <div className="form-options">

                  <label className="remember">
                    <input type="checkbox" />
                    Remember me
                  </label>

                  <button
                    type="button"
                    className="forgot-link"
                    onClick={() => alert('Password recovery will be added later.')}
                  >
                    Forgot password?
                  </button>

                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button type="submit" className="login-button">

                {isRegister ? 'Create account' : 'Sign in'}

                <ArrowRight size={18} />

              </button>

            </form>

            {/* SWITCH LOGIN / REGISTER */}
            <div className="register-option">

              {isRegister
                ? 'Already have an account?'
                : "Don't have an account?"}

              <button
                type="button"
                onClick={switchMode}
              >
                {isRegister ? 'Sign in' : 'Create account'}
              </button>

            </div>

            {/* SECURITY NOTE */}
            <div className="security-note">
              <ShieldCheck size={16} />
              Secure access to your workforce workspace
            </div>

          </div>

          <p className="copyright">
            © 2026 WorkforceIQ · All rights reserved.
          </p>

        </section>

      </div>

    </main>
  )
}

export default App
