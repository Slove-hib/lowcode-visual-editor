// 属性面板管理模块
let currentSelectedComponent = null;

// 初始化属性面板
function initPropertiesPanel() {
    console.log('属性面板初始化完成');
}

// 更新属性面板（当选中组件时调用）
function updatePropertiesPanel(component) {
    currentSelectedComponent = component;
    const propertiesPanel = document.querySelector('.properties-panel');

    if (!component) {
        propertiesPanel.innerHTML = '<p>请先选中一个组件</p>';
        return;
    }

    // 获取组件的基本信息
    const type = component.dataset.type;
    const id = component.id;

    // 生成属性面板 HTML
    propertiesPanel.innerHTML = `
        <div class="property-group">
            <h4>基本信息</h4>
            <div class="property-item">
                <label>组件 ID：</label>
                <span>${id}</span>
            </div>
            <div class="property-item">
                <label>组件类型：</label>
                <span>${type}</span>
            </div>
        </div>

        <div class="property-group">
            <h4>样式属性</h4>
            <div class="property-item">
                <label>宽度(px)：</label>
                <input type="number" id="prop-width" value="${component.offsetWidth}" min="50" max="800">
            </div>
            <div class="property-item">
                <label>高度(px)：</label>
                <input type="number" id="prop-height" value="${component.offsetHeight}" min="50" max="600">
            </div>
            <div class="property-item">
                <label>背景颜色：</label>
                <input type="color" id="prop-bgcolor" value="#ffffff">
            </div>
        </div>

        <div class="property-group">
            <h4>内容属性</h4>
            <div class="property-item">
                <label>文字内容：</label>
                <textarea id="prop-text" rows="3">${getComponentText(component)}</textarea>
            </div>
        </div>

        <div class="property-group">
            <button id="btn-delete" style="width: 100%; padding: 8px; background: #ff4d4f; color: white; border: none; border-radius: 4px; cursor: pointer;">删除组件</button>
        </div>
    `;

    // 绑定属性修改事件
    bindPropertyEvents();
}

// 获取组件的文字内容
function getComponentText(component) {
    return component.innerText || '';
}

// 绑定属性修改事件
function bindPropertyEvents() {
    // 宽度修改
    document.getElementById('prop-width').addEventListener('input', (e) => {
        currentSelectedComponent.style.width = `${e.target.value}px`;
    });

    // 高度修改
    document.getElementById('prop-height').addEventListener('input', (e) => {
        currentSelectedComponent.style.height = `${e.target.value}px`;
    });

    // 背景颜色修改
    document.getElementById('prop-bgcolor').addEventListener('input', (e) => {
        currentSelectedComponent.style.backgroundColor = e.target.value;
    });

    // 文字内容修改
    document.getElementById('prop-text').addEventListener('input', (e) => {
        // 简单处理：直接替换组件内的文字
        const textNode = currentSelectedComponent.querySelector('p, button, div');
        if (textNode) {
            textNode.innerText = e.target.value;
        }
    });

    // 删除组件按钮
    document.getElementById('btn-delete').addEventListener('click', () => {
        if (currentSelectedComponent) {
            currentSelectedComponent.remove();
            currentSelectedComponent = null;
            updatePropertiesPanel(null);
        }
    });
}
