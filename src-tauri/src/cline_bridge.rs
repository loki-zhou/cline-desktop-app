use std::process::Command;
use tauri::{command, AppHandle, State};
use std::sync::{Arc, Mutex};

// Cline 进程管理器
pub struct ClineProcessManager {
    process: Option<std::process::Child>,
}

impl ClineProcessManager {
    pub fn new() -> Self {
        Self { process: None }
    }
    
    pub fn start_cline_core(&mut self, _app_handle: &AppHandle) -> Result<String, String> {
        // 检查是否已有进程在运行
        if self.process.is_some() {
            return Ok("Cline core already running".to_string());
        }
        
        // 启动 Cline 核心进程
        let child = Command::new("node")
            .arg("cline-core.js")
            .current_dir("../third-party/cline/dist-standalone")
            .spawn()
            .map_err(|e| format!("Failed to start Cline core: {}", e))?;
            
        self.process = Some(child);
        Ok("Cline core started".to_string())
    }
    
    pub fn stop_cline_core(&mut self) -> Result<(), String> {
        if let Some(mut child) = self.process.take() {
            child.kill().map_err(|e| format!("Failed to stop Cline core: {}", e))?;
        }
        Ok(())
    }
}

#[command]
pub async fn start_cline_core(
    app_handle: AppHandle,
    state: State<'_, Arc<Mutex<ClineProcessManager>>>,
) -> Result<String, String> {
    println!("[INFO] Starting Cline core...");
    let mut manager = state.lock().unwrap();
    manager.start_cline_core(&app_handle)
}

#[command]
pub async fn stop_cline_core(
    state: State<'_, Arc<Mutex<ClineProcessManager>>>,
) -> Result<String, String> {
    println!("[INFO] Stopping Cline core...");
    let mut manager = state.lock().unwrap();
    manager.stop_cline_core()?;
    Ok("Cline core stopped".to_string())
}

#[command]
pub async fn handle_cline_grpc_request(
    request: serde_json::Value,
    _app_handle: AppHandle,
) -> Result<serde_json::Value, String> {
    // 处理来自前端的 gRPC 请求，转发给 Cline 核心
    println!("[DEBUG] Handling Cline gRPC request: {}", request);
    
    // 这里需要实现具体的 gRPC 通信逻辑
    // 暂时返回一个模拟响应
    Ok(serde_json::json!({
        "status": "ok", 
        "message": "Request processed",
        "request": request
    }))
}

#[command]
pub async fn get_cline_status() -> Result<serde_json::Value, String> {
    // 获取 Cline 服务状态
    Ok(serde_json::json!({"ready": true, "status": "running"}))
}
