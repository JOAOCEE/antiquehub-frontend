'use client'

import { signIn, signOut, useSession } from "next-auth/react"
import { Button } from "@/components/ui/button"

export function LoginButton() {
  const { data: session } = useSession()

  if (session) {
    return (
      <div className="flex items-center gap-3">
        <span>Olá, {session.user?.name}</span>
        <Button onClick={() => signOut()} variant="outline">Sair</Button>
      </div>
    )
  }

  return (
    <Button onClick={() => signIn('google')} variant="default">
      Entrar com Google
    </Button>
  )
}