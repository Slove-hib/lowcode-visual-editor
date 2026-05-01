// 组件库管理模块 - 核心拖拽逻辑

// 定义我们支持的组件类型
const componentTypes = [
    { type: 'text', label: '文本组件', icon: '📝' },
    { type: 'button', label: '按钮组件', icon: '🔘' },
    { type: 'container', label: '容器组件', icon: '📦' },
    { type: 'chart-bar', label: '柱状图', icon: '📊' },
    { type: 'chart-line', label: '折线图', icon: '📈' }
];

// 初始化组件库
function initComponents() {
    const componentsList = document.querySelector('.components-list');
    
    // 遍历组件类型，生成左侧可拖拽的组件项
    componentTypes.forEach(comp => {
        const item = document.createElement('div');
        item.className = 'component-item';
        item.draggable = true; // 关键：设置为可拖拽
        item.dataset.type = comp.type; // 存储组件类型，方便后面识别
        
        // 组件项的显示内容
        item.innerHTML = `
            <span style="margin-right: 8px;">${comp.icon}</span>
            <span>${comp.label}</span>
        `;
        
        // 监听拖拽开始事件
        item.addEventListener('dragstart', handleDragStart);
        
        componentsList.appendChild(item);
    });
}

// 【核心1】拖拽开始时触发
function handleDragStart(e) {
    // 记录我们正在拖拽的组件类型
    e.dataTransfer.setData('componentType', e.target.dataset.type);
    e.dataTransfer.effectAllowed = 'copy';
}