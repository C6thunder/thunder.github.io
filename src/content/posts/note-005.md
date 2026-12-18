---
title: "我的兴趣爱好"
date: "2025-11-06"
tags: ["生活分享", "兴趣爱好", "个人成长", "生活方式"]
excerpt: "分享我的六大兴趣爱好：阅读、音乐、运动、技术、旅行和美食，探讨如何让生活更丰富多彩。"
author: "life2024"
format: html
---
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>我的兴趣爱好 - 生活小确幸</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 40px 20px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        .header {
            text-align: center;
            color: white;
            margin-bottom: 50px;
        }

        .header::before {
            content: '🌈';
            font-size: 80px;
            display: block;
            margin-bottom: 20px;
            animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
        }

        h1 {
            font-size: 3em;
            margin-bottom: 15px;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .subtitle {
            font-size: 1.3em;
            opacity: 0.9;
        }

        .interests-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin: 40px 0;
        }

        .interest-card {
            background: white;
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .interest-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 5px;
        }

        .interest-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        }

        .reading::before { background: linear-gradient(90deg, #667eea, #764ba2); }
        .music::before { background: linear-gradient(90deg, #f093fb, #f5576c); }
        .sports::before { background: linear-gradient(90deg, #4facfe, #00f2fe); }
        .technology::before { background: linear-gradient(90deg, #43e97b, #38f9d7); }
        .travel::before { background: linear-gradient(90deg, #fa709a, #fee140); }
        .cooking::before { background: linear-gradient(90deg, #30cfd0, #330867); }

        .card-icon {
            font-size: 60px;
            margin-bottom: 15px;
            display: block;
        }

        .card-title {
            font-size: 1.8em;
            color: #2c3e50;
            margin-bottom: 15px;
            font-weight: 600;
        }

        .card-description {
            color: #7f8c8d;
            line-height: 1.8;
            margin-bottom: 20px;
        }

        .tags {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }

        .tag {
            background: #f0f0f0;
            padding: 6px 14px;
            border-radius: 20px;
            font-size: 0.85em;
            color: #555;
            transition: all 0.3s ease;
        }

        .interest-card:hover .tag {
            transform: scale(1.05);
        }

        .reading .tag { background: linear-gradient(135deg, #667eea22, #764ba222); color: #667eea; }
        .music .tag { background: linear-gradient(135deg, #f093fb22, #f5576c22); color: #f5576c; }
        .sports .tag { background: linear-gradient(135deg, #4facfe22, #00f2fe22); color: #00f2fe; }
        .technology .tag { background: linear-gradient(135deg, #43e97b22, #38f9d722); color: #38f9d7; }
        .travel .tag { background: linear-gradient(135deg, #fa709a22, #fee14022); color: #fa709a; }
        .cooking .tag { background: linear-gradient(135deg, #30cfd022, #33086722); color: #30cfd0; }

        .details-section {
            background: white;
            border-radius: 20px;
            padding: 40px;
            margin: 30px 0;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .section-title {
            font-size: 2em;
            color: #2c3e50;
            margin-bottom: 25px;
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .section-title::before {
            content: '';
            width: 6px;
            height: 30px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            border-radius: 3px;
        }

        .activity-list {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin: 20px 0;
        }

        .activity-item {
            background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            padding: 20px;
            border-radius: 15px;
            transition: all 0.3s ease;
        }

        .activity-item:hover {
            transform: translateX(5px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .activity-icon {
            font-size: 2em;
            margin-bottom: 10px;
        }

        .activity-title {
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 8px;
        }

        .activity-desc {
            color: #555;
            font-size: 0.9em;
        }

        .quote-box {
            background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
            border-radius: 20px;
            padding: 30px;
            margin: 30px 0;
            text-align: center;
            box-shadow: 0 10px 30px rgba(253, 203, 110, 0.3);
        }

        .quote-box::before {
            content: '"';
            font-size: 80px;
            color: rgba(255, 255, 255, 0.3);
            line-height: 0;
            display: block;
            margin-bottom: 10px;
        }

        .quote-text {
            font-size: 1.3em;
            color: #2c3e50;
            font-style: italic;
            margin-bottom: 15px;
            line-height: 1.8;
        }

        .quote-author {
            color: #555;
            font-weight: 500;
        }

        .progress-section {
            background: white;
            border-radius: 20px;
            padding: 30px;
            margin: 30px 0;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .progress-item {
            margin: 25px 0;
        }

        .progress-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
        }

        .progress-label {
            font-weight: 600;
            color: #2c3e50;
        }

        .progress-value {
            color: #667eea;
            font-weight: 600;
        }

        .progress-bar {
            background: #e0e0e0;
            height: 10px;
            border-radius: 10px;
            overflow: hidden;
        }

        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #667eea, #764ba2);
            border-radius: 10px;
            transition: width 1s ease;
        }

        .music .progress-fill { background: linear-gradient(90deg, #f093fb, #f5576c); }
        .sports .progress-fill { background: linear-gradient(90deg, #4facfe, #00f2fe); }
        .technology .progress-fill { background: linear-gradient(90deg, #43e97b, #38f9d7); }
        .travel .progress-fill { background: linear-gradient(90deg, #fa709a, #fee140); }
        .cooking .progress-fill { background: linear-gradient(90deg, #30cfd0, #330867); }

        .tips-box {
            background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
            border-radius: 20px;
            padding: 30px;
            margin: 30px 0;
        }

        .tips-title {
            font-size: 1.5em;
            color: #2c3e50;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .tips-list {
            list-style: none;
        }

        .tips-list li {
            padding: 12px 0;
            color: #555;
            position: relative;
            padding-left: 30px;
        }

        .tips-list li::before {
            content: '✨';
            position: absolute;
            left: 0;
        }

        .footer {
            text-align: center;
            color: white;
            margin-top: 50px;
            padding: 30px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            backdrop-filter: blur(10px);
        }

        .footer::before {
            content: '🌟';
            font-size: 50px;
            display: block;
            margin-bottom: 15px;
        }

        .footer-text {
            font-size: 1.2em;
            margin-bottom: 10px;
        }

        @media (max-width: 768px) {
            h1 {
                font-size: 2em;
            }

            .interests-grid {
                grid-template-columns: 1fr;
            }

            .activity-list {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>我的兴趣爱好</h1>
            <p class="subtitle">探索世界的色彩，享受生活的美好</p>
        </div>

        <div class="interests-grid">
            <div class="interest-card reading">
                <span class="card-icon">📚</span>
                <h2 class="card-title">阅读</h2>
                <p class="card-description">
                    阅读是我生活中不可缺少的一部分。无论是技术书籍提升专业能力，还是文学作品丰富内心世界，书籍都是最好的朋友。
                </p>
                <div class="tags">
                    <span class="tag">技术书籍</span>
                    <span class="tag">小说</span>
                    <span class="tag">诗歌</span>
                    <span class="tag">历史</span>
                </div>
            </div>

            <div class="interest-card music">
                <span class="card-icon">🎵</span>
                <h2 class="card-title">音乐</h2>
                <p class="card-description">
                    音乐是生活的调味剂。工作时听轻音乐保持专注，运动时听摇滚释放激情，安静时听古典陶冶情操。正在学习吉他，期待有一天能自弹自唱。
                </p>
                <div class="tags">
                    <span class="tag">轻音乐</span>
                    <span class="tag">古典</span>
                    <span class="tag">摇滚</span>
                    <span class="tag">学习吉他</span>
                </div>
            </div>

            <div class="interest-card sports">
                <span class="card-icon">🏃</span>
                <h2 class="card-title">运动健身</h2>
                <p class="card-description">
                    保持健康的身体是革命的本钱。坚持每周跑步3-4次，偶尔游泳，夏天还会打篮球。运动不仅锻炼身体，更能释放压力，让心情更愉悦。
                </p>
                <div class="tags">
                    <span class="tag">跑步</span>
                    <span class="tag">游泳</span>
                    <span class="tag">篮球</span>
                    <span class="tag">瑜伽</span>
                </div>
            </div>

            <div class="interest-card technology">
                <span class="card-icon">💻</span>
                <h2 class="card-title">技术探索</h2>
                <p class="card-description">
                    作为一名程序员，对新技术的热情从未消退。喜欢研究开源项目，学习最新的框架和工具，并尝试在项目中应用。技术让世界变得更美好！
                </p>
                <div class="tags">
                    <span class="tag">前端开发</span>
                    <span class="tag">开源项目</span>
                    <span class="tag">技术分享</span>
                    <span class="tag">创新实践</span>
                </div>
            </div>

            <div class="interest-card travel">
                <span class="card-icon">✈️</span>
                <h2 class="card-title">旅行摄影</h2>
                <p class="card-description">
                    世界那么大，我想去看看。虽然工作繁忙，但每年都会安排1-2次旅行，用镜头记录美好的风景。不同的城市有不同的故事，每一段旅程都是珍贵的回忆。
                </p>
                <div class="tags">
                    <span class="tag">自然风光</span>
                    <span class="tag">城市探索</span>
                    <span class="tag">摄影</span>
                    <span class="tag">人文历史</span>
                </div>
            </div>

            <div class="interest-card cooking">
                <span class="card-icon">🍳</span>
                <h2 class="card-title">美食烹饪</h2>
                <p class="card-description">
                    美食是生活的艺术。喜欢在周末尝试新的菜谱，从简单的家常菜到复杂的烘焙，都愿意去挑战。享受烹饪的过程，更享受与家人分享美食的快乐。
                </p>
                <div class="tags">
                    <span class="tag">家常菜</span>
                    <span class="tag">烘焙</span>
                    <span class="tag">创新菜品</span>
                    <span class="tag">美食探索</span>
                </div>
            </div>
        </div>

        <div class="details-section">
            <h2 class="section-title">
                <span>📅</span>
                <span>日常活动安排</span>
            </h2>
            <div class="activity-list">
                <div class="activity-item">
                    <div class="activity-icon">🌅</div>
                    <div class="activity-title">晨间阅读</div>
                    <div class="activity-desc">每天早上6:30-7:30 阅读30分钟，养成好习惯</div>
                </div>
                <div class="activity-item">
                    <div class="activity-icon">🏋️</div>
                    <div class="activity-title">晚间运动</div>
                    <div class="activity-desc">工作日晚上跑步或健身房锻炼，释放一天的压力</div>
                </div>
                <div class="activity-item">
                    <div class="activity-icon">🎸</div>
                    <div class="activity-title">周末音乐</div>
                    <div class="activity-desc">周末下午练习吉他1-2小时，享受音乐时光</div>
                </div>
                <div class="activity-item">
                    <div class="activity-icon">💡</div>
                    <div class="activity-title">技术学习</div>
                    <div class="activity-desc">每周至少学习一项新技术或工具，保持竞争力</div>
                </div>
                <div class="activity-item">
                    <div class="activity-icon">📷</div>
                    <div class="activity-title">记录生活</div>
                    <div class="activity-desc">用文字和照片记录日常的美好瞬间</div>
                </div>
                <div class="activity-item">
                    <div class="activity-icon">🍲</div>
                    <div class="activity-title">家庭时光</div>
                    <div class="activity-desc">为家人准备美食，分享温馨的用餐时光</div>
                </div>
            </div>
        </div>

        <div class="progress-section">
            <h2 class="section-title">
                <span>📊</span>
                <span>兴趣发展进度</span>
            </h2>
            <div class="progress-item">
                <div class="progress-header">
                    <span class="progress-label">📖 阅读计划 (本/年)</span>
                    <span class="progress-value">24/24</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill reading" style="width: 100%;"></div>
                </div>
            </div>
            <div class="progress-item">
                <div class="progress-header">
                    <span class="progress-label">🎵 吉他练习 (小时/周)</span>
                    <span class="progress-value">6/8</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill music" style="width: 75%;"></div>
                </div>
            </div>
            <div class="progress-item">
                <div class="progress-header">
                    <span class="progress-label">🏃 运动健身 (次/周)</span>
                    <span class="progress-value">4/4</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill sports" style="width: 100%;"></div>
                </div>
            </div>
            <div class="progress-item">
                <div class="progress-header">
                    <span class="progress-label">💻 技术学习 (项目/年)</span>
                    <span class="progress-value">8/12</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill technology" style="width: 67%;"></div>
                </div>
            </div>
            <div class="progress-item">
                <div class="progress-header">
                    <span class="progress-label">✈️ 旅行计划 (次/年)</span>
                    <span class="progress-value">2/2</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill travel" style="width: 100%;"></div>
                </div>
            </div>
        </div>

        <div class="quote-box">
            <p class="quote-text">
                培养多样化的兴趣爱好，让生活更加丰富多彩。<br>
                每一个爱好都是一扇窗，透过它我们能看到更广阔的世界。
            </p>
            <p class="quote-author">—— 我的生活理念</p>
        </div>

        <div class="tips-box">
            <h3 class="tips-title">
                <span>💎</span>
                <span>兴趣培养小贴士</span>
            </h3>
            <ul class="tips-list">
                <li>坚持比强度更重要，每天进步一点点，积累成就大改变</li>
                <li>不要害怕尝试新事物，勇于跳出舒适区才能发现新可能</li>
                <li>找到兴趣的平衡点，不要让爱好成为生活的负担</li>
                <li>与志同道合的朋友分享兴趣，相互鼓励共同进步</li>
                <li>记录成长的过程，回头看时会发现自己的蜕变</li>
                <li>保持好奇心和开放心态，世界总有新的惊喜等待发现</li>
            </ul>
        </div>

        <div class="footer">
            <p class="footer-text">🌈 多彩生活，快乐无限</p>
            <p style="opacity: 0.9;">保持好奇心，持续学习，热爱生活！</p>
        </div>
    </div>
</body>
</html>
