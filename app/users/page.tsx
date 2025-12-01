"use client";
import { useEffect, useState } from "react";
import { Form, Input, Button, List, Space } from "antd";
import Swal from "sweetalert2";

interface User {
    id: number;
    name: string;
    email: string;
}

export default function Home() {
    const [form] = Form.useForm();
    const [users, setUsers] = useState<User[]>([]);
    const [editingUser, setEditingUser] = useState<User | null>(null);

    // Fetch users
    const fetchUsers = async () => {
        const res = await fetch("/api/users");
        const data = await res.json();
        setUsers(data);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Save user (create or update)
    const onFinish = async (values: any) => {
        if (editingUser) {
            // Update user
            await fetch("/api/users", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: editingUser.id, ...values }),
            });
            Swal.fire("Updated!", "User updated successfully", "success");
            setEditingUser(null);
        } else {
            // Create new user
            await fetch("/api/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(values),
            });
            Swal.fire("Saved!", "User created successfully", "success");
        }
        form.resetFields();
        fetchUsers();
    };

    // Edit user
    const handleEdit = (user: User) => {
        setEditingUser(user);
        form.setFieldsValue(user);
    };

    // Delete user
    const handleDelete = async (id: number) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "This will delete the user permanently!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
        });

        if (result.isConfirmed) {
            await fetch("/api/users", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id }),
            });
            Swal.fire("Deleted!", "User has been deleted.", "success");
            fetchUsers();
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h1>User Manager</h1>
            <Form form={form} onFinish={onFinish} layout="inline">
                <Form.Item name="name" rules={[{ required: true, message: "Enter name" }]}>
                    <Input placeholder="Name" />
                </Form.Item>
                <Form.Item name="email" rules={[{ required: true, message: "Enter email" }]}>
                    <Input placeholder="Email" />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit">
                        {editingUser ? "Update User" : "Add User"}
                    </Button>
                </Form.Item>
            </Form>

            <List
                style={{ marginTop: 20 }}
                bordered
                dataSource={users}
                renderItem={(user) => (
                    <List.Item
                        actions={[
                            <Button type="link" onClick={() => handleEdit(user)}>Edit</Button>,
                            <Button type="link" danger onClick={() => handleDelete(user.id)}>Delete</Button>,
                        ]}
                    >
                        <Space>
                            <strong>{user.name}</strong> ({user.email})
                        </Space>
                    </List.Item>
                )}
            />
        </div>
    );
}
