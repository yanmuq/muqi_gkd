import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.huawei.appmarket',
  name: '华为应用市场',
  groups: [
    {
      key: 0,
      name: '限时-开屏广告',
      enable: false,
      fastQuery: true,
      matchTime: 20000,
      actionMaximum: 1,
      resetMatch: 'app',
      priorityTime: 5000,
      rules: [
        {
          matches: '[vid="clock_layout"]',
          snapshotUrls: 'https://i.gkd.li/i/15523957',
        },
      ],
    },
    {
      key: 1,
      name: '限时-应用提示-更新提示',
      enable: false,
      fastQuery: true,
      matchTime: 20000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds: '.MarketActivity',
          matches: '@[text="以后再说"] + [text="立即更新"]',
          snapshotUrls: 'https://i.gkd.li/i/13228520',
        },
      ],
    },
    {
      key: 4,
      name: '持续-全屏广告-热门应用推荐弹窗',
      enable: false,
      desc: '点击[直接进入]',
      fastQuery: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          activityIds:
            'com.huawei.appgallery.upgraderecommendation.ui.UpgradeRecommendActivity',
          matches: '[text="直接进入"]',
          exampleUrls:
            'https://m.gkd.li/57941037/89e6f2eb-b543-4dd8-88ce-6e888d0d8c8a',
          snapshotUrls: 'https://i.gkd.li/i/14861810',
        },
      ],
    },
    {
      key: 5,
      name: '持续-页面内广告-卡片广告',
      enable: false,
      desc: '点击关闭',
      rules: [
        {
          fastQuery: true,
          activityIds: 'com.huawei.appmarket.MarketActivity',
          matches: '[vid="close_icon"]',
          exampleUrls:
            'https://m.gkd.li/57941037/13a31ae0-10c8-49bc-9154-363498237eff',
          snapshotUrls: 'https://i.gkd.li/i/15523964',
        },
      ],
    },
    {
      key: 6,
      name: '持续-更新提示-天气',
      enable: true,
      desc: '天气提示发现新版本时点击[以后再说]',
      fastQuery: true,
      // 标题、应用名和按钮位于弹窗的不同分支。
      matchRoot: true,
      activityIds: '.service.thirdupdate.ThirdUpdateActivity',
      actionMaximum: 1,
      resetMatch: 'match',
      rules: [
        {
          matches: [
            '[vid="name_textview"][text="天气"]',
            '[id="android:id/alertTitle"][text="发现新版本"]',
            '[id="android:id/button2"][text="以后再说"][clickable=true][visibleToUser=true]',
          ],
          snapshotUrls: 'https://i.gkd.li/i/36263294',
          exampleUrls: 'https://e.gkd.li/532871e8-0c10-4859-ae9b-b6343f9f19ca',
        },
      ],
    },
  ],
});
