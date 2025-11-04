import 'antd/dist/reset.css';
import '../styles/globals.css';
import { ConfigProvider } from 'antd';

export default function App({ Component, pageProps }) {
  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#1677ff' } }}>
      <Component {...pageProps} />
    </ConfigProvider>
  );
}
