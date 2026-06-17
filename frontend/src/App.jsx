import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider, App as AntdApp, theme } from 'antd';
import AppRoutes from './routes';

function App() {
  return (
    // 1. ConfigProvider: Thiết lập "linh hồn" giao diện (Màu sắc, bo góc, font chữ)
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#2563eb',    // Màu xanh da trời chủ đạo (Blue 600)
          borderRadius: 12,           // Bo góc hiện đại cho toàn bộ button, input, card
          fontFamily: "'Inter', sans-serif", // Font chữ sạch sẽ, chuyên nghiệp
          colorBgContainer: '#ffffff',
        },
        components: {
          Button: {
            controlHeight: 40,
            fontWeight: 600,
          },
          Input: {
            controlHeight: 40,
          },
          Select: {
            controlHeight: 40,
          }
        },
      }}
    >
      {/* 2. AntdApp: Fix lỗi context cho message, modal, notification */}
      <AntdApp>
        <BrowserRouter>
          {/* AppRoutes quản lý phân luồng giữa trang Khách và trang Admin */}
          <AppRoutes />
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  );
}

export default App;