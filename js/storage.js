// 本地存储模块 - 负责画布数据的保存和加载
const STORAGE_KEY = 'lowcode-editor-data';

// 保存画布状态到本地存储
function saveCanvasState() {
    const canvas = document.getElementById('main-canvas');
    const components = canvas.querySelectorAll('.canvas-component');
    
    // 提取所有组件的数据
    const componentsData = Array.from(components).map(comp => {
        return {
            id: comp.id,
            type: comp.dataset.type,
            x: parseInt(comp.style.left),
            y: parseInt(comp.style.top),
            width: comp.offsetWidth,
            height: comp.offsetHeight,
            backgroundColor: comp.style.backgroundColor || '#ffffff',
            text: comp.innerText
        };
    });
    
    // 保存到localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(componentsData));
    console.log('💾 画布状态已保存');
}

// 从本地存储加载画布状态
function loadCanvasState() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    
    if (!savedData) {
        console.log('ℹ️ 没有找到保存的画布数据');
        return;
    }
    
    try {
        const componentsData = JSON.parse(savedData);
        
        // 清空当前画布
        const canvas = document.getElementById('main-canvas');
        canvas.innerHTML = '';
        
        // 重新创建所有组件
        componentsData.forEach(data => {
            createCanvasComponentFromData(data);
        });
        
        console.log('✅ 画布状态已恢复');
    } catch (error) {
        console.error('❌ 加载画布数据失败:', error);
        localStorage.removeItem(STORAGE_KEY);
    }
}

// 根据保存的数据创建组件
function createCanvasComponentFromData(data) {
    const canvas = document.getElementById('main-canvas');
    
    const compElement = document.createElement('div');
    compElement.className = 'canvas-component';
    compElement.id = data.id;
    compElement.dataset.type = data.type;
    
    // 恢复位置和尺寸
    compElement.style.left = `${data.x}px`;
    compElement.style.top = `${data.y}px`;
    compElement.style.width = `${data.width}px`;
    compElement.style.height = `${data.height}px`;
    compElement.style.backgroundColor = data.backgroundColor;
    
    // 恢复内容
    switch (data.type) {
        case 'text':
            compElement.innerHTML = `<p style="padding:8px">${data.text}</p>`;
            break;
        case 'button':
            compElement.innerHTML = `<button style="padding:8px 16px">${data.text}</button>`;
            break;
        case 'container':
            compElement.innerHTML = `<div style="border:2px dashed #ccc; padding:20px">${data.text}</div>`;
            break;
        case 'chart-bar':
            compElement.innerHTML = `<div style="padding:16px">${data.text}</div>`;
            break;
        case 'chart-line':
            compElement.innerHTML = `<div style="padding:16px">${data.text}</div>`;
            break;
        default:
            compElement.innerHTML = data.text;
    }
    
    canvas.appendChild(compElement);
    
    // 绑定事件
    compElement.addEventListener('click', (e) => {
        e.stopPropagation();
        selectComponent(compElement);
    });
    
    makeDraggable(compElement);
    
    // 更新组件ID计数器，避免重复
    const idNumber = parseInt(data.id.split('-')[1]);
    if (idNumber >= componentIdCounter) {
        componentIdCounter = idNumber + 1;
    }
}

// 清空本地存储
function clearCanvasStorage() {
    localStorage.removeItem(STORAGE_KEY);
    console.log('🗑️ 本地存储已清空');
}