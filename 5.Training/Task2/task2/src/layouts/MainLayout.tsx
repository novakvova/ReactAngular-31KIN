import {Outlet, useLocation, useNavigate} from "react-router-dom";
import {Layout, Menu, theme} from "antd";
import type {MenuProps} from "antd";

const {Header, Content, Footer} = Layout;

const menuItems: MenuProps["items"] = [
  {key: "/", label: "Головна"},
  {key: "/about", label: "Про сайт"},
  {key: "/register", label: "Реєстрація", style: {marginLeft: "auto"}},
];

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {token} = theme.useToken();

  return (
    <Layout style={{minHeight: "100vh"}}>
      <Header style={{display: "flex", alignItems: "center", gap: 24}}>
        <div style={{color: "#fff", fontWeight: 600, whiteSpace: "nowrap"}}>Task2</div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({key}) => navigate(key)}
          style={{flex: 1, minWidth: 0}}
        />
      </Header>

      <Content style={{padding: "24px 48px"}}>
        <div
          style={{
            background: token.colorBgContainer,
            borderRadius: token.borderRadiusLG,
            padding: 24,
            minHeight: 280,
          }}
        >
          <Outlet/>
        </div>
      </Content>

      <Footer style={{textAlign: "center"}}>Task2 © {new Date().getFullYear()}</Footer>
    </Layout>
  );
};

export default MainLayout;
