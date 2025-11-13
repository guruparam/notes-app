"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isSignIn = pathname === "/signin"

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary-dark/20 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-background rounded-lg shadow-lg p-8">
          {children}
          <div className="mt-6 text-center">
            <p className="text-muted-foreground text-sm">
              {isSignIn ? "Don't have an account? " : "Already have an account? "}
              <Link
                href={isSignIn ? "/signup" : "/signin"}
                className="text-primary font-semibold hover:text-primary-dark transition-colors"
              >
                {isSignIn ? "Sign up" : "Sign in"}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
