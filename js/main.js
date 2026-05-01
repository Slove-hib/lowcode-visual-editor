// 低代码编辑器主入口文件
console.log('✅ 低代码编辑器启动成功！');

// 等待DOM加载完成后执行初始化
document.addEventListener('DOMContentLoaded', () => {
    // 初始化各个模块
    initComponents();
    initCanvas();
    initPropertiesPanel();
});