import React, { useEffect, useRef, useState } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { Button } from 'zens';

interface ClineWebViewProps {
  className?: string;
}

const ClineWebView: React.FC<ClineWebViewProps> = ({ className }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isClineReady, setIsClineReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCline = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // 调用 Tauri 命令启动 Cline
      await invoke('start_cline_core');
      setIsClineReady(true);
      console.log('✅ Cline started successfully');
    } catch (err) {
      console.error('❌ Failed to start Cline:', err);
      setError(err as string);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isClineReady || !iframeRef.current) return;

    // 设置消息监听器处理 iframe 通信
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'grpc_request') {
        handleGrpcRequest(event.data.grpc_request);
      }
    };

    const handleGrpcRequest = async (request: any) => {
      try {
        const response = await invoke('handle_cline_grpc_request', { request });
        // 发送响应回 iframe
        iframeRef.current?.contentWindow?.postMessage({
          type: 'grpc_response',
          grpc_response: response
        }, '*');
      } catch (error) {
        console.error('gRPC request failed:', error);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [isClineReady]);

  if (error) {
    return (
      <div className={className} style={{ padding: '20px', textAlign: 'center' }}>
        <h3>❌ Cline 加载失败</h3>
        <p style={{ color: '#ff6b6b', marginBottom: '16px' }}>{error}</p>
        <Button 
          btnType="primary" 
          onClick={startCline}
        >
          重试启动
        </Button>
      </div>
    );
  }

  if (!isClineReady) {
    return (
      <div className={className} style={{ 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        height: '100%',
        gap: '16px'
      }}>
        <div>
          <i className="ri-robot-line" style={{ fontSize: '48px', color: '#666' }} />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h3>Cline AI 助手</h3>
          <p style={{ color: '#666', marginBottom: '16px' }}>
            {isLoading ? '正在启动...' : '点击启动 AI 编程助手'}
          </p>
        </div>
        <Button 
          btnType="primary" 
          onClick={startCline}
          loading={isLoading}
        >
          {isLoading ? '启动中...' : '启动 Cline'}
        </Button>
      </div>
    );
  }

  return (
    <iframe
      ref={iframeRef}
      src="/cline-webview/index.html"
      className={className}
      style={{
        width: '100%',
        height: '100%',
        border: 'none',
        background: 'transparent'
      }}
      title="Cline AI Assistant"
    />
  );
};

export default ClineWebView;
