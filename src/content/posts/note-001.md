---
title: "我的第一篇笔记"
date: "2025-11-10"
tags: ["入门", "介绍"]
excerpt: "欢迎来到我的个人笔记网站！这是第一篇笔记，介绍网站的基本功能和使用方法。"
format: html
---
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>欢迎来到我的个人博客世界</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.8;
            color: #2c3e50;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 40px 20px;
        }

        .container {
            max-width: 900px;
            margin: 0 auto;
            background: rgba(255, 255, 255, 0.98);
            border-radius: 20px;
            padding: 60px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: fadeIn 0.8s ease-out;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .header {
            text-align: center;
            margin-bottom: 50px;
            position: relative;
        }

        .header::before {
            content: '👋';
            font-size: 80px;
            display: block;
            margin-bottom: 20px;
            animation: wave 1.5s ease-in-out infinite;
        }

        @keyframes wave {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(20deg); }
            75% { transform: rotate(-20deg); }
        }

        h1 {
            font-size: 2.8em;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 15px;
            font-weight: 700;
        }

        .subtitle {
            font-size: 1.3em;
            color: #7f8c8d;
            font-weight: 300;
        }

        .section {
            margin: 40px 0;
            padding: 30px;
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            border-radius: 15px;
            border-left: 5px solid #667eea;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            opacity: 0;
            animation: slideIn 0.6s ease forwards;
        }

        .section:nth-child(1) { animation-delay: 0.1s; }
        .section:nth-child(2) { animation-delay: 0.2s; }
        .section:nth-child(3) { animation-delay: 0.3s; }
        .section:nth-child(4) { animation-delay: 0.4s; }
        .section:nth-child(5) { animation-delay: 0.5s; }
        .section:nth-child(6) { animation-delay: 0.6s; }
        .section:nth-child(7) { animation-delay: 0.7s; }
        .section:nth-child(8) { animation-delay: 0.8s; }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        .section:hover {
            transform: translateX(10px);
            box-shadow: 0 5px 20px rgba(102, 126, 234, 0.3);
        }

        h2 {
            color: #667eea;
            font-size: 1.8em;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        h2::before {
            content: '';
            width: 8px;
            height: 8px;
            background: #667eea;
            border-radius: 50%;
            display: inline-block;
        }

        h3 {
            color: #34495e;
            font-size: 1.3em;
            margin: 20px 0 10px;
        }

        .feature-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin: 20px 0;
        }

        .feature-card {
            background: white;
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
            cursor: pointer;
        }

        .feature-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
        }

        .feature-icon {
            font-size: 2.5em;
            margin-bottom: 10px;
        }

        .feature-title {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 8px;
        }

        .feature-desc {
            color: #7f8c8d;
            font-size: 0.95em;
        }

        .step-list {
            counter-reset: step-counter;
            list-style: none;
        }

        .step-list li {
            counter-increment: step-counter;
            margin: 20px 0;
            padding-left: 60px;
            position: relative;
            min-height: 50px;
        }

        .step-list li::before {
            content: counter(step-counter);
            position: absolute;
            left: 0;
            top: 0;
            width: 40px;
            height: 40px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 1.2em;
        }

        .highlight-box {
            background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
            padding: 25px;
            border-radius: 12px;
            margin: 25px 0;
            border-left: 5px solid #f39c12;
            box-shadow: 0 4px 15px rgba(243, 156, 18, 0.2);
        }

        .tip-icon {
            font-size: 1.5em;
            margin-right: 10px;
        }

        .footer {
            text-align: center;
            margin-top: 50px;
            padding-top: 30px;
            border-top: 2px solid #ecf0f1;
            color: #95a5a6;
        }

        .footer::before {
            content: '💝';
            font-size: 2em;
            display: block;
            margin-bottom: 15px;
        }

        .code-block {
            background: #2d2d2d;
            color: #f8f8f2;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            overflow-x: auto;
            font-family: 'Courier New', monospace;
            position: relative;
        }

        .code-block::before {
            content: attr(data-lang);
            position: absolute;
            top: 8px;
            right: 12px;
            font-size: 12px;
            color: #888;
            text-transform: uppercase;
        }

        .tech-stack {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin: 20px 0;
        }

        .tech-badge {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 0.9em;
            font-weight: 500;
            box-shadow: 0 2px 10px rgba(102, 126, 234, 0.3);
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
            margin: 20px 0;
        }

        .stat-card {
            background: white;
            padding: 25px;
            border-radius: 12px;
            text-align: center;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease;
        }

        .stat-card:hover {
            transform: translateY(-5px);
        }

        .stat-number {
            font-size: 2.5em;
            font-weight: bold;
            color: #667eea;
            margin-bottom: 10px;
        }

        .stat-label {
            color: #7f8c8d;
            font-size: 0.95em;
        }

        .timeline {
            position: relative;
            padding-left: 40px;
            margin: 30px 0;
        }

        .timeline::before {
            content: '';
            position: absolute;
            left: 15px;
            top: 0;
            bottom: 0;
            width: 2px;
            background: linear-gradient(to bottom, #667eea, #764ba2);
        }

        .timeline-item {
            position: relative;
            margin-bottom: 30px;
            padding: 20px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
        }

        .timeline-item::before {
            content: '';
            position: absolute;
            left: -29px;
            top: 25px;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #667eea;
            border: 3px solid white;
            box-shadow: 0 0 0 2px #667eea;
        }

        .timeline-date {
            color: #667eea;
            font-weight: bold;
            margin-bottom: 8px;
        }

        .progress-bar {
            width: 100%;
            height: 8px;
            background: #ecf0f1;
            border-radius: 4px;
            overflow: hidden;
            margin: 15px 0;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
            border-radius: 4px;
            transition: width 0.5s ease;
        }

        @media (max-width: 768px) {
            .container {
                padding: 30px 20px;
            }

            h1 {
                font-size: 2em;
            }

            .feature-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>欢迎来到我的个人博客世界</h1>
            <p class="subtitle">记录思考，分享知识，共同成长</p>
        </div>

        <div class="section">
            <h2>🌟 欢迎致辞</h2>
            <p style="font-size: 1.1em; color: #555;">你好！非常高兴您访问我的个人博客网站。这里是我学习和思考的空间，承载着各种技术知识、读书感悟和生活点滴。</p>
            <p style="font-size: 1.1em; color: #555;">希望这些博客能够对您有所帮助，也欢迎您留下宝贵的意见和建议！</p>
        </div>

        <div class="section">
            <h2>🚀 核心功能</h2>
            <div class="feature-grid">
                <div class="feature-card">
                    <div class="feature-icon">📚</div>
                    <div class="feature-title">博客浏览</div>
                    <div class="feature-desc">轻松浏览所有博客，支持分批加载和无限滚动</div>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🔍</div>
                    <div class="feature-title">智能搜索</div>
                    <div class="feature-desc">快速搜索标题、内容和标签，瞬间找到目标博客</div>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">💬</div>
                    <div class="feature-title">评论互动</div>
                    <div class="feature-desc">在博客下方留下您的想法和见解</div>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🎨</div>
                    <div class="feature-title">主题切换</div>
                    <div class="feature-desc">四种精美主题，适配不同使用场景</div>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">✍️</div>
                    <div class="feature-title">博客编写</div>
                    <div class="feature-desc">创建和编辑您的专属博客</div>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🏷️</div>
                    <div class="feature-title">标签分类</div>
                    <div class="feature-desc">使用标签快速筛选相关内容</div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>📖 快速上手</h2>
            <ol class="step-list">
                <li>
                    <strong>浏览博客</strong><br>
                    从"所有博客"页面开始，探索各类技术文章和读书博客
                </li>
                <li>
                    <strong>使用搜索</strong><br>
                    在搜索框输入关键词，快速定位感兴趣的内容
                </li>
                <li>
                    <strong>筛选标签</strong><br>
                    点击标签按钮，只查看特定主题的博客
                </li>
                <li>
                    <strong>发表评论</strong><br>
                    在博客详情页的评论区留下您的想法
                </li>
                <li>
                    <strong>切换主题</strong><br>
                    点击左下角的调色板图标，选择您喜欢的主题
                </li>
                <li>
                    <strong>编写博客</strong><br>
                    使用"写博客"功能，记录您自己的学习心得
                </li>
            </ol>
        </div>

        <div class="highlight-box">
            <h3 style="color: #e67e22; margin-top: 0;">
                <span class="tip-icon">💡</span>小贴士
            </h3>
            <ul style="margin-left: 20px; color: #555;">
                <li>所有博客支持分批加载，浏览更流畅</li>
                <li>部分博客设置了修改密钥，保护内容不被随意修改</li>
                <li>推荐使用现代浏览器（Chrome、Firefox、Safari、Edge）以获得最佳体验</li>
                <li>定期更新缓存以确保内容为最新版本</li>
            </ul>
        </div>

        <div class="section">
            <h2>📊 网站统计</h2>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-number">50+</div>
                    <div class="stat-label">技术博客</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">20+</div>
                    <div class="stat-label">读书笔记</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">100+</div>
                    <div class="stat-label">标签分类</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">1000+</div>
                    <div class="stat-label">累计阅读</div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>💻 技术栈</h2>
            <p style="margin-bottom: 20px; color: #555;">这个网站使用的主要技术：</p>
            <div class="tech-stack">
                <span class="tech-badge">HTML5</span>
                <span class="tech-badge">CSS3</span>
                <span class="tech-badge">JavaScript ES6+</span>
                <span class="tech-badge">GitHub API</span>
                <span class="tech-badge">Markdown</span>
                <span class="tech-badge">响应式设计</span>
                <span class="tech-badge">CSS Grid</span>
                <span class="tech-badge">Flexbox</span>
                <span class="tech-badge">LocalStorage</span>
                <span class="tech-badge">Fetch API</span>
            </div>
        </div>

        <div class="section">
            <h2>🚀 实战示例</h2>
            <h3>代码示例：主题切换功能</h3>
            <p style="color: #555; margin-bottom: 15px;">以下是实现主题切换的核心代码：</p>
            <div class="code-block" data-lang="javascript">
<pre>
// 保存主题到本地存储
const saveTheme = (theme) => {
    localStorage.setItem('selectedTheme', theme);
    document.documentElement.setAttribute('data-theme', theme);
};

// 加载主题
const loadTheme = () => {
    const savedTheme = localStorage.getItem('selectedTheme') || 'diary';
    document.documentElement.setAttribute('data-theme', savedTheme);
};

// 主题切换事件
document.querySelectorAll('.theme-option').forEach(option => {
    option.addEventListener('click', function() {
        const theme = this.dataset.theme;
        saveTheme(theme);
        updateUI(this);
    });
});</pre>
            </div>
        </div>

        <div class="section">
            <h2>📈 学习进度</h2>
            <p style="color: #555; margin-bottom: 20px;">目前掌握的技术和学习计划：</p>

            <h3 style="color: #2c3e50; margin-top: 25px;">前端开发</h3>
            <div style="margin: 10px 0;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span style="font-size: 0.95em; color: #555;">HTML5 & CSS3</span>
                    <span style="font-size: 0.95em; color: #667eea; font-weight: bold;">90%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 90%;"></div>
                </div>
            </div>

            <div style="margin: 10px 0;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span style="font-size: 0.95em; color: #555;">JavaScript</span>
                    <span style="font-size: 0.95em; color: #667eea; font-weight: bold;">85%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 85%;"></div>
                </div>
            </div>

            <div style="margin: 10px 0;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span style="font-size: 0.95em; color: #555;">React</span>
                    <span style="font-size: 0.95em; color: #667eea; font-weight: bold;">65%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 65%;"></div>
                </div>
            </div>

            <div style="margin: 10px 0;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                    <span style="font-size: 0.95em; color: #555;">TypeScript</span>
                    <span style="font-size: 0.95em; color: #667eea; font-weight: bold;">70%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: 70%;"></div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>📅 更新日志</h2>
            <div class="timeline">
                <div class="timeline-item">
                    <div class="timeline-date">2025-11-12</div>
                    <h3 style="margin: 5px 0; color: #2c3e50;">✨ 网站全新改版</h3>
                    <p style="color: #7f8c8d; margin: 5px 0;">全面升级UI设计，增加主题切换功能，优化用户体验</p>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">2025-10-15</div>
                    <h3 style="margin: 5px 0; color: #2c3e50;">🔧 增加搜索功能</h3>
                    <p style="color: #7f8c8d; margin: 5px 0;">实现实时搜索，支持标题、内容和标签搜索</p>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">2025-09-20</div>
                    <h3 style="margin: 5px 0; color: #2c3e50;">💬 添加评论系统</h3>
                    <p style="color: #7f8c8d; margin: 5px 0;">支持匿名评论，实时显示评论数量</p>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">2025-08-01</div>
                    <h3 style="margin: 5px 0; color: #2c3e50;">🎉 网站正式上线</h3>
                    <p style="color: #7f8c8d; margin: 5px 0;">首个版本发布，支持Markdown博客编写</p>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>📝 博客分类</h2>
            <p style="margin-bottom: 15px; color: #555;">目前网站包含以下类型的博客：</p>
            <ul style="margin-left: 20px; color: #555;">
                <li><strong>技术学习</strong> - JavaScript、Git、前端开发等技术博客</li>
                <li><strong>读书感悟</strong> - 优秀书籍的阅读博客和思考</li>
                <li><strong>工具使用</strong> - 开发工具和实用软件的使用指南</li>
                <li><strong>生活随笔</strong> - 兴趣爱好和日常生活分享</li>
                <li><strong>项目实战</strong> - 完整项目的开发过程和经验总结</li>
                <li><strong>问题解决</strong> - 开发过程中遇到的问题和解决方案</li>
            </ul>
        </div>

        <div class="section">
            <h2>🎯 持续更新</h2>
            <p style="color: #555;">这个网站我会持续维护和更新，包括：</p>
            <ul style="margin-left: 20px; color: #555;">
                <li>添加新的学习博客和知识总结</li>
                <li>优化用户界面和交互体验</li>
                <li>修复发现的问题和bug</li>
                <li>增加新的功能特性</li>
            </ul>
        </div>

        <div class="section">
            <h2>🌟 推荐阅读</h2>
            <p style="margin-bottom: 20px; color: #555;">精选优质文章，不容错过：</p>
            <div class="feature-grid">
                <div class="feature-card" style="cursor: default;">
                    <div class="feature-icon">🔥</div>
                    <div class="feature-title">JavaScript ES6+ 详解</div>
                    <div class="feature-desc">深入理解箭头函数、解构赋值、Promise等核心特性</div>
                </div>
                <div class="feature-card" style="cursor: default;">
                    <div class="feature-icon">💡</div>
                    <div class="feature-title">CSS Grid 布局实战</div>
                    <div class="feature-desc">从入门到精通，掌握现代CSS布局技术</div>
                </div>
                <div class="feature-card" style="cursor: default;">
                    <div class="feature-icon">⚡</div>
                    <div class="feature-title">性能优化指南</div>
                    <div class="feature-desc">让你的网站飞起来的10个优化技巧</div>
                </div>
                <div class="feature-card" style="cursor: default;">
                    <div class="feature-icon">🎨</div>
                    <div class="feature-title">UI/UX 设计原则</div>
                    <div class="feature-desc">打造用户喜爱的界面设计</div>
                </div>
            </div>
        </div>

        <div class="highlight-box">
            <h3 style="color: #e67e22; margin-top: 0;">
                <span class="tip-icon">📌</span>重要提示
            </h3>
            <ul style="margin-left: 20px; color: #555;">
                <li>本博客网站完全基于 <strong>GitHub Pages</strong> 构建，无需服务器</li>
                <li>所有博客内容使用 <strong>GitHub API</strong> 存储和管理</li>
                <li>支持 <strong>Markdown</strong> 和 <strong>HTML</strong> 两种编写方式</li>
                <li>评论系统基于 <strong>GitHub Issues</strong> 实现</li>
                <li>代码开源，欢迎 <strong>贡献内容</strong> 或 <strong>反馈问题</strong></li>
            </ul>
        </div>

        <div class="section">
            <h2>🎓 学习资源</h2>
            <p style="margin-bottom: 20px; color: #555;">推荐优质学习资源：</p>
            <ul style="margin-left: 20px; color: #555; line-height: 2;">
                <li>📖 <strong>MDN Web Docs</strong> - Web技术权威文档</li>
                <li>🚀 <strong>JavaScript30</strong> - 30天30个项目</li>
                <li>💻 <strong>FreeCodeCamp</strong> - 免费编程学习平台</li>
                <li>🎯 <strong>CSS-Tricks</strong> - CSS技巧和教程</li>
                <li>📚 <strong>前端大全</strong> - 微信公众号</li>
                <li>🔧 <strong>GitHub</strong> - 代码托管和协作</li>
            </ul>
        </div>

        <div class="section">
            <h2>💬 互动交流</h2>
            <p style="color: #555; margin-bottom: 20px;">欢迎与我交流讨论：</p>
            <div class="feature-grid">
                <div class="feature-card" style="cursor: default;">
                    <div class="feature-icon">💭</div>
                    <div class="feature-title">留言评论</div>
                    <div class="feature-desc">在每篇博客下方留下您的想法</div>
                </div>
                <div class="feature-card" style="cursor: default;">
                    <div class="feature-icon">📧</div>
                    <div class="feature-title">邮件联系</div>
                    <div class="feature-desc">thunder153460@gmail.com</div>
                </div>
                <div class="feature-card" style="cursor: default;">
                    <div class="feature-icon">🐙</div>
                    <div class="feature-title">GitHub</div>
                    <div class="feature-desc">github.com/C6thunder</div>
                </div>
            </div>
        </div>

        <div class="footer">
            <p style="font-size: 1.1em; color: #667eea; font-weight: 600;">感谢您的访问！</p>
            <p style="margin-top: 10px;">希望这些博客能为您带来价值</p>
            <p style="margin-top: 5px; font-size: 0.9em;">—— Thunder 于 2025年冬</p>
        </div>
    </div>
</body>
</html>
