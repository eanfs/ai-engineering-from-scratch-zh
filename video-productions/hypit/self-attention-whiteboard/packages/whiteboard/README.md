# 自注意力手绘白板

`Scene` 接收 Timeline、Canvas、FontStack 与 Event。Event 的 scene 选择 question/lookup/qkv/scores/scale/softmax/values/code/check/mask/heads/recap；beat 为 0、1、2，text 为字幕，at 为独立语义事件或时间。事件触发后图形保留，镜头移动到下一区域；最后回顾缩小显示所有已绘图形。

语音时间通过逐句生成的音频测量，写入 Source；浏览器组件仅消费投影后的事件帧，不读取文件、不调用外部服务。SVG 路径按长度描画，笔尖跟随当前绘制轨迹。所有文字使用声明字体资源。给定帧独立计算状态，支持任意 seek。

固定 1280×720 教学画布。图形内容属于本课程组件；旁白与事件在 authors/main.svml。适配新的课程时修改组件及 lesson.json，重新生成声轨与事件。
