/* Sinh bởi tools/world/story.py, đừng sửa tay. */
window.STORY = {
 "an": {
  "start": "s1",
  "nodes": {
   "s1": {
    "bg": "hem",
    "who": "lin",
    "mood": "calm",
    "l": [
     "你好，你找誰？",
     "Nǐ hǎo, nǐ zhǎo shuí?",
     "Chào cháu, cháu tìm ai?"
    ],
    "g": "Cho cô biết bạn là ai và tới đây làm gì.",
    "o": [
     {
      "t": "ok",
      "l": [
       "阿姨您好，我是明安，今天要搬進來。",
       "Ā yí nín hǎo, wǒ shì Míng Ān, jīn tiān yào bān jìn lái.",
       "Cháu chào cô, cháu là Minh An, hôm nay cháu dọn vào."
      ],
      "rel": 2,
      "go": "s2",
      "nat": [
       "阿姨好，我是明安，今天搬進來。",
       "Ā yí hǎo, wǒ shì Míng Ān, jīn tiān bān jìn lái.",
       "阿姨好 gọn hơn 阿姨您好 mà vẫn lễ phép."
      ]
     },
     {
      "t": "off",
      "l": [
       "我是明安。房間在哪裡？",
       "Wǒ shì Míng Ān. Fáng jiān zài nǎ lǐ?",
       "Tôi là Minh An. Phòng ở đâu?"
      ],
      "rel": -1,
      "r": [
       "哎，先別急。你有什麼事？",
       "Āi, xiān bié jí. Nǐ yǒu shén me shì?",
       "Ấy, từ từ đã. Cháu có việc gì?"
      ],
      "why": "Đúng ngữ pháp nhưng cộc. Gặp người lớn lần đầu nên chào 您好 và nói lý do mình tới trước khi hỏi.",
      "mood": "worry"
     },
     {
      "t": "bad",
      "l": [
       "我要買你的房子。",
       "Wǒ yào mǎi nǐ de fáng zi.",
       "Tôi muốn mua nhà của cô."
      ],
      "rel": -1,
      "r": [
       "買？我的房子不賣喔！",
       "Mǎi? Wǒ de fáng zi bú mài o!",
       "Mua? Nhà cô không bán đâu nhé!"
      ],
      "why": "買 là mua. Thuê nhà là 租房子, dọn vào ở là 搬進來.",
      "mood": "worry"
     }
    ],
    "nar": "Tám giờ tối, trời mưa. Bạn là Minh An, vừa xuống máy bay, kéo vali tới phố Nguyệt Hà. Một cô mở cửa nhà trọ."
   },
   "s2": {
    "bg": "hem",
    "who": "lin",
    "mood": "happy",
    "l": [
     "喔，明安！我等你很久了。你吃飽了嗎？",
     "O, Míng Ān! Wǒ děng nǐ hěn jiǔ le. Nǐ chī bǎo le ma?",
     "Ồ, Minh An! Cô chờ cháu lâu rồi. Cháu ăn cơm chưa?"
    ],
    "g": "Đáp lại lời hỏi thăm của cô.",
    "o": [
     {
      "t": "ok",
      "l": [
       "還沒，我剛下飛機。",
       "Hái méi, wǒ gāng xià fēi jī.",
       "Dạ chưa, cháu vừa xuống máy bay."
      ],
      "rel": 1,
      "go": "s4",
      "r": [
       "那怎麼行！巷口的咖啡館有熱湯，等一下快去吃。",
       "Nà zěn me xíng! Xiàng kǒu de kā fēi guǎn yǒu rè tāng, děng yí xià kuài qù chī.",
       "Thế sao được! Quán cà phê đầu hẻm có súp nóng, lát nữa đi ăn ngay nhé."
      ],
      "set": "doi",
      "nat": [
       "還沒耶，剛下飛機。",
       "Hái méi ye, gāng xià fēi jī.",
       "Thêm 耶 ở cuối câu nghe mềm và gần gũi hơn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "吃飽了，謝謝阿姨關心。",
       "Chī bǎo le, xiè xie ā yí guān xīn.",
       "Cháu ăn rồi, cảm ơn cô quan tâm."
      ],
      "rel": 1,
      "go": "s4",
      "r": [
       "那就好。想喝熱的，巷口有一家咖啡館，老闆人很好。",
       "Nà jiù hǎo. Xiǎng hē rè de, xiàng kǒu yǒu yì jiā kā fēi guǎn, lǎo bǎn rén hěn hǎo.",
       "Vậy thì tốt. Muốn uống gì nóng thì đầu hẻm có quán cà phê, ông chủ tốt lắm."
      ]
     },
     {
      "t": "off",
      "l": [
       "你為什麼問我吃飯？",
       "Nǐ wèi shén me wèn wǒ chī fàn?",
       "Sao cô lại hỏi cháu chuyện ăn cơm?"
      ],
      "rel": -1,
      "r": [
       "沒有啦，阿姨只是關心你。",
       "Méi yǒu la, ā yí zhǐ shì guān xīn nǐ.",
       "Có gì đâu, cô chỉ quan tâm cháu thôi mà."
      ],
      "why": "你吃飽了嗎 là lời hỏi thăm thân mật của người Đài Loan, không phải tra hỏi. Chỉ cần đáp 吃飽了 hoặc 還沒.",
      "mood": "worry"
     }
    ]
   },
   "s4": {
    "bg": "hem",
    "who": "lin",
    "mood": "calm",
    "l": [
     "房租一個月八千五，水費包在裡面，電費另外算。",
     "Fáng zū yí ge yuè bā qiān wǔ, shuǐ fèi bāo zài lǐ miàn, diàn fèi lìng wài suàn.",
     "Tiền nhà một tháng 8.500, đã gồm tiền nước, tiền điện tính riêng."
    ],
    "g": "Bạn chưa rõ tiền điện. Hỏi lại cho chắc.",
    "o": [
     {
      "t": "ok",
      "l": [
       "請問電費怎麼算？",
       "Qǐng wèn diàn fèi zěn me suàn?",
       "Cho cháu hỏi tiền điện tính thế nào ạ?"
      ],
      "rel": 1,
      "go": "s5",
      "nat": [
       "那電費怎麼算？",
       "Nà diàn fèi zěn me suàn?",
       "Đang nói chuyện liền mạch thì mở đầu bằng 那 (vậy thì) là tự nhiên nhất."
      ]
     },
     {
      "t": "off",
      "l": [
       "電費是什麼？",
       "Diàn fèi shì shén me?",
       "Tiền điện là gì?"
      ],
      "rel": 0,
      "r": [
       "就是你開燈、吹冷氣要付的錢啊。",
       "Jiù shì nǐ kāi dēng, chuī lěng qì yào fù de qián a.",
       "Là tiền cháu trả khi bật đèn, bật máy lạnh đó."
      ],
      "why": "Câu này hỏi \"tiền điện là cái gì\". Muốn hỏi cách tính thì dùng 怎麼算.",
      "mood": "worry"
     },
     {
      "t": "bad",
      "l": [
       "所以電費也包在裡面，對嗎？",
       "Suǒ yǐ diàn fèi yě bāo zài lǐ miàn, duì ma?",
       "Vậy tiền điện cũng gồm trong đó rồi, đúng không ạ?"
      ],
      "rel": 0,
      "r": [
       "不是喔，包水不包電。",
       "Bú shì o, bāo shuǐ bù bāo diàn.",
       "Không đâu, gồm nước chứ không gồm điện."
      ],
      "why": "另外算 nghĩa là tính riêng. Cô nói tiền nước gồm trong tiền nhà (包在裡面), còn tiền điện thì không.",
      "mood": "worry"
     }
    ]
   },
   "s5": {
    "bg": "hem",
    "who": "lin",
    "mood": "calm",
    "l": [
     "看電表，一度五塊。還有，晚上十一點以後請小聲一點，樓下的爺爺很早睡。",
     "Kàn diàn biǎo, yí dù wǔ kuài. Hái yǒu, wǎn shàng shí yī diǎn yǐ hòu qǐng xiǎo shēng yì diǎn, lóu xià de yé ye hěn zǎo shuì.",
     "Xem đồng hồ điện, một số năm đồng. Còn nữa, sau 11 giờ đêm nhớ nhỏ tiếng, ông cụ ở tầng dưới ngủ sớm."
    ],
    "g": "Cho cô biết bạn đã hiểu.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，十一點以後我會安靜一點。",
       "Hǎo, shí yī diǎn yǐ hòu wǒ huì ān jìng yì diǎn.",
       "Dạ, sau 11 giờ cháu sẽ giữ yên lặng."
      ],
      "rel": 1,
      "go": "s6",
      "nat": [
       "好，我會小聲一點。",
       "Hǎo, wǒ huì xiǎo shēng yì diǎn.",
       "Lặp lại đúng chữ cô vừa dùng (小聲一點) là cách xác nhận gọn nhất."
      ]
     },
     {
      "t": "off",
      "l": [
       "我十一點睡覺。",
       "Wǒ shí yī diǎn shuì jué.",
       "Cháu ngủ lúc 11 giờ."
      ],
      "rel": 0,
      "r": [
       "你幾點睡都可以，小聲就好。",
       "Nǐ jǐ diǎn shuì dōu kě yǐ, xiǎo shēng jiù hǎo.",
       "Cháu ngủ mấy giờ cũng được, nhỏ tiếng là được."
      ],
      "why": "Cô không hỏi giờ ngủ của bạn. Cô nhờ bạn giữ yên lặng, nên đáp là mình sẽ làm theo."
     },
     {
      "t": "bad",
      "l": [
       "爺爺為什麼不晚一點睡？",
       "Yé ye wèi shén me bù wǎn yì diǎn shuì?",
       "Sao ông không ngủ muộn hơn?"
      ],
      "rel": -2,
      "r": [
       "明安，不可以這樣說喔。",
       "Míng Ān, bù kě yǐ zhè yàng shuō o.",
       "Minh An, không nên nói thế nhé."
      ],
      "why": "Câu này nghe như đòi người lớn tuổi phải đổi vì mình, khá vô lễ.",
      "mood": "worry"
     }
    ]
   },
   "s6": {
    "bg": "phong",
    "who": null,
    "mood": null,
    "l": [
     "星期五晚上，我在月河咖啡館等你。",
     "Xīng qí wǔ wǎn shàng, wǒ zài Yuè Hé kā fēi guǎn děng nǐ.",
     "Tối thứ Sáu, tôi chờ ở quán cà phê Nguyệt Hà."
    ],
    "g": "Hôm nay đúng là thứ Sáu. Bạn làm gì?",
    "o": [
     {
      "t": "ok",
      "l": [
       "去問阿姨：「這本筆記本是誰的？」",
       "Qù wèn ā yí: “Zhè běn bǐ jì běn shì shuí de?”",
       "Đi hỏi cô Lâm: \"Cuốn sổ này của ai ạ?\""
      ],
      "rel": 1,
      "go": "s7"
     },
     {
      "t": "ok",
      "l": [
       "帶著筆記本，先去咖啡館看看。",
       "Dài zhe bǐ jì běn, xiān qù kā fēi guǎn kàn kan.",
       "Mang cuốn sổ, sang quán cà phê xem trước đã."
      ],
      "rel": 1,
      "go": "s8"
     },
     {
      "t": "off",
      "l": [
       "把筆記本丟掉。",
       "Bǎ bǐ jì běn diū diào.",
       "Vứt cuốn sổ đi."
      ],
      "rel": 0,
      "r": [
       "……好像有人還在等。",
       "… hǎo xiàng yǒu rén hái zài děng.",
       "…Hình như vẫn còn người đang chờ."
      ],
      "why": "把 + đồ vật + 丟掉 là câu đúng. Nhưng bạn cầm sổ lên rồi lại đặt xuống: có người đang chờ ai đó trong dòng chữ này."
     }
    ],
    "nar": "Cô Lâm đưa bạn lên phòng 302 rồi xuống nhà. Trên bàn có một cuốn sổ cũ bìa nâu. Trang cuối viết:"
   },
   "s7": {
    "bg": "phong",
    "who": "lin",
    "mood": "worry",
    "l": [
     "啊，那是以前的房客留下來的。她姓何，五年前搬走了。",
     "A, nà shì yǐ qián de fáng kè liú xià lái de. Tā xìng Hé, wǔ nián qián bān zǒu le.",
     "À, của người thuê trước để lại đấy. Cô ấy họ Hà, dọn đi năm năm trước rồi."
    ],
    "g": "Hỏi thêm hoặc ngỏ ý giúp.",
    "o": [
     {
      "t": "ok",
      "l": [
       "她有沒有說要去哪裡？",
       "Tā yǒu méi yǒu shuō yào qù nǎ lǐ?",
       "Cô ấy có nói là đi đâu không ạ?"
      ],
      "rel": 1,
      "go": "s8",
      "r": [
       "她說想去南部，後來就沒有消息了。你去問問咖啡館的周老闆吧。",
       "Tā shuō xiǎng qù nán bù, hòu lái jiù méi yǒu xiāo xī le. Nǐ qù wèn wen kā fēi guǎn de Zhōu lǎo bǎn ba.",
       "Cô ấy nói muốn vào miền Nam, sau đó thì bặt tin. Cháu thử hỏi ông chủ Chu ở quán cà phê xem."
      ],
      "set": "ho",
      "nat": [
       "那她有說要去哪裡嗎？",
       "Nà tā yǒu shuō yào qù nǎ lǐ ma?",
       "Người Đài Loan hay dùng 有 + động từ để hỏi chuyện đã xảy ra, thay cho 有沒有."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我想把筆記本還給她，可以嗎？",
       "Wǒ xiǎng bǎ bǐ jì běn huán gěi tā, kě yǐ ma?",
       "Cháu muốn trả cuốn sổ cho cô ấy, được không ạ?"
      ],
      "rel": 2,
      "go": "s8",
      "r": [
       "你真熱心！去問問咖啡館的周老闆吧，他認識很多人。",
       "Nǐ zhēn rè xīn! Qù wèn wen kā fēi guǎn de Zhōu lǎo bǎn ba, tā rèn shì hěn duō rén.",
       "Cháu tốt bụng quá! Đi hỏi ông chủ Chu ở quán cà phê nhé, ông ấy quen nhiều người."
      ],
      "mood": "happy",
      "set": "ho"
     },
     {
      "t": "off",
      "l": [
       "她姓什麼？",
       "Tā xìng shén me?",
       "Cô ấy họ gì ạ?"
      ],
      "rel": 0,
      "r": [
       "我剛剛說了，她姓何啊。",
       "Wǒ gāng gāng shuō le, tā xìng Hé a.",
       "Cô vừa nói rồi mà, cô ấy họ Hà."
      ],
      "why": "Cô đã nói 她姓何. Nếu nghe không kịp, hãy nói 不好意思，可以再說一次嗎？"
     }
    ],
    "nar": "Cô Lâm nhìn cuốn sổ, giọng nhỏ lại."
   },
   "s8": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "歡迎光臨！哇，你全身都濕了！要不要先擦一擦？",
     "Huān yíng guāng lín! Wa, nǐ quán shēn dōu shī le! Yào bú yào xiān cā yì cā?",
     "Chào mừng quý khách! Ôi, bạn ướt hết rồi! Có muốn lau khô trước không?"
    ],
    "g": "Nhận lời giúp.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，謝謝。可以借我一條毛巾嗎？",
       "Hǎo, xiè xie. Kě yǐ jiè wǒ yì tiáo máo jīn ma?",
       "Vâng, cảm ơn. Cho mình mượn một cái khăn được không?"
      ],
      "rel": 2,
      "go": "s9",
      "nat": [
       "可以跟你借一條毛巾嗎？",
       "Kě yǐ gēn nǐ jiè yì tiáo máo jīn ma?",
       "Mượn đồ của ai: 跟 + người + 借 + đồ. Nghe tự nhiên hơn 借我."
      ]
     },
     {
      "t": "off",
      "l": [
       "不要，我要咖啡。",
       "Bú yào, wǒ yào kā fēi.",
       "Không, tôi muốn cà phê."
      ],
      "rel": -2,
      "go": "s9",
      "r": [
       "喔……好，我知道了。",
       "O… hǎo, wǒ zhī dào le.",
       "Ồ… vâng, mình biết rồi."
      ],
      "why": "Từ chối bằng 不要 nghe gắt. Khi người ta có ý tốt, nên nói 不用了，謝謝.",
      "mood": "worry"
     },
     {
      "t": "bad",
      "l": [
       "好，我想洗澡。",
       "Hǎo, wǒ xiǎng xǐ zǎo.",
       "Được, tôi muốn tắm."
      ],
      "rel": 0,
      "r": [
       "洗澡？我們這裡是咖啡館耶！",
       "Xǐ zǎo? Wǒ mén zhè lǐ shì kā fēi guǎn ye!",
       "Tắm á? Ở đây là quán cà phê mà!"
      ],
      "why": "擦 là lau, 洗澡 là tắm. Tiểu Tình chỉ hỏi bạn có muốn lau khô người không.",
      "mood": "worry"
     }
    ],
    "nar": "Bạn ôm cuốn sổ chạy qua cơn mưa tới quán cà phê đầu hẻm. Một bạn nhân viên tròn mắt nhìn bạn."
   },
   "s9": {
    "bg": "quan",
    "who": "qing",
    "mood": "happy",
    "l": [
     "今天很冷，我推薦熱薑茶。你想喝什麼？",
     "Jīn tiān hěn lěng, wǒ tuī jiàn rè jiāng chá. Nǐ xiǎng hē shén me?",
     "Hôm nay lạnh, mình gợi ý trà gừng nóng. Bạn muốn uống gì?"
    ],
    "g": "Gọi đồ uống.",
    "o": [
     {
      "t": "ok",
      "l": [
       "那我要一杯熱薑茶，謝謝。",
       "Nà wǒ yào yì bēi rè jiāng chá, xiè xie.",
       "Vậy cho mình một ly trà gừng nóng, cảm ơn."
      ],
      "rel": 1,
      "go": "s10",
      "nat": [
       "一杯熱薑茶，內用，謝謝。",
       "Yì bēi rè jiāng chá, nèi yòng, xiè xie.",
       "Gọi món ở quán có thể bỏ 我要, và báo luôn 內用 (uống tại quán) hay 外帶 (mang đi)."
      ]
     },
     {
      "t": "ok",
      "l": [
       "薑茶可以做無糖的嗎？",
       "Jiāng chá kě yǐ zuò wú táng de ma?",
       "Trà gừng làm không đường được không?"
      ],
      "rel": 1,
      "go": "s10",
      "r": [
       "可以啊！那我幫你做無糖的。",
       "Kě yǐ a! Nà wǒ bāng nǐ zuò wú táng de.",
       "Được chứ! Vậy mình làm không đường cho bạn."
      ]
     },
     {
      "t": "bad",
      "l": [
       "給我一個熱。",
       "Gěi wǒ yí ge rè.",
       "Cho tôi một cái nóng."
      ],
      "rel": 0,
      "r": [
       "一個熱……什麼？",
       "Yí ge rè… shén me?",
       "Một cái nóng… gì cơ?"
      ],
      "why": "熱 là tính từ, phải có tên món đi sau. Đồ uống đếm bằng 杯: 一杯熱薑茶.",
      "mood": "worry"
     }
    ],
    "alt": {
     "need": "doi",
     "l": [
      "林阿姨打電話來，說你還沒吃飯，我留了一碗熱湯給你。你想喝什麼？",
      "Lín ā yí dǎ diàn huà lái, shuō nǐ hái méi chī fàn, wǒ liú le yì wǎn rè tāng gěi nǐ. Nǐ xiǎng hē shén me?",
      "Cô Lâm vừa gọi, bảo bạn chưa ăn, nên mình để phần bạn một bát súp nóng rồi. Bạn muốn uống gì?"
     ]
    }
   },
   "s10": {
    "bg": "quan",
    "who": "zhou",
    "mood": "worry",
    "l": [
     "這本筆記本……你從哪裡拿到的？",
     "Zhè běn bǐ jì běn… nǐ cóng nǎ lǐ ná dào de?",
     "Cuốn sổ này… cháu lấy ở đâu ra?"
    ],
    "g": "Giải thích vì sao bạn có cuốn sổ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "在我房間的桌子上。我今天剛搬來。",
       "Zài wǒ fáng jiān de zhuō zi shàng. Wǒ jīn tiān gāng bān lái.",
       "Ở trên bàn trong phòng cháu. Hôm nay cháu mới dọn tới."
      ],
      "rel": 2,
      "go": "s11",
      "nat": [
       "在我房間桌上，我今天剛搬來。",
       "Zài wǒ fáng jiān zhuō shàng, wǒ jīn tiān gāng bān lái.",
       "Nói nhanh thường gọn 桌子上 thành 桌上."
      ]
     },
     {
      "t": "off",
      "l": [
       "這是我的筆記本。",
       "Zhè shì wǒ de bǐ jì běn.",
       "Đây là sổ của cháu."
      ],
      "rel": -2,
      "r": [
       "是嗎？可是上面寫的不是你的名字。",
       "Shì ma? Kě shì shàng miàn xiě de bú shì nǐ de míng zì.",
       "Vậy à? Nhưng tên ghi trên đó không phải tên cháu."
      ],
      "why": "Ông hỏi 從哪裡 (từ đâu). Nói dối ở đây làm ông mất lòng tin."
     },
     {
      "t": "bad",
      "l": [
       "我從越南來的。",
       "Wǒ cóng Yuè Nán lái de.",
       "Cháu từ Việt Nam tới."
      ],
      "rel": 0,
      "r": [
       "我不是問你，我是問這本筆記本。",
       "Wǒ bú shì wèn nǐ, wǒ shì wèn zhè běn bǐ jì běn.",
       "Chú không hỏi cháu, chú hỏi cuốn sổ này."
      ],
      "why": "從哪裡來 hỏi người, còn 從哪裡拿到 hỏi đồ vật lấy ở đâu."
     }
    ],
    "nar": "Ông chủ mang trà ra, thấy cuốn sổ trên bàn thì khựng lại."
   },
   "s11": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "這是小蓮的字。每個星期五，都有一位老先生坐在窗邊等她。",
     "Zhè shì Xiǎo Lián de zì. Měi ge xīng qí wǔ, dōu yǒu yí wèi lǎo xiān shēng zuò zài chuāng biān děng tā.",
     "Đây là chữ của Tiểu Liên. Thứ Sáu nào cũng có một ông cụ ngồi bên cửa sổ chờ cô ấy."
    ],
    "g": "Hỏi tiếp để hiểu câu chuyện.",
    "o": [
     {
      "t": "ok",
      "l": [
       "她是不是姓何？房東說她五年前搬走了。",
       "Tā shì bú shì xìng Hé? Fáng dōng shuō tā wǔ nián qián bān zǒu le.",
       "Có phải cô ấy họ Hà không ạ? Chủ nhà nói cô ấy dọn đi năm năm trước."
      ],
      "rel": 3,
      "go": "s12",
      "r": [
       "對！你怎麼知道？……那位老先生也姓何。",
       "Duì! Nǐ zěn me zhī dào?… nà wèi lǎo xiān shēng yě xìng Hé.",
       "Đúng! Sao cháu biết?… Ông cụ ấy cũng họ Hà."
      ],
      "set": "manh",
      "need": "ho",
      "by": "Nhờ bạn đã hỏi cô Lâm"
     },
     {
      "t": "ok",
      "l": [
       "那位老先生今天也來了嗎？",
       "Nà wèi lǎo xiān shēng jīn tiān yě lái le ma?",
       "Hôm nay ông cụ ấy có tới không ạ?"
      ],
      "rel": 1,
      "go": "s12",
      "nat": [
       "那他今天有來嗎？",
       "Nà tā jīn tiān yǒu lái ma?",
       "有 + động từ (有來嗎) là cách hỏi rất Đài Loan."
      ]
     },
     {
      "t": "off",
      "l": [
       "老先生很老嗎？",
       "Lǎo xiān shēng hěn lǎo ma?",
       "Ông cụ có già lắm không ạ?"
      ],
      "rel": -1,
      "r": [
       "……他在等人，這才是重點。",
       "… tā zài děng rén, zhè cái shì zhòng diǎn.",
       "…Ông ấy đang chờ người, đó mới là điều quan trọng."
      ],
      "why": "老先生 đã có nghĩa là ông cụ. Câu hỏi này lạc khỏi chuyện chính: ai chờ ai, chờ vì sao.",
      "mood": "worry"
     }
    ]
   },
   "s12": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "年輕人，你剛剛說……小蓮？",
     "Nián qīng rén, nǐ gāng gāng shuō… Xiǎo Lián?",
     "Bạn trẻ, cháu vừa nói… Tiểu Liên?"
    ],
    "g": "Quyết định của bạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "爺爺，這本筆記本可能是小蓮留給您的。",
       "Yé ye, zhè běn bǐ jì běn kě néng shì Xiǎo Lián liú gěi nín de.",
       "Ông ơi, cuốn sổ này có lẽ là Tiểu Liên để lại cho ông."
      ],
      "rel": 3,
      "go": "eA",
      "nat": [
       "爺爺，這本好像是小蓮要給您的。",
       "Yé ye, zhè běn hǎo xiàng shì Xiǎo Lián yào gěi nín de.",
       "好像 (hình như) nhẹ hơn 可能 khi bạn chưa chắc."
      ]
     },
     {
      "t": "ok",
      "l": [
       "不好意思，我還不確定，我想先問清楚。",
       "Bù hǎo yì si, wǒ hái bú què dìng, wǒ xiǎng xiān wèn qīng chu.",
       "Xin lỗi ông, cháu chưa chắc, cháu muốn hỏi cho rõ trước đã."
      ],
      "rel": 1,
      "go": "eB"
     },
     {
      "t": "off",
      "l": [
       "你認錯人了。",
       "Nǐ rèn cuò rén le.",
       "Ông nhận nhầm người rồi."
      ],
      "rel": -1,
      "r": [
       "是嗎？可是我聽得很清楚。",
       "Shì ma? Kě shì wǒ tīng de hěn qīng chu.",
       "Vậy à? Nhưng ông nghe rất rõ mà."
      ],
      "why": "認錯人 là nhận nhầm người. Ông không nhầm bạn với ai, ông nghe thấy một cái tên. Với người lớn tuổi nên dùng 您."
     }
    ],
    "nar": "Bên cửa sổ, một ông cụ đội mũ ngẩng lên. Trên bàn ông có hai chiếc tách, một tách trống."
   },
   "eA": {
    "bg": "quan",
    "who": "he",
    "mood": "happy",
    "l": [
     "五年了……謝謝你，孩子。下星期五，你願意再來嗎？",
     "Wǔ nián le… xiè xie nǐ, hái zi. Xià xīng qí wǔ, nǐ yuàn yì zài lái ma?",
     "Năm năm rồi… Cảm ơn cháu. Thứ Sáu tuần sau, cháu lại tới nhé?"
    ],
    "end": [
     "Cuốn sổ về với ông Hà",
     "Ông lật tới trang cuối rồi im lặng rất lâu. Tiểu Liên cũng từng ngồi đây chờ ông, vào một tối thứ Sáu khác."
    ]
   },
   "eB": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "沒關係，慢慢來。我每個星期五都在這裡。",
     "Méi guān xi, màn màn lái. Wǒ měi ge xīng qí wǔ dōu zài zhè lǐ.",
     "Không sao, cứ từ từ. Thứ Sáu nào ông cũng ở đây."
    ],
    "end": [
     "Bạn giữ cuốn sổ thêm một tuần",
     "Về phòng, bạn mở sổ ra lần nữa. Kẹp giữa hai trang là một vé tàu đi Đài Nam, chưa bấm lỗ."
    ]
   }
  },
  "voc": [
   [
    "搬",
    "bān",
    "chuyển, dọn (nhà)",
    "A2"
   ],
   [
    "房租",
    "fáng zū",
    "tiền thuê nhà",
    "A2"
   ],
   [
    "另外",
    "lìng wài",
    "riêng, ngoài ra",
    "B1"
   ],
   [
    "安靜",
    "ān jìng",
    "yên lặng",
    "B2"
   ],
   [
    "毛巾",
    "máo jīn",
    "khăn",
    "B1"
   ],
   [
    "推薦",
    "tuī jiàn",
    "gợi ý, giới thiệu",
    "B2"
   ]
  ]
 },
 "hai": {
  "start": "w1",
  "nodes": {
   "w1": {
    "bg": "quan",
    "who": "zhou",
    "mood": "worry",
    "l": [
     "你遲到了五分鐘。",
     "Nǐ chí dào le wǔ fēn zhōng.",
     "Cháu tới muộn năm phút."
    ],
    "g": "Xin lỗi ông chủ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "不好意思，路上塞車。我下次會早一點出門。",
       "Bù hǎo yì si, lù shàng sāi chē. Wǒ xià cì huì zǎo yì diǎn chū mén.",
       "Xin lỗi chú, đường kẹt xe. Lần sau cháu sẽ ra khỏi nhà sớm hơn."
      ],
      "rel": 2,
      "go": "w2",
      "nat": [
       "不好意思，路上塞車，我下次早點出門。",
       "Bù hǎo yì si, lù shàng sāi chē, wǒ xià cì zǎo diǎn chū mén.",
       "Lỗi nhỏ thì người Đài Loan dùng 不好意思 nhiều hơn 對不起."
      ]
     },
     {
      "t": "off",
      "l": [
       "才五分鐘而已。",
       "Cái wǔ fēn zhōng ér yǐ.",
       "Có năm phút thôi mà."
      ],
      "rel": -2,
      "r": [
       "五分鐘也是遲到。",
       "Wǔ fēn zhōng yě shì chí dào.",
       "Năm phút cũng là muộn."
      ],
      "why": "才……而已 (chỉ… thôi) làm lỗi nghe nhỏ đi, giống như bạn không thấy mình sai."
     },
     {
      "t": "bad",
      "l": [
       "沒關係。",
       "Méi guān xi.",
       "Không sao đâu."
      ],
      "rel": -1,
      "r": [
       "……「沒關係」應該是我說的吧？",
       "… “méi guān xi” yīng gāi shì wǒ shuō de ba?",
       "…\"Không sao\" phải là chú nói chứ?"
      ],
      "why": "沒關係 là lời của người tha lỗi. Người có lỗi nói 不好意思 hoặc 對不起."
     }
    ],
    "nar": "Sáu giờ tối, trời bắt đầu mưa. Bạn là 阿海, hôm nay đi làm buổi đầu ở quán cà phê Nguyệt Hà. Ông chủ khoanh tay nhìn bạn."
   },
   "w2": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "好。客人進來的時候，第一句要說什麼？",
     "Hǎo. Kè rén jìn lái de shí hòu, dì yī jù yào shuō shén me?",
     "Được. Khi khách bước vào, câu đầu tiên phải nói gì?"
    ],
    "g": "Trả lời ông chủ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "歡迎光臨！",
       "Huān yíng guāng lín!",
       "Chào mừng quý khách!"
      ],
      "rel": 1,
      "go": "w3",
      "nat": [
       "歡迎光臨，內用還是外帶？",
       "Huān yíng guāng lín, nèi yòng hái shì wài dài?",
       "Ở quán thật, câu chào thường nối luôn với câu hỏi uống tại quán hay mang đi."
      ]
     },
     {
      "t": "off",
      "l": [
       "你好，你是誰？",
       "Nǐ hǎo, nǐ shì shuí?",
       "Xin chào, bạn là ai?"
      ],
      "rel": 0,
      "r": [
       "你是店員，不是警察。",
       "Nǐ shì diàn yuán, bú shì jǐng chá.",
       "Cháu là nhân viên quán, không phải cảnh sát."
      ],
      "why": "你是誰 nghe như tra hỏi. Nhân viên chào khách bằng 歡迎光臨.",
      "mood": "worry"
     },
     {
      "t": "bad",
      "l": [
       "謝謝，慢走！",
       "Xiè xie, màn zǒu!",
       "Cảm ơn, quý khách đi thong thả!"
      ],
      "rel": 0,
      "r": [
       "客人才剛進來，你就要他走？",
       "Kè rén cái gāng jìn lái, nǐ jiù yào tā zǒu?",
       "Khách vừa vào mà cháu đã đuổi à?"
      ],
      "why": "慢走 là lời tiễn khách khi họ ra về.",
      "mood": "worry"
     }
    ]
   },
   "w3": {
    "bg": "quan",
    "who": "qing",
    "mood": "happy",
    "l": [
     "嗨，我是小晴！杯子在上面那一層，牛奶在冰箱裡。先幫我拿兩個杯子，好嗎？",
     "Hāi, wǒ shì Xiǎo Qíng! Bēi zi zài shàng miàn nà yì céng, niú nǎi zài bīng xiāng lǐ. Xiān bāng wǒ ná liǎng ge bēi zi, hǎo ma?",
     "Chào, mình là Tiểu Tình! Tách ở ngăn trên, sữa ở trong tủ lạnh. Lấy giúp mình hai cái tách trước nhé?"
    ],
    "g": "Nhận việc. Nghe chưa kịp thì hỏi lại.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，在上面那一層，對嗎？",
       "Hǎo, zài shàng miàn nà yì céng, duì ma?",
       "Được, ở ngăn trên đúng không?"
      ],
      "rel": 1,
      "go": "w4",
      "r": [
       "對！你學得很快。",
       "Duì! Nǐ xué de hěn kuài.",
       "Đúng rồi! Bạn học nhanh ghê."
      ],
      "nat": [
       "好喔，上面那層對不對？",
       "Hǎo o, shàng miàn nà céng duì bú duì?",
       "好喔 thân thiện hơn 好, hay dùng với đồng nghiệp ngang tuổi."
      ]
     },
     {
      "t": "ok",
      "l": [
       "不好意思，可以再說一次嗎？",
       "Bù hǎo yì si, kě yǐ zài shuō yí cì ma?",
       "Xin lỗi, nói lại một lần được không?"
      ],
      "rel": 1,
      "go": "w4",
      "r": [
       "沒問題。兩個杯子，在上面。",
       "Méi wèn tí. Liǎng ge bēi zi, zài shàng miàn.",
       "Không vấn đề gì. Hai cái tách, ở phía trên."
      ]
     },
     {
      "t": "off",
      "l": [
       "好，我去拿牛奶。",
       "Hǎo, wǒ qù ná niú nǎi.",
       "Được, để mình đi lấy sữa."
      ],
      "rel": 0,
      "r": [
       "不是牛奶，是杯子喔。",
       "Bú shì niú nǎi, shì bēi zi o.",
       "Không phải sữa, là tách nha."
      ],
      "why": "Cô ấy nhắc tới sữa, nhưng việc nhờ nằm sau chữ 幫我: 幫我拿兩個杯子.",
      "mood": "worry"
     }
    ]
   },
   "w4": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "老樣子，麻煩你了。",
     "Lǎo yàng zi, má fan nǐ le.",
     "Như mọi khi nhé, phiền cháu."
    ],
    "g": "Ông là khách quen, còn bạn là người mới. Xử lý thế nào?",
    "o": [
     {
      "t": "ok",
      "l": [
       "不好意思，我是新來的。請問您平常喝什麼？",
       "Bù hǎo yì si, wǒ shì xīn lái de. Qǐng wèn nín píng cháng hē shén me?",
       "Xin lỗi ông, cháu mới vào làm. Bình thường ông uống gì ạ?"
      ],
      "rel": 2,
      "go": "w5",
      "nat": [
       "不好意思，我新來的，您平常都喝什麼？",
       "Bù hǎo yì si, wǒ xīn lái de, nín píng cháng dōu hē shén me?",
       "平常都 + động từ để hỏi thói quen."
      ]
     },
     {
      "t": "ok",
      "l": [
       "好的，請稍等。",
       "Hǎo de, qǐng shāo děng.",
       "Vâng, ông chờ một chút ạ."
      ],
      "rel": 1,
      "go": "w5b"
     },
     {
      "t": "bad",
      "l": [
       "我們沒有賣「老樣子」。",
       "Wǒ mén méi yǒu mài “lǎo yàng zi”.",
       "Quán cháu không bán món \"như mọi khi\"."
      ],
      "rel": 0,
      "r": [
       "哈哈，老樣子就是「跟平常一樣」的意思。",
       "Hā hā, lǎo yàng zi jiù shì “gēn píng cháng yí yàng” de yì si.",
       "Ha ha, \"lão dạng tử\" nghĩa là \"giống mọi khi\" đó."
      ],
      "why": "老樣子 không phải tên món. Khách quen nói vậy để gọi đúng món vẫn uống.",
      "mood": "happy"
     }
    ],
    "nar": "Cửa mở. Một ông cụ đội mũ bước vào, ngồi xuống chiếc bàn cạnh cửa sổ."
   },
   "w5": {
    "bg": "quan",
    "who": "he",
    "mood": "happy",
    "l": [
     "一杯熱美式，再給我一個空杯子。",
     "Yì bēi rè měi shì, zài gěi wǒ yí ge kōng bēi zi.",
     "Một ly Americano nóng, và cho ông thêm một cái tách không."
    ],
    "g": "Xác nhận món.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，一杯熱美式、一個空杯子，馬上來。",
       "Hǎo, yì bēi rè měi shì, yí ge kōng bēi zi, mǎ shàng lái.",
       "Vâng, một Americano nóng, một tách không, có ngay ạ."
      ],
      "rel": 1,
      "go": "w6",
      "nat": [
       "好，一杯熱美，馬上來。",
       "Hǎo, yì bēi rè měi, mǎ shàng lái.",
       "熱美 là cách gọi tắt của 熱美式, nghe hằng ngày ở quán cà phê Đài Loan."
      ]
     },
     {
      "t": "ok",
      "l": [
       "好的。請問空杯子是給誰的？",
       "Hǎo de. Qǐng wèn kōng bēi zi shì gěi shuí de?",
       "Vâng ạ. Cho cháu hỏi tách không dành cho ai ạ?"
      ],
      "rel": 1,
      "go": "w6",
      "r": [
       "給我在等的人。等了五年了。",
       "Gěi wǒ zài děng de rén. Děng le wǔ nián le.",
       "Cho người ông đang chờ. Chờ năm năm rồi."
      ],
      "mood": "calm",
      "set": "cho"
     },
     {
      "t": "bad",
      "l": [
       "好，兩杯熱美式。",
       "Hǎo, liǎng bēi rè měi shì.",
       "Vâng, hai ly Americano nóng."
      ],
      "rel": 0,
      "r": [
       "不是兩杯，是一杯，還有一個空的杯子。",
       "Bú shì liǎng bēi, shì yì bēi, hái yǒu yí ge kōng de bēi zi.",
       "Không phải hai ly, một ly thôi, và một cái tách không."
      ],
      "why": "空杯子 là tách không có gì bên trong. 一杯 đếm lượng nước uống, 一個杯子 đếm cái tách."
     }
    ]
   },
   "w5b": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "何爺爺的老樣子是一杯熱美式，再放一個空杯子。",
     "Hé yé ye de lǎo yàng zi shì yì bēi rè měi shì, zài fàng yí ge kōng bēi zi.",
     "\"Như mọi khi\" của ông Hà là một ly Americano nóng, đặt thêm một cái tách không."
    ],
    "g": "Bạn hỏi nhỏ Tiểu Tình. Đáp lại cô ấy.",
    "o": [
     {
      "t": "ok",
      "l": [
       "空杯子是給誰的？",
       "Kōng bēi zi shì gěi shuí de?",
       "Tách không để cho ai vậy?"
      ],
      "rel": 1,
      "go": "w6",
      "r": [
       "給他在等的人。他每個星期五都來，等了五年了。",
       "Gěi tā zài děng de rén. Tā měi ge xīng qí wǔ dōu lái, děng le wǔ nián le.",
       "Cho người ông ấy đang chờ. Thứ Sáu nào ông cũng tới, chờ năm năm rồi."
      ],
      "set": "cho"
     },
     {
      "t": "ok",
      "l": [
       "好，我馬上送過去。",
       "Hǎo, wǒ mǎ shàng sòng guò qù.",
       "Được, mình mang ra ngay."
      ],
      "rel": 1,
      "go": "w6",
      "nat": [
       "好，我拿過去。",
       "Hǎo, wǒ ná guò qù.",
       "Với đồng nghiệp, 拿過去 tự nhiên hơn 送過去."
      ]
     },
     {
      "t": "bad",
      "l": [
       "熱美式是冰的嗎？",
       "Rè měi shì shì bīng de ma?",
       "Americano nóng là đồ lạnh à?"
      ],
      "rel": 0,
      "r": [
       "「熱」美式當然是熱的啊！",
       "“rè” měi shì dāng rán shì rè de a!",
       "Americano \"nóng\" thì đương nhiên là nóng rồi!"
      ],
      "why": "熱 đứng trước tên món là bản nóng, 冰 là bản lạnh: 冰美式.",
      "mood": "happy"
     }
    ]
   },
   "w6": {
    "bg": "quan",
    "who": "an",
    "mood": "worry",
    "l": [
     "不好意思，我可以進來躲雨嗎？",
     "Bù hǎo yì si, wǒ kě yǐ jìn lái duǒ yǔ ma?",
     "Xin lỗi, mình vào trú mưa được không?"
    ],
    "g": "Đón vị khách ướt sũng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "當然可以！你先坐，我去拿毛巾。",
       "Dāng rán kě yǐ! Nǐ xiān zuò, wǒ qù ná máo jīn.",
       "Tất nhiên rồi! Bạn ngồi đi, mình đi lấy khăn."
      ],
      "rel": 2,
      "go": "w7",
      "nat": [
       "可以啊，你先坐，我拿毛巾給你。",
       "Kě yǐ a, nǐ xiān zuò, wǒ ná máo jīn gěi nǐ.",
       "可以啊 nghe nhẹ và niềm nở."
      ]
     },
     {
      "t": "off",
      "l": [
       "可以，但是你要先點東西。",
       "Kě yǐ, dàn shì nǐ yào xiān diǎn dōng xi.",
       "Được, nhưng bạn phải gọi món trước."
      ],
      "rel": -1,
      "go": "w7",
      "r": [
       "喔……好，那我點一杯熱薑茶。",
       "O… hǎo, nà wǒ diǎn yì bēi rè jiāng chá.",
       "Ồ… vâng, vậy cho mình một trà gừng nóng."
      ],
      "why": "Không sai, nhưng lạnh lùng với người đang ướt mưa. Mềm hơn: 可以啊，想喝點什麼嗎？"
     },
     {
      "t": "bad",
      "l": [
       "你不可以下雨。",
       "Nǐ bù kě yǐ xià yǔ.",
       "Bạn không được mưa."
      ],
      "rel": 0,
      "r": [
       "下雨的不是我，是天空啊。",
       "Xià yǔ de bú shì wǒ, shì tiān kōng a.",
       "Trời mưa chứ có phải mình mưa đâu."
      ],
      "why": "下雨 là trời mưa, người không làm chủ ngữ được. Trú mưa là 躲雨."
     }
    ],
    "nar": "Tám giờ rưỡi, mưa to hơn. Một bạn áo vàng chạy vào, ôm trong ngực một cuốn sổ cũ."
   },
   "w7": {
    "bg": "quan",
    "who": "an",
    "mood": "calm",
    "l": [
     "謝謝，我叫明安。我在房間裡找到這本筆記本，你認識「小蓮」嗎？",
     "Xiè xie, wǒ jiào Míng Ān. Wǒ zài fáng jiān lǐ zhǎo dào zhè běn bǐ jì běn, nǐ rèn shì “Xiǎo Lián” ma?",
     "Cảm ơn, mình tên Minh An. Mình tìm thấy cuốn sổ này trong phòng, bạn có quen \"Tiểu Liên\" không?"
    ],
    "g": "Giúp Minh An.",
    "o": [
     {
      "t": "ok",
      "l": [
       "不認識，可是那位爺爺每個星期五都在等一個人。",
       "Bú rèn shì, kě shì nà wèi yé ye měi ge xīng qí wǔ dōu zài děng yí ge rén.",
       "Không quen, nhưng ông cụ kia thứ Sáu nào cũng chờ một người."
      ],
      "rel": 3,
      "go": "w8",
      "r": [
       "真的嗎？說不定就是她！",
       "Zhēn de ma? Shuō bú dìng jiù shì tā!",
       "Thật à? Biết đâu chính là cô ấy!"
      ],
      "mood": "happy",
      "set": "manh",
      "need": "cho",
      "by": "Nhờ bạn đã hỏi về chiếc tách không"
     },
     {
      "t": "ok",
      "l": [
       "我不認識，不過老闆可能知道，我幫你問。",
       "Wǒ bú rèn shì, bú guò lǎo bǎn kě néng zhī dào, wǒ bāng nǐ wèn.",
       "Mình không quen, nhưng ông chủ có thể biết, để mình hỏi giúp."
      ],
      "rel": 1,
      "go": "w8",
      "nat": [
       "我不認識耶，我幫你問一下老闆。",
       "Wǒ bú rèn shì ye, wǒ bāng nǐ wèn yí xià lǎo bǎn.",
       "一下 làm lời đề nghị nhẹ nhàng hơn."
      ]
     },
     {
      "t": "off",
      "l": [
       "你好，我很好。",
       "Nǐ hǎo, wǒ hěn hǎo.",
       "Chào bạn, mình khỏe."
      ],
      "rel": 0,
      "r": [
       "嗯？我是問你認不認識小蓮。",
       "Ēn? Wǒ shì wèn nǐ rèn bú rèn shì Xiǎo Lián.",
       "Hả? Mình hỏi bạn có quen Tiểu Liên không mà."
      ],
      "why": "Câu hỏi 你認識……嗎 thì đáp 認識 hoặc 不認識.",
      "mood": "worry"
     }
    ]
   },
   "w8": {
    "bg": "quan",
    "who": "zhou",
    "mood": "worry",
    "l": [
     "小聲一點。何爺爺等了五年，我怕他太激動。",
     "Xiǎo shēng yì diǎn. Hé yé ye děng le wǔ nián, wǒ pà tā tài jī dòng.",
     "Nhỏ tiếng thôi. Ông Hà chờ năm năm rồi, chú sợ ông xúc động quá."
    ],
    "g": "Đáp lời ông chủ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我明白了。那我們應該怎麼跟他說？",
       "Wǒ míng bái le. Nà wǒ mén yīng gāi zěn me gēn tā shuō?",
       "Cháu hiểu rồi. Vậy mình nên nói với ông thế nào ạ?"
      ],
      "rel": 2,
      "go": "w9",
      "nat": [
       "了解，那我們要怎麼跟他說？",
       "Liǎo jiě, nà wǒ mén yào zěn me gēn tā shuō?",
       "了解 là câu đáp quen thuộc ở nơi làm việc tại Đài Loan."
      ]
     },
     {
      "t": "off",
      "l": [
       "為什麼不告訴他？",
       "Wèi shén me bú gào sù tā?",
       "Sao lại không nói cho ông ấy biết?"
      ],
      "rel": -1,
      "r": [
       "我不是不說，是要好好說。",
       "Wǒ bú shì bù shuō, shì yào hǎo hǎo shuō.",
       "Không phải chú không nói, mà là phải nói cho khéo."
      ],
      "why": "Ông chủ không bảo giấu. 我怕…… (tôi lo rằng…) là lo cho ông cụ. Nên tỏ ý đã hiểu rồi hỏi cách làm."
     },
     {
      "t": "bad",
      "l": [
       "好，我現在大聲告訴他！",
       "Hǎo, wǒ xiàn zài dà shēng gào sù tā!",
       "Vâng, cháu nói to cho ông ấy biết ngay!"
      ],
      "rel": -1,
      "r": [
       "我說「小聲」一點！",
       "Wǒ shuō “xiǎo shēng” yì diǎn!",
       "Chú bảo \"nhỏ tiếng\" thôi mà!"
      ],
      "why": "小聲 là nhỏ tiếng, 大聲 là to tiếng."
     }
    ]
   },
   "w9": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "你今天表現不錯。這次，你來決定吧。",
     "Nǐ jīn tiān biǎo xiàn bú cuò. Zhè cì, nǐ lái jué dìng ba.",
     "Hôm nay cháu làm khá lắm. Lần này, để cháu quyết định."
    ],
    "g": "Quyết định của bạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我陪明安一起過去，慢慢跟爺爺說。",
       "Wǒ péi Míng Ān yì qǐ guò qù, màn màn gēn yé ye shuō.",
       "Cháu đi cùng Minh An ra đó, từ từ nói với ông."
      ],
      "rel": 2,
      "go": "eC",
      "nat": [
       "我陪明安過去跟爺爺說好了。",
       "Wǒ péi Míng Ān guò qù gēn yé ye shuō hǎo le.",
       "好了 ở cuối câu: \"thế này đi\", dùng khi chốt một đề nghị."
      ]
     },
     {
      "t": "ok",
      "l": [
       "先讓爺爺喝完咖啡，我們下星期五再說。",
       "Xiān ràng yé ye hē wán kā fēi, wǒ mén xià xīng qí wǔ zài shuō.",
       "Để ông uống xong cà phê đã, thứ Sáu tuần sau mình hãy nói."
      ],
      "rel": 1,
      "go": "eD"
     },
     {
      "t": "bad",
      "l": [
       "我決定下班了。",
       "Wǒ jué dìng xià bān le.",
       "Cháu quyết định tan làm."
      ],
      "rel": -1,
      "r": [
       "還有一個小時才下班！",
       "Hái yǒu yí ge xiǎo shí cái xià bān!",
       "Còn một tiếng nữa mới hết ca!"
      ],
      "why": "下班 là tan làm. Ông đang hỏi nên nói với ông Hà thế nào.",
      "mood": "worry"
     }
    ]
   },
   "eC": {
    "bg": "quan",
    "who": "he",
    "mood": "happy",
    "l": [
     "這是小蓮的字……來，坐下來，這個杯子給你們用。",
     "Zhè shì Xiǎo Lián de zì… lái, zuò xià lái, zhè ge bēi zi gěi nǐ mén yòng.",
     "Đây là chữ của Tiểu Liên… Lại đây, ngồi xuống đi, tách này để các cháu dùng."
    ],
    "end": [
     "Chiếc tách không còn trống",
     "Lần đầu sau năm năm, có người ngồi vào chiếc ghế đối diện ông Hà. Ông chủ tắt bớt đèn ngoài cửa, không ai giục ai về."
    ]
   },
   "eD": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "下星期五見，年輕人。幫我留那個位子。",
     "Xià xīng qí wǔ jiàn, nián qīng rén. Bāng wǒ liú nà ge wèi zi.",
     "Thứ Sáu tuần sau gặp lại, bạn trẻ. Giữ chỗ ấy cho ông nhé."
    ],
    "end": [
     "Chỗ ngồi bên cửa sổ",
     "Ông Hà đội mũ, đi vào màn mưa. Dưới đáy chiếc tách trống có một mẩu giấy gấp nhỏ: một địa chỉ ở Đài Nam."
    ]
   }
  },
  "voc": [
   [
    "遲到",
    "chí dào",
    "đến muộn",
    "B1"
   ],
   [
    "塞車",
    "sāi chē",
    "kẹt xe",
    "B2"
   ],
   [
    "冰箱",
    "bīng xiāng",
    "tủ lạnh",
    "A2"
   ],
   [
    "平常",
    "píng cháng",
    "bình thường, mọi khi",
    "A2"
   ],
   [
    "馬上",
    "mǎ shàng",
    "ngay lập tức",
    "A1"
   ],
   [
    "決定",
    "jué dìng",
    "quyết định",
    "A2"
   ]
  ]
 },
 "an2": {
  "start": "p1",
  "nodes": {
   "p1": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "嗨，你是新同學嗎？這個位子沒有人坐。",
     "Hāi, nǐ shì xīn tóng xué ma? Zhè ge wèi zi méi yǒu rén zuò.",
     "Chào, bạn là học viên mới à? Chỗ này chưa có ai ngồi."
    ],
    "g": "Chào lại và xin ngồi.",
    "o": [
     {
      "t": "ok",
      "l": [
       "對，我叫明安。我可以坐這裡嗎？",
       "Duì, wǒ jiào Míng Ān. Wǒ kě yǐ zuò zhè lǐ ma?",
       "Đúng rồi, mình tên Minh An. Mình ngồi đây được không?"
      ],
      "rel": 1,
      "go": "p2",
      "r": [
       "當然可以！我叫宇翔，是這個班的助教。",
       "Dāng rán kě yǐ! Wǒ jiào Yǔ Xiáng, shì zhè ge bān de zhù jiào.",
       "Tất nhiên! Mình là Vũ Tường, trợ giảng lớp này."
      ],
      "nat": [
       "對啊，我叫明安，這邊可以坐嗎？",
       "Duì a, wǒ jiào Míng Ān, zhè biān kě yǐ zuò ma?",
       "這邊 và 對啊 nghe gần gũi, hay dùng giữa bạn học."
      ]
     },
     {
      "t": "off",
      "l": [
       "沒有人坐，為什麼？",
       "Méi yǒu rén zuò, wèi shén me?",
       "Sao lại không có ai ngồi?"
      ],
      "rel": 0,
      "r": [
       "因為……大家還沒來啊。",
       "Yīn wèi… dà jiā hái méi lái a.",
       "Vì… mọi người chưa tới mà."
      ],
      "why": "Bạn ấy đang mời khéo: chỗ này trống, bạn ngồi đi. Đáp lại bằng 我可以坐這裡嗎？ là đúng ý."
     },
     {
      "t": "bad",
      "l": [
       "我不是位子。",
       "Wǒ bú shì wèi zi.",
       "Mình không phải cái ghế."
      ],
      "rel": 0,
      "r": [
       "哈哈，我是問你要不要坐！",
       "Hā hā, wǒ shì wèn nǐ yào bú yào zuò!",
       "Ha ha, mình hỏi bạn có muốn ngồi không mà!"
      ],
      "why": "位子 là chỗ ngồi. Câu của bạn ấy hỏi 你是新同學嗎, nên đáp 對 hoặc 不是."
     }
    ],
    "nar": "Bốn ngày sau đêm mưa. Hôm nay là buổi học đầu tiên của Minh An.",
    "pl": "Lớp tiếng Hoa · thứ Ba, 8:50"
   },
   "p2": {
    "bg": "quan",
    "who": "wang",
    "mood": "calm",
    "l": [
     "明安，請你自我介紹一下。",
     "Míng Ān, qǐng nǐ zì wǒ jiè shào yí xià.",
     "Minh An, em giới thiệu bản thân một chút nhé."
    ],
    "g": "Giới thiệu trước lớp.",
    "o": [
     {
      "t": "ok",
      "l": [
       "大家好，我叫明安，從越南來的，請大家多多指教。",
       "Dà jiā hǎo, wǒ jiào Míng Ān, cóng Yuè Nán lái de, qǐng dà jiā duō duō zhǐ jiào.",
       "Chào mọi người, mình là Minh An, đến từ Việt Nam, mong mọi người giúp đỡ."
      ],
      "rel": 1,
      "go": "p3",
      "nat": [
       "大家好，我是明安，越南人，請多指教。",
       "Dà jiā hǎo, wǒ shì Míng Ān, Yuè Nán rén, qǐng duō zhǐ jiào.",
       "Giới thiệu nhanh thì 我是 + tên + nơi đến là đủ."
      ]
     },
     {
      "t": "off",
      "l": [
       "我叫明安。我完了。",
       "Wǒ jiào Míng Ān. Wǒ wán le.",
       "Mình là Minh An. Mình xong đời rồi."
      ],
      "rel": 0,
      "r": [
       "「我完了」是「糟糕了」的意思喔。說「謝謝大家」就好。",
       "“wǒ wán le” shì “zāo gāo le” de yì si o. Shuō “xiè xie dà jiā” jiù hǎo.",
       "\"Wǒ wán le\" nghĩa là \"mình tiêu rồi\" đó. Nói \"cảm ơn mọi người\" là được."
      ],
      "why": "Muốn báo đã nói xong, dùng 我說完了 hoặc 謝謝大家. 我完了 là \"tôi tiêu rồi\"."
     },
     {
      "t": "bad",
      "l": [
       "好，我介紹老師。",
       "Hǎo, wǒ jiè shào lǎo shī.",
       "Vâng, em xin giới thiệu cô giáo."
      ],
      "rel": 0,
      "r": [
       "不是介紹我，是介紹你自己。",
       "Bú shì jiè shào wǒ, shì jiè shào nǐ zì jǐ.",
       "Không phải giới thiệu cô, mà là giới thiệu bản thân em."
      ],
      "why": "自我介紹 = tự giới thiệu mình. 介紹 + người khác là giới thiệu người đó."
     }
    ],
    "pl": "Lớp tiếng Hoa · thứ Ba, 8:50",
    "pre": [
     {
      "who": "wang",
      "l": [
       "各位同學早安！我是王老師。",
       "Gè wèi tóng xué zǎo ān! Wǒ shì Wáng lǎo shī.",
       "Chào buổi sáng cả lớp! Cô là cô Vương."
      ]
     },
     {
      "who": "wang",
      "l": [
       "今天有一位新同學。",
       "Jīn tiān yǒu yí wèi xīn tóng xué.",
       "Hôm nay lớp mình có một bạn mới."
      ]
     }
    ]
   },
   "p3": {
    "bg": "quan",
    "who": "wang",
    "mood": "calm",
    "l": [
     "你為什麼想學中文呢？",
     "Nǐ wèi shén me xiǎng xué zhōng wén ne?",
     "Vì sao em muốn học tiếng Trung?"
    ],
    "g": "Nói lý do của bạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "因為我想在台灣工作，所以要把中文學好。",
       "Yīn wèi wǒ xiǎng zài Tái Wān gōng zuò, suǒ yǐ yào bǎ zhōng wén xué hǎo.",
       "Vì em muốn làm việc ở Đài Loan nên phải học tiếng Trung cho tốt."
      ],
      "rel": 1,
      "go": "p4",
      "r": [
       "很實際的目標！那我們要多練習面試的對話。",
       "Hěn shí jì de mù biāo! Nà wǒ mén yào duō liàn xí miàn shì de duì huà.",
       "Mục tiêu rất thực tế! Vậy mình phải luyện thêm hội thoại phỏng vấn."
      ],
      "set": "muctieu",
      "nat": [
       "我想在台灣找工作，所以想把中文學好。",
       "Wǒ xiǎng zài Tái Wān zhǎo gōng zuò, suǒ yǐ xiǎng bǎ zhōng wén xué hǎo.",
       "Khi nói, người Đài Loan hay bỏ 因為 và chỉ giữ 所以."
      ]
     },
     {
      "t": "ok",
      "l": [
       "因為我對台灣的文化很有興趣。",
       "Yīn wèi wǒ duì Tái Wān de wén huà hěn yǒu xìng qù.",
       "Vì em rất hứng thú với văn hóa Đài Loan."
      ],
      "rel": 1,
      "go": "p4",
      "r": [
       "太好了！下個月我們會去看廟會。",
       "Tài hǎo le! Xià ge yuè wǒ mén huì qù kàn miào huì.",
       "Hay quá! Tháng sau lớp mình sẽ đi xem lễ hội đền."
      ]
     },
     {
      "t": "bad",
      "l": [
       "因為我對中文有意思。",
       "Yīn wèi wǒ duì zhōng wén yǒu yì si.",
       "Vì em có ý với tiếng Trung."
      ],
      "rel": 0,
      "r": [
       "「對他有意思」是喜歡那個人的意思喔！",
       "“duì tā yǒu yì si” shì xǐ huān nà ge rén de yì si o!",
       "\"Có ý với ai\" là thích người đó đấy nhé!"
      ],
      "why": "Hứng thú với điều gì: 對……有興趣. Còn 對 + người + 有意思 là phải lòng người ta."
     }
    ],
    "pl": "Lớp tiếng Hoa · thứ Ba, 8:50"
   },
   "p4": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "你中文說得很好耶！要不要一起吃午飯？",
     "Nǐ zhōng wén shuō de hěn hǎo ye! Yào bú yào yì qǐ chī wǔ fàn?",
     "Bạn nói tiếng Trung giỏi thật! Đi ăn trưa cùng không?"
    ],
    "g": "Đáp lời khen và lời mời.",
    "o": [
     {
      "t": "ok",
      "l": [
       "沒有啦，還差得遠。好啊，一起去！",
       "Méi yǒu la, hái chà de yuǎn. Hǎo a, yì qǐ qù!",
       "Đâu có, còn kém xa. Được chứ, cùng đi!"
      ],
      "rel": 1,
      "go": "p5",
      "r": [
       "走吧！學校旁邊的自助餐又便宜又好吃。",
       "Zǒu ba! Xué xiào páng biān de zì zhù cān yòu pián yi yòu hǎo chī.",
       "Đi thôi! Quán cơm tự chọn cạnh trường vừa rẻ vừa ngon."
      ],
      "nat": [
       "沒有啦，還好而已。走啊，我也餓了。",
       "Méi yǒu la, hái hǎo ér yǐ. Zǒu a, wǒ yě è le.",
       "還好而已 (cũng thường thôi) là cách nhận lời khen rất hay gặp."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝！可是我今天有事，改天好嗎？",
       "Xiè xie! Kě shì wǒ jīn tiān yǒu shì, gǎi tiān hǎo ma?",
       "Cảm ơn! Nhưng hôm nay mình bận, hôm khác nhé?"
      ],
      "rel": 1,
      "go": "p5",
      "r": [
       "沒問題，改天再約！",
       "Méi wèn tí, gǎi tiān zài yuē!",
       "Không sao, hôm khác hẹn lại!"
      ]
     },
     {
      "t": "off",
      "l": [
       "我知道，我說得很好。",
       "Wǒ zhī dào, wǒ shuō de hěn hǎo.",
       "Mình biết, mình nói giỏi mà."
      ],
      "rel": 0,
      "r": [
       "呃……你很有自信耶。",
       "È… nǐ hěn yǒu zì xìn ye.",
       "Ờ… bạn tự tin ghê."
      ],
      "why": "Được khen, người Đài Loan thường đáp khiêm tốn: 沒有啦, 還差得遠, hoặc đơn giản là 謝謝."
     }
    ],
    "pl": "Cổng trường · 12:10"
   },
   "p5": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "咦，這本筆記本好舊喔。是你的嗎？",
     "Yí, zhè běn bǐ jì běn hǎo jiù o. Shì nǐ de ma?",
     "Ơ, cuốn sổ này cũ ghê. Của bạn à?"
    ],
    "g": "Kể ngắn gọn chuyện cuốn sổ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "不是，是以前的房客留下來的。我想找到她。",
       "Bú shì, shì yǐ qián de fáng kè liú xià lái de. Wǒ xiǎng zhǎo dào tā.",
       "Không, của người thuê trọ trước để lại. Mình muốn tìm cô ấy."
      ],
      "rel": 1,
      "go": "p6",
      "r": [
       "哇，好像電影喔！我幫你。",
       "Wa, hǎo xiàng diàn yǐng o! Wǒ bāng nǐ.",
       "Oa, như phim vậy! Để mình giúp bạn."
      ],
      "nat": [
       "不是，之前的房客留的，我想還給她。",
       "Bú shì, zhī qián de fáng kè liú de, wǒ xiǎng huán gěi tā.",
       "之前的 và 留的 ngắn hơn 以前的……留下來的."
      ]
     },
     {
      "t": "off",
      "l": [
       "不要問，這是祕密。",
       "Bú yào wèn, zhè shì mì mì.",
       "Đừng hỏi, đây là bí mật."
      ],
      "rel": -1,
      "go": "p6",
      "r": [
       "喔，好吧……如果需要幫忙，再跟我說。",
       "O, hǎo ba… rú guǒ xū yào bāng máng, zài gēn wǒ shuō.",
       "Ồ, thôi được… cần giúp thì nói mình nhé."
      ],
      "why": "不要問 rất gắt. Chưa muốn kể thì nói 不好意思，現在不太方便說."
     },
     {
      "t": "bad",
      "l": [
       "這本書很好看。",
       "Zhè běn shū hěn hǎo kàn.",
       "Cuốn sách này hay lắm."
      ],
      "rel": 0,
      "r": [
       "這是書嗎？我覺得比較像日記。",
       "Zhè shì shū ma? Wǒ jué de bǐ jiào xiàng rì jì.",
       "Đây là sách à? Mình thấy giống nhật ký hơn."
      ],
      "why": "書 là sách in để đọc, 筆記本 là sổ ghi chép, 日記 là nhật ký."
     }
    ],
    "alt": {
     "need": "eA",
     "l": [
      "咦，你手機裡這張照片，是誰的筆記本？",
      "Yí, nǐ shǒu jī lǐ zhè zhāng zhào piān, shì shuí de bǐ jì běn?",
      "Ơ, tấm ảnh trong điện thoại bạn là cuốn sổ của ai thế?"
     ]
    },
    "pl": "Cổng trường · 12:10"
   },
   "p6": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "你看，這一頁寫著「台南，孔廟旁邊的書店」。",
     "Nǐ kàn, zhè yí yè xiě zhe “Tái Nán, kǒng miào páng biān de shū diàn”.",
     "Nhìn này, trang này ghi \"Đài Nam, hiệu sách cạnh Khổng Miếu\"."
    ],
    "g": "Bàn xem nên làm gì.",
    "o": [
     {
      "t": "ok",
      "l": [
       "你可以幫我查一下那家書店的電話嗎？",
       "Nǐ kě yǐ bāng wǒ chá yí xià nà jiā shū diàn de diàn huà ma?",
       "Bạn tra giúp mình số điện thoại hiệu sách đó được không?"
      ],
      "rel": 1,
      "go": "p7",
      "r": [
       "我查查看……有了！你要自己打嗎？",
       "Wǒ chá chá kàn… yǒu le! Nǐ yào zì jǐ dǎ ma?",
       "Để mình tra thử… có rồi! Bạn tự gọi nhé?"
      ],
      "nat": [
       "你幫我查一下電話好不好？",
       "Nǐ bāng wǒ chá yí xià diàn huà hǎo bù hǎo?",
       "……好不好 ở cuối câu là cách nhờ bạn bè thân mật."
      ]
     },
     {
      "t": "ok",
      "l": [
       "你覺得我應該怎麼做？",
       "Nǐ jué de wǒ yīng gāi zěn me zuò?",
       "Bạn thấy mình nên làm gì?"
      ],
      "rel": 1,
      "go": "p7",
      "r": [
       "先打電話問問看，不要直接跑去。",
       "Xiān dǎ diàn huà wèn wen kàn, bú yào zhí jiē pǎo qù.",
       "Gọi điện hỏi thử trước, đừng chạy thẳng tới đó."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我現在就坐計程車去台南。",
       "Wǒ xiàn zài jiù zuò jì chéng chē qù Tái Nán.",
       "Mình bắt taxi đi Đài Nam ngay bây giờ."
      ],
      "rel": 0,
      "r": [
       "從台北坐計程車去？很貴耶！坐高鐵比較快。",
       "Cóng Tái Běi zuò jì chéng chē qù? Hěn guì ye! Zuò gāo tiě bǐ jiào kuài.",
       "Đi taxi từ Đài Bắc á? Đắt lắm! Đi tàu cao tốc nhanh hơn."
      ],
      "why": "Câu đúng ngữ pháp, nhưng Đài Bắc cách Đài Nam khoảng 300 km. Đi xa dùng 高鐵 hoặc 火車."
     }
    ],
    "pl": "Cổng trường · 12:10"
   },
   "p7": {
    "bg": "quan",
    "who": "shu",
    "mood": "calm",
    "l": [
     "喂，您好，南門書店。",
     "Wéi, nín hǎo, nán mén shū diàn.",
     "A lô, xin chào, hiệu sách Nam Môn đây ạ."
    ],
    "g": "Mở đầu cuộc gọi, xin gặp Tiểu Liên.",
    "o": [
     {
      "t": "ok",
      "l": [
       "喂，您好，請問何小蓮小姐在嗎？",
       "Wéi, nín hǎo, qǐng wèn Hé Xiǎo Lián xiǎo jiě zài ma?",
       "A lô, xin chào, cho hỏi cô Hà Tiểu Liên có ở đó không ạ?"
      ],
      "rel": 1,
      "go": "p8",
      "nat": [
       "您好，我想找何小蓮小姐。",
       "Nín hǎo, wǒ xiǎng zhǎo Hé Xiǎo Lián xiǎo jiě.",
       "我想找 + người là cách nói phổ biến khi gọi tới cửa hàng, công ty."
      ]
     },
     {
      "t": "off",
      "l": [
       "你是誰？",
       "Nǐ shì shuí?",
       "Ai đấy?"
      ],
      "rel": 0,
      "r": [
       "……這裡是書店，請問您找哪位？",
       "… zhè lǐ shì shū diàn, qǐng wèn nín zhǎo nǎ wèi?",
       "…Đây là hiệu sách, xin hỏi anh chị tìm ai ạ?"
      ],
      "why": "Bạn là người gọi, nên chào và nói mình tìm ai: 請問……在嗎？"
     },
     {
      "t": "bad",
      "l": [
       "何小蓮，我要你。",
       "Hé Xiǎo Lián, wǒ yào nǐ.",
       "Hà Tiểu Liên, tôi muốn em."
      ],
      "rel": 0,
      "r": [
       "不好意思？您打錯了吧。",
       "Bù hǎo yì si? Nín dǎ cuò le ba.",
       "Gì cơ ạ? Chắc anh chị gọi nhầm rồi."
      ],
      "why": "我要你 là \"tôi muốn em\". Xin gặp ai qua điện thoại: 我想找…… hoặc 請問……在嗎？"
     }
    ],
    "nar": "Bạn hít một hơi rồi bấm số.",
    "pl": "Gọi điện tới Đài Nam · 15:00"
   },
   "p8": {
    "bg": "quan",
    "who": "shu",
    "mood": "calm",
    "l": [
     "她今天休假。請問您哪裡找？",
     "Tā jīn tiān xiū jià. Qǐng wèn nín nǎ lǐ zhǎo?",
     "Hôm nay cô ấy nghỉ. Xin hỏi ai gọi ạ?"
    ],
    "g": "Cho biết bạn là ai.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我叫明安，從台北打來的。可以請她回電話給我嗎？",
       "Wǒ jiào Míng Ān, cóng Tái Běi dǎ lái de. Kě yǐ qǐng tā huí diàn huà gěi wǒ ma?",
       "Tôi tên Minh An, gọi từ Đài Bắc. Nhờ cô ấy gọi lại cho tôi được không ạ?"
      ],
      "rel": 1,
      "go": "p9",
      "nat": [
       "我姓阮，台北打來的，可以麻煩她回電嗎？",
       "Wǒ xìng Ruǎn, Tái Běi dǎ lái de, kě yǐ má fan tā huí diàn ma?",
       "Qua điện thoại thường xưng họ (我姓……). 回電 là cách nói gọn của 回電話."
      ]
     },
     {
      "t": "off",
      "l": [
       "我在台北找。",
       "Wǒ zài Tái Běi zhǎo.",
       "Tôi tìm ở Đài Bắc."
      ],
      "rel": 0,
      "r": [
       "呃，我的意思是，請問您是哪位？",
       "È, wǒ de yì si shì, qǐng wèn nín shì nǎ wèi?",
       "Dạ, ý tôi là, xin hỏi anh chị là ai ạ?"
      ],
      "why": "Trên điện thoại, 您哪裡找 nghĩa là \"ai / công ty nào gọi đấy ạ\", không hỏi bạn đang tìm ở đâu."
     },
     {
      "t": "bad",
      "l": [
       "她去哪裡玩？跟誰去？",
       "Tā qù nǎ lǐ wán? Gēn shuí qù?",
       "Cô ấy đi chơi đâu? Đi với ai?"
      ],
      "rel": 0,
      "r": [
       "不好意思，這個我不方便說。",
       "Bù hǎo yì si, zhè ge wǒ bù fāng biàn shuō.",
       "Xin lỗi, chuyện này tôi không tiện nói."
      ],
      "why": "Hỏi chuyện riêng của người lạ là bất lịch sự. 不方便說 là lời từ chối khéo."
     }
    ],
    "pl": "Gọi điện tới Đài Nam · 15:00"
   },
   "p9": {
    "bg": "quan",
    "who": "shu",
    "mood": "calm",
    "l": [
     "好的，您要不要留話？",
     "Hǎo de, nín yào bú yào liú huà?",
     "Vâng, anh chị có muốn để lại lời nhắn không?"
    ],
    "g": "Để lại lời nhắn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "請告訴她，我找到了她的筆記本。謝謝您。",
       "Qǐng gào sù tā, wǒ zhǎo dào le tā de bǐ jì běn. Xiè xie nín.",
       "Nhờ nói với cô ấy là tôi tìm thấy cuốn sổ của cô ấy. Cảm ơn ạ."
      ],
      "rel": 1,
      "go": "p10",
      "r": [
       "筆記本？好，我一定告訴她。",
       "Bǐ jì běn? Hǎo, wǒ yí dìng gào sù tā.",
       "Cuốn sổ ạ? Vâng, tôi nhất định sẽ nói lại."
      ],
      "set": "nhan",
      "nat": [
       "麻煩跟她說，我撿到她的筆記本，謝謝。",
       "Má fan gēn tā shuō, wǒ jiǎn dào tā de bǐ jì běn, xiè xie.",
       "麻煩 + động từ là cách nhờ lịch sự ngắn nhất."
      ]
     },
     {
      "t": "ok",
      "l": [
       "不用了，我晚一點再打。謝謝您。",
       "Bú yòng le, wǒ wǎn yì diǎn zài dǎ. Xiè xie nín.",
       "Thôi ạ, lát nữa tôi gọi lại. Cảm ơn ạ."
      ],
      "rel": 1,
      "go": "p10",
      "r": [
       "好的，我會跟她說您打來過。",
       "Hǎo de, wǒ huì gēn tā shuō nín dǎ lái guò.",
       "Vâng, tôi sẽ báo là anh chị có gọi tới."
      ]
     },
     {
      "t": "bad",
      "l": [
       "好，我留下來。",
       "Hǎo, wǒ liú xià lái.",
       "Vâng, tôi ở lại."
      ],
      "rel": 0,
      "r": [
       "您不用留下來，留話就好。",
       "Nín bú yòng liú xià lái, liú huà jiù hǎo.",
       "Anh chị không cần ở lại, để lại lời nhắn là được."
      ],
      "why": "留話 là để lại lời nhắn. 留下來 là ở lại."
     }
    ],
    "pl": "Gọi điện tới Đài Nam · 15:00"
   },
   "p10": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "明安！垃圾車快來了，你的垃圾拿下去了沒？",
     "Míng Ān! Lè sè chē kuài lái le, nǐ de lè sè ná xià qù le méi?",
     "Minh An! Xe rác sắp tới rồi, cháu mang rác xuống chưa?"
    ],
    "g": "Trả lời cô Lâm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "糟糕，我忘了！車子幾點來？",
       "Zāo gāo, wǒ wàng le! Chē zi jǐ diǎn lái?",
       "Chết, cháu quên mất! Mấy giờ xe tới ạ?"
      ],
      "rel": 1,
      "go": "p11",
      "r": [
       "七點半！還有五分鐘，快點！",
       "Qī diǎn bàn! Hái yǒu wǔ fēn zhōng, kuài diǎn!",
       "Bảy rưỡi! Còn năm phút, nhanh lên!"
      ],
      "nat": [
       "啊，我忘了！幾點來啊？",
       "A, wǒ wàng le! Jǐ diǎn lái a?",
       "Đang vội thì câu càng ngắn càng tự nhiên."
      ]
     },
     {
      "t": "off",
      "l": [
       "明天再丟就好了。",
       "Míng tiān zài diū jiù hǎo le.",
       "Mai vứt cũng được mà."
      ],
      "rel": 0,
      "r": [
       "明天星期三，不收垃圾喔。",
       "Míng tiān xīng qí sān, bù shōu lè sè o.",
       "Mai là thứ Tư, không thu rác đâu."
      ],
      "why": "Câu đúng, nhưng ở Đài Bắc thứ Tư và Chủ nhật không thu rác, để lại sẽ hôi."
     },
     {
      "t": "bad",
      "l": [
       "垃圾車要載我去哪裡？",
       "Lè sè chē yào zài wǒ qù nǎ lǐ?",
       "Xe rác chở cháu đi đâu ạ?"
      ],
      "rel": 0,
      "r": [
       "是載垃圾，不是載你！",
       "Shì zài lè sè, bú shì zài nǐ!",
       "Chở rác chứ không chở cháu!"
      ],
      "why": "拿下去了沒 = đã mang xuống chưa. Đáp 拿了 hoặc 還沒."
     }
    ],
    "nar": "Buổi tối. Ngoài phố vang lên bản nhạc quen thuộc của xe rác.",
    "pl": "Nhà trọ · 19:25"
   },
   "p11": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "台北要用專用垃圾袋，回收要分開丟，知道嗎？",
     "Tái Běi yào yòng zhuān yòng lè sè dài, huí shōu yào fēn kāi diū, zhī dào ma?",
     "Ở Đài Bắc phải dùng túi rác chuyên dụng, đồ tái chế vứt riêng, cháu biết chưa?"
    ],
    "g": "Hỏi hoặc xác nhận.",
    "o": [
     {
      "t": "ok",
      "l": [
       "專用垃圾袋要去哪裡買？",
       "Zhuān yòng lè sè dài yào qù nǎ lǐ mǎi?",
       "Túi rác chuyên dụng mua ở đâu ạ?"
      ],
      "rel": 1,
      "go": "p12",
      "r": [
       "便利商店就有。今天阿姨先給你一個。",
       "Biàn lì shāng diàn jiù yǒu. Jīn tiān ā yí xiān gěi nǐ yí ge.",
       "Cửa hàng tiện lợi có bán. Hôm nay cô cho cháu một cái trước."
      ],
      "nat": [
       "專用垃圾袋哪裡有賣？",
       "Zhuān yòng lè sè dài nǎ lǐ yǒu mài?",
       "哪裡有賣 (ở đâu có bán) rất hay dùng khi hỏi mua đồ."
      ]
     },
     {
      "t": "ok",
      "l": [
       "好，我知道了，瓶子和紙我會分開。",
       "Hǎo, wǒ zhī dào le, píng zi hé zhǐ wǒ huì fēn kāi.",
       "Vâng, cháu biết rồi, chai lọ và giấy cháu sẽ để riêng."
      ],
      "rel": 1,
      "go": "p12",
      "r": [
       "很好！比以前的房客還認真。",
       "Hěn hǎo! Bǐ yǐ qián de fáng kè hái rèn zhēn.",
       "Tốt lắm! Còn chịu khó hơn người thuê trước."
      ]
     },
     {
      "t": "bad",
      "l": [
       "全部一起丟比較快。",
       "Quán bù yì qǐ diū bǐ jiào kuài.",
       "Vứt chung hết cho nhanh ạ."
      ],
      "rel": 0,
      "r": [
       "不行！會被罰錢的。",
       "Bù xíng! Huì bèi fá qián de.",
       "Không được! Bị phạt tiền đấy."
      ],
      "why": "回收要分開 là phải tách đồ tái chế. 被罰錢 = bị phạt tiền."
     }
    ],
    "pl": "Nhà trọ · 19:25"
   },
   "p12": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "喂？我是何小蓮。你今天打電話找我？",
     "Wéi? Wǒ shì Hé Xiǎo Lián. Nǐ jīn tiān dǎ diàn huà zhǎo wǒ?",
     "A lô? Tôi là Hà Tiểu Liên. Hôm nay bạn gọi tìm tôi à?"
    ],
    "g": "Bạn chỉ có một cơ hội để nói. Chọn điều muốn nói trước.",
    "o": [
     {
      "t": "ok",
      "l": [
       "有一位老先生，每個星期五都在咖啡館等您。",
       "Yǒu yí wèi lǎo xiān shēng, měi ge xīng qí wǔ dōu zài kā fēi guǎn děng nín.",
       "Có một ông cụ, thứ Sáu nào cũng ngồi ở quán cà phê chờ chị."
      ],
      "rel": 3,
      "go": "eE",
      "nat": [
       "有位老先生每個星期五都在等您。",
       "Yǒu wèi lǎo xiān shēng měi ge xīng qí wǔ dōu zài děng nín.",
       "有位…… là cách nói gọn của 有一位……."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您方便的話，我想去台南跟您見面。",
       "Nín fāng biàn de huà, wǒ xiǎng qù Tái Nán gēn nín jiàn miàn.",
       "Nếu chị tiện, tôi muốn xuống Đài Nam gặp chị."
      ],
      "rel": 2,
      "go": "eF"
     },
     {
      "t": "off",
      "l": [
       "您為什麼五年都不回來？",
       "Nín wèi shén me wǔ nián dōu bù huí lái?",
       "Sao năm năm chị không về?"
      ],
      "rel": -1,
      "r": [
       "……對不起，這件事我不想在電話裡說。",
       "… duì bù qǐ, zhè jiàn shì wǒ bù xiǎng zài diàn huà lǐ shuō.",
       "…Xin lỗi, chuyện này tôi không muốn nói qua điện thoại."
      ],
      "why": "Hỏi thẳng như trách móc khiến người ta khép lại. Hãy nói điều bạn biết, để chị ấy tự quyết định."
     }
    ],
    "nar": "Gần nửa đêm, điện thoại rung. Một số lạ, mã vùng Đài Nam.",
    "alt": {
     "need": "nhan",
     "l": [
      "喂？同事說……你找到了我的筆記本？",
      "Wéi? Tóng shì shuō… nǐ zhǎo dào le wǒ de bǐ jì běn?",
      "A lô? Đồng nghiệp nói… bạn tìm thấy cuốn sổ của tôi?"
     ]
    },
    "pl": "Điện thoại · 23:40"
   },
   "eE": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "……他還在等？我以為爸爸早就不想見我了。",
     "… tā hái zài děng? Wǒ yǐ wèi bà ba zǎo jiù bù xiǎng jiàn wǒ le.",
     "…Ông ấy vẫn chờ à? Tôi cứ tưởng bố đã không muốn gặp tôi từ lâu rồi."
    ],
    "end": [
     "Hóa ra là hai cha con",
     "Đầu dây bên kia im lặng, rồi có tiếng khóc rất nhỏ. Ngày xưa hai cha con cãi nhau, ai cũng nghĩ người kia còn giận."
    ],
    "pl": "Điện thoại · 23:40"
   },
   "eF": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "好。星期六下午三點，我在書店等你。",
     "Hǎo. Xīng qí liù xià wǔ sān diǎn, wǒ zài shū diàn děng nǐ.",
     "Được. Ba giờ chiều thứ Bảy, tôi chờ bạn ở hiệu sách."
    ],
    "end": [
     "Một cuộc hẹn ở Đài Nam",
     "Bạn ghi giờ hẹn vào lòng bàn tay. Chị ấy cúp máy rất nhanh, như sợ mình sẽ đổi ý."
    ],
    "pl": "Điện thoại · 23:40"
   }
  },
  "voc": [
   [
    "同學",
    "tóng xué",
    "bạn học",
    "A1"
   ],
   [
    "介紹",
    "jiè shào",
    "giới thiệu",
    "A1"
   ],
   [
    "興趣",
    "xìng qù",
    "sự hứng thú, sở thích",
    "B1"
   ],
   [
    "留話",
    "liú huà",
    "để lại lời nhắn",
    ""
   ],
   [
    "休假",
    "xiū jià",
    "nghỉ phép",
    "C1"
   ],
   [
    "垃圾",
    "lè sè",
    "rác",
    "B1"
   ],
   [
    "分開",
    "fēn kāi",
    "tách riêng",
    ""
   ],
   [
    "見面",
    "jiàn miàn",
    "gặp mặt",
    "A2"
   ]
  ]
 },
 "hai2": {
  "start": "q1",
  "nodes": {
   "q1": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "小晴今天請假，你一個人可以嗎？",
     "Xiǎo Qíng jīn tiān qǐng jiǎ, nǐ yí ge rén kě yǐ ma?",
     "Hôm nay Tiểu Tình xin nghỉ, một mình cháu làm được không?"
    ],
    "g": "Trả lời ông chủ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "可以，忙不過來的時候我再叫您。",
       "Kě yǐ, máng bú guò lái de shí hòu wǒ zài jiào nín.",
       "Được ạ, lúc nào làm không xuể cháu sẽ gọi chú."
      ],
      "rel": 1,
      "go": "q2",
      "r": [
       "好，有問題就說。",
       "Hǎo, yǒu wèn tí jiù shuō.",
       "Được, có gì thì cứ nói."
      ],
      "nat": [
       "應該可以，忙不過來再叫您。",
       "Yīng gāi kě yǐ, máng bú guò lái zài jiào nín.",
       "應該可以 (chắc là được) nghe vừa phải, không quá tự tin."
      ]
     },
     {
      "t": "ok",
      "l": [
       "老實說，我有一點緊張。",
       "Lǎo shí shuō, wǒ yǒu yì diǎn jǐn zhāng.",
       "Thật ra cháu hơi run ạ."
      ],
      "rel": 1,
      "go": "q2",
      "r": [
       "緊張很正常，我在後面幫你。",
       "Jǐn zhāng hěn zhèng cháng, wǒ zài hòu miàn bāng nǐ.",
       "Run là bình thường, chú ở phía sau giúp cháu."
      ]
     },
     {
      "t": "bad",
      "l": [
       "不可以，我也要請假。",
       "Bù kě yǐ, wǒ yě yào qǐng jiǎ.",
       "Không được, cháu cũng xin nghỉ."
      ],
      "rel": -1,
      "r": [
       "你才來一個星期就要請假？",
       "Nǐ cái lái yí ge xīng qí jiù yào qǐng jiǎ?",
       "Cháu mới vào có một tuần đã xin nghỉ?"
      ],
      "why": "請假 là xin nghỉ. Xin nghỉ sát giờ làm mà không có lý do sẽ làm ông chủ mất lòng tin."
     }
    ],
    "nar": "Một tuần sau đêm mưa. Cuối tuần, quán chưa mở cửa đã có người đứng đợi.",
    "pl": "Quán Nguyệt Hà · thứ Bảy, 9:30"
   },
   "q2": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "我要一杯冰拿鐵，半糖少冰，外帶。",
     "Wǒ yào yì bēi bīng ná tiě, bàn táng shǎo bīng, wài dài.",
     "Cho tôi một latte đá, nửa đường ít đá, mang đi."
    ],
    "g": "Nhắc lại đơn cho chắc.",
    "o": [
     {
      "t": "ok",
      "l": [
       "一杯冰拿鐵，半糖少冰，外帶，對嗎？",
       "Yì bēi bīng ná tiě, bàn táng shǎo bīng, wài dài, duì ma?",
       "Một latte đá, nửa đường ít đá, mang đi, đúng không ạ?"
      ],
      "rel": 1,
      "go": "q3",
      "r": [
       "對，麻煩快一點。",
       "Duì, má fan kuài yì diǎn.",
       "Đúng, làm nhanh giúp tôi."
      ],
      "nat": [
       "冰拿鐵一杯，半糖少冰，外帶齁？",
       "Bīng ná tiě yì bēi, bàn táng shǎo bīng, wài dài hōu?",
       "齁 ở cuối câu là cách xác nhận rất Đài Loan, dùng khi nói, không viết trang trọng."
      ]
     },
     {
      "t": "off",
      "l": [
       "好的，一杯熱拿鐵，內用。",
       "Hǎo de, yì bēi rè ná tiě, nèi yòng.",
       "Vâng, một latte nóng, uống tại quán."
      ],
      "rel": 0,
      "r": [
       "不是，是冰的，要外帶！",
       "Bú shì, shì bīng de, yào wài dài!",
       "Không, đồ lạnh, mang đi!"
      ],
      "why": "冰 là lạnh, 外帶 là mang đi, 內用 là uống tại quán. Nhắc lại từng ý để khỏi nhầm."
     },
     {
      "t": "bad",
      "l": [
       "半糖是半顆糖嗎？",
       "Bàn táng shì bàn kē táng ma?",
       "Nửa đường là nửa viên đường ạ?"
      ],
      "rel": 0,
      "r": [
       "……就是糖放一半的意思。",
       "… jiù shì táng fàng yí bàn de yì si.",
       "…Là cho một nửa lượng đường thôi."
      ],
      "why": "Mức đường ở Đài Loan: 正常糖, 少糖, 半糖, 微糖, 無糖. Mức đá: 正常冰, 少冰, 微冰, 去冰."
     }
    ],
    "nar": "Gần trưa, hàng người kéo ra tới cửa. Một chị khách nhìn đồng hồ liên tục.",
    "pl": "Quán Nguyệt Hà · 11:45"
   },
   "q3": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "可以刷卡嗎？",
     "Kě yǐ shuā kǎ ma?",
     "Quẹt thẻ được không?"
    ],
    "g": "Quán chỉ nhận tiền mặt hoặc trả qua điện thoại.",
    "o": [
     {
      "t": "ok",
      "l": [
       "不好意思，不能刷卡，但是可以用手機付款。",
       "Bù hǎo yì si, bù néng shuā kǎ, dàn shì kě yǐ yòng shǒu jī fù kuǎn.",
       "Xin lỗi, quán không quẹt thẻ được, nhưng trả bằng điện thoại thì được ạ."
      ],
      "rel": 1,
      "go": "q4",
      "r": [
       "好，那我用手機付。",
       "Hǎo, nà wǒ yòng shǒu jī fù.",
       "Được, vậy tôi trả bằng điện thoại."
      ],
      "nat": [
       "不好意思，我們只收現金跟行動支付。",
       "Bù hǎo yì si, wǒ mén zhǐ shōu xiàn jīn gēn xíng dòng zhī fù.",
       "只收 (chỉ nhận) và 行動支付 (thanh toán di động) là câu bạn sẽ thấy dán ở nhiều quán."
      ]
     },
     {
      "t": "off",
      "l": [
       "不可以。",
       "Bù kě yǐ.",
       "Không được."
      ],
      "rel": 0,
      "r": [
       "那……我要怎麼付？",
       "Nà… wǒ yào zěn me fù?",
       "Vậy… tôi trả kiểu gì?"
      ],
      "why": "Từ chối cụt lủn làm khách khó xử. Nói 不好意思 rồi đưa ra cách khác."
     },
     {
      "t": "bad",
      "l": [
       "您的卡片很漂亮。",
       "Nín de kǎ piàn hěn piào liàng.",
       "Thẻ của chị đẹp quá."
      ],
      "rel": 0,
      "r": [
       "謝謝，可是我是問能不能用卡付錢。",
       "Xiè xie, kě shì wǒ shì wèn néng bù néng yòng kǎ fù qián.",
       "Cảm ơn, nhưng tôi hỏi có trả bằng thẻ được không mà."
      ],
      "why": "刷卡 là quẹt thẻ để trả tiền."
     }
    ],
    "pl": "Quán Nguyệt Hà · 11:45"
   },
   "q4": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "我等了二十分鐘了！我的拿鐵呢？",
     "Wǒ děng le èr shí fēn zhōng le! Wǒ de ná tiě ne?",
     "Tôi đợi hai mươi phút rồi! Latte của tôi đâu?"
    ],
    "g": "Khách đang giận. Xử lý.",
    "o": [
     {
      "t": "ok",
      "l": [
       "真的很抱歉，讓您久等了，我馬上幫您做。",
       "Zhēn de hěn bào qiàn, ràng nín jiǔ děng le, wǒ mǎ shàng bāng nín zuò.",
       "Thật sự xin lỗi vì để chị đợi lâu, em làm ngay cho chị ạ."
      ],
      "rel": 1,
      "go": "q5",
      "nat": [
       "不好意思讓您久等，馬上好！",
       "Bù hǎo yì si ràng nín jiǔ děng, mǎ shàng hǎo!",
       "馬上好 (xong ngay) là câu cửa miệng ở quán đồ uống."
      ]
     },
     {
      "t": "off",
      "l": [
       "今天客人很多，沒辦法。",
       "Jīn tiān kè rén hěn duō, méi bàn fǎ.",
       "Hôm nay đông khách, chịu thôi ạ."
      ],
      "rel": -1,
      "r": [
       "那也不能讓我一直等啊！",
       "Nà yě bù néng ràng wǒ yì zhí děng a!",
       "Thế cũng không thể bắt tôi đợi mãi chứ!"
      ],
      "why": "沒辦法 nghe như phủi trách nhiệm. Xin lỗi trước, nói lý do sau, rồi nói bạn sẽ làm gì."
     },
     {
      "t": "bad",
      "l": [
       "沒關係，您慢慢等。",
       "Méi guān xi, nín màn màn děng.",
       "Không sao, chị cứ từ từ đợi."
      ],
      "rel": -1,
      "r": [
       "我還要慢慢等？！",
       "Wǒ hái yào màn màn děng?!",
       "Tôi còn phải từ từ đợi nữa á?!"
      ],
      "why": "慢慢 + động từ là mời ai cứ thong thả (慢慢吃). Với người đang đợi lâu thì thành trêu tức."
     }
    ],
    "pl": "Quán Nguyệt Hà · 11:45"
   },
   "q5": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "算了，我趕時間，可以退錢嗎？",
     "Suàn le, wǒ gǎn shí jiān, kě yǐ tuì qián ma?",
     "Thôi, tôi đang vội, trả lại tiền được không?"
    ],
    "g": "Giữ khách hay trả tiền?",
    "o": [
     {
      "t": "ok",
      "l": [
       "可以，錢退給您。這杯算我們請您的，已經好了。",
       "Kě yǐ, qián tuì gěi nín. Zhè bēi suàn wǒ mén qǐng nín de, yǐ jīng hǎo le.",
       "Được ạ, em gửi lại tiền. Ly này quán mời chị, làm xong rồi ạ."
      ],
      "rel": 3,
      "go": "q6",
      "r": [
       "……你們的態度真好。我下次會再來。",
       "… nǐ mén de tài dù zhēn hǎo. Wǒ xià cì huì zài lái.",
       "…Quán các bạn dễ thương thật. Lần sau tôi sẽ quay lại."
      ],
      "set": "khach",
      "nat": [
       "可以喔，這杯也請您喝，真的不好意思。",
       "Kě yǐ o, zhè bēi yě qǐng nín hē, zhēn de bù hǎo yì si.",
       "請您喝 = mời anh chị uống, quán trả."
      ]
     },
     {
      "t": "ok",
      "l": [
       "可以，請稍等，我現在幫您退。",
       "Kě yǐ, qǐng shāo děng, wǒ xiàn zài bāng nín tuì.",
       "Được ạ, chị chờ chút, em trả lại ngay."
      ],
      "rel": 1,
      "go": "q6",
      "r": [
       "好，謝謝。",
       "Hǎo, xiè xie.",
       "Được, cảm ơn."
      ]
     },
     {
      "t": "bad",
      "l": [
       "不行，已經收錢了。",
       "Bù xíng, yǐ jīng shōu qián le.",
       "Không được, đã thu tiền rồi."
      ],
      "rel": -2,
      "r": [
       "那請你們老闆出來！",
       "Nà qǐng nǐ mén lǎo bǎn chū lái!",
       "Vậy gọi ông chủ ra đây!"
      ],
      "why": "Lỗi do quán làm chậm mà từ chối thẳng thì khách càng giận. 退錢 là trả lại tiền."
     }
    ],
    "pl": "Quán Nguyệt Hà · 11:45"
   },
   "q6": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "你好，我姓陳，這是我的名片。老闆在嗎？",
     "Nǐ hǎo, wǒ xìng Chén, zhè shì wǒ de míng piàn. Lǎo bǎn zài ma?",
     "Chào cậu, tôi họ Trần, đây là danh thiếp của tôi. Ông chủ có ở đây không?"
    ],
    "g": "Tiếp người lạ mặc vest.",
    "o": [
     {
      "t": "ok",
      "l": [
       "您好，請問您有跟老闆約嗎？",
       "Nín hǎo, qǐng wèn nín yǒu gēn lǎo bǎn yuē ma?",
       "Chào ông, ông có hẹn trước với ông chủ không ạ?"
      ],
      "rel": 1,
      "go": "q7",
      "r": [
       "沒有約，不過他認識我。",
       "Méi yǒu yuē, bú guò tā rèn shì wǒ.",
       "Không hẹn, nhưng ông ấy biết tôi."
      ],
      "nat": [
       "陳先生您好，請問有約嗎？",
       "Chén xiān shēng nín hǎo, qǐng wèn yǒu yuē ma?",
       "Nhắc lại họ của khách ngay là phép lịch sự."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您請坐，我去跟老闆說一聲。",
       "Nín qǐng zuò, wǒ qù gēn lǎo bǎn shuō yì shēng.",
       "Mời ông ngồi, cháu vào báo ông chủ một tiếng."
      ],
      "rel": 1,
      "go": "q7",
      "r": [
       "謝謝，我等他。",
       "Xiè xie, wǒ děng tā.",
       "Cảm ơn, tôi đợi ông ấy."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我不姓陳。",
       "Wǒ bú xìng Chén.",
       "Cháu không phải họ Trần."
      ],
      "rel": 0,
      "r": [
       "我知道，姓陳的是我。",
       "Wǒ zhī dào, xìng Chén de shì wǒ.",
       "Tôi biết, người họ Trần là tôi."
      ],
      "why": "我姓陳 là ông ấy tự giới thiệu. Khi nhận danh thiếp, nên nhận bằng hai tay và chào 陳先生，您好."
     }
    ],
    "nar": "Qua giờ đông khách. Một người mặc vest đặt danh thiếp lên quầy: công ty xây dựng Thần Quang.",
    "pl": "Quán Nguyệt Hà · 14:20"
   },
   "q7": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "他的公司想買這棟房子。你去跟他說，我不在。",
     "Tā de gōng sī xiǎng mǎi zhè dòng fáng zi. Nǐ qù gēn tā shuō, wǒ bú zài.",
     "Công ty ông ta muốn mua tòa nhà này. Cháu ra bảo là chú không có ở đây."
    ],
    "g": "Ông chủ nhờ nói dối. Bạn xử lý sao?",
    "o": [
     {
      "t": "ok",
      "l": [
       "老闆，我覺得直接跟他說比較好。",
       "Lǎo bǎn, wǒ jué de zhí jiē gēn tā shuō bǐ jiào hǎo.",
       "Chú ơi, cháu thấy nói thẳng với ông ấy thì hơn."
      ],
      "rel": 2,
      "go": "q8",
      "r": [
       "……你說得對，躲也沒有用。",
       "… nǐ shuō de duì, duǒ yě méi yǒu yòng.",
       "…Cháu nói đúng, trốn cũng chẳng ích gì."
      ],
      "set": "thang",
      "nat": [
       "要不要直接跟他講清楚？",
       "Yào bú yào zhí jiē gēn tā jiǎng qīng chu?",
       "要不要 + động từ là cách góp ý nhẹ, hợp khi nói với cấp trên."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我跟他說您現在不方便，請他留話，好嗎？",
       "Wǒ gēn tā shuō nín xiàn zài bù fāng biàn, qǐng tā liú huà, hǎo ma?",
       "Cháu nói là chú đang không tiện, nhờ ông ấy để lại lời nhắn, được không ạ?"
      ],
      "rel": 1,
      "go": "q8",
      "r": [
       "好，這樣說比較好。",
       "Hǎo, zhè yàng shuō bǐ jiào hǎo.",
       "Ừ, nói thế hay hơn."
      ]
     },
     {
      "t": "bad",
      "l": [
       "陳先生，老闆說他不在！",
       "Chén xiān shēng, lǎo bǎn shuō tā bú zài!",
       "Ông Trần ơi, ông chủ bảo là ông ấy không có ở đây!"
      ],
      "rel": -1,
      "r": [
       "你這樣說，他就知道我在了！",
       "Nǐ zhè yàng shuō, tā jiù zhī dào wǒ zài le!",
       "Cháu nói thế thì ông ta biết chú ở đây rồi!"
      ],
      "why": "\"Ông chủ nói ông ấy không có đây\" tự lộ ra là ông có ở đây. Cách khéo: 老闆現在不方便."
     }
    ],
    "nar": "Bạn vào bếp báo. Ông Chu thở dài, hạ giọng.",
    "pl": "Quán Nguyệt Hà · 14:20"
   },
   "q8": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "請轉告老闆，月底以前要決定，不然房租會漲。",
     "Qǐng zhuǎn gào lǎo bǎn, yuè dǐ yǐ qián yào jué dìng, bù rán fáng zū huì zhǎng.",
     "Nhờ chuyển lời với ông chủ, phải quyết định trước cuối tháng, nếu không tiền thuê sẽ tăng."
    ],
    "g": "Xác nhận lời nhắn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，月底以前決定，不然房租會漲，對嗎？",
       "Hǎo, yuè dǐ yǐ qián jué dìng, bù rán fáng zū huì zhǎng, duì ma?",
       "Vâng, quyết định trước cuối tháng, nếu không tiền thuê sẽ tăng, đúng không ạ?"
      ],
      "rel": 1,
      "go": "q9",
      "r": [
       "對，麻煩你了。",
       "Duì, má fan nǐ le.",
       "Đúng, phiền cậu."
      ],
      "nat": [
       "好，我會轉告他，月底以前給您答覆。",
       "Hǎo, wǒ huì zhuǎn gào tā, yuè dǐ yǐ qián gěi nín dá fù.",
       "答覆 (hồi đáp) là từ hay dùng trong công việc."
      ]
     },
     {
      "t": "off",
      "l": [
       "好，月底房租會漲。",
       "Hǎo, yuè dǐ fáng zū huì zhǎng.",
       "Vâng, cuối tháng tiền thuê sẽ tăng."
      ],
      "rel": 0,
      "r": [
       "不一定，是沒有決定才會漲。",
       "Bù yí dìng, shì méi yǒu jué dìng cái huì zhǎng.",
       "Không hẳn, không quyết định thì mới tăng."
      ],
      "why": "不然 = nếu không thì. Bỏ mất điều kiện là đổi hẳn nghĩa lời nhắn."
     },
     {
      "t": "bad",
      "l": [
       "好，我來決定。",
       "Hǎo, wǒ lái jué dìng.",
       "Vâng, để cháu quyết định."
      ],
      "rel": 0,
      "r": [
       "不是你決定，是請你轉告老闆。",
       "Bú shì nǐ jué dìng, shì qǐng nǐ zhuǎn gào lǎo bǎn.",
       "Không phải cậu quyết định, tôi nhờ cậu chuyển lời."
      ],
      "why": "轉告 = chuyển lời cho người khác."
     }
    ],
    "pl": "Quán Nguyệt Hà · 14:20"
   },
   "q9": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "這家店開了十五年。沒有了它，何爺爺星期五要去哪裡？",
     "Zhè jiā diàn kāi le shí wǔ nián. Méi yǒu le tā, Hé yé ye xīng qí wǔ yào qù nǎ lǐ?",
     "Quán này mở mười lăm năm rồi. Không còn nó, thứ Sáu ông Hà biết đi đâu?"
    ],
    "g": "An ủi và nghĩ cách.",
    "o": [
     {
      "t": "ok",
      "l": [
       "很多客人都喜歡這裡，我們可以請他們幫忙。",
       "Hěn duō kè rén dōu xǐ huān zhè lǐ, wǒ mén kě yǐ qǐng tā mén bāng máng.",
       "Nhiều khách thích nơi này lắm, mình có thể nhờ họ giúp."
      ],
      "rel": 2,
      "go": "q10",
      "r": [
       "客人？……我從來沒想過。",
       "Kè rén?… wǒ cóng lái méi xiǎng guò.",
       "Khách à?… Chú chưa bao giờ nghĩ tới."
      ],
      "set": "ykien",
      "nat": [
       "別擔心啦，我們一起想辦法。",
       "Bié dān xīn la, wǒ mén yì qǐ xiǎng bàn fǎ.",
       "一起想辦法 (cùng nghĩ cách) cho thấy bạn đứng cùng phía."
      ]
     },
     {
      "t": "ok",
      "l": [
       "別擔心，一定還有別的辦法。",
       "Bié dān xīn, yí dìng hái yǒu bié de bàn fǎ.",
       "Chú đừng lo, chắc chắn còn cách khác."
      ],
      "rel": 1,
      "go": "q10",
      "r": [
       "希望是這樣。",
       "Xī wàng shì zhè yàng.",
       "Mong là vậy."
      ]
     },
     {
      "t": "off",
      "l": [
       "您可以開一家新的。",
       "Nín kě yǐ kāi yì jiā xīn de.",
       "Chú mở quán mới cũng được mà."
      ],
      "rel": 0,
      "r": [
       "這不只是一家店，是大家的回憶。",
       "Zhè bù zhǐ shì yì jiā diàn, shì dà jiā de huí yì.",
       "Đây không chỉ là một quán, mà là kỷ niệm của mọi người."
      ],
      "why": "Khi ai đang buồn, đưa giải pháp nhanh quá nghe thiếu đồng cảm. Mở lời bằng 我了解 hoặc 別擔心 trước."
     }
    ],
    "nar": "Quán đóng cửa. Ông Chu lau đi lau lại một chiếc tách đã sạch.",
    "pl": "Quán Nguyệt Hà · 21:30"
   },
   "q10": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "聽說陳先生又來了？我朋友阿寶在他們公司上班。",
     "Tīng shuō Chén xiān shēng yòu lái le? Wǒ péng you Ā Bǎo zài tā mén gōng sī shàng bān.",
     "Nghe nói ông Trần lại tới à? Bạn mình là A Bảo làm ở công ty đó."
    ],
    "g": "Tận dụng tin này.",
    "o": [
     {
      "t": "ok",
      "l": [
       "真的？你可以幫我們約他出來聊聊嗎？",
       "Zhēn de? Nǐ kě yǐ bāng wǒ mén yuē tā chū lái liáo liao ma?",
       "Thật à? Bạn hẹn cậu ấy ra nói chuyện giúp bọn mình được không?"
      ],
      "rel": 1,
      "go": "q11",
      "r": [
       "可以啊，他人很好。",
       "Kě yǐ a, tā rén hěn hǎo.",
       "Được chứ, cậu ấy tốt lắm."
      ],
      "nat": [
       "真假？可以幫我們約他嗎？",
       "Zhēn jiǎ? Kě yǐ bāng wǒ mén yuē tā ma?",
       "真假？(thật hay đùa?) là tiếng lóng người trẻ Đài Loan rất hay nhắn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "他知道這家店的事嗎？",
       "Tā zhī dào zhè jiā diàn de shì ma?",
       "Cậu ấy có biết chuyện quán này không?"
      ],
      "rel": 1,
      "go": "q11",
      "r": [
       "應該還不知道，他是新來的。",
       "Yīng gāi hái bù zhī dào, tā shì xīn lái de.",
       "Chắc chưa biết, cậu ấy mới vào."
      ]
     },
     {
      "t": "bad",
      "l": [
       "阿寶多少錢？",
       "Ā Bǎo duō shǎo qián?",
       "A Bảo bao nhiêu tiền?"
      ],
      "rel": 0,
      "r": [
       "他是人，不是東西啦！",
       "Tā shì rén, bú shì dōng xi la!",
       "Cậu ấy là người, có phải đồ vật đâu!"
      ],
      "why": "阿 + tên là cách gọi thân mật tên người: 阿寶, 阿海."
     }
    ],
    "pl": "Tin nhắn · 21:50"
   },
   "q11": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "今天辛苦了。你覺得我們第一步要做什麼？",
     "Jīn tiān xīn kǔ le. Nǐ jué de wǒ mén dì yī bù yào zuò shén me?",
     "Hôm nay vất vả rồi. Cháu nghĩ bước đầu tiên mình nên làm gì?"
    ],
    "g": "Quyết định của bạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我來寫一封信給客人，貼在門口。",
       "Wǒ lái xiě yì fēng xìn gěi kè rén, tiē zài mén kǒu.",
       "Để cháu viết một lá thư cho khách, dán ở cửa."
      ],
      "rel": 3,
      "go": "eG",
      "nat": [
       "我寫封信貼在門口好了。",
       "Wǒ xiě fēng xìn tiē zài mén kǒu hǎo le.",
       "好了 ở cuối câu là chốt một đề nghị."
      ]
     },
     {
      "t": "ok",
      "l": [
       "先跟房東談談看，了解他的想法。",
       "Xiān gēn fáng dōng tán tan kàn, liǎo jiě tā de xiǎng fǎ.",
       "Nói chuyện thử với chủ nhà trước, tìm hiểu ý ông ấy."
      ],
      "rel": 2,
      "go": "eH"
     },
     {
      "t": "off",
      "l": [
       "第一步是回家睡覺。",
       "Dì yī bù shì huí jiā shuì jué.",
       "Bước đầu tiên là về nhà ngủ ạ."
      ],
      "rel": 0,
      "r": [
       "哈哈，也對。可是睡覺以前，再想一想。",
       "Hā hā, yě duì. Kě shì shuì jué yǐ qián, zài xiǎng yì xiǎng.",
       "Ha ha, cũng đúng. Nhưng trước khi ngủ, nghĩ thêm chút đi."
      ],
      "why": "Đùa thì được, nhưng ông chủ đang hỏi thật. Trả lời bằng 先…… (trước hết…) để nêu một việc cụ thể."
     }
    ],
    "pl": "Quán Nguyệt Hà · 21:30"
   },
   "eG": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "「請留下我們的咖啡館」……寫得真好。",
     "“qǐng liú xià wǒ mén de kā fēi guǎn”… xiě de zhēn hǎo.",
     "\"Xin hãy giữ lại quán cà phê của chúng tôi\"… viết hay lắm."
    ],
    "end": [
     "Lá thư trước cửa",
     "Sáng hôm sau, dưới lá thư đã có mười hai chữ ký. Chữ ký đầu tiên viết run run: 何."
    ],
    "pl": "Quán Nguyệt Hà · 21:30"
   },
   "eH": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "好，我明天就打電話給房東。你陪我去吧。",
     "Hǎo, wǒ míng tiān jiù dǎ diàn huà gěi fáng dōng. Nǐ péi wǒ qù ba.",
     "Được, mai chú gọi cho chủ nhà. Cháu đi cùng chú nhé."
    ],
    "end": [
     "Một cuộc gọi khó",
     "Ông Chu tìm trong ngăn kéo tờ hợp đồng cũ. Người đứng tên chủ nhà mang một cái tên bạn từng nghe: 林."
    ],
    "pl": "Quán Nguyệt Hà · 21:30"
   }
  },
  "voc": [
   [
    "請假",
    "qǐng jiǎ",
    "xin nghỉ",
    "B2"
   ],
   [
    "刷卡",
    "shuā kǎ",
    "quẹt thẻ",
    "B1"
   ],
   [
    "抱歉",
    "bào qiàn",
    "xin lỗi, lấy làm tiếc",
    "B2"
   ],
   [
    "態度",
    "tài dù",
    "thái độ",
    "B2"
   ],
   [
    "名片",
    "míng piàn",
    "danh thiếp",
    "B2"
   ],
   [
    "轉告",
    "zhuǎn gào",
    "chuyển lời",
    "C1"
   ],
   [
    "不然",
    "bù rán",
    "nếu không thì",
    "C1"
   ],
   [
    "回憶",
    "huí yì",
    "kỷ niệm",
    "C1"
   ]
  ]
 },
 "bao": {
  "start": "b1",
  "nodes": {
   "b1": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "你就是新來的阿寶吧？我是小傑，坐你隔壁。",
     "Nǐ jiù shì xīn lái de Ā Bǎo ba? Wǒ shì Xiǎo Jié, zuò nǐ gé bì.",
     "Cậu là A Bảo mới vào phải không? Mình là Tiểu Kiệt, ngồi cạnh cậu."
    ],
    "g": "Chào đồng nghiệp mới.",
    "o": [
     {
      "t": "ok",
      "l": [
       "你好，我是阿寶，請多多指教！",
       "Nǐ hǎo, wǒ shì Ā Bǎo, qǐng duō duō zhǐ jiào!",
       "Chào cậu, mình là A Bảo, mong cậu chỉ giúp nhiều!"
      ],
      "rel": 1,
      "go": "b2",
      "r": [
       "別客氣，有問題就問我。",
       "Bié kè qì, yǒu wèn tí jiù wèn wǒ.",
       "Đừng khách sáo, có gì cứ hỏi mình."
      ],
      "nat": [
       "你好你好，我是阿寶，再麻煩你了！",
       "Nǐ hǎo nǐ hǎo, wǒ shì Ā Bǎo, zài má fan nǐ le!",
       "再麻煩你了 là câu nhờ cậy trước, rất thường nghe ở công sở."
      ]
     },
     {
      "t": "off",
      "l": [
       "對，你要教我。",
       "Duì, nǐ yào jiāo wǒ.",
       "Đúng, cậu phải dạy mình."
      ],
      "rel": 0,
      "r": [
       "哈哈，好啊，不過先讓我喝杯咖啡。",
       "Hā hā, hǎo a, bú guò xiān ràng wǒ hē bēi kā fēi.",
       "Ha ha, được thôi, nhưng để mình uống ly cà phê đã."
      ],
      "why": "你要教我 nghe như ra lệnh. Câu quen thuộc khi mới vào làm là 請多多指教."
     },
     {
      "t": "bad",
      "l": [
       "隔壁是誰？",
       "Gé bì shì shuí?",
       "Bên cạnh là ai?"
      ],
      "rel": 0,
      "r": [
       "隔壁就是我啊！",
       "Gé bì jiù shì wǒ a!",
       "Bên cạnh chính là mình đây!"
      ],
      "why": "坐你隔壁 = ngồi ngay cạnh cậu. 隔壁 là bên cạnh, sát vách."
     }
    ],
    "nar": "Bạn là 阿寶, hôm nay bắt đầu đi làm ở một công ty xây dựng tại Đài Bắc.",
    "pl": "Công ty Thần Quang · thứ Hai, 9:00"
   },
   "b2": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "九點半要開會，陳經理最討厭人家遲到。",
     "Jiǔ diǎn bàn yào kāi huì, Chén jīng lǐ zuì tǎo yàn rén jiā chí dào.",
     "Chín rưỡi họp, trưởng phòng Trần ghét nhất ai đến muộn."
    ],
    "g": "Chuẩn bị cho cuộc họp.",
    "o": [
     {
      "t": "ok",
      "l": [
       "謝謝提醒！會議室在幾樓？",
       "Xiè xie tí xǐng! Huì yì shì zài jǐ lóu?",
       "Cảm ơn cậu nhắc! Phòng họp ở tầng mấy?"
      ],
      "rel": 1,
      "go": "b3",
      "r": [
       "五樓，我帶你去。",
       "Wǔ lóu, wǒ dài nǐ qù.",
       "Tầng năm, mình dẫn cậu đi."
      ],
      "nat": [
       "謝啦！會議室在哪？",
       "Xiè la! Huì yì shì zài nǎ?",
       "謝啦 và 在哪 dùng với đồng nghiệp ngang hàng."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我需要準備什麼嗎？",
       "Wǒ xū yào zhǔn bèi shén me ma?",
       "Mình có cần chuẩn bị gì không?"
      ],
      "rel": 1,
      "go": "b3",
      "r": [
       "帶筆電就好，第一次先聽。",
       "Dài bǐ diàn jiù hǎo, dì yī cì xiān tīng.",
       "Mang laptop là được, lần đầu cứ nghe đã."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我也討厭陳經理。",
       "Wǒ yě tǎo yàn Chén jīng lǐ.",
       "Mình cũng ghét trưởng phòng Trần."
      ],
      "rel": -1,
      "r": [
       "噓！小聲一點，他在你後面！",
       "Xū! Xiǎo shēng yì diǎn, tā zài nǐ hòu miàn!",
       "Suỵt! Nhỏ thôi, ông ấy đứng sau cậu kìa!"
      ],
      "why": "Câu gốc: ông Trần ghét người đến muộn (人家 = người ta), không phải mọi người ghét ông Trần."
     }
    ],
    "pl": "Công ty Thần Quang · 9:20"
   },
   "b3": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "阿寶，你對這個計畫有什麼看法？",
     "Ā Bǎo, nǐ duì zhè ge jì huà yǒu shén me kàn fǎ?",
     "A Bảo, cậu có ý kiến gì về dự án này?"
    ],
    "g": "Bị hỏi bất ngờ. Trả lời khéo.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我想先去現場看看，跟附近的居民聊一聊。",
       "Wǒ xiǎng xiān qù xiàn chǎng kàn kan, gēn fù jìn de jū mín liáo yì liáo.",
       "Tôi muốn đến tận nơi xem trước, nói chuyện với dân quanh đó."
      ],
      "rel": 2,
      "go": "b4",
      "r": [
       "很好，那這件事就交給你。",
       "Hěn hǎo, nà zhè jiàn shì jiù jiāo gěi nǐ.",
       "Tốt lắm, vậy giao việc này cho cậu."
      ],
      "set": "hientruong",
      "nat": [
       "我可以先去現場了解一下狀況嗎？",
       "Wǒ kě yǐ xiān qù xiàn chǎng liǎo jiě yí xià zhuàng kuàng ma?",
       "了解一下狀況 (nắm tình hình) là cụm công sở rất hay dùng."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我剛來，還不太了解，可以先看資料嗎？",
       "Wǒ gāng lái, hái bú tài liǎo jiě, kě yǐ xiān kàn zī liào ma?",
       "Tôi mới vào, chưa nắm rõ, cho tôi xem tài liệu trước được không ạ?"
      ],
      "rel": 1,
      "go": "b4",
      "r": [
       "可以，小傑會寄給你。看完去現場走一趟。",
       "Kě yǐ, Xiǎo Jié huì jì gěi nǐ. Kàn wán qù xiàn chǎng zǒu yí tàng.",
       "Được, Tiểu Kiệt sẽ gửi cho cậu. Xem xong thì tới tận nơi một chuyến."
      ]
     },
     {
      "t": "off",
      "l": [
       "我沒有看法。",
       "Wǒ méi yǒu kàn fǎ.",
       "Tôi không có ý kiến gì."
      ],
      "rel": -1,
      "go": "b4",
      "r": [
       "下次開會以前，請先準備。",
       "Xià cì kāi huì yǐ qián, qǐng xiān zhǔn bèi.",
       "Lần sau trước khi họp, hãy chuẩn bị trước."
      ],
      "why": "沒有看法 nghe như không quan tâm. Mới vào thì nói 我還不太了解，想先看看資料."
     }
    ],
    "pl": "Công ty Thần Quang · 9:30",
    "pre": [
     {
      "who": "chen",
      "l": [
       "大家早。這是月河街的計畫。",
       "Dà jiā zǎo. Zhè shì Yuè Hé jiē de jì huà.",
       "Chào mọi người. Đây là dự án phố Nguyệt Hà."
      ]
     },
     {
      "who": "chen",
      "l": [
       "我們想拆掉舊房子，蓋一棟新大樓。",
       "Wǒ mén xiǎng chāi diào jiù fáng zi, gài yí dòng xīn dà lóu.",
       "Chúng ta muốn phá nhà cũ, xây một tòa nhà mới."
      ]
     }
    ]
   },
   "b4": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "麻煩你寫一份報告，星期五以前給我。",
     "Má fan nǐ xiě yí fèn bào gào, xīng qí wǔ yǐ qián gěi wǒ.",
     "Phiền cậu viết một bản báo cáo, đưa tôi trước thứ Sáu."
    ],
    "g": "Nhận việc, chốt thời hạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好的，我星期四下班以前寄給您。",
       "Hǎo de, wǒ xīng qí sì xià bān yǐ qián jì gěi nín.",
       "Vâng, tôi sẽ gửi trước khi tan làm thứ Năm."
      ],
      "rel": 2,
      "go": "b5",
      "r": [
       "很好，我喜歡準時的人。",
       "Hěn hǎo, wǒ xǐ huān zhǔn shí de rén.",
       "Tốt, tôi thích người đúng hẹn."
      ],
      "nat": [
       "沒問題，星期四下班前給您。",
       "Méi wèn tí, xīng qí sì xià bān qián gěi nín.",
       "下班前 ngắn gọn hơn 下班以前."
      ]
     },
     {
      "t": "off",
      "l": [
       "我盡量。",
       "Wǒ jǐn liàng.",
       "Tôi sẽ cố."
      ],
      "rel": 0,
      "r": [
       "「盡量」是什麼時候？請給我一個確定的時間。",
       "“jǐn liàng” shì shén me shí hòu? Qǐng gěi wǒ yí ge què dìng de shí jiān.",
       "\"Cố\" là khi nào? Cho tôi một thời gian chắc chắn."
      ],
      "why": "我盡量 (tôi cố) nghe không chắc chắn. Với cấp trên nên nói rõ ngày giờ."
     },
     {
      "t": "bad",
      "l": [
       "好，我星期五開始寫。",
       "Hǎo, wǒ xīng qí wǔ kāi shǐ xiě.",
       "Vâng, thứ Sáu tôi bắt đầu viết."
      ],
      "rel": -1,
      "r": [
       "星期五就要給我了！",
       "Xīng qí wǔ jiù yào gěi wǒ le!",
       "Thứ Sáu là phải đưa tôi rồi!"
      ],
      "why": "星期五以前 = trước thứ Sáu, tức là hạn chót chứ không phải ngày bắt đầu."
     }
    ],
    "pl": "Công ty Thần Quang · 10:15"
   },
   "b5": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "要一起訂便當嗎？排骨還是雞腿？",
     "Yào yì qǐ dìng biàn dāng ma? Pái gǔ hái shì jī tuǐ?",
     "Đặt cơm hộp chung không? Sườn hay đùi gà?"
    ],
    "g": "Đặt cơm trưa.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我要雞腿的，多少錢？",
       "Wǒ yào jī tuǐ de, duō shǎo qián?",
       "Mình lấy đùi gà, bao nhiêu tiền?"
      ],
      "rel": 1,
      "go": "b6",
      "r": [
       "一百二，我先幫你付。",
       "Yì bǎi èr, wǒ xiān bāng nǐ fù.",
       "Một trăm hai, mình trả giúp trước."
      ],
      "nat": [
       "雞腿好了，等等給你錢。",
       "Jī tuǐ hǎo le, děng děng gěi nǐ qián.",
       "好了 = \"chọn cái này đi\". 等等 = lát nữa."
      ]
     },
     {
      "t": "ok",
      "l": [
       "有素食的嗎？我吃素。",
       "Yǒu sù shí de ma? Wǒ chī sù.",
       "Có đồ chay không? Mình ăn chay."
      ],
      "rel": 1,
      "go": "b6",
      "r": [
       "有，我幫你訂素的。",
       "Yǒu, wǒ bāng nǐ dìng sù de.",
       "Có, mình đặt phần chay cho cậu."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我要還是。",
       "Wǒ yào hái shì.",
       "Mình lấy \"hay là\"."
      ],
      "rel": 0,
      "r": [
       "「還是」不能吃啦！",
       "“hái shì” bù néng chī la!",
       "\"Hay là\" có ăn được đâu!"
      ],
      "why": "A 還是 B: phải chọn A hoặc B."
     }
    ],
    "pl": "Tin nhắn · 11:40"
   },
   "b6": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "歡迎光臨！咦，阿寶？好久不見！你怎麼會來這裡？",
     "Huān yíng guāng lín! Yí, Ā Bǎo? Hǎo jiǔ bú jiàn! Nǐ zěn me huì lái zhè lǐ?",
     "Chào mừng quý khách! Ơ, A Bảo? Lâu rồi không gặp! Sao cậu lại tới đây?"
    ],
    "g": "Gặp lại bạn cũ. Nói thật hay không?",
    "o": [
     {
      "t": "ok",
      "l": [
       "好久不見！老實說，我是為了工作來的。",
       "Hǎo jiǔ bú jiàn! Lǎo shí shuō, wǒ shì wèi le gōng zuò lái de.",
       "Lâu rồi không gặp! Nói thật, mình tới vì công việc."
      ],
      "rel": 2,
      "go": "b7",
      "r": [
       "喔……是月河街的計畫嗎？謝謝你跟我說實話。",
       "O… shì Yuè Hé jiē de jì huà ma? Xiè xie nǐ gēn wǒ shuō shí huà.",
       "Ồ… là dự án phố Nguyệt Hà à? Cảm ơn cậu đã nói thật."
      ],
      "set": "thatlong",
      "nat": [
       "好久不見！其實我是來工作的。",
       "Hǎo jiǔ bú jiàn! Qí shí wǒ shì lái gōng zuò de.",
       "其實 (thật ra) nhẹ nhàng hơn 老實說."
      ]
     },
     {
      "t": "off",
      "l": [
       "我只是路過。",
       "Wǒ zhǐ shì lù guò.",
       "Mình chỉ đi ngang qua thôi."
      ],
      "rel": -1,
      "go": "b7",
      "r": [
       "是嗎？可是你手上拿著這條街的地圖耶。",
       "Shì ma? Kě shì nǐ shǒu shàng ná zhe zhè tiáo jiē de dì tú ye.",
       "Thế à? Nhưng tay cậu đang cầm bản đồ con phố này mà."
      ],
      "why": "路過 là đi ngang qua. Câu đúng, nhưng lời nói dối bị lộ ngay, và Tiểu Tình bớt tin bạn."
     },
     {
      "t": "bad",
      "l": [
       "我不見了。",
       "Wǒ bú jiàn le.",
       "Mình bị mất tích."
      ],
      "rel": 0,
      "r": [
       "你不是在這裡嗎？",
       "Nǐ bú shì zài zhè lǐ ma?",
       "Cậu đang ở đây còn gì?"
      ],
      "why": "好久不見 là \"lâu rồi không gặp\". Còn 我不見了 là \"tôi biến mất rồi\"."
     }
    ],
    "nar": "Bạn tới phố Nguyệt Hà. Quán cà phê nhỏ nằm ngay giữa khu đất trong bản đồ.",
    "pl": "Quán Nguyệt Hà · thứ Tư, 15:00"
   },
   "b7": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "你是那家公司的人？不用說了，我不賣。",
     "Nǐ shì nà jiā gōng sī de rén? Bú yòng shuō le, wǒ bú mài.",
     "Cậu là người công ty đó? Khỏi nói, tôi không bán."
    ],
    "g": "Ông chủ đang gay gắt.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我不是來勸您的，我想先聽聽您的想法。",
       "Wǒ bú shì lái quàn nín de, wǒ xiǎng xiān tīng ting nín de xiǎng fǎ.",
       "Cháu không tới để thuyết phục, cháu muốn nghe suy nghĩ của chú trước."
      ],
      "rel": 3,
      "go": "b8",
      "r": [
       "……坐吧。你要喝什麼？",
       "… zuò ba. Nǐ yào hē shén me?",
       "…Ngồi đi. Cháu uống gì?"
      ],
      "nat": [
       "我今天只是想聽聽您怎麼想。",
       "Wǒ jīn tiān zhǐ shì xiǎng tīng ting nín zěn me xiǎng.",
       "只是想 (chỉ muốn) làm người nghe bớt đề phòng."
      ]
     },
     {
      "t": "off",
      "l": [
       "可是我們給的價錢很高。",
       "Kě shì wǒ mén gěi de jià qián hěn gāo.",
       "Nhưng bên cháu trả giá rất cao."
      ],
      "rel": -1,
      "r": [
       "你以為什麼都可以用錢買嗎？",
       "Nǐ yǐ wèi shén me dōu kě yǐ yòng qián mǎi ma?",
       "Cậu tưởng cái gì cũng mua được bằng tiền à?"
      ],
      "why": "Người ta vừa từ chối mà nói ngay chuyện tiền sẽ làm căng thêm. Lắng nghe trước: 我想聽聽您的想法."
     },
     {
      "t": "bad",
      "l": [
       "我也不賣。",
       "Wǒ yě bú mài.",
       "Cháu cũng không bán."
      ],
      "rel": 0,
      "r": [
       "你有什麼可以賣？",
       "Nǐ yǒu shén me kě yǐ mài?",
       "Cậu có gì để bán?"
      ],
      "why": "Ông nói 我不賣 (tôi không bán quán). 賣 (mài, bán) và 買 (mǎi, mua) rất dễ nhầm."
     }
    ],
    "nar": "Ông chủ quán nhìn tấm thẻ nhân viên trên áo bạn.",
    "pl": "Quán Nguyệt Hà · 15:10"
   },
   "b8": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "有位老先生，五年來每個星期五都在這裡等女兒。店拆了，他女兒要去哪裡找他？",
     "Yǒu wèi lǎo xiān shēng, wǔ nián lái měi ge xīng qí wǔ dōu zài zhè lǐ děng nǚ ér. Diàn chāi le, tā nǚ ér yào qù nǎ lǐ zhǎo tā?",
     "Có một ông cụ, năm năm nay thứ Sáu nào cũng ngồi đây chờ con gái. Quán bị phá, con gái biết tìm ông ở đâu?"
    ],
    "g": "Đáp lại câu chuyện.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我可以把這件事寫進報告裡嗎？",
       "Wǒ kě yǐ bǎ zhè jiàn shì xiě jìn bào gào lǐ ma?",
       "Cháu viết chuyện này vào báo cáo được không ạ?"
      ],
      "rel": 2,
      "go": "b9",
      "r": [
       "可以，但是請不要寫他的名字。",
       "Kě yǐ, dàn shì qǐng bú yào xiě tā de míng zì.",
       "Được, nhưng đừng ghi tên ông ấy."
      ],
      "set": "ghi",
      "nat": [
       "這件事我可以寫在報告裡嗎？",
       "Zhè jiàn shì wǒ kě yǐ xiě zài bào gào lǐ ma?",
       "Đưa điều đang nói (這件事) lên đầu câu là trật tự rất tự nhiên."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝您告訴我，我們公司都不知道這件事。",
       "Xiè xie nín gào sù wǒ, wǒ mén gōng sī dōu bù zhī dào zhè jiàn shì.",
       "Cảm ơn chú đã kể, công ty cháu không ai biết chuyện này."
      ],
      "rel": 1,
      "go": "b9",
      "r": [
       "現在你知道了。",
       "Xiàn zài nǐ zhī dào le.",
       "Giờ thì cháu biết rồi đấy."
      ]
     },
     {
      "t": "bad",
      "l": [
       "他可以換一家咖啡館等。",
       "Tā kě yǐ huàn yì jiā kā fēi guǎn děng.",
       "Ông ấy đổi quán khác chờ cũng được mà."
      ],
      "rel": -2,
      "r": [
       "他女兒只知道這一家啊。",
       "Tā nǚ ér zhǐ zhī dào zhè yì jiā a.",
       "Con gái ông ấy chỉ biết mỗi quán này thôi."
      ],
      "why": "換一家 = đổi quán khác. Câu đúng nhưng vô tâm, và bỏ lỡ ý chính của câu chuyện."
     }
    ],
    "pl": "Quán Nguyệt Hà · 15:30"
   },
   "b9": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "怎麼樣？老闆答應了嗎？經理一直在問。",
     "Zěn me yàng? Lǎo bǎn dā yìng le ma? Jīng lǐ yì zhí zài wèn.",
     "Sao rồi? Ông chủ đồng ý chưa? Trưởng phòng hỏi suốt."
    ],
    "g": "Báo cáo tình hình cho đồng nghiệp.",
    "o": [
     {
      "t": "ok",
      "l": [
       "還沒，事情比我們想的複雜。",
       "Hái méi, shì qíng bǐ wǒ mén xiǎng de fù zá.",
       "Chưa, chuyện phức tạp hơn mình nghĩ."
      ],
      "rel": 1,
      "go": "b10",
      "r": [
       "這樣啊……那你回來再說。",
       "Zhè yàng a… nà nǐ huí lái zài shuō.",
       "Vậy à… thế về rồi nói."
      ],
      "nat": [
       "還沒耶，比想像中複雜。",
       "Hái méi ye, bǐ xiǎng xiàng zhōng fù zá.",
       "比想像中 + tính từ (hơn mình tưởng) dùng được trong rất nhiều chuyện."
      ]
     },
     {
      "t": "off",
      "l": [
       "應該答應了吧。",
       "Yīng gāi dā yìng le ba.",
       "Chắc là đồng ý rồi."
      ],
      "rel": 0,
      "r": [
       "「應該」？我要跟經理說耶，到底有沒有？",
       "“yīng gāi”? Wǒ yào gēn jīng lǐ shuō ye, dào dǐ yǒu méi yǒu?",
       "\"Chắc là\"? Mình phải báo trưởng phòng đấy, rốt cuộc có hay không?"
      ],
      "why": "Chuyện công việc mà đoán mò dễ gây rắc rối. Nói đúng tình trạng: 還沒 hoặc 他還在考慮."
     },
     {
      "t": "bad",
      "l": [
       "他答應請我喝咖啡。",
       "Tā dā yìng qǐng wǒ hē kā fēi.",
       "Ông ấy đồng ý mời mình cà phê."
      ],
      "rel": 0,
      "r": [
       "我是問買房子的事！",
       "Wǒ shì wèn mǎi fáng zi de shì!",
       "Mình hỏi chuyện mua nhà mà!"
      ],
      "why": "答應 = đồng ý, nhận lời. Tiểu Kiệt hỏi về việc bán quán."
     }
    ],
    "pl": "Điện thoại · 17:00"
   },
   "b10": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "你為什麼建議留下咖啡館？請說明理由。",
     "Nǐ wèi shén me jiàn yì liú xià kā fēi guǎn? Qǐng shuō míng lǐ yóu.",
     "Vì sao cậu đề nghị giữ quán cà phê? Hãy nêu lý do."
    ],
    "g": "Bảo vệ ý kiến của bạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "與其拆掉，不如把咖啡館放進新大樓裡。",
       "Yǔ qí chāi diào, bù rú bǎ kā fēi guǎn fàng jìn xīn dà lóu lǐ.",
       "Thay vì phá đi, chi bằng đưa quán cà phê vào trong tòa nhà mới."
      ],
      "rel": 2,
      "go": "b11",
      "r": [
       "……這個想法我沒聽過，繼續說。",
       "… zhè ge xiǎng fǎ wǒ méi tīng guò, jì xù shuō.",
       "…Ý này tôi chưa nghe bao giờ, nói tiếp đi."
      ],
      "set": "yhay",
      "nat": [
       "與其拆掉，不如留下來，對公司也有好處。",
       "Yǔ qí chāi diào, bù rú liú xià lái, duì gōng sī yě yǒu hǎo chù.",
       "與其 A，不如 B là mẫu câu B2, rất được việc khi đề xuất."
      ]
     },
     {
      "t": "ok",
      "l": [
       "因為它對居民很重要，拆掉會影響公司的形象。",
       "Yīn wèi tā duì jū mín hěn zhòng yào, chāi diào huì yǐng xiǎng gōng sī de xíng xiàng.",
       "Vì nó rất quan trọng với người dân, phá đi sẽ ảnh hưởng hình ảnh công ty."
      ],
      "rel": 1,
      "go": "b11",
      "r": [
       "嗯，形象的確很重要。",
       "Ēn, xíng xiàng dí què hěn zhòng yào.",
       "Ừm, hình ảnh đúng là quan trọng."
      ]
     },
     {
      "t": "off",
      "l": [
       "因為他們的咖啡很好喝。",
       "Yīn wèi tā mén de kā fēi hěn hǎo hē.",
       "Vì cà phê ở đó rất ngon."
      ],
      "rel": 0,
      "r": [
       "好喝不是理由，請說重點。",
       "Hǎo hē bú shì lǐ yóu, qǐng shuō zhòng diǎn.",
       "Ngon không phải lý do, nói vào trọng tâm đi."
      ],
      "why": "Ý kiến cá nhân chưa đủ thuyết phục cấp trên. Nêu ảnh hưởng: 對……很重要, 會影響……."
     }
    ],
    "nar": "Bạn gửi báo cáo đúng hẹn. Chiều thứ Sáu, trưởng phòng gọi bạn vào.",
    "pl": "Công ty Thần Quang · thứ Sáu, 16:00"
   },
   "b11": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "你知道上面的人看了可能會不高興嗎？",
     "Nǐ zhī dào shàng miàn de rén kàn le kě néng huì bù gāo xìng ma?",
     "Cậu có biết cấp trên xem xong có thể sẽ không vui không?"
    ],
    "g": "Quyết định của bạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我知道，但是我願意負責。",
       "Wǒ zhī dào, dàn shì wǒ yuàn yì fù zé.",
       "Tôi biết, nhưng tôi sẵn sàng chịu trách nhiệm."
      ],
      "rel": 3,
      "go": "eI",
      "nat": [
       "我知道，有問題我負責。",
       "Wǒ zhī dào, yǒu wèn tí wǒ fù zé.",
       "有問題我負責: có gì tôi chịu. Ngắn và chắc."
      ]
     },
     {
      "t": "ok",
      "l": [
       "那我準備兩個方案，讓他們選。",
       "Nà wǒ zhǔn bèi liǎng ge fāng àn, ràng tā mén xuǎn.",
       "Vậy tôi chuẩn bị hai phương án để họ chọn."
      ],
      "rel": 2,
      "go": "eJ"
     },
     {
      "t": "bad",
      "l": [
       "上面的人是住在樓上嗎？",
       "Shàng miàn de rén shì zhù zài lóu shàng ma?",
       "Người ở trên là sống ở tầng trên ạ?"
      ],
      "rel": 0,
      "r": [
       "……我是說總經理。",
       "… wǒ shì shuō zǒng jīng lǐ.",
       "…Ý tôi là tổng giám đốc."
      ],
      "why": "上面的人 trong công ty là cấp trên, không phải người ở tầng trên."
     }
    ],
    "pl": "Công ty Thần Quang · 16:20"
   },
   "eI": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "好。下個月的會議，你自己上台報告。",
     "Hǎo. Xià ge yuè de huì yì, nǐ zì jǐ shàng tái bào gào.",
     "Được. Cuộc họp tháng sau, cậu tự lên trình bày."
    ],
    "end": [
     "Người dám đứng ra",
     "Trưởng phòng Trần cất bản báo cáo vào ngăn kéo, không phải thùng rác. Ông cũng từng uống cà phê ở phố Nguyệt Hà, hồi còn trẻ."
    ],
    "pl": "Công ty Thần Quang · 16:20"
   },
   "eJ": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "兩個方案……不錯。星期一給我看。",
     "Liǎng ge fāng àn… bú cuò. Xīng qí yī gěi wǒ kàn.",
     "Hai phương án… được đấy. Thứ Hai đưa tôi xem."
    ],
    "end": [
     "Con đường ở giữa",
     "Tối đó bạn vẽ lại bản đồ. Giữa tòa nhà mới, bạn chừa một ô nhỏ có cửa sổ nhìn ra phố."
    ],
    "pl": "Công ty Thần Quang · 16:20"
   }
  },
  "voc": [
   [
    "隔壁",
    "gé bì",
    "bên cạnh, sát vách",
    "B2"
   ],
   [
    "提醒",
    "tí xǐng",
    "nhắc nhở",
    "B2"
   ],
   [
    "看法",
    "kàn fǎ",
    "ý kiến, cách nhìn",
    "B1"
   ],
   [
    "報告",
    "bào gào",
    "báo cáo",
    "B1"
   ],
   [
    "居民",
    "jū mín",
    "cư dân",
    "B2"
   ],
   [
    "答應",
    "dā yìng",
    "đồng ý, nhận lời",
    "B2"
   ],
   [
    "複雜",
    "fù zá",
    "phức tạp",
    "B2"
   ],
   [
    "負責",
    "fù zé",
    "chịu trách nhiệm",
    "B2"
   ]
  ]
 }
};
window.WORLD = {
 "place": {
  "hem": "Trước nhà trọ · 20:00",
  "phong": "Phòng 302 · 20:30",
  "quan": "Quán Nguyệt Hà · tối thứ Sáu"
 },
 "people": {
  "lin": {
   "zh": "林阿姨",
   "py": "Lín ā yí",
   "vi": "cô Lâm, chủ nhà trọ",
   "ch": "林",
   "col": "r",
   "tone": [
    1.12,
    0.95
   ]
  },
  "qing": {
   "zh": "小晴",
   "py": "Xiǎo Qíng",
   "vi": "Tiểu Tình, nhân viên quán",
   "ch": "晴",
   "col": "g",
   "tone": [
    1.3,
    0.95
   ]
  },
  "zhou": {
   "zh": "周老闆",
   "py": "Zhōu lǎo bǎn",
   "vi": "ông Chu, chủ quán cà phê",
   "ch": "周",
   "col": "b",
   "tone": [
    0.72,
    0.88
   ]
  },
  "he": {
   "zh": "何爺爺",
   "py": "Hé yé ye",
   "vi": "ông Hà, khách quen",
   "ch": "何",
   "col": "y",
   "tone": [
    0.8,
    0.78
   ]
  },
  "an": {
   "zh": "明安",
   "py": "Míng Ān",
   "vi": "Minh An, du học sinh",
   "ch": "安",
   "col": "o",
   "tone": [
    1.05,
    0.92
   ]
  },
  "xiang": {
   "zh": "宇翔",
   "py": "Yǔ Xiáng",
   "vi": "Vũ Tường, trợ giảng",
   "ch": "翔",
   "col": "b",
   "tone": [
    1,
    1
   ]
  },
  "wang": {
   "zh": "王老師",
   "py": "Wáng lǎo shī",
   "vi": "cô Vương, giáo viên",
   "ch": "王",
   "col": "v",
   "tone": [
    1.15,
    0.88
   ]
  },
  "shu": {
   "zh": "書店店員",
   "py": "shū diàn diàn yuán",
   "vi": "nhân viên hiệu sách",
   "ch": "書",
   "col": "g",
   "tone": [
    1.2,
    0.98
   ]
  },
  "lian": {
   "zh": "何小蓮",
   "py": "Hé Xiǎo Lián",
   "vi": "Hà Tiểu Liên",
   "ch": "蓮",
   "col": "v",
   "tone": [
    1.05,
    0.82
   ]
  },
  "ke": {
   "zh": "客人",
   "py": "kè rén",
   "vi": "chị khách vội",
   "ch": "客",
   "col": "o",
   "tone": [
    1.18,
    1.05
   ]
  },
  "chen": {
   "zh": "陳經理",
   "py": "Chén jīng lǐ",
   "vi": "trưởng phòng Trần",
   "ch": "陳",
   "col": "v",
   "tone": [
    0.78,
    0.95
   ]
  },
  "jie": {
   "zh": "小傑",
   "py": "Xiǎo Jié",
   "vi": "Tiểu Kiệt, đồng nghiệp",
   "ch": "傑",
   "col": "g",
   "tone": [
    0.98,
    1.05
   ]
  }
 },
 "roles": [
  {
   "id": "an",
   "zh": "留學生 · 明安",
   "vi": "Du học sinh",
   "ds": "Minh An, vừa tới Đài Bắc học tiếng Hoa.",
   "chs": [
    "an",
    "an2"
   ]
  },
  {
   "id": "hai",
   "zh": "店員 · 阿海",
   "vi": "Nhân viên quán cà phê",
   "ds": "A Hải, mới xin được việc ở quán Nguyệt Hà.",
   "chs": [
    "hai",
    "hai2"
   ]
  },
  {
   "id": "bao",
   "zh": "上班族 · 阿寶",
   "vi": "Nhân viên văn phòng",
   "ds": "A Bảo, nhân viên mới của công ty muốn mua cả con phố.",
   "chs": [
    "bao"
   ]
  }
 ],
 "chs": {
  "an": [
   "Đêm mưa",
   "A2"
  ],
  "an2": [
   "Cuộc gọi tới Đài Nam",
   "A2–B1"
  ],
  "hai": [
   "Ngày đầu đi làm",
   "A2"
  ],
  "hai2": [
   "Ngày thứ Bảy đông khách",
   "B1"
  ],
  "bao": [
   "Bản báo cáo đầu tiên",
   "B1–B2"
  ]
 },
 "facts": [
  [
   "s5",
   "lin",
   "Lo cho người thuê trọ như con cháu. Không thích ai ồn ào sau 11 giờ."
  ],
  [
   "s7",
   "lin",
   "Từng cho một cô gái họ Hà thuê phòng 302, năm năm trước."
  ],
  [
   "eH",
   "lin",
   "Hợp đồng thuê quán cà phê đứng tên một người họ Lâm."
  ],
  [
   "s6",
   "lian",
   "Để lại cuốn sổ: \"Tối thứ Sáu, tôi chờ ở quán cà phê Nguyệt Hà.\""
  ],
  [
   "ho",
   "lian",
   "Nói sẽ vào miền Nam rồi bặt tin."
  ],
  [
   "p6",
   "lian",
   "Làm ở hiệu sách cạnh Khổng Miếu, Đài Nam."
  ],
  [
   "eE",
   "lian",
   "Là con gái ông Hà. Tưởng bố không muốn gặp mình nữa."
  ],
  [
   "eF",
   "lian",
   "Hẹn gặp Minh An lúc ba giờ chiều thứ Bảy."
  ],
  [
   "s11",
   "he",
   "Thứ Sáu nào cũng ngồi bên cửa sổ chờ một người."
  ],
  [
   "w5",
   "he",
   "Uống Americano nóng, luôn xin thêm một tách không."
  ],
  [
   "w5b",
   "he",
   "Uống Americano nóng, luôn xin thêm một tách không."
  ],
  [
   "cho",
   "he",
   "Tách không để dành cho người ông chờ, đã năm năm."
  ],
  [
   "b8",
   "he",
   "Người ông chờ là con gái."
  ],
  [
   "eD",
   "he",
   "Để lại một địa chỉ ở Đài Nam dưới đáy tách."
  ],
  [
   "w1",
   "zhou",
   "Khó tính chuyện giờ giấc."
  ],
  [
   "q9",
   "zhou",
   "Mở quán mười lăm năm, coi quán là kỷ niệm của cả phố."
  ],
  [
   "w3",
   "qing",
   "Chỉ việc rất tận tình cho người mới."
  ],
  [
   "b6",
   "qing",
   "Quen A Bảo từ trước."
  ],
  [
   "q6",
   "chen",
   "Công ty Thần Quang muốn mua tòa nhà của quán."
  ],
  [
   "b4",
   "chen",
   "Coi trọng người đúng hẹn."
  ],
  [
   "eI",
   "chen",
   "Hồi trẻ từng là khách của quán Nguyệt Hà."
  ],
  [
   "p1",
   "xiang",
   "Trợ giảng, nhiệt tình, thích chuyện như phim."
  ],
  [
   "p10",
   "lin",
   "Nhớ lịch xe rác của cả phố."
  ],
  [
   "b2",
   "jie",
   "Ngồi cạnh A Bảo, hay nhắc trước mọi việc."
  ],
  [
   "khach",
   "ke",
   "Vội nhưng biết điều. Hứa sẽ quay lại quán."
  ]
 ]
};
