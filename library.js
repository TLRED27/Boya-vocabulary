// Tình huống và ví dụ do Studio biên soạn. Thứ tự mục bài 2 theo trang PDF 27–29.
const readings = [
  [
    {
      "word": "商场",
      "uses": [
        {
          "phrase": {
            "cn": "逛商场",
            "pinyin": "guàng shāngchǎng",
            "vi": "dạo trung tâm thương mại"
          },
          "context": "Khi đi xem hàng để giải trí, có thể chưa định mua gì.",
          "examples": [
            {
              "cn": "我们去逛商场吧。",
              "pinyin": "wǒmen qù guàng shāngchǎng ba.",
              "vi": "Mình đi dạo trung tâm thương mại nhé."
            },
            {
              "cn": "她逛了两家商场。",
              "pinyin": "tā guàng le liǎng jiā shāngchǎng.",
              "vi": "Cô ấy đã đi xem hai trung tâm thương mại."
            }
          ]
        },
        {
          "phrase": {
            "cn": "在商场里",
            "pinyin": "zài shāngchǎng lǐ",
            "vi": "trong trung tâm thương mại"
          },
          "context": "Dùng làm mốc hẹn hoặc chỉ nơi diễn ra hoạt động.",
          "examples": [
            {
              "cn": "我在商场里等你。",
              "pinyin": "wǒ zài shāngchǎng lǐ děng nǐ.",
              "vi": "Tôi đợi bạn trong trung tâm thương mại."
            },
            {
              "cn": "商场门口有家银行。",
              "pinyin": "shāngchǎng ménkǒu yǒu jiā yínháng.",
              "vi": "Ở cửa trung tâm thương mại có một ngân hàng."
            }
          ]
        }
      ]
    },
    {
      "word": "吃素",
      "uses": [
        {
          "phrase": {
            "cn": "一直吃素",
            "pinyin": "yìzhí chīsù",
            "vi": "ăn chay lâu nay"
          },
          "context": "Nói về chế độ ăn thường xuyên khi chọn món chung.",
          "examples": [
            {
              "cn": "我妈一直吃素。",
              "pinyin": "wǒ mā yìzhí chīsù.",
              "vi": "Mẹ tôi xưa nay ăn chay."
            },
            {
              "cn": "他吃素三年了。",
              "pinyin": "tā chīsù sān nián le.",
              "vi": "Anh ấy ăn chay ba năm rồi."
            }
          ]
        },
        {
          "phrase": {
            "cn": "今天吃素",
            "pinyin": "jīntiān chīsù",
            "vi": "hôm nay ăn chay"
          },
          "context": "Giới hạn việc ăn chay vào một dịp cụ thể.",
          "examples": [
            {
              "cn": "我今天吃素。",
              "pinyin": "wǒ jīntiān chīsù.",
              "vi": "Hôm nay tôi ăn chay."
            },
            {
              "cn": "我们每周吃两天素。",
              "pinyin": "wǒmen měi zhōu chī liǎng tiān sù.",
              "vi": "Mỗi tuần chúng tôi ăn chay hai ngày."
            }
          ]
        }
      ]
    },
    {
      "word": "不仅",
      "uses": [
        {
          "phrase": {
            "cn": "不仅…而且…",
            "pinyin": "bùjǐn…érqiě…",
            "vi": "không những…mà còn…"
          },
          "context": "Cùng chủ ngữ thì đặt liên từ sau chủ ngữ để bổ sung đặc điểm.",
          "examples": [
            {
              "cn": "她不仅聪明，而且努力。",
              "pinyin": "tā bùjǐn cōngmíng, érqiě nǔlì.",
              "vi": "Cô ấy không chỉ thông minh mà còn chăm chỉ."
            },
            {
              "cn": "这家店不仅便宜，而且干净。",
              "pinyin": "zhè jiā diàn bùjǐn piányi, érqiě gānjìng.",
              "vi": "Quán này không những rẻ mà còn sạch."
            }
          ]
        },
        {
          "phrase": {
            "cn": "不仅…也…",
            "pinyin": "bùjǐn…yě…",
            "vi": "không chỉ…cũng…"
          },
          "context": "Hai chủ ngữ khác nhau thì đặt liên từ trước người thứ nhất.",
          "examples": [
            {
              "cn": "不仅我去，他也去。",
              "pinyin": "bùjǐn wǒ qù, tā yě qù.",
              "vi": "Không chỉ tôi đi, anh ấy cũng đi."
            },
            {
              "cn": "不仅学生喜欢，老师也喜欢。",
              "pinyin": "bùjǐn xuéshēng xǐhuan, lǎoshī yě xǐhuan.",
              "vi": "Không chỉ học sinh thích mà giáo viên cũng thích."
            }
          ]
        }
      ]
    },
    {
      "word": "素菜",
      "uses": [
        {
          "phrase": {
            "cn": "点素菜",
            "pinyin": "diǎn sùcài",
            "vi": "gọi món chay"
          },
          "context": "Dùng khi chọn món không thịt trong nhà hàng.",
          "examples": [
            {
              "cn": "我想点一道素菜。",
              "pinyin": "wǒ xiǎng diǎn yí dào sùcài.",
              "vi": "Tôi muốn gọi một món chay."
            },
            {
              "cn": "你们有什么素菜？",
              "pinyin": "nǐmen yǒu shénme sùcài?",
              "vi": "Quán có những món chay nào?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "做素菜",
            "pinyin": "zuò sùcài",
            "vi": "nấu món chay"
          },
          "context": "Nói về việc chuẩn bị món ăn ở nhà.",
          "examples": [
            {
              "cn": "爸爸会做素菜。",
              "pinyin": "bàba huì zuò sùcài.",
              "vi": "Bố biết nấu món chay."
            },
            {
              "cn": "今晚我做了两道素菜。",
              "pinyin": "jīnwǎn wǒ zuò le liǎng dào sùcài.",
              "vi": "Tối nay tôi nấu hai món chay."
            }
          ]
        }
      ]
    },
    {
      "word": "做法",
      "uses": [
        {
          "phrase": {
            "cn": "菜的做法",
            "pinyin": "cài de zuòfǎ",
            "vi": "cách nấu món ăn"
          },
          "context": "Hỏi hoặc chia sẻ công thức trong bếp.",
          "examples": [
            {
              "cn": "这道菜的做法很简单。",
              "pinyin": "zhè dào cài de zuòfǎ hěn jiǎndān.",
              "vi": "Món này nấu rất đơn giản."
            },
            {
              "cn": "你知道茄子的做法吗？",
              "pinyin": "nǐ zhīdao qiézi de zuòfǎ ma?",
              "vi": "Bạn biết cách chế biến cà tím không?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "这种做法",
            "pinyin": "zhèzhǒng zuòfǎ",
            "vi": "cách xử lý này"
          },
          "context": "Nhận xét hành vi hay cách giải quyết việc cụ thể.",
          "examples": [
            {
              "cn": "我理解他的做法。",
              "pinyin": "wǒ lǐjiě tā de zuòfǎ.",
              "vi": "Tôi hiểu cách làm của anh ấy."
            },
            {
              "cn": "这种做法很公平。",
              "pinyin": "zhèzhǒng zuòfǎ hěn gōngpíng.",
              "vi": "Cách xử lý này rất công bằng."
            }
          ]
        }
      ]
    },
    {
      "word": "茄子",
      "uses": [
        {
          "phrase": {
            "cn": "买茄子",
            "pinyin": "mǎi qiézi",
            "vi": "mua cà tím"
          },
          "context": "Chỉ nguyên liệu khi mua bán hoặc chọn rau.",
          "examples": [
            {
              "cn": "我买了三根茄子。",
              "pinyin": "wǒ mǎi le sān gēn qiézi.",
              "vi": "Tôi mua ba quả cà tím."
            },
            {
              "cn": "今天的茄子很新鲜。",
              "pinyin": "jīntiān de qiézi hěn xīnxiān.",
              "vi": "Cà tím hôm nay rất tươi."
            }
          ]
        },
        {
          "phrase": {
            "cn": "烧茄子",
            "pinyin": "shāo qiézi",
            "vi": "cà tím om"
          },
          "context": "Gọi tên món ăn bằng cách nấu đi trước nguyên liệu.",
          "examples": [
            {
              "cn": "请来一份烧茄子。",
              "pinyin": "qǐng lái yí fèn shāo qiézi.",
              "vi": "Cho một phần cà tím om."
            },
            {
              "cn": "奶奶喜欢吃蒸茄子。",
              "pinyin": "nǎinai xǐhuan chī zhēng qiézi.",
              "vi": "Bà thích ăn cà tím hấp."
            }
          ]
        }
      ]
    },
    {
      "word": "一连",
      "uses": [
        {
          "phrase": {
            "cn": "一连三天",
            "pinyin": "yìlián sān tiān",
            "vi": "ba ngày liền"
          },
          "context": "Nhấn mạnh khoảng thời gian liên tiếp không gián đoạn.",
          "examples": [
            {
              "cn": "一连三天都下雨。",
              "pinyin": "yìlián sān tiān dōu xià yǔ.",
              "vi": "Mưa suốt ba ngày liền."
            },
            {
              "cn": "他一连工作了十个小时。",
              "pinyin": "tā yìlián gōngzuò le shí gè xiǎoshí.",
              "vi": "Anh ấy làm việc liên tục mười tiếng."
            }
          ]
        },
        {
          "phrase": {
            "cn": "一连…次",
            "pinyin": "yìlián…cì",
            "vi": "liền…lần"
          },
          "context": "Đếm số lần một hành động lặp lại sát nhau.",
          "examples": [
            {
              "cn": "她一连问了三次。",
              "pinyin": "tā yìlián wèn le sān cì.",
              "vi": "Cô ấy hỏi liền ba lần."
            },
            {
              "cn": "我一连打了五个电话。",
              "pinyin": "wǒ yìlián dǎ le wǔ gè diànhuà.",
              "vi": "Tôi gọi liền năm cuộc điện thoại."
            }
          ]
        }
      ]
    },
    {
      "word": "空儿",
      "uses": [
        {
          "phrase": {
            "cn": "有空儿",
            "pinyin": "yǒu kòngr",
            "vi": "có thời gian rảnh"
          },
          "context": "Hỏi lịch rảnh trước khi hẹn trong khẩu ngữ miền Bắc.",
          "examples": [
            {
              "cn": "今晚你有空儿吗？",
              "pinyin": "jīnwǎn nǐ yǒu kòngr ma?",
              "vi": "Tối nay bạn có rảnh không?"
            },
            {
              "cn": "我下午没空儿。",
              "pinyin": "wǒ xiàwǔ méi kòngr.",
              "vi": "Chiều tôi không rảnh."
            }
          ]
        },
        {
          "phrase": {
            "cn": "抽空儿",
            "pinyin": "chōu kòngr",
            "vi": "tranh thủ thời gian"
          },
          "context": "Nhờ ai dành ra ít phút trong lịch bận.",
          "examples": [
            {
              "cn": "请抽空儿看看。",
              "pinyin": "qǐng chōu kòngr kànkan.",
              "vi": "Xin tranh thủ xem qua."
            },
            {
              "cn": "我会抽空儿去看你。",
              "pinyin": "wǒ huì chōu kòngr qù kàn nǐ.",
              "vi": "Tôi sẽ tranh thủ đến thăm bạn."
            }
          ]
        }
      ]
    },
    {
      "word": "恢复",
      "uses": [
        {
          "phrase": {
            "cn": "恢复健康",
            "pinyin": "huīfù jiànkāng",
            "vi": "hồi phục sức khỏe"
          },
          "context": "Dùng sau khi ốm, mổ hoặc nghỉ dưỡng.",
          "examples": [
            {
              "cn": "妈妈已经恢复健康了。",
              "pinyin": "māma yǐjīng huīfù jiànkāng le.",
              "vi": "Mẹ đã khỏe lại rồi."
            },
            {
              "cn": "他手术后恢复得很快。",
              "pinyin": "tā shǒushù hòu huīfù de hěn kuài.",
              "vi": "Sau mổ anh ấy hồi phục nhanh."
            }
          ]
        },
        {
          "phrase": {
            "cn": "恢复正常",
            "pinyin": "huīfù zhèngcháng",
            "vi": "trở lại bình thường"
          },
          "context": "Nói về hoạt động được nối lại sau gián đoạn.",
          "examples": [
            {
              "cn": "交通恢复正常了。",
              "pinyin": "jiāotōng huīfù zhèngcháng le.",
              "vi": "Giao thông đã trở lại bình thường."
            },
            {
              "cn": "明天恢复上课。",
              "pinyin": "míngtiān huīfù shàngkè.",
              "vi": "Ngày mai học lại."
            }
          ]
        }
      ]
    },
    {
      "word": "血压",
      "uses": [
        {
          "phrase": {
            "cn": "量血压",
            "pinyin": "liáng xuèyā",
            "vi": "đo huyết áp"
          },
          "context": "Dùng khi kiểm tra sức khỏe tại nhà hay phòng khám.",
          "examples": [
            {
              "cn": "护士给我量血压。",
              "pinyin": "hùshì gěi wǒ liáng xuèyā.",
              "vi": "Y tá đo huyết áp cho tôi."
            },
            {
              "cn": "您量过血压吗？",
              "pinyin": "nín liáng guo xuèyā ma?",
              "vi": "Bác đã đo huyết áp chưa?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "血压高",
            "pinyin": "xuèyā gāo",
            "vi": "huyết áp cao"
          },
          "context": "Mô tả chỉ số thay đổi hoặc so với mức bình thường.",
          "examples": [
            {
              "cn": "我的血压有点儿高。",
              "pinyin": "wǒ de xuèyā yǒudiǎnr gāo.",
              "vi": "Huyết áp của tôi hơi cao."
            },
            {
              "cn": "他的血压降下来了。",
              "pinyin": "tā de xuèyā jiàng xiàlái le.",
              "vi": "Huyết áp của anh ấy giảm rồi."
            }
          ]
        }
      ]
    },
    {
      "word": "结婚",
      "uses": [
        {
          "phrase": {
            "cn": "跟…结婚",
            "pinyin": "gēn…jiéhūn",
            "vi": "kết hôn với…"
          },
          "context": "Nêu người bạn đời trước động từ ly hợp.",
          "examples": [
            {
              "cn": "她想跟他结婚。",
              "pinyin": "tā xiǎng gēn tā jiéhūn.",
              "vi": "Cô ấy muốn kết hôn với anh ấy."
            },
            {
              "cn": "你和谁结婚了？",
              "pinyin": "nǐ hé shéi jiéhūn le?",
              "vi": "Bạn đã kết hôn với ai?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "结婚多久",
            "pinyin": "jiéhūn duōjiǔ",
            "vi": "kết hôn bao lâu"
          },
          "context": "Hỏi mốc thời gian hay thời lượng hôn nhân.",
          "examples": [
            {
              "cn": "你们结婚多久了？",
              "pinyin": "nǐmen jiéhūn duōjiǔ le?",
              "vi": "Hai bạn kết hôn bao lâu rồi?"
            },
            {
              "cn": "我们去年结的婚。",
              "pinyin": "wǒmen qùnián jié de hūn.",
              "vi": "Chúng tôi cưới năm ngoái."
            }
          ]
        }
      ]
    },
    {
      "word": "老板",
      "uses": [
        {
          "phrase": {
            "cn": "店老板",
            "pinyin": "diàn lǎobǎn",
            "vi": "chủ tiệm"
          },
          "context": "Gọi trực tiếp người bán ở quán nhỏ, giọng thân mật.",
          "examples": [
            {
              "cn": "老板，多少钱？",
              "pinyin": "lǎobǎn, duōshǎo qián?",
              "vi": "Chủ quán ơi, bao nhiêu tiền?"
            },
            {
              "cn": "老板，请再来一碗。",
              "pinyin": "lǎobǎn, qǐng zài lái yì wǎn.",
              "vi": "Chủ quán ơi, cho thêm một bát."
            }
          ]
        },
        {
          "phrase": {
            "cn": "我的老板",
            "pinyin": "wǒ de lǎobǎn",
            "vi": "sếp của tôi"
          },
          "context": "Nhắc đến người thuê hoặc quản lý mình trong trò chuyện.",
          "examples": [
            {
              "cn": "我的老板出差了。",
              "pinyin": "wǒ de lǎobǎn chūchāi le.",
              "vi": "Sếp tôi đi công tác rồi."
            },
            {
              "cn": "我得先问老板。",
              "pinyin": "wǒ děi xiān wèn lǎobǎn.",
              "vi": "Tôi phải hỏi sếp trước."
            }
          ]
        }
      ]
    },
    {
      "word": "吵架",
      "uses": [
        {
          "phrase": {
            "cn": "跟…吵架",
            "pinyin": "gēn…chǎojià",
            "vi": "cãi nhau với…"
          },
          "context": "Nêu hai bên tranh cãi trong quan hệ cá nhân.",
          "examples": [
            {
              "cn": "他跟哥哥吵架了。",
              "pinyin": "tā gēn gēge chǎojià le.",
              "vi": "Anh ấy cãi nhau với anh trai."
            },
            {
              "cn": "别和同学吵架。",
              "pinyin": "bié hé tóngxué chǎojià.",
              "vi": "Đừng cãi nhau với bạn học."
            }
          ]
        },
        {
          "phrase": {
            "cn": "吵了一架",
            "pinyin": "chǎo le yí jià",
            "vi": "cãi một trận"
          },
          "context": "Tách động từ để kể số trận hoặc trải nghiệm đã xảy ra.",
          "examples": [
            {
              "cn": "我们昨天吵了一架。",
              "pinyin": "wǒmen zuótiān chǎo le yí jià.",
              "vi": "Hôm qua chúng tôi cãi nhau một trận."
            },
            {
              "cn": "他们从来没吵过架。",
              "pinyin": "tāmen cónglái méi chǎo guo jià.",
              "vi": "Họ chưa từng cãi nhau."
            }
          ]
        }
      ]
    },
    {
      "word": "生气",
      "uses": [
        {
          "phrase": {
            "cn": "很生气",
            "pinyin": "hěn shēngqì",
            "vi": "rất tức giận"
          },
          "context": "Chỉ cảm xúc, không cần nêu người gây ra.",
          "examples": [
            {
              "cn": "她现在很生气。",
              "pinyin": "tā xiànzài hěn shēngqì.",
              "vi": "Cô ấy đang rất giận."
            },
            {
              "cn": "别生气了。",
              "pinyin": "bié shēngqì le.",
              "vi": "Đừng giận nữa."
            }
          ]
        },
        {
          "phrase": {
            "cn": "生…的气",
            "pinyin": "shēng…de qì",
            "vi": "giận ai"
          },
          "context": "Đặt người gây giận vào giữa hai phần của động từ.",
          "examples": [
            {
              "cn": "你生我的气吗？",
              "pinyin": "nǐ shēng wǒ de qì ma?",
              "vi": "Bạn giận tôi à?"
            },
            {
              "cn": "他还在生弟弟的气。",
              "pinyin": "tā hái zài shēng dìdi de qì.",
              "vi": "Anh ấy vẫn giận em trai."
            }
          ]
        }
      ]
    },
    {
      "word": "公司",
      "uses": [
        {
          "phrase": {
            "cn": "在公司",
            "pinyin": "zài gōngsī",
            "vi": "ở công ty"
          },
          "context": "Nêu nơi làm việc hoặc địa điểm hẹn.",
          "examples": [
            {
              "cn": "我在公司等你。",
              "pinyin": "wǒ zài gōngsī děng nǐ.",
              "vi": "Tôi chờ bạn ở công ty."
            },
            {
              "cn": "她在一家公司上班。",
              "pinyin": "tā zài yì jiā gōngsī shàngbān.",
              "vi": "Cô ấy làm ở một công ty."
            }
          ]
        },
        {
          "phrase": {
            "cn": "开公司",
            "pinyin": "kāi gōngsī",
            "vi": "mở công ty"
          },
          "context": "Nói về thành lập hoặc điều hành doanh nghiệp.",
          "examples": [
            {
              "cn": "他想自己开公司。",
              "pinyin": "tā xiǎng zìjǐ kāi gōngsī.",
              "vi": "Anh ấy muốn tự mở công ty."
            },
            {
              "cn": "这家公司是谁开的？",
              "pinyin": "zhè jiā gōngsī shì shéi kāi de?",
              "vi": "Ai mở công ty này?"
            }
          ]
        }
      ]
    },
    {
      "word": "份",
      "uses": [
        {
          "phrase": {
            "cn": "一份饭",
            "pinyin": "yí fèn fàn",
            "vi": "một suất cơm"
          },
          "context": "Đếm khẩu phần khi gọi món.",
          "examples": [
            {
              "cn": "请给我一份炒饭。",
              "pinyin": "qǐng gěi wǒ yí fèn chǎofàn.",
              "vi": "Cho tôi một suất cơm rang."
            },
            {
              "cn": "我们点了两份面。",
              "pinyin": "wǒmen diǎn le liǎng fèn miàn.",
              "vi": "Chúng tôi gọi hai phần mì."
            }
          ]
        },
        {
          "phrase": {
            "cn": "一份合同",
            "pinyin": "yí fèn hétóng",
            "vi": "một bản hợp đồng"
          },
          "context": "Đếm tài liệu theo bản hoàn chỉnh, không theo số tờ.",
          "examples": [
            {
              "cn": "请打印两份合同。",
              "pinyin": "qǐng dǎyìn liǎng fèn hétóng.",
              "vi": "Hãy in hai bản hợp đồng."
            },
            {
              "cn": "我收到一份报告。",
              "pinyin": "wǒ shōudào yí fèn bàogào.",
              "vi": "Tôi nhận được một bản báo cáo."
            }
          ]
        }
      ]
    },
    {
      "word": "担心",
      "uses": [
        {
          "phrase": {
            "cn": "担心…",
            "pinyin": "dānxīn…",
            "vi": "lo rằng…"
          },
          "context": "Nêu sự việc có thể xảy ra sau động từ.",
          "examples": [
            {
              "cn": "我担心会迟到。",
              "pinyin": "wǒ dānxīn huì chídào.",
              "vi": "Tôi lo sẽ đến muộn."
            },
            {
              "cn": "她担心明天下雨。",
              "pinyin": "tā dānxīn míngtiān xià yǔ.",
              "vi": "Cô ấy lo ngày mai mưa."
            }
          ]
        },
        {
          "phrase": {
            "cn": "为…担心",
            "pinyin": "wèi…dānxīn",
            "vi": "lo cho…"
          },
          "context": "Nhấn mạnh người mà mình lo lắng cho.",
          "examples": [
            {
              "cn": "别为我担心。",
              "pinyin": "bié wèi wǒ dānxīn.",
              "vi": "Đừng lo cho tôi."
            },
            {
              "cn": "父母很为他担心。",
              "pinyin": "fùmǔ hěn wèi tā dānxīn.",
              "vi": "Bố mẹ rất lo cho anh ấy."
            }
          ]
        }
      ]
    },
    {
      "word": "电脑",
      "uses": [
        {
          "phrase": {
            "cn": "用电脑",
            "pinyin": "yòng diànnǎo",
            "vi": "dùng máy tính"
          },
          "context": "Nói về công cụ để học hoặc làm việc.",
          "examples": [
            {
              "cn": "我用电脑写作业。",
              "pinyin": "wǒ yòng diànnǎo xiě zuòyè.",
              "vi": "Tôi dùng máy tính làm bài tập."
            },
            {
              "cn": "你会用电脑吗？",
              "pinyin": "nǐ huì yòng diànnǎo ma?",
              "vi": "Bạn biết dùng máy tính không?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "修电脑",
            "pinyin": "xiū diànnǎo",
            "vi": "sửa máy tính"
          },
          "context": "Nói về tình trạng thiết bị khi cần hỗ trợ.",
          "examples": [
            {
              "cn": "我的电脑坏了。",
              "pinyin": "wǒ de diànnǎo huài le.",
              "vi": "Máy tính của tôi hỏng rồi."
            },
            {
              "cn": "谁会修电脑？",
              "pinyin": "shéi huì xiū diànnǎo?",
              "vi": "Ai biết sửa máy tính?"
            }
          ]
        }
      ]
    },
    {
      "word": "回复",
      "uses": [
        {
          "phrase": {
            "cn": "回复邮件",
            "pinyin": "huífù yóujiàn",
            "vi": "trả lời thư"
          },
          "context": "Nêu tin nhắn hoặc thư cần phản hồi.",
          "examples": [
            {
              "cn": "我刚回复了邮件。",
              "pinyin": "wǒ gāng huífù le yóujiàn.",
              "vi": "Tôi vừa trả lời thư."
            },
            {
              "cn": "请尽快回复消息。",
              "pinyin": "qǐng jǐnkuài huífù xiāoxi.",
              "vi": "Xin trả lời tin nhắn sớm."
            }
          ]
        },
        {
          "phrase": {
            "cn": "等回复",
            "pinyin": "děng huífù",
            "vi": "chờ hồi âm"
          },
          "context": "Dùng như danh từ khi chờ câu trả lời chính thức.",
          "examples": [
            {
              "cn": "我在等您的回复。",
              "pinyin": "wǒ zài děng nín de huífù.",
              "vi": "Tôi đang chờ hồi âm của ông."
            },
            {
              "cn": "谢谢您的回复。",
              "pinyin": "xièxie nín de huífù.",
              "vi": "Cảm ơn ông đã hồi âm."
            }
          ]
        }
      ]
    },
    {
      "word": "发",
      "uses": [
        {
          "phrase": {
            "cn": "给…发",
            "pinyin": "gěi…fā",
            "vi": "gửi cho…"
          },
          "context": "Nêu người nhận trước hành động gửi thông tin.",
          "examples": [
            {
              "cn": "我给你发照片。",
              "pinyin": "wǒ gěi nǐ fā zhàopiàn.",
              "vi": "Tôi gửi ảnh cho bạn."
            },
            {
              "cn": "她给老师发了邮件。",
              "pinyin": "tā gěi lǎoshī fā le yóujiàn.",
              "vi": "Cô ấy đã gửi thư cho giáo viên."
            }
          ]
        },
        {
          "phrase": {
            "cn": "发通知",
            "pinyin": "fā tōngzhī",
            "vi": "đăng thông báo"
          },
          "context": "Gửi chung cho một nhóm hoặc công bố trên mạng.",
          "examples": [
            {
              "cn": "学校发了通知。",
              "pinyin": "xuéxiào fā le tōngzhī.",
              "vi": "Trường đã ra thông báo."
            },
            {
              "cn": "他在群里发了消息。",
              "pinyin": "tā zài qún lǐ fā le xiāoxi.",
              "vi": "Anh ấy đăng tin trong nhóm."
            }
          ]
        }
      ]
    },
    {
      "word": "肯定",
      "uses": [
        {
          "phrase": {
            "cn": "肯定会",
            "pinyin": "kěndìng huì",
            "vi": "chắc chắn sẽ"
          },
          "context": "Đặt trước vị ngữ để nói dự đoán với độ tin cậy cao.",
          "examples": [
            {
              "cn": "他肯定会来。",
              "pinyin": "tā kěndìng huì lái.",
              "vi": "Anh ấy chắc chắn sẽ đến."
            },
            {
              "cn": "你肯定能行。",
              "pinyin": "nǐ kěndìng néng xíng.",
              "vi": "Bạn nhất định làm được."
            }
          ]
        },
        {
          "phrase": {
            "cn": "肯定的回答",
            "pinyin": "kěndìng de huídá",
            "vi": "câu trả lời khẳng định"
          },
          "context": "Dùng khi mô tả thái độ dứt khoát hoặc xác nhận.",
          "examples": [
            {
              "cn": "他给了肯定的回答。",
              "pinyin": "tā gěi le kěndìng de huídá.",
              "vi": "Anh ấy đã trả lời khẳng định."
            },
            {
              "cn": "她的语气很肯定。",
              "pinyin": "tā de yǔqì hěn kěndìng.",
              "vi": "Giọng cô ấy rất quả quyết."
            }
          ]
        }
      ]
    },
    {
      "word": "猜",
      "uses": [
        {
          "phrase": {
            "cn": "猜一猜",
            "pinyin": "cāi yi cāi",
            "vi": "thử đoán"
          },
          "context": "Mời ai đoán khi chơi hoặc muốn tạo bất ngờ.",
          "examples": [
            {
              "cn": "你猜谁来了？",
              "pinyin": "nǐ cāi shéi lái le?",
              "vi": "Bạn đoán ai đến nào?"
            },
            {
              "cn": "大家猜一猜。",
              "pinyin": "dàjiā cāi yi cāi.",
              "vi": "Mọi người thử đoán đi."
            }
          ]
        },
        {
          "phrase": {
            "cn": "猜对",
            "pinyin": "cāi duì",
            "vi": "đoán đúng"
          },
          "context": "Thêm bổ ngữ sau động từ để nói kết quả.",
          "examples": [
            {
              "cn": "你猜对了。",
              "pinyin": "nǐ cāi duì le.",
              "vi": "Bạn đoán đúng rồi."
            },
            {
              "cn": "这次我又猜错了。",
              "pinyin": "zhècì wǒ yòu cāi cuò le.",
              "vi": "Lần này tôi lại đoán sai."
            }
          ]
        }
      ]
    },
    {
      "word": "记得",
      "uses": [
        {
          "phrase": {
            "cn": "还记得",
            "pinyin": "hái jìde",
            "vi": "vẫn còn nhớ"
          },
          "context": "Hỏi về ký ức hoặc thông tin từng biết.",
          "examples": [
            {
              "cn": "你还记得我吗？",
              "pinyin": "nǐ hái jìde wǒ ma?",
              "vi": "Bạn còn nhớ tôi không?"
            },
            {
              "cn": "我记得那天下雨。",
              "pinyin": "wǒ jìde nà tiān xià yǔ.",
              "vi": "Tôi nhớ hôm đó trời mưa."
            }
          ]
        },
        {
          "phrase": {
            "cn": "记得要",
            "pinyin": "jìde yào",
            "vi": "nhớ phải"
          },
          "context": "Nhắc người nghe thực hiện một việc sắp tới.",
          "examples": [
            {
              "cn": "记得带伞。",
              "pinyin": "jìde dài sǎn.",
              "vi": "Nhớ mang ô."
            },
            {
              "cn": "到家记得给我打电话。",
              "pinyin": "dào jiā jìde gěi wǒ dǎ diànhuà.",
              "vi": "Về nhà nhớ gọi cho tôi."
            }
          ]
        }
      ]
    },
    {
      "word": "毕业",
      "uses": [
        {
          "phrase": {
            "cn": "从…毕业",
            "pinyin": "cóng…bìyè",
            "vi": "tốt nghiệp từ…"
          },
          "context": "Đưa tên trường lên trước động từ để nói nơi tốt nghiệp.",
          "examples": [
            {
              "cn": "她从北京大学毕业。",
              "pinyin": "tā cóng Běijīng Dàxué bìyè.",
              "vi": "Cô ấy tốt nghiệp Đại học Bắc Kinh."
            },
            {
              "cn": "你从哪所学校毕业的？",
              "pinyin": "nǐ cóng nǎ suǒ xuéxiào bìyè de?",
              "vi": "Bạn tốt nghiệp trường nào?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "毕业后",
            "pinyin": "bìyè hòu",
            "vi": "sau khi tốt nghiệp"
          },
          "context": "Lấy lúc hoàn thành chương trình làm mốc kế hoạch.",
          "examples": [
            {
              "cn": "毕业后我想工作。",
              "pinyin": "bìyè hòu wǒ xiǎng gōngzuò.",
              "vi": "Sau khi tốt nghiệp tôi muốn đi làm."
            },
            {
              "cn": "他毕业后去了上海。",
              "pinyin": "tā bìyè hòu qù le Shànghǎi.",
              "vi": "Sau tốt nghiệp anh ấy đến Thượng Hải."
            }
          ]
        }
      ]
    },
    {
      "word": "设计",
      "uses": [
        {
          "phrase": {
            "cn": "设计衣服",
            "pinyin": "shèjì yīfu",
            "vi": "thiết kế quần áo"
          },
          "context": "Dùng như động từ khi sáng tạo mẫu sản phẩm.",
          "examples": [
            {
              "cn": "姐姐设计衣服。",
              "pinyin": "jiějie shèjì yīfu.",
              "vi": "Chị tôi thiết kế quần áo."
            },
            {
              "cn": "谁设计了这座桥？",
              "pinyin": "shéi shèjì le zhè zuò qiáo?",
              "vi": "Ai thiết kế cây cầu này?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "这个设计",
            "pinyin": "zhè gè shèjì",
            "vi": "thiết kế này"
          },
          "context": "Dùng như danh từ để nhận xét phương án đã có.",
          "examples": [
            {
              "cn": "我喜欢这个设计。",
              "pinyin": "wǒ xǐhuan zhè gè shèjì.",
              "vi": "Tôi thích thiết kế này."
            },
            {
              "cn": "这款手机的设计很简单。",
              "pinyin": "zhè kuǎn shǒujī de shèjì hěn jiǎndān.",
              "vi": "Thiết kế của mẫu điện thoại này rất đơn giản."
            }
          ]
        }
      ]
    },
    {
      "word": "瘦",
      "uses": [
        {
          "phrase": {
            "cn": "很瘦",
            "pinyin": "hěn shòu",
            "vi": "rất gầy"
          },
          "context": "Mô tả vóc dáng hiện tại, nên tế nhị khi nhận xét người khác.",
          "examples": [
            {
              "cn": "他又高又瘦。",
              "pinyin": "tā yòu gāo yòu shòu.",
              "vi": "Anh ấy vừa cao vừa gầy."
            },
            {
              "cn": "这只猫很瘦。",
              "pinyin": "zhè zhī māo hěn shòu.",
              "vi": "Con mèo này rất gầy."
            }
          ]
        },
        {
          "phrase": {
            "cn": "瘦了",
            "pinyin": "shòu le",
            "vi": "gầy đi"
          },
          "context": "Nhấn mạnh thay đổi so với trước, có thể thêm số cân.",
          "examples": [
            {
              "cn": "我最近瘦了。",
              "pinyin": "wǒ zuìjìn shòu le.",
              "vi": "Gần đây tôi gầy đi."
            },
            {
              "cn": "他瘦了两公斤。",
              "pinyin": "tā shòu le liǎng gōngjīn.",
              "vi": "Anh ấy giảm hai ký."
            }
          ]
        }
      ]
    }
  ],
  [
    {
      "word": "头",
      "uses": [
        {
          "phrase": {
            "cn": "头一次",
            "pinyin": "tóu yí cì",
            "vi": "Lần đầu"
          },
          "context": "Kể trải nghiệm chưa từng có trước đây.",
          "examples": [
            {
              "cn": "我头一次来上海。",
              "pinyin": "wǒ tóu yí cì lái Shànghǎi.",
              "vi": "Đây là lần đầu tôi đến Thượng Hải."
            },
            {
              "cn": "她头一次坐飞机。",
              "pinyin": "tā tóu yí cì zuò fēijī.",
              "vi": "Cô ấy đi máy bay lần đầu."
            }
          ]
        },
        {
          "phrase": {
            "cn": "头两天",
            "pinyin": "tóu liǎng tiān",
            "vi": "hai ngày đầu"
          },
          "context": "Giới hạn nhận xét vào quãng đầu của một thời kỳ.",
          "examples": [
            {
              "cn": "头两天我很忙。",
              "pinyin": "tóu liǎng tiān wǒ hěn máng.",
              "vi": "Hai ngày đầu tôi rất bận."
            },
            {
              "cn": "头三年他住在北京。",
              "pinyin": "tóu sān nián tā zhù zài Běijīng.",
              "vi": "Ba năm đầu anh ấy sống ở Bắc Kinh."
            }
          ]
        }
      ],
      "pinyin": "tóu",
      "pos": "Tính từ",
      "meaning": "đầu tiên",
      "core": "Đứng trước số lượng để chỉ phần mở đầu của một chuỗi.",
      "compare": "第一 • dì yī • thứ nhất trong thứ tự",
      "errors": "Khi chỉ mấy ngày đầu, đặt từ chỉ phần đầu trước số lượng. Không hiểu thành bộ phận cơ thể."
    },
    {
      "word": "入学",
      "uses": [
        {
          "phrase": {
            "cn": "九月入学",
            "pinyin": "jiǔyuè rùxué",
            "vi": "nhập học tháng chín"
          },
          "context": "Thông báo thời điểm bắt đầu đi học.",
          "examples": [
            {
              "cn": "妹妹九月入学。",
              "pinyin": "mèimei jiǔyuè rùxué.",
              "vi": "Em gái nhập học tháng chín."
            },
            {
              "cn": "我去年入学。",
              "pinyin": "wǒ qùnián rùxué.",
              "vi": "Tôi nhập học năm ngoái."
            }
          ]
        },
        {
          "phrase": {
            "cn": "入学手续",
            "pinyin": "rùxué shǒuxù",
            "vi": "thủ tục nhập học"
          },
          "context": "Đặt trước danh từ để nói về việc chuẩn bị vào trường.",
          "examples": [
            {
              "cn": "请先办入学手续。",
              "pinyin": "qǐng xiān bàn rùxué shǒuxù.",
              "vi": "Xin làm thủ tục nhập học trước."
            },
            {
              "cn": "入学通知到了。",
              "pinyin": "rùxué tōngzhī dào le.",
              "vi": "Thông báo nhập học đến rồi."
            }
          ]
        }
      ],
      "pinyin": "rù xué",
      "pos": "Động từ ly hợp",
      "meaning": "nhập học",
      "core": "Bắt đầu theo học chính thức tại một trường.",
      "compare": "上学 • shàng xué • đi học thường ngày",
      "errors": "Chỉ mốc vào trường, không dùng cho việc đi học mỗi sáng."
    },
    {
      "word": "手续",
      "uses": [
        {
          "phrase": {
            "cn": "办手续",
            "pinyin": "bàn shǒuxù",
            "vi": "làm thủ tục"
          },
          "context": "Dùng khi trực tiếp giải quyết giấy tờ.",
          "examples": [
            {
              "cn": "我去银行办手续。",
              "pinyin": "wǒ qù yínháng bàn shǒuxù.",
              "vi": "Tôi đến ngân hàng làm thủ tục."
            },
            {
              "cn": "你办完手续了吗？",
              "pinyin": "nǐ bàn wán shǒuxù le ma?",
              "vi": "Bạn làm xong thủ tục chưa?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "手续简单",
            "pinyin": "shǒuxù jiǎndān",
            "vi": "thủ tục đơn giản"
          },
          "context": "Đánh giá quy trình khi tư vấn cho người khác.",
          "examples": [
            {
              "cn": "这里的手续很简单。",
              "pinyin": "zhèlǐ de shǒuxù hěn jiǎndān.",
              "vi": "Thủ tục ở đây rất đơn giản."
            },
            {
              "cn": "退款手续有点儿麻烦。",
              "pinyin": "tuìkuǎn shǒuxù yǒudiǎnr máfan.",
              "vi": "Thủ tục hoàn tiền hơi rắc rối."
            }
          ]
        }
      ],
      "pinyin": "shǒuxù",
      "pos": "Danh từ",
      "meaning": "thủ tục",
      "core": "Các bước chính thức cần hoàn tất để được giải quyết một việc.",
      "compare": "程序 • chéngxù • trình tự, chương trình",
      "errors": "Làm thủ tục dùng động từ chỉ xử lý giấy tờ, không dịch từng chữ thành làm tay."
    },
    {
      "word": "痛苦",
      "uses": [
        {
          "phrase": {
            "cn": "感到痛苦",
            "pinyin": "gǎndào tòngkǔ",
            "vi": "cảm thấy đau khổ"
          },
          "context": "Nói về cảm xúc khi mất mát hoặc thất vọng.",
          "examples": [
            {
              "cn": "失去朋友让他很痛苦。",
              "pinyin": "shīqù péngyou ràng tā hěn tòngkǔ.",
              "vi": "Mất bạn khiến anh ấy rất đau khổ."
            },
            {
              "cn": "她为此感到痛苦。",
              "pinyin": "tā wèi cǐ gǎndào tòngkǔ.",
              "vi": "Cô ấy đau khổ vì chuyện này."
            }
          ]
        },
        {
          "phrase": {
            "cn": "痛苦的过程",
            "pinyin": "tòngkǔ de guòchéng",
            "vi": "quá trình khổ sở"
          },
          "context": "Miêu tả một trải nghiệm kéo dài mà người trong cuộc phải chịu đựng.",
          "examples": [
            {
              "cn": "治疗的过程很痛苦。",
              "pinyin": "zhìliáo de guòchéng hěn tòngkǔ.",
              "vi": "Quá trình điều trị rất đau đớn."
            },
            {
              "cn": "那是一段痛苦的回忆。",
              "pinyin": "nà shì yí duàn tòngkǔ de huíyì.",
              "vi": "Đó là một ký ức đau buồn."
            }
          ]
        }
      ],
      "pinyin": "tòngkǔ",
      "pos": "Tính từ",
      "meaning": "đau khổ",
      "core": "Chỉ nỗi đau thể chất hoặc tinh thần rất khó chịu đựng.",
      "compare": "难过 • nánguò • buồn, khó chịu",
      "errors": "Từ đang học mạnh hơn, không nên dùng cho chút bất tiện nhỏ."
    },
    {
      "word": "预习",
      "uses": [
        {
          "phrase": {
            "cn": "预习课文",
            "pinyin": "yùxí kèwén",
            "vi": "đọc trước bài khóa"
          },
          "context": "Nêu nội dung phải chuẩn bị cho tiết tới.",
          "examples": [
            {
              "cn": "今晚我要预习课文。",
              "pinyin": "jīnwǎn wǒ yào yùxí kèwén.",
              "vi": "Tối nay tôi phải đọc trước bài khóa."
            },
            {
              "cn": "请预习第二课。",
              "pinyin": "qǐng yùxí dìèr kè.",
              "vi": "Hãy xem trước bài hai."
            }
          ]
        },
        {
          "phrase": {
            "cn": "课前预习",
            "pinyin": "kèqián yùxí",
            "vi": "chuẩn bị trước giờ học"
          },
          "context": "Nói về thói quen học tập, có thể lược đối tượng.",
          "examples": [
            {
              "cn": "我每天都提前预习。",
              "pinyin": "wǒ měitiān dōu tíqián yùxí.",
              "vi": "Ngày nào tôi cũng xem bài trước."
            },
            {
              "cn": "课前预习很有用。",
              "pinyin": "kèqián yùxí hěn yǒuyòng.",
              "vi": "Xem trước bài rất hữu ích."
            }
          ]
        }
      ],
      "pinyin": "yùxí",
      "pos": "Động từ",
      "meaning": "xem trước bài",
      "core": "Tìm hiểu nội dung mới trước khi giáo viên giảng.",
      "compare": "复习 • fùxí • ôn lại bài cũ",
      "errors": "Xem trước dùng cho bài chưa học, ôn lại dành cho nội dung đã học."
    },
    {
      "word": "锻炼",
      "uses": [
        {
          "phrase": {
            "cn": "锻炼身体",
            "pinyin": "duànliàn shēntǐ",
            "vi": "rèn luyện thân thể"
          },
          "context": "Nói về vận động để giữ sức khỏe.",
          "examples": [
            {
              "cn": "爷爷每天锻炼身体。",
              "pinyin": "yéye měitiān duànliàn shēntǐ.",
              "vi": "Ông tập thể dục mỗi ngày."
            },
            {
              "cn": "我们去公园锻炼吧。",
              "pinyin": "wǒmen qù gōngyuán duànliàn ba.",
              "vi": "Chúng mình ra công viên tập nhé."
            }
          ]
        },
        {
          "phrase": {
            "cn": "锻炼能力",
            "pinyin": "duànliàn nénglì",
            "vi": "rèn năng lực"
          },
          "context": "Nói về kỹ năng được cải thiện qua thử thách thực tế.",
          "examples": [
            {
              "cn": "演讲能锻炼胆量。",
              "pinyin": "yǎnjiǎng néng duànliàn dǎnliàng.",
              "vi": "Diễn thuyết có thể rèn sự mạnh dạn."
            },
            {
              "cn": "这份工作很锻炼人。",
              "pinyin": "zhè fèn gōngzuò hěn duànliàn rén.",
              "vi": "Công việc này giúp người ta rèn luyện rất nhiều."
            }
          ]
        }
      ],
      "pinyin": "duànliàn",
      "pos": "Động từ",
      "meaning": "rèn luyện",
      "core": "Thông qua thực hành thường xuyên để khỏe hoặc giỏi hơn.",
      "compare": "练习 • liànxí • luyện một bài hay kỹ năng cụ thể",
      "errors": "Luyện một bài ngữ pháp nên dùng từ chỉ bài luyện, không dùng động từ rèn sức khỏe."
    },
    {
      "word": "收获",
      "uses": [
        {
          "phrase": {
            "cn": "有收获",
            "pinyin": "yǒu shōuhuò",
            "vi": "thu được điều bổ ích"
          },
          "context": "Đánh giá hiệu quả sau khi học hoặc trải nghiệm.",
          "examples": [
            {
              "cn": "今天我很有收获。",
              "pinyin": "jīntiān wǒ hěn yǒu shōuhuò.",
              "vi": "Hôm nay tôi học được nhiều điều."
            },
            {
              "cn": "这次旅行你有什么收获？",
              "pinyin": "zhècì lǚxíng nǐ yǒu shénme shōuhuò?",
              "vi": "Chuyến đi này bạn thu nhận được gì?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "最大的收获",
            "pinyin": "zuìdà de shōuhuò",
            "vi": "điều thu được lớn nhất"
          },
          "context": "Chỉ rõ kết quả đáng quý nhất khi tổng kết.",
          "examples": [
            {
              "cn": "最大的收获是友谊。",
              "pinyin": "zuìdà de shōuhuò shì yǒuyì.",
              "vi": "Điều quý nhất thu được là tình bạn."
            },
            {
              "cn": "学会合作是我的收获。",
              "pinyin": "xuéhuì hézuò shì wǒ de shōuhuò.",
              "vi": "Điều tôi có được là học cách hợp tác."
            }
          ]
        }
      ],
      "pinyin": "shōuhuò",
      "pos": "Danh từ",
      "meaning": "điều thu nhận được",
      "core": "Kết quả có ích sau một hoạt động, kể cả kiến thức hay kinh nghiệm.",
      "compare": "结果 • jiéguǒ • kết quả, có thể tốt hoặc xấu",
      "errors": "Khi tổng kết bằng danh từ này, nhấn mạnh điều có ích thu được."
    },
    {
      "word": "首先",
      "uses": [
        {
          "phrase": {
            "cn": "首先要",
            "pinyin": "shǒuxiān yào",
            "vi": "trước hết cần"
          },
          "context": "Nhấn mạnh việc ưu tiên khi khuyên ai đó.",
          "examples": [
            {
              "cn": "首先要保证安全。",
              "pinyin": "shǒuxiān yào bǎozhèng ānquán.",
              "vi": "Trước hết phải bảo đảm an toàn."
            },
            {
              "cn": "我首先想感谢老师。",
              "pinyin": "wǒ shǒuxiān xiǎng gǎnxiè lǎoshī.",
              "vi": "Trước tiên tôi muốn cảm ơn thầy cô."
            }
          ]
        },
        {
          "phrase": {
            "cn": "首先…然后…",
            "pinyin": "shǒuxiān…ránhòu…",
            "vi": "đầu tiên…sau đó…"
          },
          "context": "Sắp xếp các bước khi chỉ dẫn.",
          "examples": [
            {
              "cn": "首先洗手，然后吃饭。",
              "pinyin": "shǒuxiān xǐ shǒu, ránhòu chī fàn.",
              "vi": "Đầu tiên rửa tay, sau đó ăn cơm."
            },
            {
              "cn": "首先填表，然后签名。",
              "pinyin": "shǒuxiān tián biǎo, ránhòu qiānmíng.",
              "vi": "Trước tiên điền đơn, sau đó ký tên."
            }
          ]
        }
      ],
      "pinyin": "shǒuxiān",
      "pos": "Phó từ, từ nối",
      "meaning": "trước tiên",
      "core": "Đưa một ý hay hành động lên trước những ý khác.",
      "compare": "首先…其次… • shǒuxiān…qícì… • thứ nhất…thứ hai…",
      "errors": "Liệt kê luận điểm dùng cặp này. Kể tuần tự hành động nên dùng từ nối chỉ bước tiếp theo."
    },
    {
      "word": "准确",
      "uses": [
        {
          "phrase": {
            "cn": "准确的时间",
            "pinyin": "zhǔnquè de shíjiān",
            "vi": "thời gian chính xác"
          },
          "context": "Bổ nghĩa cho thông tin cần biết rõ.",
          "examples": [
            {
              "cn": "请告诉我准确的时间。",
              "pinyin": "qǐng gàosu wǒ zhǔnquè de shíjiān.",
              "vi": "Xin cho tôi biết giờ chính xác."
            },
            {
              "cn": "我需要准确的地址。",
              "pinyin": "wǒ xūyào zhǔnquè de dìzhǐ.",
              "vi": "Tôi cần địa chỉ chính xác."
            }
          ]
        },
        {
          "phrase": {
            "cn": "说得准确",
            "pinyin": "shuō de zhǔnquè",
            "vi": "nói chính xác"
          },
          "context": "Nhận xét độ chuẩn của lời nói hoặc thao tác.",
          "examples": [
            {
              "cn": "她的发音很准确。",
              "pinyin": "tā de fāyīn hěn zhǔnquè.",
              "vi": "Phát âm của cô ấy rất chuẩn."
            },
            {
              "cn": "你翻译得很准确。",
              "pinyin": "nǐ fānyì de hěn zhǔnquè.",
              "vi": "Bạn dịch rất chính xác."
            }
          ]
        }
      ],
      "pinyin": "zhǔnquè",
      "pos": "Tính từ",
      "meaning": "chính xác",
      "core": "Đúng với thực tế hoặc chuẩn yêu cầu, ít sai lệch.",
      "compare": "正确 • zhèngquè • đúng về nội dung hoặc nguyên tắc",
      "errors": "Giờ đến và số đo cần độ chính xác, không chỉ đúng hay sai."
    },
    {
      "word": "明白",
      "uses": [
        {
          "phrase": {
            "cn": "明白意思",
            "pinyin": "míngbai yìsi",
            "vi": "hiểu ý"
          },
          "context": "Xác nhận đã hiểu một lời giải thích.",
          "examples": [
            {
              "cn": "我明白你的意思。",
              "pinyin": "wǒ míngbai nǐ de yìsi.",
              "vi": "Tôi hiểu ý bạn."
            },
            {
              "cn": "现在我明白了。",
              "pinyin": "xiànzài wǒ míngbai le.",
              "vi": "Bây giờ tôi hiểu rồi."
            }
          ]
        },
        {
          "phrase": {
            "cn": "听明白",
            "pinyin": "tīng míngbai",
            "vi": "nghe hiểu rõ"
          },
          "context": "Đặt sau động từ để nói việc hiểu là kết quả nghe hoặc đọc.",
          "examples": [
            {
              "cn": "你听明白了吗？",
              "pinyin": "nǐ tīng míngbai le ma?",
              "vi": "Bạn nghe hiểu chưa?"
            },
            {
              "cn": "我没看明白这段话。",
              "pinyin": "wǒ méi kàn míngbai zhè duàn huà.",
              "vi": "Tôi đọc đoạn này mà chưa hiểu."
            }
          ]
        }
      ],
      "pinyin": "míngbai",
      "pos": "Động từ",
      "meaning": "hiểu rõ",
      "core": "Nắm được ý nghĩa hay nguyên nhân của một việc.",
      "compare": "知道 • zhīdào • biết một thông tin",
      "errors": "Biết có một quy tắc chưa chắc đã hiểu lý do của nó."
    },
    {
      "word": "题",
      "uses": [
        {
          "phrase": {
            "cn": "一道题",
            "pinyin": "yí dào tí",
            "vi": "một câu hỏi"
          },
          "context": "Đếm từng câu riêng lẻ bằng lượng từ chuyên dùng.",
          "examples": [
            {
              "cn": "这道题很难。",
              "pinyin": "zhè dào tí hěn nán.",
              "vi": "Câu này rất khó."
            },
            {
              "cn": "还有两道题。",
              "pinyin": "háiyǒu liǎng dào tí.",
              "vi": "Còn hai câu nữa."
            }
          ]
        },
        {
          "phrase": {
            "cn": "做题",
            "pinyin": "zuò tí",
            "vi": "làm bài tập"
          },
          "context": "Nói về hoạt động luyện giải hoặc ra đề.",
          "examples": [
            {
              "cn": "我每晚做题。",
              "pinyin": "wǒ měiwǎn zuò tí.",
              "vi": "Tối nào tôi cũng làm bài tập."
            },
            {
              "cn": "老师出了三道题。",
              "pinyin": "lǎoshī chū le sān dào tí.",
              "vi": "Giáo viên ra ba câu hỏi."
            }
          ]
        }
      ],
      "pinyin": "tí",
      "pos": "Danh từ",
      "meaning": "đề, câu hỏi",
      "core": "Một nhiệm vụ cụ thể cần giải trong bài tập hoặc kỳ thi.",
      "compare": "问题 • wèntí • vấn đề hoặc điều muốn hỏi",
      "errors": "Câu trong đề thi đếm theo từng câu, không dùng lượng từ chung khi nói một câu toán."
    },
    {
      "word": "尤其",
      "uses": [
        {
          "phrase": {
            "cn": "尤其喜欢",
            "pinyin": "yóuqí xǐhuan",
            "vi": "đặc biệt thích"
          },
          "context": "Đứng trước động từ để nhấn mạnh mức độ.",
          "examples": [
            {
              "cn": "我爱水果，尤其喜欢梨。",
              "pinyin": "wǒ ài shuǐguǒ, yóuqí xǐhuan lí.",
              "vi": "Tôi thích trái cây, đặc biệt thích lê."
            },
            {
              "cn": "这里冬天尤其冷。",
              "pinyin": "zhèlǐ dōngtiān yóuqí lěng.",
              "vi": "Ở đây mùa đông đặc biệt lạnh."
            }
          ]
        },
        {
          "phrase": {
            "cn": "尤其是",
            "pinyin": "yóuqí shì",
            "vi": "nhất là"
          },
          "context": "Dẫn ra trường hợp nổi bật sau nhận xét chung.",
          "examples": [
            {
              "cn": "我爱运动，尤其是游泳。",
              "pinyin": "wǒ ài yùndòng, yóuqí shì yóuyǒng.",
              "vi": "Tôi thích thể thao, nhất là bơi."
            },
            {
              "cn": "大家都很忙，尤其是妈妈。",
              "pinyin": "dàjiā dōu hěn máng, yóuqí shì māma.",
              "vi": "Ai cũng bận, nhất là mẹ."
            }
          ]
        }
      ],
      "pinyin": "yóuqí",
      "pos": "Phó từ",
      "meaning": "đặc biệt là",
      "core": "Làm nổi bật một thành phần trong một nhóm.",
      "compare": "特别 • tèbié • đặc biệt, rất",
      "errors": "Khi nêu một danh từ tiêu biểu sau nhận xét chung, nhớ thêm hệ từ."
    },
    {
      "word": "填",
      "uses": [
        {
          "phrase": {
            "cn": "填表",
            "pinyin": "tián biǎo",
            "vi": "điền biểu mẫu"
          },
          "context": "Nói về việc ghi thông tin được yêu cầu.",
          "examples": [
            {
              "cn": "请在这里填姓名。",
              "pinyin": "qǐng zài zhèlǐ tián xìngmíng.",
              "vi": "Xin điền họ tên ở đây."
            },
            {
              "cn": "我正在填表。",
              "pinyin": "wǒ zhèngzài tián biǎo.",
              "vi": "Tôi đang điền đơn."
            }
          ]
        },
        {
          "phrase": {
            "cn": "填满",
            "pinyin": "tián mǎn",
            "vi": "lấp đầy"
          },
          "context": "Dùng khi một khoảng trống vật lý được lấp kín.",
          "examples": [
            {
              "cn": "他们用土填坑。",
              "pinyin": "tāmen yòng tǔ tián kēng.",
              "vi": "Họ dùng đất lấp hố."
            },
            {
              "cn": "请把盒子填满。",
              "pinyin": "qǐng bǎ hézi tián mǎn.",
              "vi": "Hãy lấp đầy hộp."
            }
          ]
        }
      ],
      "pinyin": "tián",
      "pos": "Động từ",
      "meaning": "điền, lấp",
      "core": "Đưa thông tin hoặc vật liệu vào chỗ còn trống.",
      "compare": "写 • xiě • viết",
      "errors": "Chỉ dùng động từ điền khi có ô, biểu mẫu hoặc chỗ trống cần hoàn thành."
    },
    {
      "word": "阅读",
      "uses": [
        {
          "phrase": {
            "cn": "阅读文章",
            "pinyin": "yuèdú wénzhāng",
            "vi": "đọc bài viết"
          },
          "context": "Yêu cầu đọc kỹ tài liệu cụ thể.",
          "examples": [
            {
              "cn": "请阅读这篇文章。",
              "pinyin": "qǐng yuèdú zhè piān wénzhāng.",
              "vi": "Hãy đọc bài viết này."
            },
            {
              "cn": "他每天阅读报纸。",
              "pinyin": "tā měitiān yuèdú bàozhǐ.",
              "vi": "Anh ấy đọc báo mỗi ngày."
            }
          ]
        },
        {
          "phrase": {
            "cn": "阅读能力",
            "pinyin": "yuèdú nénglì",
            "vi": "năng lực đọc"
          },
          "context": "Dùng trong đánh giá kỹ năng hoặc thói quen học.",
          "examples": [
            {
              "cn": "她的阅读能力很强。",
              "pinyin": "tā de yuèdú nénglì hěn qiáng.",
              "vi": "Kỹ năng đọc của cô ấy rất tốt."
            },
            {
              "cn": "我想提高阅读速度。",
              "pinyin": "wǒ xiǎng tígāo yuèdú sùdù.",
              "vi": "Tôi muốn tăng tốc độ đọc."
            }
          ]
        }
      ],
      "pinyin": "yuèdú",
      "pos": "Động từ",
      "meaning": "đọc",
      "core": "Đọc để tiếp nhận nội dung, thường gặp trong học tập và văn viết.",
      "compare": "看书 • kàn shū • đọc sách, khẩu ngữ",
      "errors": "Trong lời nói thường ngày có thể dùng cách nói ngắn hơn. Đọc hiểu không nhất thiết đọc thành tiếng."
    },
    {
      "word": "老（是）",
      "uses": [
        {
          "phrase": {
            "cn": "老下雨",
            "pinyin": "lǎo xiàyǔ",
            "vi": "cứ mưa mãi"
          },
          "context": "Dùng dạng ngắn trong lời nói thân mật.",
          "examples": [
            {
              "cn": "最近老下雨。",
              "pinyin": "zuìjìn lǎo xiàyǔ.",
              "vi": "Gần đây cứ mưa mãi."
            },
            {
              "cn": "你怎么老忘事？",
              "pinyin": "nǐ zěnme lǎo wàng shì?",
              "vi": "Sao bạn cứ quên việc thế?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "老是迟到",
            "pinyin": "lǎoshì chídào",
            "vi": "cứ đi muộn"
          },
          "context": "Dạng đầy đủ nhấn mạnh thói quen gây phiền.",
          "examples": [
            {
              "cn": "他老是迟到。",
              "pinyin": "tā lǎoshì chídào.",
              "vi": "Anh ấy cứ đi muộn."
            },
            {
              "cn": "电脑老是出问题。",
              "pinyin": "diànnǎo lǎoshì chū wèntí.",
              "vi": "Máy tính cứ trục trặc mãi."
            }
          ]
        }
      ],
      "pinyin": "lǎo (shì)",
      "pos": "Phó từ",
      "meaning": "cứ, luôn luôn",
      "core": "Nhấn mạnh sự lặp lại, thường kèm cảm giác sốt ruột.",
      "compare": "经常 • jīngcháng • thường xuyên, trung tính",
      "errors": "Tránh dùng dạng có sắc thái phàn nàn khi chỉ báo cáo tần suất trung tính."
    },
    {
      "word": "不少",
      "uses": [
        {
          "phrase": {
            "cn": "不少人",
            "pinyin": "bùshǎo rén",
            "vi": "khá nhiều người"
          },
          "context": "Đặt trước danh từ khi không nêu số cụ thể.",
          "examples": [
            {
              "cn": "不少人来了。",
              "pinyin": "bùshǎo rén lái le.",
              "vi": "Khá nhiều người đã đến."
            },
            {
              "cn": "他买了不少书。",
              "pinyin": "tā mǎi le bùshǎo shū.",
              "vi": "Anh ấy mua khá nhiều sách."
            }
          ]
        },
        {
          "phrase": {
            "cn": "多了不少",
            "pinyin": "duō le bùshǎo",
            "vi": "nhiều hơn đáng kể"
          },
          "context": "Đặt sau vị từ để nói mức thay đổi.",
          "examples": [
            {
              "cn": "你瘦了不少。",
              "pinyin": "nǐ shòu le bùshǎo.",
              "vi": "Bạn gầy đi khá nhiều."
            },
            {
              "cn": "今年游客多了不少。",
              "pinyin": "jīnnián yóukè duō le bùshǎo.",
              "vi": "Năm nay khách du lịch đông hơn hẳn."
            }
          ]
        }
      ],
      "pinyin": "bùshǎo",
      "pos": "Tính từ",
      "meaning": "khá nhiều",
      "core": "Nói số lượng đáng kể bằng cách phủ định sự ít ỏi.",
      "compare": "很多 • hěn duō • rất nhiều",
      "errors": "Cả cụm mang nghĩa số lượng đáng kể, tránh hiểu thành ít."
    },
    {
      "word": "同时",
      "uses": [
        {
          "phrase": {
            "cn": "同时开始",
            "pinyin": "tóngshí kāishǐ",
            "vi": "cùng bắt đầu"
          },
          "context": "Nhấn mạnh hai hành động trùng thời điểm.",
          "examples": [
            {
              "cn": "两场比赛同时开始。",
              "pinyin": "liǎng chǎng bǐsài tóngshí kāishǐ.",
              "vi": "Hai trận đấu bắt đầu cùng lúc."
            },
            {
              "cn": "我们同时到了。",
              "pinyin": "wǒmen tóngshí dào le.",
              "vi": "Chúng tôi đến cùng lúc."
            }
          ]
        },
        {
          "phrase": {
            "cn": "同时也",
            "pinyin": "tóngshí yě",
            "vi": "đồng thời cũng"
          },
          "context": "Bổ sung một vai trò hoặc khía cạnh khác.",
          "examples": [
            {
              "cn": "她是老师，同时也是作家。",
              "pinyin": "tā shì lǎoshī, tóngshí yě shì zuòjiā.",
              "vi": "Cô ấy là giáo viên, đồng thời là nhà văn."
            },
            {
              "cn": "他学中文，同时也学日语。",
              "pinyin": "tā xué Zhōngwén, tóngshí yě xué rìyǔ.",
              "vi": "Anh ấy học tiếng Trung đồng thời học cả tiếng Nhật."
            }
          ]
        }
      ],
      "pinyin": "tóngshí",
      "pos": "Phó từ",
      "meaning": "đồng thời",
      "core": "Hai việc cùng xảy ra hoặc hai mặt cùng tồn tại.",
      "compare": "一起 • yìqǐ • cùng nhau",
      "errors": "Trùng thời điểm không bắt buộc cùng tham gia một hoạt động."
    },
    {
      "word": "熟悉",
      "uses": [
        {
          "phrase": {
            "cn": "熟悉环境",
            "pinyin": "shúxī huánjìng",
            "vi": "làm quen môi trường"
          },
          "context": "Dùng khi mới đến nơi ở hoặc nơi làm việc.",
          "examples": [
            {
              "cn": "我得先熟悉环境。",
              "pinyin": "wǒ děi xiān shúxī huánjìng.",
              "vi": "Tôi phải làm quen môi trường trước."
            },
            {
              "cn": "她很熟悉这里的路。",
              "pinyin": "tā hěn shúxī zhèlǐ de lù.",
              "vi": "Cô ấy rất rành đường ở đây."
            }
          ]
        },
        {
          "phrase": {
            "cn": "对…熟悉",
            "pinyin": "duì…shúxī",
            "vi": "quen thuộc với…"
          },
          "context": "Đưa đối tượng lên trước để đánh giá mức độ am hiểu.",
          "examples": [
            {
              "cn": "我对这个软件很熟悉。",
              "pinyin": "wǒ duì zhè gè ruǎnjiàn hěn shúxī.",
              "vi": "Tôi rất quen phần mềm này."
            },
            {
              "cn": "你对这座城市熟悉吗？",
              "pinyin": "nǐ duì zhè zuò chéngshì shúxī ma?",
              "vi": "Bạn có rành thành phố này không?"
            }
          ]
        }
      ],
      "pinyin": "shúxī",
      "pos": "Động từ",
      "meaning": "quen thuộc, biết rõ",
      "core": "Hiểu rõ nhờ tiếp xúc hoặc thực hành nhiều lần.",
      "compare": "认识 • rènshi • biết, quen ai",
      "errors": "Mới gặp có thể đã biết tên nhưng chưa hiểu rõ tính cách."
    },
    {
      "word": "环境",
      "uses": [
        {
          "phrase": {
            "cn": "学习环境",
            "pinyin": "xuéxí huánjìng",
            "vi": "môi trường học tập"
          },
          "context": "Đánh giá không gian sinh hoạt, làm việc hoặc học tập.",
          "examples": [
            {
              "cn": "这里的学习环境很好。",
              "pinyin": "zhèlǐ de xuéxí huánjìng hěn hǎo.",
              "vi": "Môi trường học ở đây rất tốt."
            },
            {
              "cn": "我喜欢安静的工作环境。",
              "pinyin": "wǒ xǐhuan ānjìng de gōngzuò huánjìng.",
              "vi": "Tôi thích môi trường làm việc yên tĩnh."
            }
          ]
        },
        {
          "phrase": {
            "cn": "保护环境",
            "pinyin": "bǎohù huánjìng",
            "vi": "bảo vệ môi trường"
          },
          "context": "Nói về tác động của con người đến tự nhiên.",
          "examples": [
            {
              "cn": "我们要保护环境。",
              "pinyin": "wǒmen yào bǎohù huánjìng.",
              "vi": "Chúng ta cần bảo vệ môi trường."
            },
            {
              "cn": "垃圾会污染环境。",
              "pinyin": "lājī huì wūrǎn huánjìng.",
              "vi": "Rác có thể gây ô nhiễm môi trường."
            }
          ]
        }
      ],
      "pinyin": "huánjìng",
      "pos": "Danh từ",
      "meaning": "môi trường",
      "core": "Những điều kiện xung quanh ảnh hưởng tới con người và sinh vật.",
      "compare": "情况 • qíngkuàng • tình hình",
      "errors": "Phân biệt điều kiện xung quanh với diễn biến của sự việc."
    },
    {
      "word": "适应",
      "uses": [
        {
          "phrase": {
            "cn": "适应气候",
            "pinyin": "shìyìng qìhòu",
            "vi": "thích nghi khí hậu"
          },
          "context": "Nói về cơ thể khi chuyển vùng sinh sống.",
          "examples": [
            {
              "cn": "我还没适应这里的气候。",
              "pinyin": "wǒ hái méi shìyìng zhèlǐ de qìhòu.",
              "vi": "Tôi vẫn chưa quen khí hậu ở đây."
            },
            {
              "cn": "她很快就适应了高温。",
              "pinyin": "tā hěn kuài jiù shìyìng le gāowēn.",
              "vi": "Cô ấy thích nghi rất nhanh với nhiệt độ cao."
            }
          ]
        },
        {
          "phrase": {
            "cn": "适应生活",
            "pinyin": "shìyìng shēnghuó",
            "vi": "thích nghi cuộc sống"
          },
          "context": "Nói về thay đổi sinh hoạt, học tập hay công việc.",
          "examples": [
            {
              "cn": "你适应大学生活了吗？",
              "pinyin": "nǐ shìyìng dàxué shēnghuó le ma?",
              "vi": "Bạn đã quen cuộc sống đại học chưa?"
            },
            {
              "cn": "我正在适应新工作。",
              "pinyin": "wǒ zhèngzài shìyìng xīn gōngzuò.",
              "vi": "Tôi đang thích nghi với công việc mới."
            }
          ]
        }
      ],
      "pinyin": "shìyìng",
      "pos": "Động từ",
      "meaning": "thích nghi",
      "core": "Điều chỉnh bản thân để phù hợp hoàn cảnh mới.",
      "compare": "习惯 • xíguàn • quen, thói quen",
      "errors": "Khi nêu đối tượng thích nghi có thể đặt trực tiếp sau động từ, không tự thêm giới từ."
    },
    {
      "word": "想象",
      "uses": [
        {
          "phrase": {
            "cn": "想象一下",
            "pinyin": "xiǎngxiàng yíxià",
            "vi": "thử hình dung"
          },
          "context": "Mời người nghe hình dung một viễn cảnh.",
          "examples": [
            {
              "cn": "请想象一下未来的城市。",
              "pinyin": "qǐng xiǎngxiàng yíxià wèilái de chéngshì.",
              "vi": "Hãy thử hình dung thành phố tương lai."
            },
            {
              "cn": "你能想象没有电的生活吗？",
              "pinyin": "nǐ néng xiǎngxiàng méiyǒu diàn de shēnghuó ma?",
              "vi": "Bạn hình dung được cuộc sống không có điện không?"
            }
          ]
        },
        {
          "phrase": {
            "cn": "比想象中",
            "pinyin": "bǐ xiǎngxiàng zhōng",
            "vi": "so với hình dung ban đầu"
          },
          "context": "Đối chiếu thực tế với dự đoán trước đó.",
          "examples": [
            {
              "cn": "考试比想象中容易。",
              "pinyin": "kǎoshì bǐ xiǎngxiàng zhōng róngyì.",
              "vi": "Bài thi dễ hơn tôi hình dung."
            },
            {
              "cn": "山比我想象的高。",
              "pinyin": "shān bǐ wǒ xiǎngxiàng de gāo.",
              "vi": "Núi cao hơn tôi tưởng."
            }
          ]
        }
      ],
      "pinyin": "xiǎngxiàng",
      "pos": "Động từ",
      "meaning": "tưởng tượng",
      "core": "Tạo hình ảnh trong đầu về điều chưa trực tiếp trải nghiệm.",
      "compare": "想念 • xiǎngniàn • nhớ nhung",
      "errors": "Hình dung cảnh chưa có khác với nhớ một người vắng mặt."
    },
    {
      "word": "网",
      "uses": [
        {
          "phrase": {
            "cn": "渔网",
            "pinyin": "yúwǎng",
            "vi": "lưới đánh cá"
          },
          "context": "Nói về dụng cụ có mắt lưới để bắt cá.",
          "examples": [
            {
              "cn": "渔民在晒渔网。",
              "pinyin": "yúmín zài shài yúwǎng.",
              "vi": "Ngư dân đang phơi lưới."
            },
            {
              "cn": "鱼进网了。",
              "pinyin": "yú jìn wǎng le.",
              "vi": "Cá vào lưới rồi."
            }
          ]
        },
        {
          "phrase": {
            "cn": "上网",
            "pinyin": "shàngwǎng",
            "vi": "lên mạng"
          },
          "context": "Trong sinh hoạt số, chỉ kết nối Internet.",
          "examples": [
            {
              "cn": "我用手机上网。",
              "pinyin": "wǒ yòng shǒujī shàngwǎng.",
              "vi": "Tôi dùng điện thoại lên mạng."
            },
            {
              "cn": "这里没有网。",
              "pinyin": "zhèlǐ méiyǒu wǎng.",
              "vi": "Ở đây không có mạng."
            }
          ]
        }
      ],
      "pinyin": "wǎng",
      "pos": "Danh từ",
      "meaning": "lưới, mạng",
      "core": "Các mắt nối với nhau để bao giữ vật hoặc liên kết thông tin.",
      "compare": "网络 • wǎngluò • mạng lưới",
      "errors": "Khi nói lưới đánh cá, không dùng từ dành cho hệ thống kết nối."
    },
    {
      "word": "交通",
      "uses": [
        {
          "phrase": {
            "cn": "交通方便",
            "pinyin": "jiāotōng fāngbiàn",
            "vi": "giao thông thuận tiện"
          },
          "context": "Đánh giá vị trí khi tìm nhà hoặc đặt khách sạn.",
          "examples": [
            {
              "cn": "这里交通很方便。",
              "pinyin": "zhèlǐ jiāotōng hěn fāngbiàn.",
              "vi": "Đi lại ở đây rất thuận tiện."
            },
            {
              "cn": "山区交通不便。",
              "pinyin": "shānqū jiāotōng búbiàn.",
              "vi": "Giao thông miền núi bất tiện."
            }
          ]
        },
        {
          "phrase": {
            "cn": "交通规则",
            "pinyin": "jiāotōng guīzé",
            "vi": "luật giao thông"
          },
          "context": "Đặt trước danh từ để nói về trật tự và an toàn đường sá.",
          "examples": [
            {
              "cn": "请遵守交通规则。",
              "pinyin": "qǐng zūnshǒu jiāotōng guīzé.",
              "vi": "Hãy tuân thủ luật giao thông."
            },
            {
              "cn": "学校很重视交通安全。",
              "pinyin": "xuéxiào hěn zhòngshì jiāotōng ānquán.",
              "vi": "Trường rất coi trọng an toàn giao thông."
            }
          ]
        }
      ],
      "pinyin": "jiāotōng",
      "pos": "Danh từ",
      "meaning": "giao thông",
      "core": "Việc đi lại và mạng lưới vận chuyển.",
      "compare": "运输 • yùnshū • vận chuyển",
      "errors": "Nói vị trí dễ đi lại dùng tính từ thuận tiện, không gọi giao thông là một phương tiện."
    },
    {
      "word": "逛",
      "uses": [
        {
          "phrase": {
            "cn": "逛街",
            "pinyin": "guàngjiē",
            "vi": "dạo phố mua sắm"
          },
          "context": "Rủ nhau đi xem hàng ở phố hoặc cửa hiệu.",
          "examples": [
            {
              "cn": "周末我们去逛街吧。",
              "pinyin": "zhōumò wǒmen qù guàngjiē ba.",
              "vi": "Cuối tuần mình đi dạo phố nhé."
            },
            {
              "cn": "她爱逛商场。",
              "pinyin": "tā ài guàng shāngchǎng.",
              "vi": "Cô ấy thích dạo trung tâm thương mại."
            }
          ]
        },
        {
          "phrase": {
            "cn": "逛公园",
            "pinyin": "guàng gōngyuán",
            "vi": "dạo công viên"
          },
          "context": "Khám phá một địa điểm lúc rảnh.",
          "examples": [
            {
              "cn": "爷爷每天逛公园。",
              "pinyin": "yéye měitiān guàng gōngyuán.",
              "vi": "Ông dạo công viên mỗi ngày."
            },
            {
              "cn": "我想逛逛校园。",
              "pinyin": "wǒ xiǎng guàngguang xiàoyuán.",
              "vi": "Tôi muốn đi dạo quanh trường."
            }
          ]
        }
      ],
      "pinyin": "guàng",
      "pos": "Động từ",
      "meaning": "đi dạo, đi xem",
      "core": "Đi thong thả để xem hoặc vui chơi mà không nhất thiết mua gì.",
      "compare": "散步 • sàn bù • đi bộ thư giãn",
      "errors": "Có thể đặt tên nơi đi xem ngay sau động từ đang học. Đi bộ thư giãn thường nêu nơi trước động từ."
    },
    {
      "word": "例如",
      "uses": [
        {
          "phrase": {
            "cn": "例如…",
            "pinyin": "lìrú…",
            "vi": "chẳng hạn…"
          },
          "context": "Liệt kê vài thành viên tiêu biểu của một nhóm.",
          "examples": [
            {
              "cn": "我爱水果，例如苹果和梨。",
              "pinyin": "wǒ ài shuǐguǒ, lìrú píngguǒ hé lí.",
              "vi": "Tôi thích trái cây, chẳng hạn táo và lê."
            },
            {
              "cn": "这里有很多树，例如松树。",
              "pinyin": "zhèlǐ yǒu hěnduō shù, lìrú sōngshù.",
              "vi": "Ở đây có nhiều cây, ví dụ cây thông."
            }
          ]
        },
        {
          "phrase": {
            "cn": "例如，…",
            "pinyin": "lìrú, …",
            "vi": "ví dụ, …"
          },
          "context": "Đứng đầu câu đưa ra minh họa cụ thể cho nhận định trước.",
          "examples": [
            {
              "cn": "办法很多。例如，你可以坐车。",
              "pinyin": "bànfǎ hěn duō. lìrú, nǐ kěyǐ zuò chē.",
              "vi": "Có nhiều cách. Ví dụ, bạn có thể đi xe."
            },
            {
              "cn": "他很细心。例如，他总会检查门锁。",
              "pinyin": "tā hěn xìxīn. lìrú, tā zǒng huì jiǎnchá ménsuǒ.",
              "vi": "Anh ấy rất cẩn thận. Ví dụ, anh ấy luôn kiểm tra khóa cửa."
            }
          ]
        }
      ],
      "pinyin": "lìrú",
      "pos": "Động từ dẫn ví dụ",
      "meaning": "ví dụ như",
      "core": "Đưa ra trường hợp cụ thể để minh họa ý chung.",
      "compare": "比如 • bǐrú • ví dụ như, thường gặp trong hội thoại",
      "errors": "Dùng để dẫn ví dụ cụ thể sau nhận xét khái quát, không dùng thay cho từ chỉ nguyên nhân."
    },
    {
      "word": "砍价",
      "uses": [
        {
          "phrase": {
            "cn": "跟老板砍价",
            "pinyin": "gēn lǎobǎn kǎnjià",
            "vi": "mặc cả với chủ hàng"
          },
          "context": "Nêu đối tượng thương lượng tại chợ.",
          "examples": [
            {
              "cn": "妈妈正在跟老板砍价。",
              "pinyin": "māma zhèngzài gēn lǎobǎn kǎnjià.",
              "vi": "Mẹ đang mặc cả với chủ hàng."
            },
            {
              "cn": "我不敢跟她砍价。",
              "pinyin": "wǒ bù gǎn gēn tā kǎnjià.",
              "vi": "Tôi không dám mặc cả với cô ấy."
            }
          ]
        },
        {
          "phrase": {
            "cn": "可以砍价",
            "pinyin": "kěyǐ kǎnjià",
            "vi": "có thể trả giá"
          },
          "context": "Hỏi trước xem nơi bán có chấp nhận thương lượng không.",
          "examples": [
            {
              "cn": "这里可以砍价吗？",
              "pinyin": "zhèlǐ kěyǐ kǎnjià ma?",
              "vi": "Ở đây có được mặc cả không?"
            },
            {
              "cn": "超市一般不能砍价。",
              "pinyin": "chāoshì yìbān bùnéng kǎnjià.",
              "vi": "Siêu thị thường không cho mặc cả."
            }
          ]
        }
      ],
      "pinyin": "kǎn jià",
      "pos": "Động từ ly hợp",
      "meaning": "mặc cả",
      "core": "Thương lượng để người bán giảm giá.",
      "compare": "打折 • dǎ zhé • giảm giá",
      "errors": "Người mua mặc cả còn cửa hàng chủ động giảm giá. Không dùng lẫn hai hành động."
    },
    {
      "word": "国际",
      "uses": [
        {
          "phrase": {
            "cn": "国际关系",
            "pinyin": "guójì guānxì",
            "vi": "quan hệ quốc tế"
          },
          "context": "Bổ nghĩa cho ngành học hoặc vấn đề giữa các nước.",
          "examples": [
            {
              "cn": "她学国际关系。",
              "pinyin": "tā xué guójì guānxì.",
              "vi": "Cô ấy học quan hệ quốc tế."
            },
            {
              "cn": "大家在讨论国际问题。",
              "pinyin": "dàjiā zài tǎolùn guójì wèntí.",
              "vi": "Mọi người đang thảo luận vấn đề quốc tế."
            }
          ]
        },
        {
          "phrase": {
            "cn": "国际航班",
            "pinyin": "guójì hángbān",
            "vi": "chuyến bay quốc tế"
          },
          "context": "Phân biệt dịch vụ xuyên biên giới với dịch vụ nội địa.",
          "examples": [
            {
              "cn": "国际航班在哪里办手续？",
              "pinyin": "guójì hángbān zài nǎlǐ bàn shǒuxù?",
              "vi": "Làm thủ tục chuyến bay quốc tế ở đâu?"
            },
            {
              "cn": "我要打国际长途。",
              "pinyin": "wǒ yào dǎ guójì chángtú.",
              "vi": "Tôi muốn gọi điện thoại đường dài quốc tế."
            }
          ]
        }
      ],
      "pinyin": "guójì",
      "pos": "Tính từ",
      "meaning": "quốc tế",
      "core": "Liên quan đến nhiều quốc gia hoặc vượt biên giới một nước.",
      "compare": "国外 • guówài • nước ngoài",
      "errors": "Quốc tế liên quan nhiều nước, không nhất thiết ở ngoài nước mình."
    },
    {
      "word": "必要",
      "uses": [
        {
          "phrase": {
            "cn": "有必要",
            "pinyin": "yǒu bìyào",
            "vi": "có lý do cần làm"
          },
          "context": "Đánh giá có cần hành động hay không.",
          "examples": [
            {
              "cn": "有必要再查一次。",
              "pinyin": "yǒu bìyào zài chá yí cì.",
              "vi": "Cần kiểm tra lại lần nữa."
            },
            {
              "cn": "你没有必要道歉。",
              "pinyin": "nǐ méiyǒu bìyào dàoqiàn.",
              "vi": "Bạn không cần xin lỗi."
            }
          ]
        },
        {
          "phrase": {
            "cn": "必要的条件",
            "pinyin": "bìyào de tiáojiàn",
            "vi": "điều kiện cần thiết"
          },
          "context": "Bổ nghĩa cho điều kiện hoặc vật dụng không thể thiếu.",
          "examples": [
            {
              "cn": "请带上必要的证件。",
              "pinyin": "qǐng dài shàng bìyào de zhèngjiàn.",
              "vi": "Hãy mang theo giấy tờ cần thiết."
            },
            {
              "cn": "睡眠是健康的必要条件。",
              "pinyin": "shuìmián shì jiànkāng de bìyào tiáojiàn.",
              "vi": "Giấc ngủ là điều kiện cần thiết cho sức khỏe."
            }
          ]
        }
      ],
      "pinyin": "bìyào",
      "pos": "Tính từ",
      "meaning": "cần thiết",
      "core": "Điều cần có hoặc cần làm để đạt mục đích.",
      "compare": "必须 • bìxū • bắt buộc phải",
      "errors": "Để nói cần làm gì, dùng cấu trúc có động từ chỉ sự tồn tại trước tính từ đang học."
    },
    {
      "word": "交流",
      "uses": [
        {
          "phrase": {
            "cn": "跟…交流",
            "pinyin": "gēn…jiāoliú",
            "vi": "trao đổi với…"
          },
          "context": "Nhấn mạnh người cùng trò chuyện.",
          "examples": [
            {
              "cn": "我常跟同学交流。",
              "pinyin": "wǒ cháng gēn tóngxué jiāoliú.",
              "vi": "Tôi thường trao đổi với bạn học."
            },
            {
              "cn": "他喜欢跟客人交流。",
              "pinyin": "tā xǐhuan gēn kèrén jiāoliú.",
              "vi": "Anh ấy thích trò chuyện với khách."
            }
          ]
        },
        {
          "phrase": {
            "cn": "交流经验",
            "pinyin": "jiāoliú jīngyàn",
            "vi": "trao đổi kinh nghiệm"
          },
          "context": "Nêu nội dung được chia sẻ trong nhóm.",
          "examples": [
            {
              "cn": "老师们在交流教学经验。",
              "pinyin": "lǎoshīmen zài jiāoliú jiàoxué jīngyàn.",
              "vi": "Các giáo viên đang trao đổi kinh nghiệm giảng dạy."
            },
            {
              "cn": "我们交流了各自的想法。",
              "pinyin": "wǒmen jiāoliú le gèzì de xiǎngfǎ.",
              "vi": "Chúng tôi chia sẻ suy nghĩ của mỗi người."
            }
          ]
        }
      ],
      "pinyin": "jiāoliú",
      "pos": "Động từ",
      "meaning": "giao lưu, trao đổi",
      "core": "Thông tin hoặc kinh nghiệm được chia sẻ theo hai chiều.",
      "compare": "沟通 • gōutōng • trao đổi để hiểu nhau",
      "errors": "Nêu người tham gia bằng giới từ trước động từ. Sau động từ là nội dung trao đổi."
    },
    {
      "word": "……通",
      "uses": [
        {
          "phrase": {
            "cn": "中国通",
            "pinyin": "Zhōngguótōng",
            "vi": "người am hiểu Trung Quốc"
          },
          "context": "Khen người hiểu sâu văn hóa hoặc đời sống một nơi.",
          "examples": [
            {
              "cn": "他是个中国通。",
              "pinyin": "tā shì gè Zhōngguótōng.",
              "vi": "Anh ấy là người rất am hiểu Trung Quốc."
            },
            {
              "cn": "问她吧，她是北京通。",
              "pinyin": "wèn tā ba, tā shì Běijīngtōng.",
              "vi": "Hỏi cô ấy đi, cô ấy rất rành Bắc Kinh."
            }
          ]
        },
        {
          "phrase": {
            "cn": "电脑通",
            "pinyin": "diànnǎotōng",
            "vi": "người rành máy tính"
          },
          "context": "Trong khẩu ngữ, gọi thân mật người giỏi một lĩnh vực.",
          "examples": [
            {
              "cn": "我哥是个电脑通。",
              "pinyin": "wǒ gē shì gè diànnǎotōng.",
              "vi": "Anh tôi rất rành máy tính."
            },
            {
              "cn": "这位足球通知道每场比赛的结果。",
              "pinyin": "zhè wèi zúqiútōng zhīdao měi chǎng bǐsài de jiéguǒ.",
              "vi": "Người sành bóng đá này biết kết quả từng trận đấu."
            }
          ]
        }
      ],
      "pinyin": "…tōng",
      "pos": "Hậu tố",
      "meaning": "người am hiểu",
      "core": "Gắn sau tên nơi chốn hoặc lĩnh vực để gọi người rất am tường.",
      "compare": "专家 • zhuānjiā • chuyên gia",
      "errors": "Hậu tố đứng sau tên lĩnh vực, không dùng riêng để gọi chuyên gia. Đây là cách nói thân mật."
    }
  ]
];
