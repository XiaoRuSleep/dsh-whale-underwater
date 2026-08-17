# dsh-whale-underwater

海底景观插件：在 DeepSeek Harness 输入框左下角绘制一个像素海底世界。

## 演示

![海底景观效果图](demo.png)

## 功能

- 像素风海底背景：渐变海水、光柱、沙滩、海草、珊瑚、礁石
- 鲸鱼动画：思考游动、空闲浮动、折返巡游、随机巡游、睡觉
- 睡觉时显示多个持续上升的 Z
- 小鱼群：速度随机变化，偶尔停顿
- 3×3 空心泡泡
- 鲸鱼尾部泡泡拖尾
- 水母、螃蟹、海星等海底小动物

## 安装

### 方式一：直接放到 bundles 目录

```bash
git clone https://github.com/XiaoRuSleep/dsh-whale-underwater.git ~/.dsh/bundles/whale-underwater
```

或把本目录整体复制到：

```
C:\Users\Administrator\.dsh\bundles\whale-underwater
```

然后重启 dsh 进程。

### 方式二：通过 dsh bundle 命令安装（如果支持）

```bash
dsh bundle add https://github.com/XiaoRuSleep/dsh-whale-underwater.git
```

安装后同样需要重启 dsh 进程。

## 文件结构

```
whale-underwater/
├── package.json        # 插件元数据 / dsh bundle 配置
├── index.js            # Host 侧空实现
├── lib/client.js       # 浏览器侧渲染逻辑（核心文件）
├── cordis.patch.yml    # Cordis 补丁声明
├── README.md
└── LICENSE
```

## 开发说明

- 核心渲染逻辑在 `lib/client.js`
- 修改后可用 Node 检查语法：

```bash
node --check lib/client.js
```

- 改完需要重启 dsh 进程才会生效

## License

MIT
