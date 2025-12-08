"use client";
import { useEffect, useState } from "react";
import { Form, Input, Button, List, Space, Drawer } from "antd";
import Swal from "sweetalert2";
import axios from "axios";

interface User {
    id: number;
    name: string;
    email: string;
}

export default function Users() {
    const [form] = Form.useForm();
    const [users, setUsers] = useState<User[]>([]);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [open, setOpen] = useState(false);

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
        try {
            if (editingUser) {
                // Update user
                await axios.put("/api/users", {
                    id: editingUser.id,
                    ...values
                });

                Swal.fire("Updated!", "User updated successfully", "success");
                setEditingUser(null);
            } else {
                // Create new user
                await axios.post("/api/users", values);

                Swal.fire("Saved!", "User created successfully", "success");
            }

            form.resetFields();
            fetchUsers();
        } catch (error) {
            console.error(error);
            Swal.fire("Error", "Something went wrong", "error");
        }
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
            <div className="flex justify-between">
                <h1>User Manager</h1>
                <Button type="primary" onClick={() => setOpen(true)}>
                    Add User
                </Button>
            </div>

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
            <Drawer
                title={editingUser ? "Edit User" : "Add User"}
                open={open}
                onClose={() => setOpen(false)}
                footer={null}
            >
                <Form form={form} onFinish={onFinish} layout="vertical">
                    <Form.Item name="name" rules={[{ required: true, message: "Enter name" }]}>
                        <Input placeholder="Name" />
                    </Form.Item>
                    <Form.Item name="email" rules={[{ required: true, message: "Enter email" }]}>
                        <Input placeholder="Email" />
                    </Form.Item>
                    <Form.Item name="password" rules={[{ required: true, message: "Enter Password" }]}>
                        <Input placeholder="Password" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit">
                            {editingUser ? "Update User" : "Add User"}
                        </Button>
                    </Form.Item>
                </Form>
            </Drawer>
        </div>
    );
}
