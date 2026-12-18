---
title: "Git使用指南"
date: "2025-11-07"
tags: ["Git", "工具", "版本控制"]
excerpt: "Git版本控制系统的常用命令和最佳实践，适合初学者学习。"
author: "git2024"
format: html
---
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Git 终端速查手册</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            background: #0d1117;
            color: #c9d1d9;
            line-height: 1.6;
            padding: 40px 20px;
        }

        .terminal {
            max-width: 1100px;
            margin: 0 auto;
            background: #0d1117;
            border: 1px solid #30363d;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
        }

        .terminal-header {
            background: #161b22;
            padding: 12px 15px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 1px solid #30363d;
        }

        .terminal-controls {
            display: flex;
            gap: 8px;
        }

        .control-btn {
            width: 12px;
            height: 12px;
            border-radius: 50%;
            display: inline-block;
        }

        .close { background: #ff5f56; }
        .minimize { background: #ffbd2e; }
        .maximize { background: #27c93f; }

        .terminal-title {
            color: #8b949e;
            font-size: 0.9em;
            font-weight: 500;
        }

        .terminal-body {
            padding: 30px;
        }

        .header-info {
            margin-bottom: 30px;
            border-bottom: 1px solid #30363d;
            padding-bottom: 20px;
        }

        .header-info::before {
            content: '⚡';
            font-size: 50px;
            display: block;
            margin-bottom: 15px;
        }

        h1 {
            color: #58a6ff;
            font-size: 2.2em;
            margin-bottom: 10px;
            font-weight: 600;
        }

        .version-info {
            color: #8b949e;
            font-size: 0.95em;
            display: flex;
            gap: 20px;
            flex-wrap: wrap;
        }

        .command-block {
            margin: 25px 0;
            background: #161b22;
            border-left: 3px solid #58a6ff;
            border-radius: 4px;
            padding: 20px;
            position: relative;
        }

        .command-block::before {
            content: '>';
            position: absolute;
            left: -10px;
            top: 15px;
            color: #58a6ff;
            font-weight: bold;
        }

        .section-title {
            color: #7ee787;
            font-size: 1.5em;
            margin: 35px 0 20px;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .section-title::before {
            content: '$';
            color: #58a6ff;
            font-weight: bold;
        }

        .command-line {
            background: #0d1117;
            border: 1px solid #30363d;
            border-radius: 4px;
            padding: 15px;
            margin: 15px 0;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 0.95em;
        }

        .command-line::before {
            content: '$';
            color: #58a6ff;
            font-weight: bold;
        }

        .command {
            color: #79c0ff;
            flex: 1;
        }

        .description {
            color: #8b949e;
            font-size: 0.9em;
            margin-left: 25px;
            margin-top: 5px;
        }

        .output-block {
            background: #161b22;
            border: 1px solid #30363d;
            border-left: 3px solid #7ee787;
            border-radius: 4px;
            padding: 15px;
            margin: 15px 0;
            font-family: 'Consolas', monospace;
            font-size: 0.9em;
        }

        .output-label {
            color: #7ee787;
            font-weight: bold;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .output-label::before {
            content: '▍';
            color: #7ee787;
        }

        .output-content {
            color: #c9d1d9;
            white-space: pre-wrap;
        }

        .tip {
            background: rgba(56, 139, 253, 0.1);
            border: 1px solid #388bfd;
            border-left: 3px solid #388bfd;
            border-radius: 4px;
            padding: 15px;
            margin: 20px 0;
        }

        .tip::before {
            content: '💡 TIP:';
            color: #58a6ff;
            font-weight: bold;
            display: block;
            margin-bottom: 8px;
        }

        .warning {
            background: rgba(246, 81, 29, 0.1);
            border: 1px solid #f6511d;
            border-left: 3px solid #f6511d;
            border-radius: 4px;
            padding: 15px;
            margin: 20px 0;
        }

        .warning::before {
            content: '⚠️ WARNING:';
            color: #ff7b72;
            font-weight: bold;
            display: block;
            margin-bottom: 8px;
        }

        .code-example {
            background: #161b22;
            border: 1px solid #30363d;
            border-radius: 4px;
            padding: 15px;
            margin: 15px 0;
            font-family: 'Consolas', monospace;
            font-size: 0.9em;
            overflow-x: auto;
        }

        .command-prompt {
            color: #58a6ff;
        }

        .comment {
            color: #8b949e;
            font-style: italic;
        }

        .flag {
            color: #ffab70;
        }

        .param {
            color: #d2a8ff;
        }

        .success {
            color: #7ee787;
        }

        .error {
            color: #ff7b72;
        }

        .category {
            background: #161b22;
            border: 1px solid #30363d;
            border-radius: 6px;
            padding: 20px;
            margin: 20px 0;
        }

        .category-title {
            color: #ffa657;
            font-size: 1.2em;
            font-weight: 600;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .footer {
            text-align: center;
            margin-top: 40px;
            padding-top: 20px;
            border-top: 1px solid #30363d;
            color: #8b949e;
        }

        .footer::before {
            content: '⚡';
            font-size: 2em;
            display: block;
            margin-bottom: 10px;
        }

        @media (max-width: 768px) {
            .terminal-body {
                padding: 20px 15px;
            }

            h1 {
                font-size: 1.6em;
            }

            .version-info {
                flex-direction: column;
                gap: 8px;
            }
        }

        .branch-indicator {
            display: inline-block;
            background: #238636;
            color: white;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 0.85em;
            font-weight: 600;
            margin-left: 10px;
        }

        .branch-indicator::before {
            content: '⎇ ';
        }
    </style>
</head>
<body>
    <div class="terminal">
        <div class="terminal-header">
            <div class="terminal-controls">
                <span class="control-btn close"></span>
                <span class="control-btn minimize"></span>
                <span class="control-btn maximize"></span>
            </div>
            <div class="terminal-title">git --version 2.43.0</div>
        </div>

        <div class="terminal-body">
            <div class="header-info">
                <h1>Git 终端速查手册 <span class="branch-indicator">master</span></h1>
                <div class="version-info">
                    <span>📅 更新日期: 2025-11-07</span>
                    <span>🔧 Git 版本: 2.43+</span>
                    <span>⭐ 适用人群: 开发者</span>
                </div>
            </div>

            <div class="tip">
                这是一个交互式速查手册，包含了最常用的 Git 命令和最佳实践。复制命令到您的终端即可使用！
            </div>

            <div class="section-title">基础配置</div>

            <div class="category">
                <div class="category-title">🔧 初始设置</div>

                <div class="command-line">
                    <span class="command">git config --global user.name <span class="param">"Your Name"</span></span>
                </div>
                <div class="description">设置全局用户名</div>

                <div class="command-line">
                    <span class="command">git config --global user.email <span class="param">"your@email.com"</span></span>
                </div>
                <div class="description">设置全局邮箱</div>

                <div class="command-line">
                    <span class="command">git config --global init.defaultBranch <span class="param">main</span></span>
                </div>
                <div class="description">设置默认分支名为 main</div>

                <div class="output-block">
                    <div class="output-label">输出示例</div>
                    <div class="output-content">✅ 配置已更新</div>
                </div>
            </div>

            <div class="section-title">创建仓库</div>

            <div class="category">
                <div class="category-title">📦 初始化与克隆</div>

                <div class="command-block">
                    <div class="code-example">
<span class="command-prompt">$</span> git <span class="flag">init</span>
                    </div>
                </div>
                <div class="description">在当前目录初始化新的 Git 仓库</div>

                <div class="command-block">
                    <div class="code-example">
<span class="command-prompt">$</span> git <span class="flag">clone</span> <span class="param">https://github.com/user/repo.git</span>
                    </div>
                </div>
                <div class="description">克隆远程仓库到本地</div>

                <div class="command-block">
                    <div class="code-example">
<span class="command-prompt">$</span> git <span class="flag">clone</span> <span class="param">https://github.com/user/repo.git</span> <span class="param">my-project</span>
                    </div>
                </div>
                <div class="description">克隆并指定本地目录名</div>
            </div>

            <div class="section-title">基本操作</div>

            <div class="category">
                <div class="category-title">📋 状态与历史</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">status</span></span>
                </div>
                <div class="description">查看工作区状态</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">log</span> <span class="flag">--oneline</span> <span class="flag">--graph</span> <span class="flag">--all</span></span>
                </div>
                <div class="description">查看提交历史（图形化展示）</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">log</span> <span class="flag">--pretty=format:</span><span class="param">"%h - %an, %ar : %s"</span></span>
                </div>
                <div class="description">自定义日志格式</div>

                <div class="output-block">
                    <div class="output-label">git log --oneline 输出</div>
                    <div class="output-content">a1b2c3d Initial commit (2 hours ago)
d4e5f6g Add new feature (1 day ago)
g7h8i9j Fix bug in auth (2 days ago)</div>
                </div>
            </div>

            <div class="category">
                <div class="category-title">➕ 添加与提交</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">add</span> <span class="param">filename.js</span></span>
                </div>
                <div class="description">添加指定文件到暂存区</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">add</span> <span class="param">.</span></span>
                </div>
                <div class="description">添加所有更改的文件</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">add</span> <span class="flag">-p</span></span>
                </div>
                <div class="description">交互式添加（选择部分更改）</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">commit</span> <span class="flag">-m</span> <span class="param">"feat: 添加新功能"</span></span>
                </div>
                <div class="description">提交暂存区的文件</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">commit</span> <span class="flag">-am</span> <span class="param">"update README"</span></span>
                </div>
                <div class="description">添加并提交所有已跟踪的文件</div>

                <div class="tip">
                    <strong>提交信息规范：</strong>
                    <ul style="margin-left: 20px; margin-top: 8px;">
                        <li>feat: 新功能</li>
                        <li>fix: 修复 bug</li>
                        <li>docs: 文档更新</li>
                        <li>style: 代码格式</li>
                        <li>refactor: 重构</li>
                        <li>test: 测试</li>
                        <li>chore: 构建过程或辅助工具</li>
                    </ul>
                </div>
            </div>

            <div class="category">
                <div class="category-title">🌿 分支操作</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">branch</span></span>
                </div>
                <div class="description">查看本地分支</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">branch</span> <span class="flag">-a</span></span>
                </div>
                <div class="description">查看所有分支（包括远程）</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">branch</span> <span class="param">feature/new-ui</span></span>
                </div>
                <div class="description">创建新分支</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">checkout</span> <span class="param">feature/new-ui</span></span>
                </div>
                <div class="description">切换到指定分支</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">switch</span> <span class="param">-c</span> <span class="param">feature/new-ui</span></span>
                </div>
                <div class="description">创建并切换到新分支（推荐）</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">branch</span> <span class="flag">-d</span> <span class="param">feature/old-branch</span></span>
                </div>
                <div class="description">删除本地分支</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">push</span> <span class="param">origin</span> <span class="flag">--delete</span> <span class="param">remote-branch</span></span>
                </div>
                <div class="description">删除远程分支</div>
            </div>

            <div class="category">
                <div class="category-title">🔀 合并与变基</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">merge</span> <span class="param">feature/branch</span></span>
                </div>
                <div class="description">合并指定分支到当前分支</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">rebase</span> <span class="param">main</span></span>
                </div>
                <div class="description">将当前分支变基到 main</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">rebase</span> <span class="flag">-i</span> <span class="param">HEAD~3</span></span>
                </div>
                <div class="description">交互式变基（修改最近 3 个提交）</div>

                <div class="warning">
                    公共分支不要使用 <code>git rebase</code>！它会改写提交历史，可能影响团队协作。
                </div>
            </div>

            <div class="section-title">远程操作</div>

            <div class="category">
                <div class="category-title">☁️ 同步与推送</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">remote</span> <span class="flag">-v</span></span>
                </div>
                <div class="description">查看远程仓库</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">remote</span> <span class="flag">add</span> <span class="param">origin</span> <span class="param">https://github.com/user/repo.git</span></span>
                </div>
                <div class="description">添加远程仓库</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">push</span> <span class="param">origin</span> <span class="param">main</span></span>
                </div>
                <div class="description">推送到远程仓库</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">push</span> <span class="flag">-u</span> <span class="param">origin</span> <span class="param">feature-branch</span></span>
                </div>
                <div class="description">推送并设置上游分支</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">pull</span></span>
                </div>
                <div class="description">拉取并合并远程更新</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">fetch</span></span>
                </div>
                <div class="description">拉取但不合并（推荐先 fetch）</div>
            </div>

            <div class="section-title">撤销操作</div>

            <div class="category">
                <div class="category-title">⏪ 恢复与回退</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">restore</span> <span class="param">filename.js</span></span>
                </div>
                <div class="description">撤销工作区的修改</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">restore</span> <span class="flag">--staged</span> <span class="param">filename.js</span></span>
                </div>
                <div class="description">撤销暂存区的修改</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">reset</span> <span class="flag">--hard</span> <span class="param">HEAD~1</span></span>
                </div>
                <div class="description">回退到上一个提交（危险操作）</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">revert</span> <span class="param">commit-hash</span></span>
                </div>
                <div class="description">撤销指定提交（创建新提交）</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">cherry-pick</span> <span class="param">commit-hash</span></span>
                </div>
                <div class="description">应用指定提交的修改</div>
            </div>

            <div class="section-title">高级技巧</div>

            <div class="category">
                <div class="category-title">⚡ 效率提升</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">stash</span></span>
                </div>
                <div class="description">暂存当前工作区的修改</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">stash</span> <span class="flag">pop</span></span>
                </div>
                <div class="description">恢复暂存的修改</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">stash</span> <span class="flag">list</span></span>
                </div>
                <div class="description">查看所有 stash</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">tag</span> <span class="param">v1.0.0</span></span>
                </div>
                <div class="description">创建标签（通常用于版本发布）</div>

                <div class="command-line">
                    <span class="command">git <span class="flag">bisect</span> <span class="flag">start</span></span>
                </div>
                <div class="description">二分查找法定位 bug 引入的提交</div>
            </div>

            <div class="section-title">最佳实践</div>

            <div class="category">
                <div class="category-title">✨ 建议与技巧</div>

                <ul style="margin-left: 25px; line-height: 2;">
                    <li><span class="success">✅ 频繁提交</span> - 小步提交，便于回滚和代码审查</li>
                    <li><span class="success">✅ 清晰的信息</span> - 使用规范化的提交信息格式</li>
                    <li><span class="success">✅ 保护主分支</span> - 主分支只能通过 PR 合并</li>
                    <li><span class="success">✅ 代码审查</span> - 所有修改都经过同事审查</li>
                    <li><span class="success">✅ 明确分支策略</span> - feature/, bugfix/, hotfix/ 等</li>
                    <li><span class="error">❌ 避免</span> - 直接在 main 分支开发</li>
                    <li><span class="error">❌ 避免</span> - 大而全的提交（一个提交包含多个功能）</li>
                    <li><span class="error">❌ 避免</span> - 在公共分支使用 rebase</li>
                </ul>
            </div>

            <div class="section-title">故障排除</div>

            <div class="category">
                <div class="category-title">🔧 常见问题</div>

                <div class="warning">
                    <strong>问题：</strong>推送被拒绝
                </div>
                <div class="command-line">
                    <span class="command">git <span class="flag">pull</span> <span class="flag">--rebase</span></span>
                </div>
                <div class="description">拉取远程更新并变基本地提交</div>

                <div class="warning">
                    <strong>问题：</strong>合并冲突
                </div>
                <div class="output-block">
                    <div class="output-content"><span class="error">CONFLICT (content): Merge conflict in file.js</span>
手动编辑文件解决冲突，然后：
git add file.js
git commit -m "resolve merge conflict"</div>
                </div>

                <div class="warning">
                    <strong>问题：</strong>误删分支
                </div>
                <div class="command-line">
                    <span class="command">git <span class="flag">reflog</span></span>
                </div>
                <div class="description">查看所有操作历史，找到分支最后一次提交</div>
            </div>

            <div class="footer">
                <p style="color: #58a6ff; font-size: 1.1em; font-weight: 600;">Keep coding! 🚀</p>
                <p style="margin-top: 8px; font-size: 0.9em;">Git 是一门艺术，熟能生巧！</p>
            </div>
        </div>
    </div>
</body>
</html>
