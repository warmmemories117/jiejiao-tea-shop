把生成的 MP3 放到这个 music/ 文件夹里，游戏会按场景自动播放（放进 GitHub 仓库的 music/ 后线上也生效）：

  场景              文件名（任选 .mp3 或 .m4a）
  --------------------------------------------------
  标题页            title.mp3           （已内置《晨光茶铺》）
  营业前            prep.mp3           （暂时用 title.mp3《晨光茶铺》，没有 prep.mp3 时自动接上）
  营业中·日常       service.mp3
  营业中·节日/茶会  service_fest.mp3   （没有则用 service.mp3）
  营业中·雨天/冷清  service_rain.mp3   （没有则用 service.mp3）
  打烊·盈利         close.mp3
  打烊·亏本         close_loss.mp3     （没有则用 close.mp3）

规则：同名 .m4a 也可以（iOS 更省电）；有文件就循环播放并淡入淡出切换；没有文件就自动回退到内置合成曲《甲論乙駁》。
想让游戏在「读信 / 街坊事件 / 周伯的课」时也换曲子，跟助手说一声，加几行挂接即可（可用的预留场景名：story / letter / town / lesson / event）。
