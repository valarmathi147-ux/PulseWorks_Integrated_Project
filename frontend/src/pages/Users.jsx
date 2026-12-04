import React, { useEffect, useState } from "react";
import api, { getErrorMessage } from "../services/api";
import {
  Title,
  Muted,
  Card,
  Form,
  Field,
  Input,
  Button,
  Table,
  TableRow,
  DangerButton,
  SecondaryButton,
  ErrorText,
} from "../styles";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  async function load() {
    try { const { data } = await api.get("/user/getAllUsers"); setUsers(data.data || []); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  useEffect(() => {
    load();
  }, []);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function add(event) {
    event.preventDefault(); setError("");
    try {
      await api.post("/user/createUser", form);
      setForm({ name: "", email: "", password: "" });
      await load();
    } catch (err) { setError(getErrorMessage(err)); }
  }

  async function block(id) {
    try { await api.post("/user/blockUser", { userId: id }); await load(); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  async function del(id) {
    try { await api.delete("/user/deleteUser", { data: { id } }); await load(); }
    catch (err) { setError(getErrorMessage(err)); }
  }

  return (
    <>
      <Title>Users</Title>
      <Muted>Create and manage workspace users.</Muted>
      <Card style={{ margin: "20px 0" }}>
        <h3>Add User</h3>
        <Form onSubmit={add}>
          <Field>
            Name
            <Input name="name" value={form.name} onChange={change} required />
          </Field>
          <Field>
            Email
            <Input name="email" type="email" value={form.email} onChange={change} required />
          </Field>
          <Field>
            Temporary Password
            <Input name="password" type="password" value={form.password} onChange={change} required />
          </Field>
          {error && <ErrorText>{error}</ErrorText>}
          <Button>Add User</Button>
        </Form>
      </Card>
      <Table>
        <TableRow style={{ fontWeight: 800 }}>
          <div>Name</div><div>Email</div><div>Role</div><div>Status</div><div>Actions</div>
        </TableRow>
        {users.map((user) => (
          <TableRow key={user._id}>
            <div>{user.name}</div>
            <div>{user.email}</div>
            <div>{user.role}</div>
            <div>{user.status === false ? "Blocked" : "Active"}</div>
            <div>
              {user.role !== "admin" && (
                <>
                  <SecondaryButton onClick={() => block(user._id)}>
                    {user.status === false ? "Unblock" : "Block"}
                  </SecondaryButton>{" "}
                  <DangerButton onClick={() => del(user._id)}>Delete</DangerButton>
                </>
              )}
            </div>
          </TableRow>
        ))}
      </Table>
    </>
  );
}
