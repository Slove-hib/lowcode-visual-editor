// 画布核心逻辑模块
let canvasComponents = [];
let componentIdCounter = 0;

// 当前选中的组件
let selectedComponent = null;
let dragHandlersInitialized = false;
const dragState = {
    isDragging: false,
    element: null,
    offsetX: 0,
    offsetY: 0
};

// 初始化画布
function initCanvas() {
    const canvas = document.getElementById('main-canvas');

    // 拖拽放置
    canvas.addEventListener('dragover', handleDragOver);
    canvas.addEventListener('drop', handleDrop);
    initGlobalDragHandlers();

    // 点击画布空白处取消选中
    canvas.addEventListener('click', () => {
        if (selectedComponent) {
            selectedComponent.style.outline = '';
            selectedComponent = null;
            updatePropertiesPanel(null);
        }
    });

    // 页面加载时恢复画布状态
    loadCanvasState();

    // 自动保存：每 2 秒保存一次画布状态
    setInterval(saveCanvasState, 2000);
}

// 只初始化一套全局拖拽监听，避免重复绑定 document 事件
function initGlobalDragHandlers() {
    if (dragHandlersInitialized) return;
    dragHandlersInitialized = true;

    document.addEventListener('mousemove', handleComponentDragMove);
    document.addEventListener('mouseup', handleComponentDragEnd);
}

// 拖拽中的移动处理
function handleComponentDragMove(e) {
    if (!dragState.isDragging || !dragState.element) return;

    const canvas = document.getElementById('main-canvas');
    if (!canvas) return;

    const element = dragState.element;
    const rect = canvas.getBoundingClientRect();

    let x = e.clientX - rect.left - dragState.offsetX;
    let y = e.clientY - rect.top - dragState.offsetY;

    // 边界限制
    x = Math.max(0, Math.min(x, rect.width - element.offsetWidth));
    y = Math.max(0, Math.min(y, rect.height - element.offsetHeight));

    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
}

// 拖拽结束处理
function handleComponentDragEnd() {
    if (!dragState.isDragging || !dragState.element) return;

    dragState.element.style.zIndex = '';
    dragState.isDragging = false;
    dragState.element = null;
}

// 拖拽经过
function handleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
}

// 放置组件
function handleDrop(e) {
    e.preventDefault();
    const canvas = document.getElementById('main-canvas');
    const componentType = e.dataTransfer.getData('componentType');
    if (!componentType) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - 60;
    const y = e.clientY - rect.top - 30;

    createCanvasComponent(componentType, x, y);
}

// 创建画布组件（自带：点击选中 + 拖拽移动）
function createCanvasComponent(type, x, y) {
    const canvas = document.getElementById('main-canvas');
    const id = `comp-${componentIdCounter++}`;

    const compElement = document.createElement('div');
    compElement.className = 'canvas-component';
    compElement.id = id;
    compElement.dataset.type = type;

    compElement.style.left = `${x}px`;
    compElement.style.top = `${y}px`;

    // 组件内容
    switch (type) {
        case 'text':
            compElement.innerHTML = '<p style="padding:8px">文本组件</p>';
            break;
        case 'button':
            compElement.innerHTML = '<button style="padding:8px 16px">按钮</button>';
            break;
        case 'container':
            compElement.innerHTML = '<div style="border:2px dashed #ccc; padding:20px">容器</div>';
            break;
        case 'chart-bar':
            compElement.innerHTML = '<div style="padding:16px">📊 柱状图</div>';
            break;
        case 'chart-line':
            compElement.innerHTML = '<div style="padding:16px">📈 折线图</div>';
            break;
        default:
            compElement.innerHTML = '组件';
    }

    canvas.appendChild(compElement);

    // 点击选中组件
    compElement.addEventListener('click', (e) => {
        e.stopPropagation();
        selectComponent(compElement);
    });

    // 拖拽移动组件
    makeDraggable(compElement);

    // 保存数据
    canvasComponents.push({ id, type, x, y });
}

// 选中组件（高亮样式 + 更新属性面板）
function selectComponent(element) {
    // 取消之前选中
    if (selectedComponent) {
        selectedComponent.style.outline = '';
    }
    // 设置新选中
    selectedComponent = element;
    selectedComponent.style.outline = '2px solid #1890ff';

    // 更新右侧属性面板
    updatePropertiesPanel(element);
}

// 让组件可以在画布上拖动
function makeDraggable(element) {
    // 鼠标按下
    element.addEventListener('mousedown', (e) => {
        dragState.isDragging = true;
        dragState.element = element;
        element.style.zIndex = 999;

        // 计算鼠标相对组件的偏移
        dragState.offsetX = e.clientX - element.getBoundingClientRect().left;
        dragState.offsetY = e.clientY - element.getBoundingClientRect().top;

        selectComponent(element);
        e.preventDefault();
        e.stopPropagation();
    });
}
