'use client'

import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

interface FormData {
  naam: string
  email: string
  telefoon: string
  bericht: string
}

interface FormErrors {
  naam?: string
  email?: string
  bericht?: string
}

type Status = 'idle' | 'loading' | 'success' | 'error'

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.naam.trim()) errors.naam = 'Naam is verplicht'
  if (!data.email.trim()) {
    errors.email = 'E-mailadres is verplicht'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Vul een geldig e-mailadres in'
  }
  if (!data.bericht.trim()) errors.bericht = 'Bericht is verplicht'
  if (data.bericht.trim().length < 10)
    errors.bericht = 'Bericht is te kort (minimaal 10 tekens)'
  return errors
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    naam: '',
    email: '',
    telefoon: '',
    bericht: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validate(formData)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ naam: '', email: '', telefoon: '', bericht: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 gap-5">
        <div className="w-16 h-16 bg-blush rounded-full flex items-center justify-center">
          <CheckCircle2 size={30} className="text-warm-700" />
        </div>
        <div>
          <h3 className="font-serif text-2xl text-warm-800 mb-2">
            Bericht ontvangen
          </h3>
          <p className="text-warm-500 text-sm leading-relaxed max-w-sm">
            Bedankt voor je bericht. Olaf neemt zo snel mogelijk persoonlijk
            contact met je op.
          </p>
        </div>
        <button
          onClick={() => setStatus('idle')}
          className="btn-ghost text-sm mt-2"
        >
          Nieuw bericht sturen
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <h2 className="heading-section mb-2">Stuur een bericht</h2>
        <p className="text-sm text-warm-400">
          Alle velden zijn verplicht, behalve telefoonnummer.
        </p>
      </div>

      {/* Naam */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="naam" className="label-small">
          Naam
        </label>
        <input
          type="text"
          id="naam"
          name="naam"
          value={formData.naam}
          onChange={handleChange}
          placeholder="Jouw naam"
          className={`input-field ${errors.naam ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`}
          autoComplete="name"
        />
        {errors.naam && (
          <p className="text-xs text-red-500 flex items-center gap-1">
            <AlertCircle size={12} />
            {errors.naam}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="label-small">
          E-mailadres
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="jouw@email.nl"
          className={`input-field ${errors.email ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`}
          autoComplete="email"
        />
        {errors.email && (
          <p className="text-xs text-red-500 flex items-center gap-1">
            <AlertCircle size={12} />
            {errors.email}
          </p>
        )}
      </div>

      {/* Telefoon */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="telefoon" className="label-small">
          Telefoonnummer{' '}
          <span className="normal-case font-normal text-warm-400">
            (optioneel)
          </span>
        </label>
        <input
          type="tel"
          id="telefoon"
          name="telefoon"
          value={formData.telefoon}
          onChange={handleChange}
          placeholder="06 12 34 56 78"
          className="input-field"
          autoComplete="tel"
        />
      </div>

      {/* Bericht */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="bericht" className="label-small">
          Bericht
        </label>
        <textarea
          id="bericht"
          name="bericht"
          value={formData.bericht}
          onChange={handleChange}
          placeholder="Vertel wat je zoekt of wat je ervaart. Weet je niet welke massage past? Olaf helpt je graag."
          rows={5}
          className={`input-field resize-none ${errors.bericht ? 'border-red-300 focus:border-red-400 focus:ring-red-200' : ''}`}
        />
        {errors.bericht && (
          <p className="text-xs text-red-500 flex items-center gap-1">
            <AlertCircle size={12} />
            {errors.bericht}
          </p>
        )}
      </div>

      {/* Error state */}
      {status === 'error' && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
          <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-red-600">
            Er is iets misgegaan. Probeer het opnieuw of stuur een e-mail naar
            contact@bijolaf.nl.
          </p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary w-full mt-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Versturen...
          </>
        ) : (
          <>
            <Send size={16} />
            Stuur bericht
          </>
        )}
      </button>
    </form>
  )
}
