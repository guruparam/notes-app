import { SignUpForm } from "@/components/auth/signup-form"
import { AuthLayout } from "@/components/auth/auth-layout"

export const metadata = {
  title: "Sign Up - NotesApp",
  description: "Create a new NotesApp account",
}

export default function SignUpPage() {
  return (
    <AuthLayout>
      <div className="w-full max-w-md">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Create Account</h1>
          <p className="text-muted-foreground">Start taking notes today</p>
        </div>
        <SignUpForm />
      </div>
    </AuthLayout>
  )
}
