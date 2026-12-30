"use client";

import { useActionState } from "react";
import { login, type LoginState } from "../actions";
import { Button } from "@/components/ui/button";
import { inputClass } from "../_components/ui";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="password" className="block font-semibold">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          autoFocus
          required
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "login-error" : undefined}
          className={inputClass}
        />
      </div>
      <p aria-live="polite" className="min-h-6">
        {state.error && (
          <span id="login-error" className="font-semibold text-destructive">
            {state.error}
          </span>
        )}
      </p>
      <Button type="submit" disabled={pending} size="lg">
        {pending ? "Signing in" : "Sign in"}
      </Button>
    </form>
  );
}
