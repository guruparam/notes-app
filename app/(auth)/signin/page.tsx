import { SignInForm } from "@/components/auth/signin-form"
import { AuthLayout } from "@/components/auth/auth-layout"

export const metadata = {
  title: "Sign In - NotesApp",
  description: "Sign in to your NotesApp account",
}

export default function SignInPage() {
  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to access your notes</p>
        </div>
        <SignInForm />
      </div>
    </AuthLayout>
  )
}
