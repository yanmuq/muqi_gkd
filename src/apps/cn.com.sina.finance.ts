import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'cn.com.sina.finance',
  name: '新浪财经',
  groups: [
    {
      key: 0,
      name: '限时-应用提示-取消安装确认',
      enable: true,
      desc: '询问是否取消安装时，点击右侧[取消]',
      fastQuery: true,
      matchTime: 20000,
      actionMaximum: 1,
      resetMatch: 'app',
      // 首次取消也可能由用户或其他订阅完成，二次确认按弹窗内容独立匹配。
      rules: [
        {
          key: 0,
          activityIds: 'cn.com.sina.finance.start.ui.home.MainActivity2',
          matches: [
            '[id="android:id/alertTitle"][text="新版本安装提示"]',
            '[id="android:id/message"][text="您确定要取消安装吗?"]',
            '[id="android:id/button1"][text="取消"][clickable=true][visibleToUser=true]',
          ],
          snapshotUrls: [
            'https://i.gkd.li/i/34300807',
            'https://i.gkd.li/i/36263316',
          ],
          exampleUrls: [
            'https://raw.githubusercontent.com/yanmuq/muqi_gkd/main/assets/screenshots/34300807.png',
            'https://e.gkd.li/875308ff-2800-4080-a8b0-bc3991dd11b8',
          ],
        },
      ],
    },
  ],
});
