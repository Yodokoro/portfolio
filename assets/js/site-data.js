/*
 * サイト全体の設定（名前、紹介文、SNSなど）
 */
window.SITE = {
  circle: "生チョコ教団",
  name: "ヨドコロちゃん",
  catch: "ヨドコロちゃんの活動記録",
  since: 2020,
  intro: [
    "「生チョコ教団」は、ヨドコロちゃんが運営する個人サークルです。",
    "VRChatやVR関連技術を通じて、バーチャル世界をよりよいものにしようと創作活動しています。"
  ],
  skills: ["Udon / UdonSharp", "VRChatワールドギミック", "VRChatアバターギミック（Avatars 3.0）", "シェーダー", "エディタ拡張", "PV・映像制作"],
  sns: [
    { id: "x", label: "X", handle: "@Yodokor0", url: "https://x.com/Yodokor0" },
    { id: "buicha", label: "Misskey(ぶいちゃ.social)", handle: "@yodokoro", url: "https://buicha.social/@yodokoro" },
    { id: "booth", label: "BOOTH", handle: "yodokoro.booth.pm", url: "https://yodokoro.booth.pm/" },
    { id: "youtube", label: "YouTube", handle: "@yodokorochan", url: "https://www.youtube.com/@yodokorochan" },
    { id: "qiita", label: "Qiita", handle: "Yodokoro", url: "https://qiita.com/Yodokoro" },
    { id: "note", label: "note", handle: "yodokoro", url: "https://note.com/yodokoro" }
  ],
  contact: [
    { title: "お仕事のご依頼・ご相談", body: "XのDMにてお気軽にご連絡ください。フォロー外からのDMは見落とすことがあるので、メンションも併せていただけると確実です。", label: "XでDMを送る", url: "https://x.com/Yodokor0" },
    { title: "アセットについてのお問い合わせ", body: "BOOTHのショップページから、ユーザーメッセージでお送りください。", label: "BOOTHショップへ", url: "https://yodokoro.booth.pm/" },
    {
      title: "World Creators Index（WCI）経由のご依頼",
      body: "ヨドコロちゃんは、VRChatワールド制作の斡旋団体「World Creators Index（WCI）」のメンバーです。ギミック制作のご相談や実現可能性の確認、お見積もりなど、複数の所属クリエイターからお話を聞ける場となっておりますので、ワールドのことで誰に相談すればいいかわからないという方は是非お気軽にDiscordからご参加ください！",
      wide: true,
      links: [
        { label: "WCI公式サイト", url: "https://joejanome0924.wixsite.com/vrc-wci-info" },
        { label: "WCIのX（@VRC_WCI）", url: "https://x.com/VRC_WCI" },
        { label: "WCIのDiscord", url: "https://discord.com/invite/hfvTegvqCc" }
      ]
    }
  ],
  copyright: "© 2020–2026 生チョコ教団"
};
