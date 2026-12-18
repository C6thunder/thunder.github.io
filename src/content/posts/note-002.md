---
title: "学习笔记：JavaScript基础"
date: "2025-11-09"
tags: ["JavaScript", "编程", "学习"]
excerpt: "整理了JavaScript的核心概念，包括变量、函数、对象等基础知识点。"
author: "js2024"
format: html
---
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript 核心知识体系</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            background: #1e1e1e;
            color: #d4d4d4;
            line-height: 1.6;
            padding: 40px 20px;
        }

        .container {
            max-width: 1000px;
            margin: 0 auto;
            background: #252526;
            border-radius: 10px;
            padding: 50px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        }

        .header {
            border-bottom: 3px solid #007acc;
            padding-bottom: 30px;
            margin-bottom: 40px;
        }

        .header::before {
            content: '⚡';
            font-size: 60px;
            display: block;
            margin-bottom: 20px;
        }

        h1 {
            color: #4ec9b0;
            font-size: 2.5em;
            margin-bottom: 10px;
            font-weight: 600;
        }

        .meta-info {
            color: #858585;
            font-size: 0.95em;
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
        }

        .meta-item {
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .section {
            margin: 35px 0;
            background: #2d2d30;
            border-radius: 8px;
            padding: 30px;
            border-left: 4px solid #007acc;
        }

        h2 {
            color: #569cd6;
            font-size: 1.8em;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        h2::before {
            content: '▍';
            color: #007acc;
        }

        h3 {
            color: #c586c0;
            font-size: 1.3em;
            margin: 25px 0 15px;
        }

        .code-block {
            background: #1e1e1e;
            border: 1px solid #3e3e42;
            border-radius: 6px;
            padding: 20px;
            margin: 20px 0;
            overflow-x: auto;
            position: relative;
        }

        .code-block::before {
            content: attr(data-lang);
            position: absolute;
            top: 5px;
            right: 10px;
            color: #858585;
            font-size: 0.8em;
            text-transform: uppercase;
        }

        .code-block code {
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            font-size: 0.95em;
        }

        .keyword { color: #c586c0; }
        .string { color: #ce9178; }
        .function { color: #dcdcaa; }
        .comment { color: #6a9955; font-style: italic; }
        .number { color: #b5cea8; }
        .operator { color: #d4d4d4; }
        .variable { color: #9cdcfe; }
        .property { color: #9cdcfe; }

        .concept-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 20px;
            margin: 25px 0;
        }

        .concept-card {
            background: #1e1e1e;
            padding: 20px;
            border-radius: 6px;
            border: 1px solid #3e3e42;
            transition: all 0.3s ease;
        }

        .concept-card:hover {
            border-color: #007acc;
            box-shadow: 0 0 15px rgba(0, 122, 204, 0.3);
        }

        .concept-title {
            color: #4ec9b0;
            font-weight: 600;
            margin-bottom: 10px;
            font-size: 1.1em;
        }

        .concept-desc {
            color: #cccccc;
            font-size: 0.9em;
        }

        .tip-box {
            background: rgba(255, 193, 7, 0.1);
            border: 1px solid #ffc107;
            border-left: 4px solid #ffc107;
            border-radius: 6px;
            padding: 20px;
            margin: 25px 0;
        }

        .tip-box::before {
            content: '💡 PRO TIP';
            color: #ffc107;
            font-weight: bold;
            display: block;
            margin-bottom: 10px;
            font-size: 0.9em;
        }

        .warning-box {
            background: rgba(220, 53, 69, 0.1);
            border: 1px solid #dc3545;
            border-left: 4px solid #dc3545;
            border-radius: 6px;
            padding: 20px;
            margin: 25px 0;
        }

        .warning-box::before {
            content: '⚠️ WARNING';
            color: #dc3545;
            font-weight: bold;
            display: block;
            margin-bottom: 10px;
            font-size: 0.9em;
        }

        .comparison-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            font-size: 0.9em;
        }

        .comparison-table th {
            background: #007acc;
            color: white;
            padding: 12px;
            text-align: left;
            font-weight: 600;
        }

        .comparison-table td {
            background: #1e1e1e;
            border: 1px solid #3e3e42;
            padding: 12px;
            color: #cccccc;
        }

        .comparison-table tr:hover td {
            background: #2d2d30;
        }

        .example-output {
            background: #0e4429;
            border: 1px solid #006d32;
            border-left: 4px solid #2ea043;
            border-radius: 6px;
            padding: 15px;
            margin: 15px 0;
            font-family: 'Consolas', monospace;
            color: #7ee787;
        }

        .example-output::before {
            content: 'OUTPUT:';
            color: #2ea043;
            font-weight: bold;
            display: block;
            margin-bottom: 8px;
            font-size: 0.85em;
        }

        ul, ol {
            margin: 15px 0;
            padding-left: 25px;
        }

        li {
            margin: 8px 0;
            color: #cccccc;
        }

        strong {
            color: #4ec9b0;
        }

        @media (max-width: 768px) {
            .container {
                padding: 30px 20px;
            }

            .concept-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>JavaScript 核心知识体系</h1>
            <div class="meta-info">
                <div class="meta-item">
                    <span>📅</span>
                    <span>2025-11-09</span>
                </div>
                <div class="meta-item">
                    <span>⏱️</span>
                    <span>阅读时间: 15 分钟</span>
                </div>
                <div class="meta-item">
                    <span>🏷️</span>
                    <span>JavaScript, 基础, 核心技术</span>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>概述</h2>
            <p>JavaScript 是一种多范式、动态类型的编程语言，是现代 Web 开发的核心技术之一。本文将系统地介绍 JavaScript 的核心概念和高级特性，帮助你构建完整的知识体系。</p>
        </div>

        <div class="section">
            <h2>1. 变量与作用域</h2>

            <h3>1.1 三种声明方式对比</h3>

            <div class="comparison-table">
                <table>
                    <thead>
                        <tr>
                            <th>特性</th>
                            <th>var</th>
                            <th>let</th>
                            <th>const</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>作用域</td>
                            <td>函数作用域</td>
                            <td>块级作用域</td>
                            <td>块级作用域</td>
                        </tr>
                        <tr>
                            <td>变量提升</td>
                            <td>✅ 是</td>
                            <td>❌ 否</td>
                            <td>❌ 否</td>
                        </tr>
                        <tr>
                            <td>重复声明</td>
                            <td>✅ 允许</td>
                            <td>❌ 禁止</td>
                            <td>❌ 禁止</td>
                        </tr>
                        <tr>
                            <td>重新赋值</td>
                            <td>✅ 允许</td>
                            <td>✅ 允许</td>
                            <td>❌ 禁止</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <h3>1.2 代码示例</h3>

            <div class="code-block" data-lang="javascript">
<code><span class="comment">// var - 函数作用域</span>
<span class="keyword">function</span> <span class="function">varTest</span>() {
    <span class="keyword">var</span> x = <span class="number">1</span>;
    <span class="keyword">if</span> (<span class="keyword">true</span>) {
        <span class="keyword">var</span> x = <span class="number">2</span>;  <span class="comment">// 同一变量</span>
        console.<span class="function">log</span>(x);  <span class="comment">// 输出 2</span>
    }
    console.<span class="function">log</span>(x);  <span class="comment">// 输出 2</span>
}

<span class="comment">// let - 块级作用域</span>
<span class="keyword">function</span> <span class="function">letTest</span>() {
    <span class="keyword">let</span> y = <span class="number">1</span>;
    <span class="keyword">if</span> (<span class="keyword">true</span>) {
        <span class="keyword">let</span> y = <span class="number">2</span>;  <span class="comment">// 不同变量</span>
        console.<span class="function">log</span>(y);  <span class="comment">// 输出 2</span>
    }
    console.<span class="function">log</span>(y);  <span class="comment">// 输出 1</span>
}

<span class="comment">// const - 常量</span>
<span class="keyword">const</span> PI = <span class="number">3.14159</span>;
PI = <span class="number">3.14</span>;  <span class="comment">// ❌ 错误！不能重新赋值</span>

<span class="comment">// 但对象可以修改属性</span>
<span class="keyword">const</span> config = { <span class="property">name</span>: <span class="string">'Thunder'</span> };
config.<span class="property">name</span> = <span class="string">'New Name'</span>;  <span class="comment">// ✅ 允许</span>
</code>
            </div>

            <div class="tip-box">
                <strong>最佳实践：</strong> 优先使用 <code>const</code>，只有需要重新赋值时使用 <code>let</code>，避免使用 <code>var</code>。
            </div>
        </div>

        <div class="section">
            <h2>2. 函数与闭包</h2>

            <h3>2.1 函数声明方式</h3>

            <div class="concept-grid">
                <div class="concept-card">
                    <div class="concept-title">函数声明</div>
                    <div class="concept-desc">有函数提升，可以 hoisting</div>
                </div>
                <div class="concept-card">
                    <div class="concept-title">函数表达式</div>
                    <div class="concept-desc">没有提升，必须先定义后调用</div>
                </div>
                <div class="concept-card">
                    <div class="concept-title">箭头函数</div>
                    <div class="concept-desc">ES6+ 语法，简化书写</div>
                </div>
                <div class="concept-card">
                    <div class="concept-title">立即执行函数</div>
                    <div class="concept-desc">创建独立作用域</div>
                </div>
            </div>

            <h3>2.2 闭包示例</h3>

            <div class="code-block" data-lang="javascript">
<code><span class="comment">// 闭包 - 函数记住并访问其创建时的作用域</span>
<span class="keyword">function</span> <span class="function">createCounter</span>() {
    <span class="keyword">let</span> count = <span class="number">0</span>;  <span class="comment">// 私有变量</span>

    <span class="keyword">return</span> <span class="keyword">function</span>() {
        count++;
        <span class="keyword">return</span> count;
    };
}

<span class="keyword">const</span> counter = <span class="function">createCounter</span>();
console.<span class="function">log</span>(counter());  <span class="comment">// 1</span>
console.<span class="function">log</span>(counter());  <span class="comment">// 2</span>
console.<span class="function">log</span>(counter());  <span class="comment">// 3</span>

<span class="comment">// 每次调用 createCounter() 都创建独立的闭包</span>
<span class="keyword">const</span> counter2 = <span class="function">createCounter</span>();
console.<span class="function">log</span>(counter2());  <span class="comment">// 1 (独立的 count)</span>
</code>
            </div>

            <div class="example-output">
1<br>
2<br>
3<br>
1
            </div>
        </div>

        <div class="section">
            <h2>3. 对象与原型</h2>

            <h3>3.1 对象创建与属性</h3>

            <div class="code-block" data-lang="javascript">
<code><span class="comment">// 1. 对象字面量</span>
<span class="keyword">const</span> person1 = {
    <span class="property">name</span>: <span class="string">'张三'</span>,
    <span class="property">age</span>: <span class="number">25</span>,
    <span class="property">greet</span>() {
        <span class="keyword">return</span> <span class="string">`Hello, I'm <span class="variable">${this.name}</span>`</span>;
    }
};

<span class="comment">// 2. 构造函数</span>
<span class="keyword">function</span> <span class="function">Person</span>(name, age) {
    <span class="keyword">this</span>.<span class="property">name</span> = name;
    <span class="keyword">this</span>.<span class="property">age</ = age;
}

Person.<span class="property">prototype</span>.<span class="property">greet</span> = <span class="keyword">function</span>() {
    <span class="keyword">return</span> <span class="string">`Hello, I'm <span class="variable">${this.name}</span>`</span>;
};

<span class="keyword">const</span> person2 = <span class="keyword">new</span> <span class="function">Person</span>(<span class="string">'李四'</span>, <span class="number">30</span>);

<span class="comment">// 3. ES6 Class (语法糖)</span>
<span class="keyword">class</span> <span class="class-name">PersonClass</span> {
    <span class="function">constructor</span>(name, age) {
        <span class="keyword">this</span>.<span class="property">name</span> = name;
        <span class="keyword">this</span>.<span class="property">age</span> = age;
    }

    <span class="function">greet</span>() {
        <span class="keyword">return</span> <span class="string">`Hello, I'm <span class="variable">${this.name}</span>`</span>;
    }
}

<span class="keyword">const</span> person3 = <span class="keyword">new</span> <span class="class-name">PersonClass</span>(<span class="string">'王五'</span>, <span class="number">28</span>);
</code>
            </div>

            <h3>3.2 原型链</h3>

            <div class="code-block" data-lang="javascript">
<code><span class="comment">// 原型链示例</span>
<span class="keyword">const</span> obj = { <span class="property">name</span>: <span class="string">'example'</span> };

<span class="comment">// 对象直接访问原型</span>
console.<span class="function">log</span>(obj.<span class="property">__proto__</span> === Object.<span class="property">prototype</span>);  <span class="comment">// true</span>

<span class="comment">// 自下而上的原型链查找</span>
<span class="keyword">function</span> <span class="function">MyClass</span>() {}
<span class="keyword">const</span> instance = <span class="keyword">new</span> <span class="function">MyClass</span>();

<span class="comment">// 原型链: instance -> MyClass.prototype -> Object.prototype -> null</span>
console.<span class="function">log</span>(instance.<span class="property">__proto__</span>.<span class="property">__proto__</span> === Object.<span class="property">prototype</span>);
</code>
            </div>
        </div>

        <div class="section">
            <h2>4. 异步编程</h2>

            <h3>4.1 Promise 模式</h3>

            <div class="code-block" data-lang="javascript">
<code><span class="comment">// Promise 基本用法</span>
<span class="keyword">const</span> <span class="function">fetchData</span> = <span class="keyword">new</span> Promise((resolve, reject) => {
    <span class="comment">// 异步操作</span>
    <span class="function">setTimeout</span>(() => {
        <span class="keyword">const</span> success = <span class="keyword">true</span>;
        <span class="keyword">if</span> (success) {
            <span class="function">resolve</span>(<span class="string">'数据获取成功'</span>);
        } <span class="keyword">else</span> {
            <span class="function">reject</span>(<span class="string">'获取失败'</span>);
        }
    }, <span class="number">1000</span>);
});

<span class="comment">// 使用 Promise</span>
<span class="function">fetchData</span>
    .<span class="function">then</span>(data => {
        console.<span class="function">log</span>(data);  <span class="comment">// 数据获取成功</span>
    })
    .<span class="function">catch</span>(error => {
        console.<span class="function">log</span>(error);  <span class="comment">// 获取失败</span>
    })
    .<span class="function">finally</span>(() => {
        console.<span class="function">log</span>(<span class="string">'完成'</span>);  <span class="comment">// 无论如何都会执行</span>
    });
</code>
            </div>

            <h3>4.2 async/await 语法糖</h3>

            <div class="code-block" data-lang="javascript">
<code><span class="comment">// async/await 让异步代码看起来像同步代码</span>
<span class="keyword">async</span> <span class="keyword">function</span> <span class="function">getUserData</span>() {
    <span class="keyword">try</span> {
        <span class="keyword">const</span> response = <span class="keyword">await</span> <span class="function">fetch</span>(<span class="string">'/api/user'</span>);
        <span class="keyword">const</span> data = <span class="keyword">await</span> response.<span class="function">json</span>();
        <span class="keyword">return</span> data;
    } <span class="keyword">catch</span> (error) {
        console.<span class="function">log</span>(<span class="string">'错误:'</span>, error);
    }
}

<span class="comment">// 并行执行多个异步操作</span>
<span class="keyword">async</span> <span class="keyword">function</span> <span class="function">fetchAll</span>() {
    <span class="keyword">const</span> [users, posts, comments] = <span class="keyword">await</span> Promise.<span class="function">all</span>([
        <span class="function">fetch</span>(<span class="string">'/api/users'</span>).<span class="function">then</span>(r => r.<span class="function">json</span>()),
        <span class="function">fetch</span>(<span class="string">'/api/posts'</span>).<span class="function">then</span>(r => r.<span class="function">json</span>()),
        <span class="function">fetch</span>(<span class="string">'/api/comments'</span>).<span class="function">then</span>(r => r.<span class="function">json</span>())
    ]);
    <span class="keyword">return</span> { users, posts, comments };
}
</code>
            </div>
        </div>

        <div class="section">
            <h2>5. 数组方法与函数式编程</h2>

            <div class="code-block" data-lang="javascript">
<code><span class="keyword">const</span> numbers = [<span class="number">1</span>, <span class="number">2</span>, <span class="number">3</span>, <span class="number">4</span>, <span class="number">5</span>];

<span class="comment">// map - 映射</span>
<span class="keyword">const</span> doubled = numbers.<span class="function">map</span>(n => n * <span class="number">2</span>);
<span class="comment">// [2, 4, 6, 8, 10]</span>

<span class="comment">// filter - 过滤</span>
<span class="keyword">const</span> evens = numbers.<span class="function">filter</span>(n => n % <span class="number">2</span> === <span class="number">0</span>);
<span class="comment">// [2, 4]</span>

<span class="comment">// reduce - 累积</span>
<span class="keyword">const</span> sum = numbers.<span class="function">reduce</span>((acc, n) => acc + n, <span class="number">0</span>);
<span class="comment">// 15</span>

<span class="comment">// find - 查找第一个匹配项</span>
<span class="keyword">const</span> found = numbers.<span class="function">find</span>(n => n > <span class="number">3</span>);
<span class="comment">// 4</span>

<span class="comment">// some/every - 条件判断</span>
<span class="keyword">const</span> hasEven = numbers.<span class="function">some</span>(n => n % <span class="number">2</span> === <span class="number">0</span>);  <span class="comment">// true</span>
<span class="keyword">const</span> allPositive = numbers.<span class="function">every</span>(n => n > <span class="number">0</span>);  <span class="comment">// true</span>

<span class="comment">// 链式调用</span>
<span class="keyword">const</span> result = numbers
    .<span class="function">filter</span>(n => n > <span class="number">2</span>)
    .<span class="function">map</span>(n => n * <span class="number">2</span>)
    .<span class="function">reduce</span>((acc, n) => acc + n, <span class="number">0</span>);
<span class="comment">// 24 ( (3+4+5)*2 )</span>
</code>
            </div>
        </div>

        <div class="section">
            <h2>6. 最佳实践</h2>

            <h3>6.1 代码规范</h3>
            <ul>
                <li>使用 <code>===</code> 而非 <code>==</code> 进行比较</li>
                <li>避免使用 <code>var</code>，优先使用 <code>const</code> 和 <code>let</code></li>
                <li>使用描述性的变量名和函数名</li>
                <li>保持函数小而专一，单一职责原则</li>
                <li>使用解构赋值和模板字符串提高可读性</li>
            </ul>

            <h3>6.2 性能优化</h3>
            <ul>
                <li>避免在循环中使用 <code>async/await</code>，使用 <code>Promise.all()</code> 并行处理</li>
                <li>使用防抖和节流优化事件处理</li>
                <li>合理使用缓存，避免重复计算</li>
                <li>懒加载和虚拟滚动优化大量数据渲染</li>
            </ul>

            <div class="warning-box">
                <strong>常见陷阱：</strong>
                <ul style="margin-top: 10px;">
                    <li>闭包导致的内存泄漏（忘记解除事件监听器）</li>
                    <li>异步回调地狱（使用 Promise 或 async/await 解决）</li>
                    <li>直接修改对象引用（使用深拷贝避免意外修改）</li>
                </ul>
            </div>
        </div>

        <div class="section">
            <h2>7. 总结</h2>
            <p>JavaScript 是一门充满魅力的语言，从基础的变量声明到复杂的异步编程，每一层都有其深奥之处。掌握这些核心概念，是成为优秀前端开发者的基石。</p>
            <p>持续学习，不断实践，在实际项目中应用这些知识，你将能够编写出更优雅、更高效的 JavaScript 代码。</p>
        </div>
    </div>
</body>
</html>
