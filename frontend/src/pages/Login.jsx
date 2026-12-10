import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api";
import supabase from "../services/supabase";
import {
  LoginPage,
  LoginCard,
  Brand,
  Form,
  Field,
  Input,
  Button,
  ErrorText,
  Muted,
} from "../styles";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault(); setError("");
    try {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) throw signInError;
      const { data } = await api.get("/auth/me");
      localStorage.setItem("pulseworks_user", JSON.stringify(data.user));
      nav("/dashboard", { replace: true });
    } catch (err) {
      await supabase.auth.signOut();
      setError(getErrorMessage(err));
    }
  }

  return (
    <LoginPage>
      <LoginCard>
        <Brand>
          Pulse<span>Works</span>
        </Brand>
        <h2>Welcome back</h2>
        <Muted>Sign in to manage your workspace.</Muted>
        <Form onSubmit={submit}>
          <Field>
            Email
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Field>
          <Field>
            Password
            <Input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button>Login</Button>
        </Form>
      </LoginCard>
    </LoginPage>
  );
}
