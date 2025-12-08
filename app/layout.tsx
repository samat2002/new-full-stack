"use client"
import "./globals.css";
import "antd/dist/reset.css";
import { Menu, Avatar, Layout, Dropdown, MenuProps } from "antd";
import Sider from "antd/es/layout/Sider";
import { Content, Header } from "antd/es/layout/layout";
import { usePathname, useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { UserOutlined, LogoutOutlined } from "@ant-design/icons";


export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthRoute = ["/login", "/register"].includes(pathname) //|| pathname.startsWith("/display/");

  const handleLogout = () => {
    Cookies.remove("token");
    router.push("/login");
  };

  const items: MenuProps['items'] = [
    {
      key: '1',
      label: 'Profile',
      icon: <UserOutlined />,
    },
    {
      key: '2',
      label: 'Logout',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
    },
  ];

  if (isAuthRoute) {
    return (
      <html>
        <body>{children}</body>
      </html>
    );
  }

  return (
    <html lang="en">
      <body>
        <Layout style={{ minHeight: "100vh" }}>
          {/* Sidebar */}
          <Sider breakpoint="lg" collapsedWidth="0">
            <div className="demo-logo" style={{ color: "#fff", padding: "16px" }}>
              LOGO
            </div>
            <Menu
              theme="dark"
              mode="inline"
              items={[
                { key: "1", label: "Dashboard" },
                { key: "2", label: "Tasks" },
                { key: "3", label: "Settings" },
              ]}
            />
          </Sider>

          {/* Main Layout */}
          <Layout>
            <Header
              style={{
                background: "#fff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 20px",
              }}
            >
              <h1 className="text-xl font-bold">My Fullstack App</h1>
              <Dropdown menu={{ items }} placement="bottomRight" arrow>
                <Avatar src="https://i.pravatar.cc/40" style={{ cursor: "pointer" }} />
              </Dropdown>
            </Header>

            <Content style={{ margin: "24px 16px 0" }}>
              <div style={{ padding: 24, background: "#fff", minHeight: "85vh" }}>
                {children}
              </div>
            </Content>
          </Layout>
        </Layout>
      </body>
    </html>
  );
}
