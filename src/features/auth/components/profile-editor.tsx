import { useState, type FormEvent } from 'react'
import { Button, Input } from '@/components/ui'
import { useAuth } from '../auth-context'
import { formatPhoneNumber, validateName, validatePhoneNumber } from '../validation'

interface ProfileErrors {
  name?: string
  phoneNumber?: string
}

export interface ProfileEditorProps {
  onCancel?: () => void
  onSaved?: () => void
}

/** Shared profile form used by Account and the Personal details screen. */
export function ProfileEditor({ onCancel, onSaved }: ProfileEditorProps) {
  const { user, updateUser } = useAuth()
  const [name, setName] = useState(user?.name ?? '')
  const [phone, setPhone] = useState(user?.phoneNumber ?? '')
  const [errors, setErrors] = useState<ProfileErrors>({})
  const [saved, setSaved] = useState(false)

  if (!user) return null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors = {
      name: validateName(name),
      phoneNumber: validatePhoneNumber(phone),
    }

    if (nextErrors.name || nextErrors.phoneNumber) {
      setErrors(nextErrors)
      return
    }

    updateUser({ name: name.trim(), phoneNumber: formatPhoneNumber(phone) })
    setSaved(true)
    onSaved?.()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-sm flex-col gap-3">
      <Input
        label="Display name"
        name="name"
        value={name}
        onChange={(event) => {
          setName(event.target.value)
          setErrors((current) => ({ ...current, name: undefined }))
          setSaved(false)
        }}
        error={errors.name}
      />

      <Input
        label="Mobile number"
        name="phoneNumber"
        type="tel"
        inputMode="tel"
        placeholder="012 345 6789"
        hint="Malaysian mobile number. +60 is accepted."
        value={phone}
        onChange={(event) => {
          setPhone(event.target.value)
          setErrors((current) => ({ ...current, phoneNumber: undefined }))
          setSaved(false)
        }}
        error={errors.phoneNumber}
      />

      <Input
        label="Email address"
        name="email"
        value={user.email}
        disabled
        readOnly
        hint="Email cannot be changed in this demo."
      />

      <div className="flex flex-wrap gap-2">
        <Button type="submit" size="sm">
          Save profile
        </Button>
        {onCancel && (
          <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>

      {saved && (
        <p className="text-caption font-medium text-success">Profile updated in this browser.</p>
      )}
    </form>
  )
}
