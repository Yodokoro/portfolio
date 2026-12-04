/*
 * 案件データ（tools/editor.html で編集できます。直接書き換えてもOK）
 *
 * kind     : corporate（企業案件） / individual（個人案件） / personal（個人制作） / asset（アセット）
 * category : world / avatar / event / shader / model / video / article / other
 * date     : "2023-09-23" / "2023-09" / "2023"
 * thumb, gallery : assets/img/ からのパス
 * featured : トップの代表作の順番（1が先頭）。0や未指定なら出さない
 * draft    : true なら公開ページに出さない（?draft=1 で確認できる）
 * note     : 自分用メモ（サイトには出ない）
 */
window.WORKS = [
  {
    "id": "sungoi-chameleon",
    "title": "すんごいカメレオン",
    "kind": "personal",
    "category": "world",
    "date": "2026-09-24",
    "client": [],
    "summary": "ペイントで背景に溶け込んで隠れる、最大10人のかくれんぼゲームワールド。3つのマップと見逃しランキングを搭載しています。「めっちゃカメレオン」のオマージュワールドです。",
    "role": [
      "ワールド制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "公開告知ポストに3,200件以上のいいね",
      "同期技術の解説記事をQiitaで公開"
    ],
    "thumb": "works/sungoi-chameleon-logo.png",
    "gallery": [
      "works/sungoi-chameleon.jpg",
      "works/sungoi-chameleon-1.png"
    ],
    "youtube": "PDRQh2A9gmg",
    "links": [
      {
        "label": "ワールド",
        "url": "https://vrchat.com/home/world/wrld_d719de93-ca54-49b3-a420-c196023e6c21/info"
      },
      {
        "label": "Qiita 同期技術解説",
        "url": "https://qiita.com/Yodokoro/items/1eaaa4260efe413fee50"
      },
      {
        "label": "告知ポスト",
        "url": "https://x.com/Yodokor0/status/2103069530025259482"
      }
    ],
    "featured": 4
  },
  {
    "id": "card-moderator",
    "title": "Card Moderator",
    "kind": "individual",
    "category": "world",
    "date": "2026-08-09",
    "dateLabel": "発売",
    "client": [
      "suicai fan club（すいかい）"
    ],
    "summary": "イベントやプライベートワールド向けのモデレーション補助ギミック。イエローカード・レッドカードで警告や隔離ができ、ReJoinやリセットをしても状態を保持します。\nギミック企画を持ち込んでいただいて、Udon実装をお手伝いさせていただきました。",
    "role": [
      "ギミック制作",
      "PV出演（専門家役）"
    ],
    "tech": [
      "Udon",
      "Quest/Android対応"
    ],
    "results": [
      "持ち込み企画で先方のBOOTHショップで公開",
      "PVにも出演"
    ],
    "thumb": "",
    "youtube": "cubK4R__SAM",
    "links": [
      {
        "label": "BOOTH（商品ページ）",
        "url": "https://booth.pm/ja/items/8666728"
      },
      {
        "label": "PV出演の告知",
        "url": "https://x.com/Yodokor0/status/2100747644486533423"
      }
    ],
    "note": "BOOTHのクレジット：ギミック制作 ヨドコロちゃん／サムネイル 蒼羽ニノ様／原案 だめこ様"
  },
  {
    "id": "bottle-sort-puzzle",
    "title": "ヨドコロちゃんのボトルソートパズル",
    "kind": "asset",
    "category": "world",
    "date": "2026-03-03",
    "client": [],
    "summary": "ボトルの中の色を並べ替える「カラーソートライク」なパズルゲームを、VRChatワールドに置いて遊べるようにするギミック。ワールド制作者向けのアセットです。",
    "role": [
      "企画・制作",
      "PV制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "サンプルワールドで実際に遊べる"
    ],
    "thumb": "works/bottle-sort-puzzle.jpg",
    "gallery": [
      "works/bottle-sort-puzzle-2.jpg",
      "works/bottle-sort-puzzle-3.jpg"
    ],
    "youtube": "vfLoRHFv7Fo",
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/8014769"
      },
      {
        "label": "サンプルワールド",
        "url": "https://vrchat.com/home/world/wrld_4304e71c-0dbf-4f20-9956-b0a7046dae58/info"
      }
    ],
    "note": "BOOTHの商品ページから下書き（2026-12-04）。価格 ¥500"
  },
  {
    "id": "anomaly-loop-maker",
    "title": "ヨドコロちゃんの異変ループメーカー",
    "kind": "asset",
    "category": "world",
    "date": "2025-09-19",
    "client": [],
    "summary": "「8番ライク」な異変探しゲームワールドを作るためのギミック。無限に繰り返すリミナルスペースを構築できます。",
    "role": [
      "企画・制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "サンプルワールドで動作を体験できる"
    ],
    "thumb": "works/anomaly-loop-maker.jpg",
    "gallery": [
      "works/anomaly-loop-maker-2.jpg",
      "works/anomaly-loop-maker-4.jpg"
    ],
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/7437038"
      },
      {
        "label": "サンプルワールド",
        "url": "https://vrchat.com/home/world/wrld_3b04ea30-017e-49f1-a4d0-ee0c52c69166/info"
      }
    ],
    "note": "BOOTHの商品ページから下書き（2026-12-04）。価格 ¥800"
  },
  {
    "id": "permission-controller",
    "title": "ヨドコロちゃんの権限コントローラー",
    "kind": "asset",
    "category": "world",
    "date": "2025-07-27",
    "client": [],
    "summary": "インスタンス内で他のプレイヤーに権限を付与・解除できるイベント運営向けギミック。パスワード不要で、特定のプレイヤーだけがオブジェクトやPickup、Interactを操作できるようにします。",
    "role": [
      "企画・制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "「アバター改変なんもわからん集会」で採用"
    ],
    "thumb": "works/permission-controller-4.jpg",
    "gallery": [
      "works/permission-controller-2.jpg",
      "works/permission-controller-3.jpg"
    ],
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/7174370"
      }
    ]
  },
  {
    "id": "meditation-supporter",
    "title": "【無料】ヨドコロちゃんの瞑想サポーター",
    "kind": "asset",
    "category": "avatar",
    "date": "2025-07-11",
    "client": [],
    "summary": "呼吸法の実践をサポートするアバターギミック。瞑想用のカウントを自分だけに表示します。",
    "role": [
      "企画・制作",
      "PV制作"
    ],
    "tech": [
      "Avatars 3.0"
    ],
    "results": [
      "イベント「VRC瞑想会」での経験から着想"
    ],
    "thumb": "works/meditation-supporter.webp",
    "youtube": "wj-P5vnk8jI",
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/7129197"
      }
    ]
  },
  {
    "id": "jinriki-akinator",
    "title": "ヨドコロちゃんの人力アキネイター！",
    "kind": "personal",
    "category": "world",
    "date": "2025-05-17",
    "client": [],
    "summary": "YouTubeで流行している「人力アキネイター」を、みんなで遊べるゲームワールドにしました。画像の読み込みや、動画撮影用のカメラギミックも付いています。",
    "role": [
      "企画・ゲームデザイン",
      "ワールド制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "お題は全728問",
      "ゲームワールドポータル「Asovel」に登録",
      "ショート動画シリーズ「サマスイ人力アキネイター」で使用"
    ],
    "thumb": "works/jinriki-akinator.jpg",
    "youtube": "_cbQDyy7-Z8",
    "links": [
      {
        "label": "VRChatで遊ぶ",
        "url": "https://vrchat.com/home/world/wrld_85de17cd-e1d2-4245-8851-ce073a12d01d/info"
      },
      {
        "label": "公開の告知",
        "url": "https://x.com/Yodokor0/status/1923625220327473292"
      },
      {
        "label": "お題追加の告知",
        "url": "https://x.com/Yodokor0/status/2039747125265961288"
      }
    ]
  },
  {
    "id": "ss-akinator",
    "title": "ショート動画シリーズ「SummerSweet！の人力アキネイター」",
    "kind": "individual",
    "category": "video",
    "date": "2025-04-02",
    "dateLabel": "シリーズ開始",
    "client": [
      "SummerSweet！"
    ],
    "summary": "VRChatで活動するあまなつちゃんアバターアイドルグループ「SummerSweet！」のショート動画シリーズで企画・撮影・編集を担当しました。\n第7回からはワールドもヨドコロちゃんが制作しています。",
    "role": [
      "企画",
      "撮影・編集",
      "ワールド制作"
    ],
    "tech": [
      "映像制作",
      "Udon"
    ],
    "results": [
      "ワールド制作と映像制作を両方担当"
    ],
    "thumb": "works/ss-akinator.png",
    "links": [
      {
        "label": "Youtubeプレイリスト",
        "url": "https://youtube.com/playlist?list=PLquwPh-DzSvb9h1X62AfTEQ7oJQY8-gdQ&si=3axHDkPp_iHFAhdo"
      }
    ]
  },
  {
    "id": "taiwan-excellence-world-2024",
    "title": "TAIWAN EXCELLENCE WORLD（2024 バージョンアップ）",
    "kind": "corporate",
    "category": "world",
    "date": "2024-06-03",
    "dateLabel": "公開",
    "client": [
      "台湾エクセレンス、株式会社TAM"
    ],
    "summary": "2023年版に続く継続案件として、ワールドのバージョンアップで新アトラクション「ドラゴンボートレース」（VR専用）を制作しました。",
    "role": [
      "新アトラクション「ドラゴンボートレース」のギミック制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "2023年版からの継続依頼"
    ],
    "thumb": "works/taiwan-excellence-world-2024.jpg",
    "gallery": [
      "works/taiwan-excellence-world-2024-2.png"
    ],
    "links": [
      {
        "label": "ワールド",
        "url": "https://vrchat.com/home/world/wrld_a1c3007b-284f-427a-8d62-0336dd7344ff/info"
      },
      {
        "label": "2023年版",
        "url": "detail.html?id=taiwan-excellence-world-2023"
      },
      {
        "label": "公開の告知",
        "url": "https://x.com/Yodokor0/status/1797570041350869164"
      }
    ]
  },
  {
    "id": "taiwan-excellence-world-2023",
    "title": "TAIWAN EXCELLENCE WORLD",
    "kind": "corporate",
    "category": "world",
    "date": "2023-09-23",
    "dateLabel": "公開",
    "client": [
      "台湾エクセレンス、株式会社TAM"
    ],
    "summary": "台湾エクセレンス様と株式会社TAM様の共同制作VRChatワールドです。ワールド内で遊べるバッティングゲームやクイズゲーム、食べ物などのUdonギミックの開発を担当いたしました。",
    "role": [
      "ゲームデザイン・ゲーム制作",
      "ギミック付きプロップ実装"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "17000人以上のVisitsを記録する盛況"
    ],
    "thumb": "works/taiwan-excellence-world-2023.jpg",
    "youtube": "xM-SJ62b4LA",
    "links": [
      {
        "label": "Yahoo!ニュース",
        "url": "https://news.yahoo.co.jp/expert/articles/919a9205a5a9732120bf9c11a4c12c2a98674e15"
      },
      {
        "label": "告知ポスト",
        "url": "https://x.com/Yodokor0/status/1705148425032143242"
      }
    ],
    "featured": 1
  },
  {
    "id": "fululu",
    "title": "フレンチメイドカフェ ふる〜る",
    "kind": "individual",
    "category": "world",
    "date": "2023-06-08",
    "dateLabel": "営業開始",
    "client": [
      "フレンチメイドカフェ ふる〜る"
    ],
    "summary": "メイドカフェコンセプトのVRChatイベント向けに、オムライスにケチャップでお絵描きするギミックを制作させていただきました。メイドカフェ「HoneySweet」向けに以前作ったものをベースに、LateJoinerへの同期機能を追加した強化版となっています。",
    "role": [
      "ギミック制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "パーティクルを使ったケチャップ描写とネットワーク同期の完全両立"
    ],
    "thumb": "works/fululu-logo.jpg",
    "gallery": [
      "works/fululu-1.jpg",
      "works/fululu-2.jpg",
      "works/fululu-3.jpg",
      "works/fululu-4.jpg"
    ],
    "links": [
      {
        "label": "ふる～る公式X",
        "url": "https://x.com/maid_fululu"
      }
    ]
  },
  {
    "id": "sweets-maker",
    "title": "ヨドコロちゃんのスイーツメーカー",
    "kind": "asset",
    "category": "world",
    "date": "2023-02-28",
    "client": [
      "IKA 3DCG art studio"
    ],
    "summary": "ケーキやクッキーを焼いて、チョコレートでメッセージを飾れるお菓子作りギミック。3DモデルはIKA 3DCG art studioのイカめし氏とのコラボです。",
    "role": [
      "企画・ギミック実装"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "試遊ワールドが一般公開中"
    ],
    "thumb": "works/sweets-maker.webp",
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/4561212"
      },
      {
        "label": "試遊ワールド",
        "url": "https://vrchat.com/home/world/wrld_40939cd6-d942-4ee2-a78b-ecd1b195f3fa/info"
      }
    ]
  },
  {
    "id": "vket2022s-pararial-osaka",
    "title": "バーチャルマーケット2022 Summer「パラリアル大阪」",
    "kind": "corporate",
    "category": "event",
    "date": "2022-08-03",
    "client": [
      "バーチャルマーケット2022 Summer"
    ],
    "summary": "Vket2022 Summerの会場「パラリアル大阪」で、バーチャル大阪駅周辺のギミックを制作しました。",
    "role": [
      "バーチャル大阪駅周辺のギミック制作",
      "泉佐野市様ブースの焼肉ギミック"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "16日間で100万人以上が来場",
      "担当ギミックの解説記事をQiitaで公開"
    ],
    "thumb": "works/vket2022s-pararial-osaka.jpg",
    "youtube": "aJsRkVesxSo",
    "links": [
      {
        "label": "Qiita 解説記事",
        "url": "https://qiita.com/Yodokoro/items/41b8e7e735c7d90d981a"
      },
      {
        "label": "告知ポスト",
        "url": "https://x.com/Yodokor0/status/1559918239601561601"
      }
    ],
    "featured": 3
  },
  {
    "id": "typeman",
    "title": "VR演劇「Typeman」",
    "kind": "corporate",
    "category": "event",
    "date": "2022-07-28",
    "dateLabel": "ノミネート発表",
    "client": [
      "株式会社CinemaLeap",
      "株式会社WOWOW"
    ],
    "summary": "VRChat上で上演されるVR演劇。テクニカルサポーターとして、舞台装置をUdonで作る部分を担当しました。",
    "role": [
      "テクニカルサポーター",
      "一部舞台装置のUdonギミック開発",
      "シェーダー開発"
    ],
    "tech": [
      "Udon",
      "シェーダー"
    ],
    "results": [
      "第79回ヴェネチア国際映画祭 Venice Immersive ノミネート",
      "金鰻賞 最優秀短編賞",
      "ルミエール・ジャパン・アワード2022 VR部門 準グランプリ"
    ],
    "thumb": "works/typeman.jpg",
    "youtube": "U6p90pG7lkY",
    "links": [
      {
        "label": "プレスリリース",
        "url": "https://prtimes.jp/main/html/rd/p/000006720.000001355.html"
      },
      {
        "label": "告知ポスト",
        "url": "https://x.com/Yodokor0/status/1552477316940709888"
      },
      {
        "label": "ルミエール・ジャパン・アワード2022",
        "url": "https://advancedimagingsociety.jp/award/award2022.html"
      },
      {
        "label": "第79回ヴェネチア国際映画祭",
        "url": "https://www.labiennale.org/en/cinema/2022/venice-immersive/typeman"
      }
    ],
    "featured": 2
  },
  {
    "id": "metronome",
    "title": "ヨドコロちゃんのメトロノーム",
    "kind": "asset",
    "category": "world",
    "date": "2022-06-26",
    "client": [],
    "summary": "ワールドに置ける同期メトロノーム。アバター版もあり、召喚して速度や拍子を調整できます。",
    "role": [
      "企画・実装"
    ],
    "tech": [
      "Udon",
      "Avatars 3.0"
    ],
    "results": [],
    "thumb": "works/metronome.webp",
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/3962544"
      }
    ]
  },
  {
    "id": "honeysweet",
    "title": "メイドカフェ「HoneySweet」",
    "kind": "individual",
    "category": "world",
    "date": "2022-02-06",
    "client": [
      "GUMIKO（HoneySweet）"
    ],
    "summary": "VRChatのメイドカフェイベント用ワールドで、一部のギミックを制作しました。World Creators Indexの斡旋による案件です。",
    "role": [
      "オムライスやパンケーキに、ケチャップやチョコソースでお絵かきできるギミック"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "WCI経由でのご依頼",
      "ワンオフギミック"
    ],
    "thumb": "works/honeysweet.jpg",
    "gallery": [
      "works/honeysweet-2.jpg"
    ],
    "links": [
      {
        "label": "告知ポスト",
        "url": "https://x.com/Yodokor0/status/1490336700530565121"
      },
      {
        "label": "動作の様子",
        "url": "https://x.com/GUMIKO_vrchat/status/1488900487776968706"
      }
    ]
  },
  {
    "id": "hyuganatsu-avatar-world",
    "title": "ひゅうがなつみかんAvatarWorld",
    "kind": "individual",
    "category": "world",
    "date": "2022-01-01",
    "dateLabel": "公開",
    "client": [
      "ひゅうがなつみかん"
    ],
    "summary": "アバターの試着用ワールドで、鏡だけでなくアバターの動きを楽しめる仕掛けを担当しました。World Creators Indexの斡旋による案件です。\nダンス系ワールドにおけるモーションや楽曲の権利関係が問題視されている状況を背景に、安心して使えるクリーンなダンスギミックが欲しいという要望に応えました。",
    "role": [
      "ギミック制作（Udon）",
      "ダンスギミック（MMD由来ではないモーションのみを使用）",
      "360度見回せるカメラギミック"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "ワールドは18万Visitsを突破",
      "WCI経由でのご依頼"
    ],
    "thumb": "works/hyuuganatsu-avatar-world.png",
    "links": [
      {
        "label": "ワールド",
        "url": "https://vrchat.com/home/world/wrld_7d7ad7fb-723b-4ad3-bc18-b566f795674a/info"
      },
      {
        "label": "ひゅうがなつみかん",
        "url": "https://hyuuganatu.booth.pm/"
      },
      {
        "label": "公開の告知",
        "url": "https://x.com/Yodokor0/status/1476935192572936205"
      }
    ]
  },
  {
    "id": "uniavatar-pv",
    "title": "「UniAvatar」PV",
    "kind": "individual",
    "category": "video",
    "date": "2021-12-01",
    "client": [
      "めかにゃんこ"
    ],
    "summary": "めかにゃんこ様のアバター改変サービス「UniAvatar」のPVを制作しました。キャッチコピーは「Unityできなくても自分らしくなろう」。",
    "role": [
      "PV制作"
    ],
    "tech": [
      "映像制作"
    ],
    "results": [
      "撮影から編集まで一括で担当"
    ],
    "thumb": "",
    "youtube": "g1lj_iVwhlI",
    "links": [
      {
        "label": "UniAvatar公式ページ(現在受付終了)",
        "url": "https://mekanyanko.com/uniavatar/"
      },
      {
        "label": "告知ポスト",
        "url": "https://x.com/Yodokor0/status/1465979682193510411"
      }
    ]
  },
  {
    "id": "strict-mosaic-shader",
    "title": "【無料】規約遵守モザイクシェーダー Strict Mosaic Shader",
    "kind": "asset",
    "category": "shader",
    "date": "2021-10-22",
    "client": [],
    "summary": "画面上の指定した範囲に、指定したブロックサイズのモザイクをかけるシェーダー。Skeb・DLsiteの規定値（「最小◯px以上かつ長辺の◯%以上」）をそのまま入力して設定できるのが特徴。VRChat・ChilloutVR・バーチャルモーションキャプチャーなど、Unityのビルトインパイプラインで動作します。",
    "role": [
      "企画・制作"
    ],
    "tech": [
      "シェーダー"
    ],
    "results": [
      "DLSiteのゲームやfantia動画での活用実績多数"
    ],
    "thumb": "works/strict-mosaic-shader.jpg",
    "gallery": [
      "works/strict-mosaic-shader-2.jpg",
      "works/strict-mosaic-shader-3.jpg",
      "works/strict-mosaic-shader-4.jpg"
    ],
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/3370660"
      }
    ],
    "note": "BOOTHの商品ページから下書き（2026-12-04）。無料＋支援版¥500。審査通過は保証しない旨をBOOTHに記載"
  },
  {
    "id": "vket6-akihabara",
    "title": "バーチャルマーケット6「バーチャル秋葉原駅」",
    "kind": "corporate",
    "category": "event",
    "date": "2021-08-06",
    "client": [
      "バーチャルマーケット6"
    ],
    "summary": "Vket6のCore会場「World Festi-VR \"Core\"」で、バーチャル秋葉原駅エリアのギミックを制作しました。\n目玉であるバーチャル山手線の他、Suica改札機と自販機、チラシを配るVketちゃんなどを担当しています。",
    "role": [
      "バーチャル秋葉原駅エリアのギミック制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "公式クレジットに掲載"
    ],
    "thumb": "works/vket6-akihabara.jpg",
    "youtube": "eGk26xZjtOE",
    "links": [
      {
        "label": "告知ポスト",
        "url": "https://x.com/Yodokor0/status/1426144644862074883"
      }
    ],
    "featured": 5
  },
  {
    "id": "tag-marker",
    "title": "ヨドコロちゃんのタグマーカー",
    "kind": "asset",
    "category": "world",
    "date": "2021-07-11",
    "client": [],
    "summary": "自分にタグを付けて意思表示できるワールドギミック。マッチング系ワールドや技術系イベントで使われています。",
    "role": [
      "企画・制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "マッチングワールドでの採用をきっかけに一般公開",
      "v2.0でアバタースケーリング、v3.0でPersistence（セーブ）に対応"
    ],
    "thumb": "works/tag-marker-1.png",
    "gallery": [
      "works/tag-marker-2.png",
      "works/tag-marker-3.png",
      "works/tag-marker-4.png"
    ],
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/3109716"
      }
    ],
    "featured": 6
  },
  {
    "id": "continental-weapon-testing-area",
    "title": "Continental Weapon Testing Area ＋ Vket2021 展示ブース",
    "kind": "individual",
    "category": "world",
    "date": "2021-03-23",
    "dateLabel": "ワールド公開",
    "client": [
      "InFi_（Continental）"
    ],
    "summary": "InFi_氏がプロデュースする、販売武器の展示・試射会場ワールドを制作しました。World Creators Indexの斡旋です。同年11月にはVket2021「トイトイファクトリー」で、銃を手に取って試射できる展示ブースも制作しています。",
    "role": [
      "展示・試射会場ワールドの制作（2021年3月）",
      "Vket2021 展示ブースの制作協力（2021年11月）",
      "ポスター撮影用ワールドの制作（2022年4月）"
    ],
    "tech": [
      "Udon",
      "シェーダー"
    ],
    "results": [
      "WCI経由でのご依頼",
      "副産物の「ホロスコープシェーダー」を依頼者の許可を得てBOOTHで販売"
    ],
    "thumb": "works/cwta-1.png",
    "gallery": [
      "works/cwta-2.png",
      "works/cwta-3.png",
      "works/cwta-4.png"
    ],
    "links": [
      {
        "label": "ワールド",
        "url": "https://vrchat.com/home/world/wrld_2c5d9889-a665-44d1-8f68-90634254f7ed/info"
      },
      {
        "label": "ワールド公開の告知",
        "url": "https://x.com/Yodokor0/status/1374356250851381252"
      },
      {
        "label": "Vket2021ブースの告知",
        "url": "https://x.com/Yodokor0/status/1460603111374929925"
      },
      {
        "label": "ホロスコープシェーダー（BOOTH）",
        "url": "https://yodokoro.booth.pm/items/2824832"
      }
    ]
  },
  {
    "id": "potato-chips",
    "title": "ヨドコロちゃんのポテトチップス",
    "kind": "asset",
    "category": "world",
    "date": "2021-01-06",
    "client": [],
    "summary": "つまんで食べられるポテトチップス。置くだけの簡単導入！　発売から何年経っても人気のロングセラー商品です。",
    "role": [
      "企画・制作"
    ],
    "tech": [
      "Udon"
    ],
    "results": [
      "販売数7000個を突破したロングセラー",
      "Udon Chipsに対応"
    ],
    "thumb": "works/potato-chips.webp",
    "youtube": "b6lnIOdEKNA",
    "links": [
      {
        "label": "BOOTH",
        "url": "https://yodokoro.booth.pm/items/2657402"
      }
    ],
    "featured": 8
  }
];
