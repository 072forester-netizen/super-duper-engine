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
     "哎唷，都八點了，還下這麼大的雨！你找誰啊？",
     "Āi yō, dōu bā diǎn le, hái xià zhè me dà de yǔ! Nǐ zhǎo shuí a?",
     "Ối dào, tám giờ rồi mà còn mưa to thế này! Cháu tìm ai đấy?"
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
       "哎唷，先別急啦。你有什麼事啊？",
       "Āi yō, xiān bié jí la. Nǐ yǒu shén me shì a?",
       "Ối dào, từ từ đã nào. Cháu có việc gì thế?"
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
       "買？哎唷，阿姨的房子不賣啦！",
       "Mǎi? Āi yō, ā yí de fáng zi bú mài la!",
       "Mua á? Ối dào, nhà cô không bán đâu!"
      ],
      "why": "買 là mua. Thuê nhà là 租房子, dọn vào ở là 搬進來.",
      "mood": "worry"
     }
    ],
    "nar": "Tám giờ tối, trời mưa. Bạn là Minh An, vừa xuống máy bay, kéo vali tới phố Nguyệt Hà. Một cô mở cửa nhà trọ.",
    "at": [
     5,
     1200
    ]
   },
   "s2": {
    "bg": "hem",
    "who": "lin",
    "mood": "happy",
    "l": [
     "哎唷，是明安啊！阿姨等你很久了。你吃飽了嗎？",
     "Āi yō, shì Míng Ān a! Ā yí děng nǐ hěn jiǔ le. Nǐ chī bǎo le ma?",
     "Ối dào, Minh An đấy à! Cô chờ cháu lâu lắm rồi. Cháu ăn cơm chưa?"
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
       "還沒吃？那怎麼行！巷口的咖啡館有熱湯，等一下快去吃，聽到沒？",
       "Hái méi chī? Nà zěn me xíng! Xiàng kǒu de kā fēi guǎn yǒu rè tāng, děng yí xià kuài qù chī, tīng dào méi?",
       "Chưa ăn á? Thế sao được! Quán cà phê đầu hẻm có súp nóng, lát nữa đi ăn ngay, nghe chưa?"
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
       "那就好，那就好。想喝熱的，巷口有一家咖啡館，老闆人很好啦。",
       "Nà jiù hǎo, nà jiù hǎo. Xiǎng hē rè de, xiàng kǒu yǒu yì jiā kā fēi guǎn, lǎo bǎn rén hěn hǎo la.",
       "Thế thì tốt, thế thì tốt. Muốn uống gì nóng thì đầu hẻm có quán cà phê, ông chủ tốt lắm."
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
       "沒有啦，阿姨只是關心你嘛。",
       "Méi yǒu la, ā yí zhǐ shì guān xīn nǐ ma.",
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
     "來來來，阿姨跟你說。房租一個月八千五，水費包在裡面，電費另外算。",
     "Lái lái lái, ā yí gēn nǐ shuō. Fáng zū yí ge yuè bā qiān wǔ, shuǐ fèi bāo zài lǐ miàn, diàn fèi lìng wài suàn.",
     "Nào nào, cô bảo này. Tiền nhà một tháng 8.500, đã gồm tiền nước, tiền điện tính riêng."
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
       "哎唷，就是你開燈、吹冷氣要付的錢啊。",
       "Āi yō, jiù shì nǐ kāi dēng, chuī lěng qì yào fù de qián a.",
       "Ối dào, là tiền cháu trả khi bật đèn, bật máy lạnh đó."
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
       "沒有沒有，包水不包電啦。",
       "Méi yǒu méi yǒu, bāo shuǐ bù bāo diàn la.",
       "Không không, gồm nước chứ không gồm điện đâu."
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
     "看電表，一度五塊。還有啊，晚上十一點以後要小聲一點，樓下的爺爺很早睡喔。",
     "Kàn diàn biǎo, yí dù wǔ kuài. Hái yǒu a, wǎn shàng shí yī diǎn yǐ hòu yào xiǎo shēng yì diǎn, lóu xià de yé ye hěn zǎo shuì o.",
     "Xem đồng hồ điện, một số năm đồng. Còn nữa này, sau 11 giờ đêm phải nhỏ tiếng, ông cụ tầng dưới ngủ sớm đấy."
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
       "哎唷，你幾點睡都可以，小聲就好啦。",
       "Āi yō, nǐ jǐ diǎn shuì dōu kě yǐ, xiǎo shēng jiù hǎo la.",
       "Ối dào, cháu ngủ mấy giờ cũng được, nhỏ tiếng là được."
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
       "明安啊，不可以這樣說話喔。",
       "Míng Ān a, bù kě yǐ zhè yàng shuō huà o.",
       "Minh An à, không được nói thế nhé."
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
    "nar": "Cô Lâm đưa bạn lên phòng 302 rồi xuống nhà. Trên bàn có một cuốn sổ cũ bìa nâu. Trang cuối viết:",
    "at": [
     5,
     1215
    ]
   },
   "s7": {
    "bg": "phong",
    "who": "lin",
    "mood": "worry",
    "l": [
     "啊，那個喔！那是以前的房客留下來的啦。她姓何，五年前就搬走了。",
     "A, nà ge o! Nà shì yǐ qián de fáng kè liú xià lái de la. Tā xìng Hé, wǔ nián qián jiù bān zǒu le.",
     "À, cái đó hả! Của người thuê trước để lại đấy. Cô ấy họ Hà, dọn đi từ năm năm trước rồi."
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
       "她說想去南部，後來就沒有消息了，唉。你去問問咖啡館的周老闆啦。",
       "Tā shuō xiǎng qù nán bù, hòu lái jiù méi yǒu xiāo xī le, āi. Nǐ qù wèn wen kā fēi guǎn de Zhōu lǎo bǎn la.",
       "Cô ấy nói muốn vào miền Nam, sau đó thì bặt tin, haizz. Cháu đi hỏi ông chủ Chu ở quán cà phê xem."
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
       "哎唷，你真熱心！去問問咖啡館的周老闆啦，他認識很多人。",
       "Āi yō, nǐ zhēn rè xīn! Qù wèn wen kā fēi guǎn de Zhōu lǎo bǎn la, tā rèn shì hěn duō rén.",
       "Ối dào, cháu tốt bụng quá! Đi hỏi ông chủ Chu ở quán cà phê ấy, ông ấy quen nhiều người."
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
       "哎唷，阿姨剛剛說了，她姓何啊。",
       "Āi yō, ā yí gāng gāng shuō le, tā xìng Hé a.",
       "Ối dào, cô vừa nói rồi mà, cô ấy họ Hà."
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
     "歡迎光臨～！哇，你全身都濕了耶！要不要先擦一擦？",
     "Huān yíng guāng lín! Wā, nǐ quán shēn dōu shī le ye! Yào bú yào xiān cā yì cā?",
     "Chào mừng quý khách! Oa, bạn ướt hết cả rồi kìa! Lau khô trước đã nhé?"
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
       "喔……好喔，那我知道了。",
       "O… hǎo o, nà wǒ zhī dào le.",
       "Ồ… vâng ạ, vậy mình biết rồi."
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
       "蛤？洗澡？我們這裡是咖啡館耶！",
       "Há? Xǐ zǎo? Wǒ mén zhè lǐ shì kā fēi guǎn ye!",
       "Hả? Tắm á? Ở đây là quán cà phê mà!"
      ],
      "why": "擦 là lau, 洗澡 là tắm. Tiểu Tình chỉ hỏi bạn có muốn lau khô người không.",
      "mood": "worry"
     }
    ],
    "nar": "Bạn ôm cuốn sổ chạy qua cơn mưa tới quán cà phê đầu hẻm. Một bạn nhân viên tròn mắt nhìn bạn.",
    "at": [
     5,
     1230
    ]
   },
   "s9": {
    "bg": "quan",
    "who": "qing",
    "mood": "happy",
    "l": [
     "今天超冷的，我超推薦熱薑茶！你想喝什麼？",
     "Jīn tiān chāo lěng de, wǒ chāo tuī jiàn rè jiāng chá! Nǐ xiǎng hē shén me?",
     "Hôm nay siêu lạnh luôn, mình cực kỳ gợi ý trà gừng nóng! Bạn muốn uống gì?"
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
       "可以啊！那我幫你做無糖的喔！",
       "Kě yǐ a! Nà wǒ bāng nǐ zuò wú táng de o!",
       "Được chứ! Vậy mình làm không đường cho bạn nha!"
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
       "蛤？一個熱……什麼？",
       "Há? Yí ge rè… shén me?",
       "Hả? Một cái nóng… gì cơ?"
      ],
      "why": "熱 là tính từ, phải có tên món đi sau. Đồ uống đếm bằng 杯: 一杯熱薑茶.",
      "mood": "worry"
     }
    ],
    "alt": {
     "need": "doi",
     "l": [
      "欸欸，林阿姨打電話來，說你還沒吃飯，我留了一碗熱湯給你喔！你想喝什麼？",
      "Èi èi, Lín ā yí dǎ diàn huà lái, shuō nǐ hái méi chī fàn, wǒ liú le yì wǎn rè tāng gěi nǐ o! Nǐ xiǎng hē shén me?",
      "Này này, cô Lâm vừa gọi, bảo bạn chưa ăn, mình để phần bạn một bát súp nóng rồi đó! Bạn muốn uống gì?"
     ]
    }
   },
   "s10": {
    "bg": "quan",
    "who": "zhou",
    "mood": "worry",
    "l": [
     "……這本筆記本，你從哪裡拿到的？",
     "… zhè běn bǐ jì běn, nǐ cóng nǎ lǐ ná dào de?",
     "…Cuốn sổ này, cháu lấy ở đâu?"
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
       "是嗎？上面寫的不是你的名字。",
       "Shì ma? Shàng miàn xiě de bú shì nǐ de míng zì.",
       "Vậy sao? Tên ghi trên đó không phải tên cháu."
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
       "我沒問你。我問的是筆記本。",
       "Wǒ méi wèn nǐ. Wǒ wèn de shì bǐ jì běn.",
       "Chú không hỏi cháu. Chú hỏi cuốn sổ."
      ],
      "why": "從哪裡來 hỏi người, còn 從哪裡拿到 hỏi đồ vật lấy ở đâu."
     }
    ],
    "nar": "Ông chủ mang trà ra, thấy cuốn sổ trên bàn thì khựng lại.",
    "at": [
     5,
     1238
    ]
   },
   "s11": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "小蓮的字。每個星期五，有一位老先生坐在窗邊，等她。",
     "Xiǎo Lián de zì. Měi ge xīng qí wǔ, yǒu yí wèi lǎo xiān shēng zuò zài chuāng biān, děng tā.",
     "Chữ của Tiểu Liên. Mỗi thứ Sáu, có một ông cụ ngồi bên cửa sổ, chờ cô ấy."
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
       "對。你怎麼知道？……那位老先生，也姓何。",
       "Duì. Nǐ zěn me zhī dào?… nà wèi lǎo xiān shēng, yě xìng Hé.",
       "Đúng. Sao cháu biết?… Ông cụ ấy cũng họ Hà."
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
       "……他在等人。這才是重點。",
       "… tā zài děng rén. Zhè cái shì zhòng diǎn.",
       "…Ông ấy đang chờ người. Đó mới là điều quan trọng."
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
     "年輕人啊……你剛剛說的，是小蓮嗎？",
     "Nián qīng rén a… nǐ gāng gāng shuō de, shì Xiǎo Lián ma?",
     "Cháu trẻ ơi… cháu vừa nói, là Tiểu Liên phải không?"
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
       "是嗎……可是啊，爺爺聽得很清楚。",
       "Shì ma… kě shì a, yé ye tīng de hěn qīng chu.",
       "Vậy à… nhưng mà, ông nghe rõ lắm."
      ],
      "why": "認錯人 là nhận nhầm người. Ông không nhầm bạn với ai, ông nghe thấy một cái tên. Với người lớn tuổi nên dùng 您."
     }
    ],
    "nar": "Bên cửa sổ, một ông cụ đội mũ ngẩng lên. Trên bàn ông có hai chiếc tách, một tách trống.",
    "at": [
     5,
     1246
    ]
   },
   "eA": {
    "bg": "quan",
    "who": "he",
    "mood": "happy",
    "l": [
     "五年了啊……謝謝你，孩子。下星期五，你願意再來陪爺爺坐一坐嗎？",
     "Wǔ nián le a… xiè xie nǐ, hái zi. Xià xīng qí wǔ, nǐ yuàn yì zài lái péi yé ye zuò yí zuò ma?",
     "Năm năm rồi đấy… Cảm ơn cháu. Thứ Sáu tuần sau, cháu lại tới ngồi với ông một lát nhé?"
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
     "不急，不急，慢慢來。爺爺每個星期五，都在這裡。",
     "Bù jí, bù jí, màn màn lái. Yé ye měi ge xīng qí wǔ, dōu zài zhè lǐ.",
     "Không vội, không vội, cứ từ từ. Thứ Sáu nào ông cũng ở đây."
    ],
    "end": [
     "Bạn giữ cuốn sổ thêm một tuần",
     "Về phòng, bạn mở sổ ra lần nữa. Kẹp giữa hai trang là một vé tàu đi Đài Nam, chưa bấm lỗ."
    ]
   }
  },
  "lvs": [],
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
     "現在六點零五分。你遲到了。",
     "Xiàn zài liù diǎn líng wǔ fēn. Nǐ chí dào le.",
     "Bây giờ là sáu giờ năm phút. Cháu đến muộn."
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
       "五分鐘，也是遲到。",
       "Wǔ fēn zhōng, yě shì chí dào.",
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
       "……「沒關係」是我說的，不是你說的。",
       "… “méi guān xi” shì wǒ shuō de, bú shì nǐ shuō de.",
       "…\"Không sao\" là để chú nói, không phải cháu."
      ],
      "why": "沒關係 là lời của người tha lỗi. Người có lỗi nói 不好意思 hoặc 對不起."
     }
    ],
    "nar": "Sáu giờ tối, trời bắt đầu mưa. Bạn là 阿海, hôm nay đi làm buổi đầu ở quán cà phê Nguyệt Hà. Ông chủ khoanh tay nhìn bạn.",
    "at": [
     5,
     1085
    ]
   },
   "w2": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "好。客人進來，第一句說什麼？",
     "Hǎo. Kè rén jìn lái, dì yī jù shuō shén me?",
     "Được. Khách bước vào, câu đầu tiên nói gì?"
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
       "客人剛進來，你就要他走？",
       "Kè rén gāng jìn lái, nǐ jiù yào tā zǒu?",
       "Khách vừa vào, cháu đã đuổi?"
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
     "嗨嗨，我是小晴！杯子在上面那一層，牛奶在冰箱裡喔。先幫我拿兩個杯子，好嗎？",
     "Hāi hāi, wǒ shì Xiǎo Qíng! Bēi zi zài shàng miàn nà yì céng, niú nǎi zài bīng xiāng lǐ o. Xiān bāng wǒ ná liǎng ge bēi zi, hǎo ma?",
     "Hi hi, mình là Tiểu Tình! Tách ở ngăn trên, sữa trong tủ lạnh nha. Lấy giúp mình hai cái tách trước nhé?"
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
       "對對對！哇，你學得超快的！",
       "Duì duì duì! Wā, nǐ xué de chāo kuài de!",
       "Đúng đúng đúng! Oa, bạn học siêu nhanh luôn!"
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
       "沒問題！兩個杯子，在上面喔！",
       "Méi wèn tí! Liǎng ge bēi zi, zài shàng miàn o!",
       "Không thành vấn đề! Hai cái tách, ở phía trên nha!"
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
       "啊，不是牛奶啦，是杯子喔！",
       "A, bú shì niú nǎi la, shì bēi zi o!",
       "A, không phải sữa đâu, là tách nha!"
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
     "六點半，剛剛好……年輕人啊，老樣子，麻煩你了。",
     "Liù diǎn bàn, gāng gāng hǎo… nián qīng rén a, lǎo yàng zi, má fan nǐ le.",
     "Sáu rưỡi, vừa đúng giờ… Cháu trẻ à, như mọi khi nhé, phiền cháu."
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
       "呵呵……老樣子啊，就是「跟平常一樣」的意思。",
       "Hē hē… lǎo yàng zi a, jiù shì “gēn píng cháng yí yàng” de yì si.",
       "Hà hà… \"lão dạng tử\" ấy à, nghĩa là \"giống mọi khi\"."
      ],
      "why": "老樣子 không phải tên món. Khách quen nói vậy để gọi đúng món vẫn uống.",
      "mood": "happy"
     }
    ],
    "nar": "Cửa mở. Một ông cụ đội mũ bước vào, ngồi xuống chiếc bàn cạnh cửa sổ.",
    "at": [
     5,
     1110
    ]
   },
   "w5": {
    "bg": "quan",
    "who": "he",
    "mood": "happy",
    "l": [
     "一杯熱美式……再給爺爺一個空杯子，好嗎？",
     "Yì bēi rè měi shì… zài gěi yé ye yí ge kōng bēi zi, hǎo ma?",
     "Một ly Americano nóng… và cho ông thêm một cái tách không, được chứ?"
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
       "給我在等的人啊……等了五年了。",
       "Gěi wǒ zài děng de rén a… děng le wǔ nián le.",
       "Cho người ông đang chờ… Chờ năm năm rồi."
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
       "不是兩杯喔，孩子。是一杯，還有一個空的杯子。",
       "Bú shì liǎng bēi o, hái zi. Shì yì bēi, hái yǒu yí ge kōng de bēi zi.",
       "Không phải hai ly đâu cháu. Một ly thôi, và một cái tách không."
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
     "我跟你說喔，何爺爺的老樣子就是一杯熱美式，再放一個空杯子！",
     "Wǒ gēn nǐ shuō o, Hé yé ye de lǎo yàng zi jiù shì yì bēi rè měi shì, zài fàng yí ge kōng bēi zi!",
     "Mình kể bạn nghe nha, \"như mọi khi\" của ông Hà là một ly Americano nóng, đặt thêm một cái tách không!"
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
       "給他在等的人喔。他每個星期五都來，等了五年了耶……",
       "Gěi tā zài děng de rén o. Tā měi ge xīng qí wǔ dōu lái, děng le wǔ nián le ye…",
       "Cho người ông ấy đang chờ đó. Thứ Sáu nào ông cũng tới, chờ năm năm rồi đấy…"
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
       "哈哈，「熱」美式當然是熱的啊！",
       "Hā hā, “rè” měi shì dāng rán shì rè de a!",
       "Ha ha, Americano \"nóng\" thì đương nhiên là nóng rồi!"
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
     "那個……不好意思，請問我可以進來躲雨嗎？",
     "Nà ge… bù hǎo yì si, qǐng wèn wǒ kě yǐ jìn lái duǒ yǔ ma?",
     "Ờm… xin lỗi, cho mình hỏi mình vào trú mưa được không ạ?"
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
       "啊，好的……那我點一杯熱薑茶，謝謝。",
       "A, hǎo de… nà wǒ diǎn yì bēi rè jiāng chá, xiè xie.",
       "A, vâng… vậy cho mình một trà gừng nóng, cảm ơn bạn."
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
       "那個……下雨的不是我，是天空……",
       "Nà ge… xià yǔ de bú shì wǒ, shì tiān kōng…",
       "Ờm… trời mưa chứ không phải mình mưa…"
      ],
      "why": "下雨 là trời mưa, người không làm chủ ngữ được. Trú mưa là 躲雨."
     }
    ],
    "nar": "Tám giờ rưỡi, mưa to hơn. Một bạn áo vàng chạy vào, ôm trong ngực một cuốn sổ cũ.",
    "at": [
     5,
     1230
    ]
   },
   "w7": {
    "bg": "quan",
    "who": "an",
    "mood": "calm",
    "l": [
     "謝謝你，我叫明安。那個……我在房間裡找到這本筆記本，請問你認識「小蓮」嗎？",
     "Xiè xie nǐ, wǒ jiào Míng Ān. Nà ge… wǒ zài fáng jiān lǐ zhǎo dào zhè běn bǐ jì běn, qǐng wèn nǐ rèn shì “Xiǎo Lián” ma?",
     "Cảm ơn bạn, mình tên Minh An. Ờm… mình tìm thấy cuốn sổ này trong phòng, cho hỏi bạn có quen \"Tiểu Liên\" không?"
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
       "真的嗎？那個……說不定就是她！",
       "Zhēn de ma? Nà ge… shuō bú dìng jiù shì tā!",
       "Thật à? Ờm… biết đâu chính là cô ấy!"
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
       "啊，不好意思，我是想問你認不認識小蓮……",
       "A, bù hǎo yì si, wǒ shì xiǎng wèn nǐ rèn bú rèn shì Xiǎo Lián…",
       "A, xin lỗi, ý mình là hỏi bạn có quen Tiểu Liên không…"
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
     "小聲。何爺爺等了五年，我怕他太激動。",
     "Xiǎo shēng. Hé yé ye děng le wǔ nián, wǒ pà tā tài jī dòng.",
     "Nhỏ tiếng. Ông Hà chờ năm năm rồi, chú sợ ông xúc động quá."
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
       "不是不說。是要好好說。",
       "Bú shì bù shuō. Shì yào hǎo hǎo shuō.",
       "Không phải không nói. Mà là phải nói cho khéo."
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
       "小聲！",
       "Xiǎo shēng!",
       "Nhỏ tiếng!"
      ],
      "why": "小聲 là nhỏ tiếng, 大聲 là to tiếng."
     }
    ],
    "at": [
     5,
     1240
    ]
   },
   "w9": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "快九點了。你今天，不錯。這次，你決定。",
     "Kuài jiǔ diǎn le. Nǐ jīn tiān, bú cuò. Zhè cì, nǐ jué dìng.",
     "Gần chín giờ rồi. Hôm nay cháu khá lắm. Lần này, cháu quyết định."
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
       "十點才下班。還有一個小時。",
       "Shí diǎn cái xià bān. Hái yǒu yí ge xiǎo shí.",
       "Mười giờ mới hết ca. Còn một tiếng nữa."
      ],
      "why": "下班 là tan làm. Ông đang hỏi nên nói với ông Hà thế nào.",
      "mood": "worry"
     }
    ],
    "at": [
     5,
     1256
    ]
   },
   "eC": {
    "bg": "quan",
    "who": "he",
    "mood": "happy",
    "l": [
     "這是小蓮的字啊……來，孩子，坐下來。這個杯子，給你們用。",
     "Zhè shì Xiǎo Lián de zì a… lái, hái zi, zuò xià lái. Zhè ge bēi zi, gěi nǐ mén yòng.",
     "Đây là chữ của Tiểu Liên mà… Lại đây các cháu, ngồi xuống. Tách này, để các cháu dùng."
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
     "年輕人啊，下星期五見。那個位子……幫爺爺留著。",
     "Nián qīng rén a, xià xīng qí wǔ jiàn. Nà ge wèi zi… bāng yé ye liú zhe.",
     "Cháu trẻ à, thứ Sáu tuần sau gặp lại. Chỗ ấy… giữ cho ông nhé."
    ],
    "end": [
     "Chỗ ngồi bên cửa sổ",
     "Ông Hà đội mũ, đi vào màn mưa. Dưới đáy chiếc tách trống có một mẩu giấy gấp nhỏ: một địa chỉ ở Đài Nam."
    ]
   }
  },
  "lvs": [],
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
     "欸，你是新同學嗎？還有十分鐘才上課，這個位子沒有人坐喔！",
     "Èi, nǐ shì xīn tóng xué ma? Hái yǒu shí fēn zhōng cái shàng kè, zhè ge wèi zi méi yǒu rén zuò o!",
     "Ê, bạn là học viên mới à? Còn mười phút nữa mới vào học, chỗ này chưa có ai ngồi đâu!"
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
       "當然OK！我叫宇翔，是這個班的助教。",
       "Dāng rán OK! Wǒ jiào Yǔ Xiáng, shì zhè ge bān de zhù jiào.",
       "Tất nhiên OK! Mình là Vũ Tường, trợ giảng lớp này."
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
       "呃，因為……大家還沒來啊。",
       "È, yīn wèi… dà jiā hái méi lái a.",
       "Ờ, vì… mọi người chưa tới mà."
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
       "哈哈哈，你好好笑！我是問你要不要坐啦！",
       "Hā hā hā, nǐ hǎo hǎo xiào! Wǒ shì wèn nǐ yào bú yào zuò la!",
       "Ha ha ha, bạn hài ghê! Mình hỏi bạn có muốn ngồi không mà!"
      ],
      "why": "位子 là chỗ ngồi. Câu của bạn ấy hỏi 你是新同學嗎, nên đáp 對 hoặc 不是."
     }
    ],
    "nar": "Bốn ngày sau đêm mưa. Hôm nay là buổi học đầu tiên của Minh An.",
    "pl": "Lớp tiếng Hoa",
    "at": [
     2,
     530
    ]
   },
   "p2": {
    "bg": "quan",
    "who": "wang",
    "mood": "calm",
    "l": [
     "來，明安同學，請你先自我介紹一下。",
     "Lái, Míng Ān tóng xué, qǐng nǐ xiān zì wǒ jiè shào yí xià.",
     "Nào, em Minh An, em giới thiệu bản thân trước nhé."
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
       "同學們注意喔，「我完了」是「糟糕了」的意思。說「謝謝大家」就好。",
       "Tóng xué mén zhù yì o, “wǒ wán le” shì “zāo gāo le” de yì si. Shuō “xiè xie dà jiā” jiù hǎo.",
       "Các em chú ý nhé, \"wǒ wán le\" nghĩa là \"tôi tiêu rồi\". Nói \"cảm ơn mọi người\" là được."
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
       "再聽一次：不是介紹老師，是介紹你自己。",
       "Zài tīng yí cì: bú shì jiè shào lǎo shī, shì jiè shào nǐ zì jǐ.",
       "Nghe lại lần nữa nhé: không phải giới thiệu cô, mà là giới thiệu bản thân em."
      ],
      "why": "自我介紹 = tự giới thiệu mình. 介紹 + người khác là giới thiệu người đó."
     }
    ],
    "pl": "Lớp tiếng Hoa",
    "pre": [
     {
      "who": "wang",
      "l": [
       "各位同學，早安！九點了，我們開始上課。我是王老師。",
       "Gè wèi tóng xué, zǎo ān! Jiǔ diǎn le, wǒ mén kāi shǐ shàng kè. Wǒ shì Wáng lǎo shī.",
       "Chào buổi sáng các em! Chín giờ rồi, chúng ta bắt đầu nhé. Cô là cô Vương."
      ]
     },
     {
      "who": "wang",
      "l": [
       "來，我們今天有一位新同學。",
       "Lái, wǒ mén jīn tiān yǒu yí wèi xīn tóng xué.",
       "Nào, hôm nay lớp mình có một bạn mới."
      ]
     }
    ],
    "at": [
     2,
     540
    ]
   },
   "p3": {
    "bg": "quan",
    "who": "wang",
    "mood": "calm",
    "l": [
     "很好。那老師想問你，你為什麼想學中文呢？",
     "Hěn hǎo. Nà lǎo shī xiǎng wèn nǐ, nǐ wèi shén me xiǎng xué zhōng wén ne?",
     "Rất tốt. Vậy cô muốn hỏi em, vì sao em muốn học tiếng Trung?"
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
       "很好，很實際的目標！那我們要多練習面試的對話。",
       "Hěn hǎo, hěn shí jì de mù biāo! Nà wǒ mén yào duō liàn xí miàn shì de duì huà.",
       "Rất tốt, mục tiêu rất thực tế! Vậy mình phải luyện thêm hội thoại phỏng vấn."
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
       "非常好！下個月，老師會帶大家去看廟會。",
       "Fēi cháng hǎo! Xià ge yuè, lǎo shī huì dài dà jiā qù kàn miào huì.",
       "Rất hay! Tháng sau cô sẽ dẫn cả lớp đi xem lễ hội đền."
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
       "注意喔，「對他有意思」是喜歡那個人的意思！",
       "Zhù yì o, “duì tā yǒu yì si” shì xǐ huān nà ge rén de yì si!",
       "Chú ý nhé, \"có ý với ai\" là thích người đó đấy!"
      ],
      "why": "Hứng thú với điều gì: 對……有興趣. Còn 對 + người + 有意思 là phải lòng người ta."
     }
    ],
    "pl": "Lớp tiếng Hoa"
   },
   "p4": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸，十二點多了，我好餓！你中文超強的耶，要不要一起吃午飯？",
     "Èi, shí èr diǎn duō le, wǒ hǎo è! Nǐ zhōng wén chāo qiáng de ye, yào bú yào yì qǐ chī wǔ fàn?",
     "Ê, hơn mười hai giờ rồi, mình đói quá! Tiếng Trung của bạn đỉnh ghê, đi ăn trưa cùng không?"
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
       "走走走！學校旁邊的自助餐又便宜又好吃，超讚！",
       "Zǒu zǒu zǒu! Xué xiào páng biān de zì zhù cān yòu pián yi yòu hǎo chī, chāo zàn!",
       "Đi đi đi! Quán cơm tự chọn cạnh trường vừa rẻ vừa ngon, tuyệt lắm!"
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
       "OK啊，改天再約！",
       "OK a, gǎi tiān zài yuē!",
       "OK, hôm khác hẹn lại!"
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
       "呃……你也太有自信了吧。",
       "È… nǐ yě tài yǒu zì xìn le ba.",
       "Ờ… bạn tự tin quá đi mất."
      ],
      "why": "Được khen, người Đài Loan thường đáp khiêm tốn: 沒有啦, 還差得遠, hoặc đơn giản là 謝謝."
     }
    ],
    "pl": "Cổng trường",
    "at": [
     2,
     730
    ]
   },
   "p5": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸，這本筆記本也太舊了吧！是你的嗎？",
     "Èi, zhè běn bǐ jì běn yě tài jiù le ba! Shì nǐ de ma?",
     "Ê, cuốn sổ này cũ quá trời! Của bạn à?"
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
       "哇塞，也太像電影了吧！我幫你！",
       "Wā sāi, yě tài xiàng diàn yǐng le ba! Wǒ bāng nǐ!",
       "Trời ơi, y như phim luôn! Để mình giúp bạn!"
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
       "喔，OK……需要幫忙再跟我說啊。",
       "O, OK… xū yào bāng máng zài gēn wǒ shuō a.",
       "Ồ, OK… cần giúp thì nói mình nhé."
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
       "這是書喔？我覺得比較像日記耶。",
       "Zhè shì shū o? Wǒ jué de bǐ jiào xiàng rì jì ye.",
       "Đây là sách hả? Mình thấy giống nhật ký hơn."
      ],
      "why": "書 là sách in để đọc, 筆記本 là sổ ghi chép, 日記 là nhật ký."
     }
    ],
    "alt": {
     "need": "eA",
     "l": [
      "欸，你手機裡這張照片，是誰的筆記本啊？",
      "Èi, nǐ shǒu jī lǐ zhè zhāng zhào piān, shì shuí de bǐ jì běn a?",
      "Ê, tấm ảnh trong điện thoại bạn là cuốn sổ của ai thế?"
     ]
    },
    "pl": "Cổng trường"
   },
   "p6": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸欸，你看！這一頁寫著「台南，孔廟旁邊的書店」！",
     "Èi èi, nǐ kàn! Zhè yí yè xiě zhe “Tái Nán, Kǒng Miào páng biān de shū diàn”!",
     "Ê ê, nhìn này! Trang này ghi \"Đài Nam, hiệu sách cạnh Khổng Miếu\"!"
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
       "等我一下，我查查看……有了！你要自己打嗎？",
       "Děng wǒ yí xià, wǒ chá chá kàn… yǒu le! Nǐ yào zì jǐ dǎ ma?",
       "Chờ mình chút, để mình tra… có rồi! Bạn tự gọi nhé?"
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
       "欸，等等！先打電話問問看，不要直接跑去啦。",
       "Èi, děng děng! Xiān dǎ diàn huà wèn wen kàn, bú yào zhí jiē pǎo qù la.",
       "Ê, khoan! Gọi điện hỏi thử trước, đừng chạy thẳng tới đó."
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
       "從台北坐計程車？太貴了吧！坐高鐵比較快啦。",
       "Cóng Tái Běi zuò jì chéng chē? Tài guì le ba! Zuò gāo tiě bǐ jiào kuài la.",
       "Đi taxi từ Đài Bắc á? Đắt quá trời! Đi tàu cao tốc nhanh hơn."
      ],
      "why": "Câu đúng ngữ pháp, nhưng Đài Bắc cách Đài Nam khoảng 300 km. Đi xa dùng 高鐵 hoặc 火車."
     }
    ],
    "pl": "Cổng trường"
   },
   "p7": {
    "bg": "quan",
    "who": "shu",
    "mood": "calm",
    "l": [
     "南門書店您好，很高興為您服務。",
     "Nán Mén shū diàn nín hǎo, hěn gāo xìng wèi nín fú wù.",
     "Hiệu sách Nam Môn xin nghe, rất hân hạnh được phục vụ quý khách."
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
       "您好，這裡是書店。請問您要找哪一位呢？",
       "Nín hǎo, zhè lǐ shì shū diàn. Qǐng wèn nín yào zhǎo nǎ yí wèi ne?",
       "Xin chào quý khách, đây là hiệu sách. Xin hỏi quý khách cần gặp ai ạ?"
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
       "不好意思，您可能打錯電話了喔。",
       "Bù hǎo yì si, nín kě néng dǎ cuò diàn huà le o.",
       "Xin lỗi, có lẽ quý khách gọi nhầm số rồi ạ."
      ],
      "why": "我要你 là \"tôi muốn em\". Xin gặp ai qua điện thoại: 我想找…… hoặc 請問……在嗎？"
     }
    ],
    "nar": "Bạn hít một hơi rồi bấm số.",
    "pl": "Gọi điện tới Đài Nam",
    "at": [
     2,
     900
    ]
   },
   "p8": {
    "bg": "quan",
    "who": "shu",
    "mood": "calm",
    "l": [
     "不好意思，她今天休假，明天早上十點才上班。請問您哪裡找呢？",
     "Bù hǎo yì si, tā jīn tiān xiū jià, míng tiān zǎo shàng shí diǎn cái shàng bān. Qǐng wèn nín nǎ lǐ zhǎo ne?",
     "Xin lỗi quý khách, hôm nay cô ấy nghỉ, mười giờ sáng mai mới đi làm. Xin hỏi ai gọi đấy ạ?"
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
       "不好意思，我的意思是，請問您是哪一位呢？",
       "Bù hǎo yì si, wǒ de yì si shì, qǐng wèn nín shì nǎ yí wèi ne?",
       "Xin lỗi, ý tôi là, xin hỏi quý khách là ai ạ?"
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
       "非常抱歉，這個我們不方便說喔。",
       "Fēi cháng bào qiàn, zhè ge wǒ mén bù fāng biàn shuō o.",
       "Vô cùng xin lỗi, chuyện này chúng tôi không tiện nói ạ."
      ],
      "why": "Hỏi chuyện riêng của người lạ là bất lịch sự. 不方便說 là lời từ chối khéo."
     }
    ],
    "pl": "Gọi điện tới Đài Nam"
   },
   "p9": {
    "bg": "quan",
    "who": "shu",
    "mood": "calm",
    "l": [
     "好的，沒問題。請問您需要留話嗎？",
     "Hǎo de, méi wèn tí. Qǐng wèn nín xū yào liú huà ma?",
     "Vâng, không vấn đề gì ạ. Quý khách có cần để lại lời nhắn không?"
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
       "筆記本，是嗎？好的，我一定幫您告訴她。",
       "Bǐ jì běn, shì ma? Hǎo de, wǒ yí dìng bāng nín gào sù tā.",
       "Cuốn sổ, đúng không ạ? Vâng, tôi nhất định sẽ nói lại giúp quý khách."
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
       "好的，我會跟她說您來過電話。謝謝您。",
       "Hǎo de, wǒ huì gēn tā shuō nín lái guò diàn huà. Xiè xie nín.",
       "Vâng, tôi sẽ báo là quý khách có gọi tới. Cảm ơn quý khách."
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
       "不好意思，您不用留下來，留話就可以了。",
       "Bù hǎo yì si, nín bú yòng liú xià lái, liú huà jiù kě yǐ le.",
       "Xin lỗi, quý khách không cần ở lại, để lại lời nhắn là được ạ."
      ],
      "why": "留話 là để lại lời nhắn. 留下來 là ở lại."
     }
    ],
    "pl": "Gọi điện tới Đài Nam"
   },
   "p10": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "明安啊，七點二十五分了！垃圾車快來了，你的垃圾拿下去了沒？",
     "Míng Ān a, qī diǎn èr shí wǔ fēn le! Lè sè chē kuài lái le, nǐ de lè sè ná xià qù le méi?",
     "Minh An ơi, bảy giờ hai mươi lăm rồi! Xe rác sắp tới, cháu mang rác xuống chưa?"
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
       "七點半啦！剩幾分鐘而已，快快快！",
       "Qī diǎn bàn la! Shèng jǐ fēn zhōng ér yǐ, kuài kuài kuài!",
       "Bảy rưỡi! Còn có mấy phút thôi, nhanh nhanh nhanh!"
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
       "哎唷，明天星期三，不收垃圾啦。",
       "Āi yō, míng tiān xīng qí sān, bù shōu lè sè la.",
       "Ối dào, mai thứ Tư, có thu rác đâu."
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
       "哎唷，是載垃圾，不是載你啦！",
       "Āi yō, shì zài lè sè, bú shì zài nǐ la!",
       "Ối dào, chở rác chứ có chở cháu đâu!"
      ],
      "why": "拿下去了沒 = đã mang xuống chưa. Đáp 拿了 hoặc 還沒."
     }
    ],
    "nar": "Buổi tối. Ngoài phố vang lên bản nhạc quen thuộc của xe rác.",
    "pl": "Nhà trọ",
    "at": [
     2,
     1165
    ]
   },
   "p11": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "阿姨跟你說喔，台北要用專用垃圾袋，回收要分開丟，知道嗎？",
     "Ā yí gēn nǐ shuō o, Tái Běi yào yòng zhuān yòng lè sè dài, huí shōu yào fēn kāi diū, zhī dào ma?",
     "Cô bảo này, ở Đài Bắc phải dùng túi rác chuyên dụng, đồ tái chế vứt riêng, biết chưa?"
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
       "便利商店就有啦。來，今天阿姨先給你一個。",
       "Biàn lì shāng diàn jiù yǒu la. Lái, jīn tiān ā yí xiān gěi nǐ yí ge.",
       "Cửa hàng tiện lợi có bán đấy. Đây, hôm nay cô cho cháu một cái trước."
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
       "哎唷，很好很好！比以前的房客還認真。",
       "Āi yō, hěn hǎo hěn hǎo! Bǐ yǐ qián de fáng kè hái rèn zhēn.",
       "Ối dào, tốt lắm, tốt lắm! Còn chịu khó hơn người thuê trước."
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
       "不行不行！會被罰錢的啦！",
       "Bù xíng bù xíng! Huì bèi fá qián de la!",
       "Không được, không được! Bị phạt tiền đấy!"
      ],
      "why": "回收要分開 là phải tách đồ tái chế. 被罰錢 = bị phạt tiền."
     }
    ],
    "pl": "Nhà trọ"
   },
   "p12": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "喂？……對不起，這麼晚打給你。我是何小蓮。是你……找我嗎？",
     "Wéi?… duì bù qǐ, zhè me wǎn dǎ gěi nǐ. Wǒ shì Hé Xiǎo Lián. Shì nǐ… zhǎo wǒ ma?",
     "A lô?… Xin lỗi, muộn thế này còn gọi cho bạn. Tôi là Hà Tiểu Liên. Là bạn… tìm tôi à?"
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
       "……對不起。這件事，我不想在電話裡說。",
       "… duì bù qǐ. Zhè jiàn shì, wǒ bù xiǎng zài diàn huà lǐ shuō.",
       "…Xin lỗi. Chuyện này, tôi không muốn nói qua điện thoại."
      ],
      "why": "Hỏi thẳng như trách móc khiến người ta khép lại. Hãy nói điều bạn biết, để chị ấy tự quyết định."
     }
    ],
    "nar": "Gần nửa đêm, điện thoại rung. Một số lạ, mã vùng Đài Nam.",
    "alt": {
     "need": "nhan",
     "l": [
      "喂？……對不起，這麼晚打給你。同事說，你找到了……我的筆記本？",
      "Wéi?… duì bù qǐ, zhè me wǎn dǎ gěi nǐ. Tóng shì shuō, nǐ zhǎo dào le… wǒ de bǐ jì běn?",
      "A lô?… Xin lỗi, muộn thế này còn gọi cho bạn. Đồng nghiệp nói, bạn tìm thấy… cuốn sổ của tôi?"
     ]
    },
    "pl": "Điện thoại",
    "at": [
     2,
     1420
    ]
   },
   "eE": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "……他還在等？我以為……爸爸早就不想見我了。",
     "… tā hái zài děng? Wǒ yǐ wéi… bà ba zǎo jiù bù xiǎng jiàn wǒ le.",
     "…Ông ấy vẫn chờ à? Tôi cứ tưởng… bố đã không muốn gặp tôi từ lâu rồi."
    ],
    "end": [
     "Hóa ra là hai cha con",
     "Đầu dây bên kia im lặng, rồi có tiếng khóc rất nhỏ. Ngày xưa hai cha con cãi nhau, ai cũng nghĩ người kia còn giận."
    ],
    "pl": "Điện thoại"
   },
   "eF": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "……好。星期六下午三點，我在書店……等你。",
     "… hǎo. Xīng qí liù xià wǔ sān diǎn, wǒ zài shū diàn… děng nǐ.",
     "…Được. Ba giờ chiều thứ Bảy, tôi ở hiệu sách… chờ bạn."
    ],
    "end": [
     "Một cuộc hẹn ở Đài Nam",
     "Bạn ghi giờ hẹn vào lòng bàn tay. Chị ấy cúp máy rất nhanh, như sợ mình sẽ đổi ý."
    ],
    "pl": "Điện thoại"
   }
  },
  "lvs": [],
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
     "九點半。十點開門。小晴請假，你一個人，可以嗎？",
     "Jiǔ diǎn bàn. Shí diǎn kāi mén. Xiǎo Qíng qǐng jiǎ, nǐ yí ge rén, kě yǐ ma?",
     "Chín rưỡi. Mười giờ mở cửa. Tiểu Tình xin nghỉ, một mình cháu, được không?"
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
       "好。有問題就說。",
       "Hǎo. Yǒu wèn tí jiù shuō.",
       "Được. Có gì thì nói."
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
       "緊張很正常。我在後面。",
       "Jǐn zhāng hěn zhèng cháng. Wǒ zài hòu miàn.",
       "Run là bình thường. Có chú ở phía sau."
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
       "來一個星期就要請假？",
       "Lái yí ge xīng qí jiù yào qǐng jiǎ?",
       "Mới vào một tuần đã xin nghỉ?"
      ],
      "why": "請假 là xin nghỉ. Xin nghỉ sát giờ làm mà không có lý do sẽ làm ông chủ mất lòng tin."
     }
    ],
    "nar": "Một tuần sau đêm mưa. Cuối tuần, quán chưa mở cửa đã có người đứng đợi.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     6,
     570
    ]
   },
   "q2": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "冰拿鐵一杯，半糖少冰，外帶。快一點喔，我十二點要開會！",
     "Bīng ná tiě yì bēi, bàn táng shǎo bīng, wài dài. Kuài yì diǎn o, wǒ shí èr diǎn yào kāi huì!",
     "Một latte đá, nửa đường ít đá, mang đi. Nhanh lên nhé, mười hai giờ tôi phải họp!"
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
       "對對對，快一點。",
       "Duì duì duì, kuài yì diǎn.",
       "Đúng đúng đúng, nhanh lên."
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
       "不是！冰的！外帶！",
       "Bú shì! Bīng de! Wài dài!",
       "Không! Đồ lạnh! Mang đi!"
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
       "就是糖放一半啦！快點快點。",
       "Jiù shì táng fàng yí bàn la! Kuài diǎn kuài diǎn.",
       "Là cho nửa lượng đường thôi! Nhanh nhanh."
      ],
      "why": "Mức đường ở Đài Loan: 正常糖, 少糖, 半糖, 微糖, 無糖. Mức đá: 正常冰, 少冰, 微冰, 去冰."
     }
    ],
    "nar": "Gần trưa, hàng người kéo ra tới cửa. Một chị khách nhìn đồng hồ liên tục.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     6,
     705
    ]
   },
   "q3": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "多少錢？可以刷卡嗎？",
     "Duō shǎo qián? Kě yǐ shuā kǎ ma?",
     "Bao nhiêu? Quẹt thẻ được không?"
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
       "好，手機付。快。",
       "Hǎo, shǒu jī fù. Kuài.",
       "Được, trả bằng điện thoại. Nhanh nào."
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
       "那我要怎麼付？快說啊。",
       "Nà wǒ yào zěn me fù? Kuài shuō a.",
       "Thế tôi trả kiểu gì? Nói nhanh lên."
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
       "謝謝，可是我是問，能不能刷卡？",
       "Xiè xie, kě shì wǒ shì wèn, néng bù néng shuā kǎ?",
       "Cảm ơn, nhưng tôi hỏi là quẹt thẻ được không?"
      ],
      "why": "刷卡 là quẹt thẻ để trả tiền."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "q4": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "都十二點多了！我等了二十分鐘！我的拿鐵呢？",
     "Dōu shí èr diǎn duō le! Wǒ děng le èr shí fēn zhōng! Wǒ de ná tiě ne?",
     "Hơn mười hai giờ rồi đấy! Tôi đợi hai mươi phút rồi! Latte của tôi đâu?"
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
       "忙？那我就要一直等嗎？",
       "Máng? Nà wǒ jiù yào yì zhí děng ma?",
       "Bận? Thế tôi phải đợi mãi à?"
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
       "慢慢等？！我還要慢慢等？！",
       "Màn màn děng?! Wǒ hái yào màn màn děng?!",
       "Từ từ đợi?! Tôi còn phải từ từ đợi nữa á?!"
      ],
      "why": "慢慢 + động từ là mời ai cứ thong thả (慢慢吃). Với người đang đợi lâu thì thành trêu tức."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     6,
     728
    ]
   },
   "q5": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "算了算了，我開會已經遲到了！可以退錢嗎？",
     "Suàn le suàn le, wǒ kāi huì yǐ jīng chí dào le! Kě yǐ tuì qián ma?",
     "Thôi thôi, tôi muộn họp rồi! Trả lại tiền được không?"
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
       "……好啦，你們態度真好。我下次再來。",
       "… hǎo la, nǐ mén tài dù zhēn hǎo. Wǒ xià cì zài lái.",
       "…Thôi được, thái độ của các bạn tốt thật. Lần sau tôi lại tới."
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
       "好，謝了。",
       "Hǎo, xiè le.",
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
       "什麼？叫你們老闆出來！",
       "Shén me? Jiào nǐ mén lǎo bǎn chū lái!",
       "Cái gì? Gọi ông chủ ra đây!"
      ],
      "why": "Lỗi do quán làm chậm mà từ chối thẳng thì khách càng giận. 退錢 là trả lại tiền."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "q6": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "您好，敝姓陳，這是我的名片。請問老闆在嗎？",
     "Nín hǎo, bì xìng Chén, zhè shì wǒ de míng piàn. Qǐng wèn lǎo bǎn zài ma?",
     "Xin chào, tôi họ Trần, đây là danh thiếp của tôi. Xin hỏi ông chủ có ở đây không?"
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
       "沒有約。不過，他認識我。",
       "Méi yǒu yuē. Bú guò, tā rèn shì wǒ.",
       "Không hẹn trước. Tuy nhiên, ông ấy biết tôi."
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
       "謝謝，那我在這裡等他。",
       "Xiè xie, nà wǒ zài zhè lǐ děng tā.",
       "Cảm ơn, vậy tôi đợi ông ấy ở đây."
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
       "姓陳的是我。請問老闆在嗎？",
       "Xìng Chén de shì wǒ. Qǐng wèn lǎo bǎn zài ma?",
       "Người họ Trần là tôi. Xin hỏi ông chủ có ở đây không?"
      ],
      "why": "我姓陳 là ông ấy tự giới thiệu. Khi nhận danh thiếp, nên nhận bằng hai tay và chào 陳先生，您好."
     }
    ],
    "nar": "Qua giờ đông khách. Một người mặc vest đặt danh thiếp lên quầy: công ty xây dựng Thần Quang.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     6,
     860
    ]
   },
   "q7": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "他的公司想買這棟房子。去跟他說，我不在。",
     "Tā de gōng sī xiǎng mǎi zhè dòng fáng zi. Qù gēn tā shuō, wǒ bú zài.",
     "Công ty ông ta muốn mua tòa nhà này. Ra bảo ông ta, chú không có ở đây."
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
       "……你說得對。躲也沒用。",
       "… nǐ shuō de duì. Duǒ yě méi yòng.",
       "…Cháu nói đúng. Trốn cũng vô ích."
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
       "嗯。這樣說比較好。",
       "Ēn. Zhè yàng shuō bǐ jiào hǎo.",
       "Ừ. Nói thế hay hơn."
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
       "你這樣說，他就知道我在了。",
       "Nǐ zhè yàng shuō, tā jiù zhī dào wǒ zài le.",
       "Cháu nói thế, ông ta biết chú ở đây rồi."
      ],
      "why": "\"Ông chủ nói ông ấy không có đây\" tự lộ ra là ông có ở đây. Cách khéo: 老闆現在不方便."
     }
    ],
    "nar": "Bạn vào bếp báo. Ông Chu thở dài, hạ giọng.",
    "pl": "Quán Nguyệt Hà"
   },
   "q8": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "請轉告老闆，月底以前必須決定，不然房租會漲。",
     "Qǐng zhuǎn gào lǎo bǎn, yuè dǐ yǐ qián bì xū jué dìng, bù rán fáng zū huì zhǎng.",
     "Nhờ chuyển lời với ông chủ, bắt buộc phải quyết định trước cuối tháng, nếu không tiền thuê sẽ tăng."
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
       "沒錯。麻煩你了。",
       "Méi cuò. Má fan nǐ le.",
       "Chính xác. Phiền cậu."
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
       "不一定。沒有決定，才會漲。請聽清楚。",
       "Bù yí dìng. Méi yǒu jué dìng, cái huì zhǎng. Qǐng tīng qīng chu.",
       "Không hẳn. Không quyết định thì mới tăng. Xin nghe cho rõ."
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
       "決定的不是你。請你轉告老闆。",
       "Jué dìng de bú shì nǐ. Qǐng nǐ zhuǎn gào lǎo bǎn.",
       "Người quyết định không phải cậu. Nhờ cậu chuyển lời."
      ],
      "why": "轉告 = chuyển lời cho người khác."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "q9": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "這家店，十五年了。沒有了它，何爺爺星期五要去哪裡？",
     "Zhè jiā diàn, shí wǔ nián le. Méi yǒu le tā, Hé yé ye xīng qí wǔ yào qù nǎ lǐ?",
     "Quán này, mười lăm năm rồi. Không còn nó, thứ Sáu ông Hà biết đi đâu?"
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
       "客人？……我沒想過。",
       "Kè rén?… wǒ méi xiǎng guò.",
       "Khách à?… Chú chưa nghĩ tới."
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
       "……希望是這樣。",
       "… xī wàng shì zhè yàng.",
       "…Mong là vậy."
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
       "這不只是一家店。是大家的回憶。",
       "Zhè bù zhǐ shì yì jiā diàn. Shì dà jiā de huí yì.",
       "Đây không chỉ là một quán. Là kỷ niệm của mọi người."
      ],
      "why": "Khi ai đang buồn, đưa giải pháp nhanh quá nghe thiếu đồng cảm. Mở lời bằng 我了解 hoặc 別擔心 trước."
     }
    ],
    "nar": "Quán đóng cửa. Ông Chu lau đi lau lại một chiếc tách đã sạch.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     6,
     1290
    ]
   },
   "q10": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "欸欸，聽說陳先生又來了？我朋友阿寶在他們公司上班耶！",
     "Èi èi, tīng shuō Chén xiān shēng yòu lái le? Wǒ péng you Ā Bǎo zài tā mén gōng sī shàng bān ye!",
     "Này này, nghe nói ông Trần lại tới à? Bạn mình là A Bảo làm ở công ty đó đấy!"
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
       "可以啊！他人超好的！",
       "Kě yǐ a! Tā rén chāo hǎo de!",
       "Được chứ! Cậu ấy siêu tốt luôn!"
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
       "知道啊！他前幾天還來過耶。",
       "Zhī dào a! Tā qián jǐ tiān hái lái guò ye.",
       "Biết chứ! Mấy hôm trước cậu ấy còn ghé mà."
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
       "哈哈哈，他是人，不是東西啦！",
       "Hā hā hā, tā shì rén, bú shì dōng xi la!",
       "Ha ha ha, cậu ấy là người, có phải đồ vật đâu!"
      ],
      "why": "阿 + tên là cách gọi thân mật tên người: 阿寶, 阿海."
     }
    ],
    "pl": "Tin nhắn",
    "at": [
     6,
     1300
    ]
   },
   "q11": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "快十點了。今天，辛苦了。第一步，你覺得要做什麼？",
     "Kuài shí diǎn le. Jīn tiān, xīn kǔ le. Dì yī bù, nǐ jué de yào zuò shén me?",
     "Gần mười giờ rồi. Hôm nay, vất vả rồi. Bước đầu tiên, cháu nghĩ nên làm gì?"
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
       "……也對。睡覺以前，再想一想。",
       "… yě duì. Shuì jué yǐ qián, zài xiǎng yì xiǎng.",
       "…Cũng đúng. Trước khi ngủ, nghĩ thêm chút đi."
      ],
      "why": "Đùa thì được, nhưng ông chủ đang hỏi thật. Trả lời bằng 先…… (trước hết…) để nêu một việc cụ thể."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     6,
     1312
    ]
   },
   "eG": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "「請留下我們的咖啡館」……嗯。寫得好。",
     "“qǐng liú xià wǒ mén de kā fēi guǎn”… ēn. Xiě de hǎo.",
     "\"Xin hãy giữ lại quán cà phê của chúng tôi\"… Ừ. Viết hay."
    ],
    "end": [
     "Lá thư trước cửa",
     "Sáng hôm sau, dưới lá thư đã có mười hai chữ ký. Chữ ký đầu tiên viết run run: 何."
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "eH": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "好。明天我打電話給房東。你陪我去。",
     "Hǎo. Míng tiān wǒ dǎ diàn huà gěi fáng dōng. Nǐ péi wǒ qù.",
     "Được. Mai chú gọi cho chủ nhà. Cháu đi cùng chú."
    ],
    "end": [
     "Một cuộc gọi khó",
     "Ông Chu tìm trong ngăn kéo tờ hợp đồng cũ. Người đứng tên chủ nhà mang một cái tên bạn từng nghe: 林."
    ],
    "pl": "Quán Nguyệt Hà"
   }
  },
  "lvs": [],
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
     "嘿，你就是新來的阿寶吧？我是小傑，坐你隔壁，以後請多多照顧啦！",
     "Hēi, nǐ jiù shì xīn lái de Ā Bǎo ba? Wǒ shì Xiǎo Jié, zuò nǐ gé bì, yǐ hòu qǐng duō duō zhào gù la!",
     "Hê, cậu là A Bảo mới vào hả? Mình là Tiểu Kiệt, ngồi cạnh cậu, sau này nhờ cậu chiếu cố nha!"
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
       "安啦安啦，有問題就問我！",
       "Ān la ān la, yǒu wèn tí jiù wèn wǒ!",
       "Yên tâm, yên tâm, có gì cứ hỏi mình!"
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
       "哈哈，好啊，不過先讓我喝杯咖啡，不然我會睡著。",
       "Hā hā, hǎo a, bú guò xiān ràng wǒ hē bēi kā fēi, bù rán wǒ huì shuì zháo.",
       "Ha ha, được thôi, nhưng để mình uống ly cà phê đã, không thì ngủ gật mất."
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
       "拜託，隔壁就是我啊！",
       "Bài tuō, gé bì jiù shì wǒ a!",
       "Trời ạ, bên cạnh chính là mình đây!"
      ],
      "why": "坐你隔壁 = ngồi ngay cạnh cậu. 隔壁 là bên cạnh, sát vách."
     }
    ],
    "nar": "Bạn là 阿寶, hôm nay bắt đầu đi làm ở một công ty xây dựng tại Đài Bắc.",
    "pl": "Công ty Thần Quang",
    "at": [
     1,
     540
    ]
   },
   "b2": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "跟你說個祕密：九點半要開會，只剩十分鐘了，陳經理最討厭人家遲到！",
     "Gēn nǐ shuō ge mì mì: jiǔ diǎn bàn yào kāi huì, zhǐ shèng shí fēn zhōng le, Chén jīng lǐ zuì tǎo yàn rén jiā chí dào!",
     "Nói cậu nghe một bí mật: chín rưỡi họp, còn có mười phút thôi, trưởng phòng Trần ghét nhất ai đến muộn!"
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
       "五樓！跟我走，不會迷路啦。",
       "Wǔ lóu! Gēn wǒ zǒu, bú huì mí lù la.",
       "Tầng năm! Đi theo mình, không lạc đâu."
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
       "帶筆電就好。第一次嘛，先聽就對了。",
       "Dài bǐ diàn jiù hǎo. Dì yī cì ma, xiān tīng jiù duì le.",
       "Mang laptop là được. Lần đầu mà, cứ nghe là chuẩn rồi."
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
       "噓！你完蛋了，他在你後面！",
       "Xū! Nǐ wán dàn le, tā zài nǐ hòu miàn!",
       "Suỵt! Cậu xong rồi, ông ấy đứng sau cậu kìa!"
      ],
      "why": "Câu gốc: ông Trần ghét người đến muộn (人家 = người ta), không phải mọi người ghét ông Trần."
     }
    ],
    "pl": "Công ty Thần Quang",
    "at": [
     1,
     560
    ]
   },
   "b3": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "阿寶，你對這個計畫有什麼看法？請說重點。",
     "Ā Bǎo, nǐ duì zhè ge jì huà yǒu shén me kàn fǎ? Qǐng shuō zhòng diǎn.",
     "A Bảo, cậu có ý kiến gì về dự án này? Nói vào trọng tâm."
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
       "很好。那麼，這件事由你負責。",
       "Hěn hǎo. Nà me, zhè jiàn shì yóu nǐ fù zé.",
       "Tốt lắm. Vậy thì việc này do cậu phụ trách."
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
       "可以，小傑會寄給你。看完以後，請去現場走一趟。",
       "Kě yǐ, Xiǎo Jié huì jì gěi nǐ. Kàn wán yǐ hòu, qǐng qù xiàn chǎng zǒu yí tàng.",
       "Được, Tiểu Kiệt sẽ gửi cho cậu. Xem xong, hãy tới tận nơi một chuyến."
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
       "下次開會以前，請先準備。時間很重要。",
       "Xià cì kāi huì yǐ qián, qǐng xiān zhǔn bèi. Shí jiān hěn zhòng yào.",
       "Lần sau trước khi họp, hãy chuẩn bị trước. Thời gian rất quan trọng."
      ],
      "why": "沒有看法 nghe như không quan tâm. Mới vào thì nói 我還不太了解，想先看看資料."
     }
    ],
    "pl": "Công ty Thần Quang",
    "pre": [
     {
      "who": "chen",
      "l": [
       "各位早。九點半了，準時開始。今天的重點，是月河街的計畫。",
       "Gè wèi zǎo. Jiǔ diǎn bàn le, zhǔn shí kāi shǐ. Jīn tiān de zhòng diǎn, shì Yuè Hé jiē de jì huà.",
       "Chào các vị. Chín rưỡi rồi, bắt đầu đúng giờ. Trọng tâm hôm nay là dự án phố Nguyệt Hà."
      ]
     },
     {
      "who": "chen",
      "l": [
       "公司的目標是拆掉舊房子，蓋一棟新大樓。",
       "Gōng sī de mù biāo shì chāi diào jiù fáng zi, gài yí dòng xīn dà lóu.",
       "Mục tiêu của công ty là phá nhà cũ, xây một tòa nhà mới."
      ]
     }
    ],
    "at": [
     1,
     570
    ]
   },
   "b4": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "請你寫一份報告，星期五以前交給我。",
     "Qǐng nǐ xiě yí fèn bào gào, xīng qí wǔ yǐ qián jiāo gěi wǒ.",
     "Cậu hãy viết một bản báo cáo, nộp cho tôi trước thứ Sáu."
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
       "很好。準時，是最基本的要求。",
       "Hěn hǎo. Zhǔn shí, shì zuì jī běn de yāo qiú.",
       "Tốt. Đúng hẹn là yêu cầu cơ bản nhất."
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
       "「盡量」是什麼時候？請給我確定的時間。",
       "“jǐn liàng” shì shén me shí hòu? Qǐng gěi wǒ què dìng de shí jiān.",
       "\"Cố\" là khi nào? Hãy cho tôi thời gian chắc chắn."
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
       "我說的是，星期五以前必須交。",
       "Wǒ shuō de shì, xīng qí wǔ yǐ qián bì xū jiāo.",
       "Ý tôi là, bắt buộc phải nộp trước thứ Sáu."
      ],
      "why": "星期五以前 = trước thứ Sáu, tức là hạn chót chứ không phải ngày bắt đầu."
     }
    ],
    "pl": "Công ty Thần Quang",
    "at": [
     1,
     615
    ]
   },
   "b5": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "救命，還有二十分鐘才中午，我快餓死了！要一起訂便當嗎？排骨還是雞腿？",
     "Jiù mìng, hái yǒu èr shí fēn zhōng cái zhōng wǔ, wǒ kuài è sǐ le! Yào yì qǐ dìng biàn dāng ma? Pái gǔ hái shì jī tuǐ?",
     "Cứu với, còn hai mươi phút nữa mới đến trưa mà mình sắp chết đói rồi! Đặt cơm hộp chung không? Sườn hay đùi gà?"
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
       "一百二，我先幫你付。別跑喔！",
       "Yì bǎi èr, wǒ xiān bāng nǐ fù. Bié pǎo o!",
       "Một trăm hai, mình trả giúp trước. Đừng có chạy nha!"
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
       "安啦，有素的，我幫你訂！",
       "Ān la, yǒu sù de, wǒ bāng nǐ dìng!",
       "Yên tâm, có đồ chay, mình đặt cho cậu!"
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
       "拜託，「還是」不能吃啦！",
       "Bài tuō, “hái shì” bù néng chī la!",
       "Trời ạ, \"hay là\" có ăn được đâu!"
      ],
      "why": "A 還是 B: phải chọn A hoặc B."
     }
    ],
    "pl": "Tin nhắn",
    "at": [
     1,
     700
    ]
   },
   "b6": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "歡迎光臨～！咦，阿寶？哇，好久不見耶！你怎麼會來這裡？",
     "Huān yíng guāng lín! Yí, Ā Bǎo? Wā, hǎo jiǔ bú jiàn ye! Nǐ zěn me huì lái zhè lǐ?",
     "Chào mừng quý khách! Ơ, A Bảo? Oa, lâu lắm không gặp! Sao cậu lại tới đây?"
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
       "喔……是月河街的計畫喔？……謝謝你跟我說實話。",
       "O… shì Yuè Hé jiē de jì huà o?… xiè xie nǐ gēn wǒ shuō shí huà.",
       "Ồ… là dự án phố Nguyệt Hà à?… Cảm ơn cậu đã nói thật."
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
       "真的嗎？可是你手上拿著這條街的地圖耶。",
       "Zhēn de ma? Kě shì nǐ shǒu shàng ná zhe zhè tiáo jiē de dì tú ye.",
       "Thật không? Nhưng tay cậu đang cầm bản đồ con phố này kìa."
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
       "蛤？你不是在這裡嗎？",
       "Há? Nǐ bú shì zài zhè lǐ ma?",
       "Hả? Cậu đang ở đây còn gì?"
      ],
      "why": "好久不見 là \"lâu rồi không gặp\". Còn 我不見了 là \"tôi biến mất rồi\"."
     }
    ],
    "nar": "Bạn tới phố Nguyệt Hà. Quán cà phê nhỏ nằm ngay giữa khu đất trong bản đồ.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     3,
     900
    ]
   },
   "b7": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "那家公司的人？不用說了。不賣。",
     "Nà jiā gōng sī de rén? Bú yòng shuō le. Bú mài.",
     "Người công ty đó? Khỏi nói. Không bán."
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
       "……坐。喝什麼？",
       "… zuò. Hē shén me?",
       "…Ngồi. Uống gì?"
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
       "你以為，什麼都能用錢買？",
       "Nǐ yǐ wéi, shén me dōu néng yòng qián mǎi?",
       "Cậu tưởng cái gì cũng mua được bằng tiền?"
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
    "pl": "Quán Nguyệt Hà",
    "at": [
     3,
     910
    ]
   },
   "b8": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "有位老先生，五年來，每個星期五都在這裡等女兒。店拆了，他女兒去哪裡找他？",
     "Yǒu wèi lǎo xiān shēng, wǔ nián lái, měi ge xīng qí wǔ dōu zài zhè lǐ děng nǚ ér. Diàn chāi le, tā nǚ ér qù nǎ lǐ zhǎo tā?",
     "Có một ông cụ, năm năm nay, thứ Sáu nào cũng ngồi đây chờ con gái. Quán bị phá, con gái tìm ông ở đâu?"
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
       "可以。不要寫他的名字。",
       "Kě yǐ. Bú yào xiě tā de míng zì.",
       "Được. Đừng ghi tên ông ấy."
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
       "現在，你知道了。",
       "Xiàn zài, nǐ zhī dào le.",
       "Giờ thì cậu biết rồi."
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
       "他女兒只知道這一家。",
       "Tā nǚ ér zhǐ zhī dào zhè yì jiā.",
       "Con gái ông ấy chỉ biết mỗi quán này."
      ],
      "why": "換一家 = đổi quán khác. Câu đúng nhưng vô tâm, và bỏ lỡ ý chính của câu chuyện."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     3,
     930
    ]
   },
   "b9": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "嘿，都五點了，怎麼樣？老闆答應了嗎？經理一直問，我快瘋了！",
     "Hēi, dōu wǔ diǎn le, zěn me yàng? Lǎo bǎn dā yìng le ma? Jīng lǐ yì zhí wèn, wǒ kuài fēng le!",
     "Hê, năm giờ rồi, sao rồi? Ông chủ đồng ý chưa? Trưởng phòng hỏi suốt, mình sắp điên rồi!"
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
       "這樣喔……好啦，你先回來再說。",
       "Zhè yàng o… hǎo la, nǐ xiān huí lái zài shuō.",
       "Vậy hả… thôi được, cậu về đã rồi nói."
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
       "拜託，「應該」？我要跟經理說耶，到底有沒有？",
       "Bài tuō, “yīng gāi”? Wǒ yào gēn jīng lǐ shuō ye, dào dǐ yǒu méi yǒu?",
       "Trời ạ, \"chắc là\"? Mình phải báo trưởng phòng đấy, rốt cuộc có hay không?"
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
       "拜託，我是問買房子的事啦！",
       "Bài tuō, wǒ shì wèn mǎi fáng zi de shì la!",
       "Trời ạ, mình hỏi chuyện mua nhà mà!"
      ],
      "why": "答應 = đồng ý, nhận lời. Tiểu Kiệt hỏi về việc bán quán."
     }
    ],
    "pl": "Điện thoại",
    "at": [
     3,
     1020
    ]
   },
   "b10": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "四點整，你很準時。報告我看完了。你為什麼建議留下咖啡館？請說明理由。",
     "Sì diǎn zhěng, nǐ hěn zhǔn shí. Bào gào wǒ kàn wán le. Nǐ wèi shén me jiàn yì liú xià kā fēi guǎn? Qǐng shuō míng lǐ yóu.",
     "Đúng bốn giờ, cậu rất đúng giờ. Báo cáo tôi xem xong rồi. Vì sao cậu đề nghị giữ quán cà phê? Hãy nêu lý do."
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
       "……這個想法，我是第一次聽到。請繼續說。",
       "… zhè ge xiǎng fǎ, wǒ shì dì yī cì tīng dào. Qǐng jì xù shuō.",
       "…Ý này, tôi mới nghe lần đầu. Mời nói tiếp."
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
       "嗯，形象的確非常重要。",
       "Ēn, xíng xiàng dí què fēi cháng zhòng yào.",
       "Ừm, hình ảnh đúng là vô cùng quan trọng."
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
       "好喝不是理由。請說重點。",
       "Hǎo hē bú shì lǐ yóu. Qǐng shuō zhòng diǎn.",
       "Ngon không phải lý do. Nói vào trọng tâm."
      ],
      "why": "Ý kiến cá nhân chưa đủ thuyết phục cấp trên. Nêu ảnh hưởng: 對……很重要, 會影響……."
     }
    ],
    "nar": "Bạn gửi báo cáo đúng hẹn. Chiều thứ Sáu, trưởng phòng gọi bạn vào.",
    "pl": "Công ty Thần Quang",
    "at": [
     5,
     960
    ]
   },
   "b11": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "你知道嗎？上面的人看了，可能會不高興。",
     "Nǐ zhī dào ma? Shàng miàn de rén kàn le, kě néng huì bù gāo xìng.",
     "Cậu có biết không? Cấp trên xem xong có thể sẽ không vui."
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
       "……我指的是總經理。",
       "… wǒ zhǐ de shì zǒng jīng lǐ.",
       "…Người tôi nói tới là tổng giám đốc."
      ],
      "why": "上面的人 trong công ty là cấp trên, không phải người ở tầng trên."
     }
    ],
    "pl": "Công ty Thần Quang",
    "at": [
     5,
     980
    ]
   },
   "eI": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "很好。下個月的會議，由你上台報告。",
     "Hěn hǎo. Xià ge yuè de huì yì, yóu nǐ shàng tái bào gào.",
     "Rất tốt. Cuộc họp tháng sau, cậu sẽ lên trình bày."
    ],
    "end": [
     "Người dám đứng ra",
     "Trưởng phòng Trần cất bản báo cáo vào ngăn kéo, không phải thùng rác. Ông cũng từng uống cà phê ở phố Nguyệt Hà, hồi còn trẻ."
    ],
    "pl": "Công ty Thần Quang"
   },
   "eJ": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "兩個方案……可以。星期一以前交給我。",
     "Liǎng ge fāng àn… kě yǐ. Xīng qí yī yǐ qián jiāo gěi wǒ.",
     "Hai phương án… được. Nộp cho tôi trước thứ Hai."
    ],
    "end": [
     "Con đường ở giữa",
     "Tối đó bạn vẽ lại bản đồ. Giữa tòa nhà mới, bạn chừa một ô nhỏ có cửa sổ nhìn ra phố."
    ],
    "pl": "Công ty Thần Quang"
   }
  },
  "lvs": [],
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
 },
 "an3": {
  "start": "r1",
  "nodes": {
   "r1": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸，你真的要去台南喔？票買了沒？",
     "Èi, nǐ zhēn de yào qù Tái Nán o? Piào mǎi le méi?",
     "Ê, bạn đi Đài Nam thật hả? Mua vé chưa?"
    ],
    "g": "Trả lời bạn ấy về vé tàu.",
    "o": [
     {
      "t": "ok",
      "l": [
       "還沒，高鐵票要怎麼買比較快？",
       "Hái méi, gāo tiě piào yào zěn me mǎi bǐ jiào kuài?",
       "Chưa, vé tàu cao tốc mua thế nào cho nhanh?"
      ],
      "rel": 1,
      "go": "r2",
      "r": [
       "用手機買啊，或是去車站買，超快的！",
       "Yòng shǒu jī mǎi a, huò shì qù chē zhàn mǎi, chāo kuài de!",
       "Mua bằng điện thoại, hoặc ra ga mua, siêu nhanh!"
      ],
      "nat": [
       "還沒耶，高鐵票怎麼買最快？",
       "Hái méi ye, gāo tiě piào zěn me mǎi zuì kuài?",
       "最快 hỏi thẳng cách nhanh nhất, nghe gọn hơn 比較快."
      ]
     },
     {
      "t": "ok",
      "l": [
       "還沒，我現在就去車站買。",
       "Hái méi, wǒ xiàn zài jiù qù chē zhàn mǎi.",
       "Chưa, giờ mình ra ga mua luôn."
      ],
      "rel": 1,
      "go": "r2",
      "r": [
       "讚！早一點到，高鐵不等人的喔！",
       "Zàn! Zǎo yì diǎn dào, gāo tiě bù děng rén de o!",
       "Tuyệt! Tới sớm chút, tàu cao tốc không đợi ai đâu nha!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "票買我了。",
       "Piào mǎi wǒ le.",
       "Vé mua mình rồi."
      ],
      "rel": 0,
      "r": [
       "哈哈哈，票買你？你多少錢啊？",
       "Hā hā hā, piào mǎi nǐ? Nǐ duō shǎo qián a?",
       "Ha ha ha, vé mua bạn á? Bạn bao nhiêu tiền thế?"
      ],
      "why": "Người mua đứng trước, vật đứng sau: 我買票了. Đảo lại thành \"vé mua tôi\"."
     }
    ],
    "nar": "Sáng thứ Bảy, tám ngày sau đêm mưa. Bạn bỏ cuốn sổ vào ba lô.",
    "pl": "Tin nhắn",
    "at": [
     6,
     580
    ]
   },
   "r2": {
    "bg": "quan",
    "who": "zhan",
    "mood": "calm",
    "l": [
     "您好，請問要到哪一站？",
     "Nín hǎo, qǐng wèn yào dào nǎ yí zhàn?",
     "Xin chào, quý khách đi tới ga nào ạ?"
    ],
    "g": "Mua vé đi Đài Nam.",
    "o": [
     {
      "t": "ok",
      "l": [
       "到台南，一張單程票，謝謝。",
       "Dào Tái Nán, yì zhāng dān chéng piào, xiè xie.",
       "Tới Đài Nam, một vé một chiều, cảm ơn."
      ],
      "rel": 1,
      "go": "r3",
      "r": [
       "好的，台南，單程，一張。",
       "Hǎo de, Tái Nán, dān chéng, yì zhāng.",
       "Vâng, Đài Nam, một chiều, một vé."
      ],
      "nat": [
       "台南，一張，謝謝。",
       "Tái Nán, yì zhāng, xiè xie.",
       "Ở quầy vé người ta thường chỉ nói nơi đến và số vé."
      ]
     },
     {
      "t": "ok",
      "l": [
       "到台南，一張來回票，謝謝。",
       "Dào Tái Nán, yì zhāng lái huí piào, xiè xie.",
       "Tới Đài Nam, một vé khứ hồi, cảm ơn."
      ],
      "rel": 1,
      "go": "r3",
      "r": [
       "好的，台南，來回，一張。",
       "Hǎo de, Tái Nán, lái huí, yì zhāng.",
       "Vâng, Đài Nam, khứ hồi, một vé."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我要買台南。",
       "Wǒ yào mǎi Tái Nán.",
       "Tôi muốn mua Đài Nam."
      ],
      "rel": 0,
      "r": [
       "不好意思，我們只賣車票，不賣台南。",
       "Bù hǎo yì si, wǒ mén zhǐ mài chē piào, bú mài Tái Nán.",
       "Xin lỗi quý khách, chúng tôi chỉ bán vé, không bán Đài Nam."
      ],
      "why": "Thiếu chữ \"vé đi\": 我要買到台南的票. 買台南 là mua cả thành phố."
     }
    ],
    "pl": "Ga Đài Bắc",
    "at": [
     6,
     615
    ]
   },
   "r3": {
    "bg": "quan",
    "who": "zhan",
    "mood": "calm",
    "l": [
     "十點四十六分發車，請問要靠窗還是靠走道？",
     "Shí diǎn sì shí liù fēn fā chē, qǐng wèn yào kào chuāng hái shì kào zǒu dào?",
     "Tàu chạy lúc mười giờ bốn mươi sáu, quý khách ngồi cạnh cửa sổ hay cạnh lối đi ạ?"
    ],
    "g": "Chọn chỗ ngồi.",
    "o": [
     {
      "t": "ok",
      "l": [
       "靠窗，謝謝。我想看風景。",
       "Kào chuāng, xiè xie. Wǒ xiǎng kàn fēng jǐng.",
       "Cạnh cửa sổ, cảm ơn. Tôi muốn ngắm cảnh."
      ],
      "rel": 1,
      "go": "r4",
      "r": [
       "好的，請在十分鐘前到月台候車。",
       "Hǎo de, qǐng zài shí fēn zhōng qián dào yuè tái hòu chē.",
       "Vâng, xin quý khách ra sân ga trước mười phút."
      ]
     },
     {
      "t": "ok",
      "l": [
       "都可以，有位子就好。",
       "Dōu kě yǐ, yǒu wèi zi jiù hǎo.",
       "Chỗ nào cũng được, có ghế là được."
      ],
      "rel": 1,
      "go": "r4",
      "r": [
       "好的，幫您安排靠走道的位子。",
       "Hǎo de, bāng nín ān pái kào zǒu dào de wèi zi.",
       "Vâng, tôi xếp cho quý khách ghế cạnh lối đi."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我要靠你。",
       "Wǒ yào kào nǐ.",
       "Tôi muốn dựa vào bạn."
      ],
      "rel": 0,
      "r": [
       "……不好意思，請問靠窗，還是靠走道？",
       "… bù hǎo yì si, qǐng wèn kào chuāng, hái shì kào zǒu dào?",
       "…Xin lỗi, cạnh cửa sổ hay cạnh lối đi ạ?"
      ],
      "why": "靠 + chỗ = ngồi sát chỗ đó. 靠 + người thành \"dựa vào người đó\"."
     }
    ],
    "pl": "Ga Đài Bắc"
   },
   "r4": {
    "bg": "quan",
    "who": "zhan",
    "mood": "calm",
    "l": [
     "台南站到了。請問需要幫忙嗎？",
     "Tái Nán zhàn dào le. Qǐng wèn xū yào bāng máng ma?",
     "Đã tới ga Đài Nam. Quý khách có cần giúp gì không ạ?"
    ],
    "g": "Hỏi đường tới Khổng Miếu.",
    "o": [
     {
      "t": "ok",
      "l": [
       "請問到孔廟要怎麼去？",
       "Qǐng wèn dào Kǒng Miào yào zěn me qù?",
       "Cho hỏi đi tới Khổng Miếu thế nào ạ?"
      ],
      "rel": 1,
      "go": "r5",
      "r": [
       "請先轉搭火車到台南火車站，出站以後，走路大約二十分鐘。",
       "Qǐng xiān zhuǎn dā huǒ chē dào Tái Nán huǒ chē zhàn, chū zhàn yǐ hòu, zǒu lù dà yuē èr shí fēn zhōng.",
       "Xin chuyển sang tàu thường tới ga xe lửa Đài Nam, ra khỏi ga rồi đi bộ khoảng hai mươi phút."
      ],
      "nat": [
       "請問孔廟怎麼走？",
       "Qǐng wèn Kǒng Miào zěn me zǒu?",
       "Hỏi đường đi bộ thì 怎麼走 là câu quen miệng nhất."
      ]
     },
     {
      "t": "ok",
      "l": [
       "不好意思，這裡離孔廟遠不遠？",
       "Bù hǎo yì si, zhè lǐ lí Kǒng Miào yuǎn bù yuǎn?",
       "Xin lỗi, từ đây tới Khổng Miếu có xa không ạ?"
      ],
      "rel": 1,
      "go": "r5",
      "r": [
       "有一點遠喔。建議您先搭火車到市區。",
       "Yǒu yì diǎn yuǎn o. Jiàn yì nín xiān dā huǒ chē dào shì qū.",
       "Hơi xa ạ. Quý khách nên đi tàu vào trung tâm trước."
      ]
     },
     {
      "t": "off",
      "l": [
       "孔廟呢？",
       "Kǒng Miào ne?",
       "Khổng Miếu đâu?"
      ],
      "rel": 0,
      "r": [
       "不好意思，請問您是要問路嗎？",
       "Bù hǎo yì si, qǐng wèn nín shì yào wèn lù ma?",
       "Xin lỗi, có phải quý khách muốn hỏi đường không ạ?"
      ],
      "why": "Quá cộc, người nghe không rõ bạn cần gì. Mở bằng 請問, rồi 到……要怎麼去."
     }
    ],
    "nar": "Ngoài cửa sổ tàu, trời xám dần thành trời xanh. Miền Nam nắng chang chang.",
    "pl": "Ga cao tốc Đài Nam",
    "at": [
     6,
     755
    ]
   },
   "r5": {
    "bg": "quan",
    "who": "shu",
    "mood": "calm",
    "l": [
     "歡迎光臨南門書店。請問您在找什麼書呢？",
     "Huān yíng guāng lín Nán Mén shū diàn. Qǐng wèn nín zài zhǎo shén me shū ne?",
     "Chào mừng quý khách tới hiệu sách Nam Môn. Quý khách tìm sách gì ạ?"
    ],
    "g": "Nói rõ bạn tới gặp ai.",
    "o": [
     {
      "t": "ok",
      "l": [
       "您好，我跟何小蓮小姐約了三點。",
       "Nín hǎo, wǒ gēn Hé Xiǎo Lián xiǎo jiě yuē le sān diǎn.",
       "Xin chào, tôi có hẹn với chị Hà Tiểu Liên lúc ba giờ."
      ],
      "rel": 1,
      "go": "r6",
      "r": [
       "好的，請稍等，我幫您通知她。",
       "Hǎo de, qǐng shāo děng, wǒ bāng nín tōng zhī tā.",
       "Vâng, xin chờ một chút, tôi báo chị ấy giúp quý khách."
      ],
      "nat": [
       "你好，我跟小蓮約三點。",
       "Nǐ hǎo, wǒ gēn Xiǎo Lián yuē sān diǎn.",
       "Khi nói nhanh có thể bỏ 了: 約三點."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我是明安，前幾天打過電話來。",
       "Wǒ shì Míng Ān, qián jǐ tiān dǎ guò diàn huà lái.",
       "Tôi là Minh An, mấy hôm trước có gọi tới."
      ],
      "rel": 1,
      "go": "r6",
      "r": [
       "啊，是您！她從早上就一直在等您呢。",
       "A, shì nín! Tā cóng zǎo shàng jiù yì zhí zài děng nín ne.",
       "A, là quý khách ạ! Chị ấy đợi quý khách từ sáng đấy ạ."
      ]
     },
     {
      "t": "off",
      "l": [
       "我不找書，我找人。快一點。",
       "Wǒ bù zhǎo shū, wǒ zhǎo rén. Kuài yì diǎn.",
       "Tôi không tìm sách, tôi tìm người. Nhanh lên."
      ],
      "rel": 0,
      "r": [
       "……好的，請問您要找哪一位呢？",
       "… hǎo de, qǐng wèn nín yào zhǎo nǎ yí wèi ne?",
       "…Vâng, quý khách cần gặp ai ạ?"
      ],
      "why": "Đúng ngữ pháp nhưng gắt. Đã hẹn trước thì nói 我跟……約了三點."
     }
    ],
    "pl": "Hiệu sách Nam Môn, Đài Nam",
    "at": [
     6,
     890
    ]
   },
   "r6": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "你就是……明安？謝謝你，跑這麼遠。",
     "Nǐ jiù shì… Míng Ān? Xiè xie nǐ, pǎo zhè me yuǎn.",
     "Em là… Minh An? Cảm ơn em, đi xa thế này."
    ],
    "g": "Chào chị ấy và đưa cuốn sổ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "您好，這是您的筆記本，還給您。",
       "Nín hǎo, zhè shì nín de bǐ jì běn, huán gěi nín.",
       "Chào chị, đây là cuốn sổ của chị, em trả lại chị."
      ],
      "rel": 1,
      "go": "r7",
      "r": [
       "……謝謝。我以為，再也看不到它了。",
       "… xiè xie. Wǒ yǐ wéi, zài yě kàn bú dào tā le.",
       "…Cảm ơn em. Chị cứ tưởng không bao giờ thấy lại nó nữa."
      ],
      "nat": [
       "不會不會，見到您很開心。",
       "Bú huì bú huì, jiàn dào nín hěn kāi xīn.",
       "不會 là cách đáp lời cảm ơn rất Đài Loan."
      ]
     },
     {
      "t": "ok",
      "l": [
       "不遠，能見到您，我很高興。",
       "Bù yuǎn, néng jiàn dào nín, wǒ hěn gāo xìng.",
       "Không xa đâu ạ, được gặp chị em vui lắm."
      ],
      "rel": 1,
      "go": "r7",
      "r": [
       "……我也是。只是，有一點緊張。",
       "… wǒ yě shì. Zhǐ shì, yǒu yì diǎn jǐn zhāng.",
       "…Chị cũng vậy. Chỉ là, hơi hồi hộp."
      ]
     },
     {
      "t": "bad",
      "l": [
       "對啊，好遠，好累，好貴。",
       "Duì a, hǎo yuǎn, hǎo lèi, hǎo guì.",
       "Đúng đó, xa quá, mệt quá, đắt quá."
      ],
      "rel": 0,
      "r": [
       "……對不起。讓你這麼辛苦。",
       "… duì bù qǐ. Ràng nǐ zhè me xīn kǔ.",
       "…Xin lỗi em. Để em vất vả thế."
      ],
      "why": "Khi được cảm ơn, người Đài Loan thường đáp nhẹ: 不會, 不遠, 沒關係. Than thở làm người ta áy náy."
     }
    ],
    "nar": "Đúng ba giờ. Một người phụ nữ tóc ngắn bước xuống cầu thang gỗ.",
    "pl": "Hiệu sách Nam Môn, Đài Nam",
    "at": [
     6,
     900
    ]
   },
   "r7": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "這本筆記本裡，寫的……都是咖啡的味道。我以前，想開一家咖啡館。",
     "Zhè běn bǐ jì běn lǐ, xiě de… dōu shì kā fēi de wèi dào. Wǒ yǐ qián, xiǎng kāi yì jiā kā fēi guǎn.",
     "Trong cuốn sổ này, chị viết… toàn là mùi vị cà phê. Ngày trước, chị muốn mở một quán cà phê."
    ],
    "g": "Hỏi tiếp một cách tế nhị.",
    "o": [
     {
      "t": "ok",
      "l": [
       "那後來為什麼沒有開呢？",
       "Nà hòu lái wèi shén me méi yǒu kāi ne?",
       "Vậy sau đó sao chị không mở ạ?"
      ],
      "rel": 1,
      "go": "r8",
      "r": [
       "因為爸爸說……開店太辛苦，要我當老師。",
       "Yīn wèi bà ba shuō… kāi diàn tài xīn kǔ, yào wǒ dāng lǎo shī.",
       "Vì bố chị nói… mở quán cực lắm, muốn chị làm cô giáo."
      ],
      "nat": [
       "那後來怎麼沒開？",
       "Nà hòu lái zěn me méi kāi?",
       "怎麼 ở đây là \"sao lại\", mềm hơn 為什麼."
      ]
     },
     {
      "t": "ok",
      "l": [
       "最後一頁寫的，就是月河咖啡館，對嗎？",
       "Zuì hòu yí yè xiě de, jiù shì Yuè Hé kā fēi guǎn, duì ma?",
       "Trang cuối viết về quán Nguyệt Hà, đúng không chị?"
      ],
      "rel": 1,
      "go": "r8",
      "r": [
       "對……那是我最喜歡的味道。",
       "Duì… nà shì wǒ zuì xǐ huān de wèi dào.",
       "Đúng… đó là mùi vị chị thích nhất."
      ]
     },
     {
      "t": "off",
      "l": [
       "所以都是您爸爸的錯嗎？",
       "Suǒ yǐ dōu shì nín bà ba de cuò ma?",
       "Vậy là lỗi của bố chị hết ạ?"
      ],
      "rel": 0,
      "r": [
       "……不要這樣說他。",
       "… bú yào zhè yàng shuō tā.",
       "…Đừng nói ông ấy như vậy."
      ],
      "why": "Chuyện gia đình người khác, đừng kết luận ai sai. Hỏi 後來呢？ hoặc 為什麼 là đủ."
     }
    ],
    "pl": "Hiệu sách Nam Môn, Đài Nam"
   },
   "r8": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "那天晚上，我們吵了一架。我說……我再也不回來了。",
     "Nà tiān wǎn shàng, wǒ mén chǎo le yí jià. Wǒ shuō… wǒ zài yě bù huí lái le.",
     "Tối hôm đó, hai bố con cãi nhau. Chị nói… chị không bao giờ về nữa."
    ],
    "g": "An ủi chị ấy.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我懂，有時候話一說出口就後悔了。",
       "Wǒ dǒng, yǒu shí hòu huà yì shuō chū kǒu jiù hòu huǐ le.",
       "Em hiểu, đôi khi vừa nói ra là đã hối hận rồi."
      ],
      "rel": 2,
      "go": "r9",
      "r": [
       "……對。就是這種感覺。",
       "… duì. Jiù shì zhè zhǒng gǎn jué.",
       "…Ừ. Đúng là cảm giác đó."
      ],
      "set": "hieu",
      "nat": [
       "我懂，話說出口就來不及了。",
       "Wǒ dǒng, huà shuō chū kǒu jiù lái bù jí le.",
       "來不及了: không kịp nữa. Rất hay gặp trong lời tâm sự."
      ]
     },
     {
      "t": "ok",
      "l": [
       "可是他每個星期五都在等您。",
       "Kě shì tā měi ge xīng qí wǔ dōu zài děng nín.",
       "Nhưng thứ Sáu nào ông cũng chờ chị."
      ],
      "rel": 1,
      "go": "r9",
      "r": [
       "……每個星期五？五年？",
       "… měi ge xīng qí wǔ? Wǔ nián?",
       "…Thứ Sáu nào cũng vậy? Suốt năm năm?"
      ]
     },
     {
      "t": "bad",
      "l": [
       "吵架好玩嗎？",
       "Chǎo jià hǎo wán ma?",
       "Cãi nhau có vui không ạ?"
      ],
      "rel": 0,
      "r": [
       "……不好玩。一點都不好玩。",
       "… bù hǎo wán. Yì diǎn dōu bù hǎo wán.",
       "…Không vui. Chẳng vui chút nào."
      ],
      "why": "好玩 là vui, thú vị. Người ta đang buồn thì nói 我懂, 一定很難過吧."
     }
    ],
    "pl": "Hiệu sách Nam Môn, Đài Nam"
   },
   "r9": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "他……身體還好嗎？",
     "Tā… shēn tǐ hái hǎo ma?",
     "Ông ấy… vẫn khỏe chứ?"
    ],
    "g": "Kể cho chị nghe về ông Hà.",
    "o": [
     {
      "t": "ok",
      "l": [
       "還不錯。他每次都點熱美式，再要一個空杯子。",
       "Hái bú cuò. Tā měi cì dōu diǎn rè měi shì, zài yào yí ge kōng bēi zi.",
       "Cũng khá ạ. Lần nào ông cũng gọi Americano nóng, rồi xin thêm một tách không."
      ],
      "rel": 2,
      "go": "r10",
      "r": [
       "……空杯子？是……給我的嗎？",
       "… kōng bēi zi? Shì… gěi wǒ de ma?",
       "…Tách không? Là… dành cho chị à?"
      ]
     },
     {
      "t": "ok",
      "l": [
       "他走路慢了一點，可是聽力很好。",
       "Tā zǒu lù màn le yì diǎn, kě shì tīng lì hěn hǎo.",
       "Ông đi chậm hơn một chút, nhưng tai còn thính lắm."
      ],
      "rel": 1,
      "go": "r10",
      "r": [
       "呵……他以前，也什麼都聽得到。",
       "Hē… tā yǐ qián, yě shén me dōu tīng de dào.",
       "Hì… ngày trước ông cũng cái gì cũng nghe thấy."
      ]
     },
     {
      "t": "off",
      "l": [
       "我不知道，您自己去看。",
       "Wǒ bù zhī dào, nín zì jǐ qù kàn.",
       "Em không biết, chị tự đi mà xem."
      ],
      "rel": 0,
      "r": [
       "……也對。是我不好。",
       "… yě duì. Shì wǒ bù hǎo.",
       "…Cũng phải. Là lỗi của chị."
      ],
      "why": "Câu 您自己去看 nghe như trách. Biết gì thì kể nấy: 他看起來……"
     }
    ],
    "pl": "Hiệu sách Nam Môn, Đài Nam"
   },
   "r10": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "如果我回去……他會不會生氣？",
     "Rú guǒ wǒ huí qù… tā huì bú huì shēng qì?",
     "Nếu chị về… liệu ông có giận không?"
    ],
    "g": "Bạn khuyên chị ấy thế nào?",
    "o": [
     {
      "t": "ok",
      "l": [
       "不會的，他只是想見您。跟我一起回去吧。",
       "Bú huì de, tā zhǐ shì xiǎng jiàn nín. Gēn wǒ yì qǐ huí qù ba.",
       "Không đâu ạ, ông chỉ muốn gặp chị thôi. Chị về cùng em nhé."
      ],
      "rel": 2,
      "go": "eK",
      "nat": [
       "不會啦，他很想你。",
       "Bú huì la, tā hěn xiǎng nǐ.",
       "不會啦: \"không đâu mà\", lời trấn an thân mật."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您可以先寫一封信，我幫您帶給他。",
       "Nín kě yǐ xiān xiě yì fēng xìn, wǒ bāng nín dài gěi tā.",
       "Chị viết một lá thư trước đi, em mang về cho ông."
      ],
      "rel": 1,
      "go": "eL"
     },
     {
      "t": "bad",
      "l": [
       "會，他一定很生氣。",
       "Huì, tā yí dìng hěn shēng qì.",
       "Có, chắc chắn ông giận lắm."
      ],
      "rel": 0,
      "r": [
       "……那，我還是……不要回去了。",
       "… nà, wǒ hái shì… bú yào huí qù le.",
       "…Vậy thì, chị… thôi không về nữa."
      ],
      "why": "Đừng đoán điều xấu khi không chắc. Trấn an bằng 不會的 hoặc 別擔心."
     }
    ],
    "pl": "Hiệu sách Nam Môn, Đài Nam"
   },
   "eK": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "……好。下星期五，你能來車站……接我嗎？",
     "… hǎo. Xià xīng qí wǔ, nǐ néng lái chē zhàn… jiē wǒ ma?",
     "…Được. Thứ Sáu tuần sau, em ra ga… đón chị được không?"
    ],
    "end": [
     "Lời hẹn ngày thứ Sáu",
     "Trên chuyến tàu về, bạn nhận ra mình đã nói tiếng Trung suốt một ngày mà không mở từ điển."
    ],
    "pl": "Hiệu sách Nam Môn, Đài Nam"
   },
   "eL": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "……這封信，麻煩你，親手……交給他。",
     "… zhè fēng xìn, má fan nǐ, qīn shǒu… jiāo gěi tā.",
     "…Lá thư này, nhờ em, tận tay… đưa cho ông."
    ],
    "end": [
     "Lá thư gửi bố",
     "Phong thư rất mỏng. Bên ngoài chỉ có một chữ: 爸."
    ],
    "pl": "Hiệu sách Nam Môn, Đài Nam"
   }
  },
  "lvs": [],
  "voc": [
   [
    "單程",
    "dān chéng",
    "một chiều",
    ""
   ],
   [
    "來回",
    "lái huí",
    "khứ hồi",
    "B2"
   ],
   [
    "月台",
    "yuè tái",
    "sân ga",
    ""
   ],
   [
    "風景",
    "fēng jǐng",
    "phong cảnh",
    "A2"
   ],
   [
    "後悔",
    "hòu huǐ",
    "hối hận",
    "C1"
   ],
   [
    "吵架",
    "chǎo jià",
    "cãi nhau",
    "B2"
   ],
   [
    "味道",
    "wèi dào",
    "mùi vị",
    "A2"
   ],
   [
    "通知",
    "tōng zhī",
    "thông báo",
    "B2"
   ]
  ]
 },
 "an4": {
  "start": "t1",
  "nodes": {
   "t1": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "明安……我到了。人好多，我有一點……緊張。",
     "Míng Ān… wǒ dào le. Rén hǎo duō, wǒ yǒu yì diǎn… jǐn zhāng.",
     "Minh An… chị tới rồi. Đông người quá, chị hơi… hồi hộp."
    ],
    "g": "Đón chị ấy ở ga.",
    "o": [
     {
      "t": "ok",
      "l": [
       "別緊張，我就在大門口等您。",
       "Bié jǐn zhāng, wǒ jiù zài dà mén kǒu děng nín.",
       "Chị đừng hồi hộp, em đang đợi ngay cửa chính."
      ],
      "rel": 1,
      "go": "t2",
      "r": [
       "好……啊，我看到你了。",
       "Hǎo… a, wǒ kàn dào nǐ le.",
       "Ừ… a, chị thấy em rồi."
      ],
      "nat": [
       "別緊張，你在哪個出口？我去找你。",
       "Bié jǐn zhāng, nǐ zài nǎ ge chū kǒu? Wǒ qù zhǎo nǐ.",
       "Quen thân rồi thì chuyển từ 您 sang 你."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您在幾號出口？我過去找您。",
       "Nín zài jǐ hào chū kǒu? Wǒ guò qù zhǎo nín.",
       "Chị ở cửa ra số mấy? Em qua tìm chị."
      ],
      "rel": 1,
      "go": "t2",
      "r": [
       "三號……謝謝你，明安。",
       "Sān hào… xiè xie nǐ, Míng Ān.",
       "Số ba… cảm ơn em, Minh An."
      ]
     },
     {
      "t": "off",
      "l": [
       "人很多，您自己走過來。",
       "Rén hěn duō, nín zì jǐ zǒu guò lái.",
       "Đông lắm, chị tự đi qua đây."
      ],
      "rel": 0,
      "r": [
       "……好。可是，我不知道該往哪裡走。",
       "… hǎo. Kě shì, wǒ bù zhī dào gāi wǎng nǎ lǐ zǒu.",
       "…Ừ. Nhưng chị không biết phải đi hướng nào."
      ],
      "why": "Người ta đang lo mà bảo tự đi thì hơi lạnh. Nói 我過去找您 là ấm nhất."
     }
    ],
    "nar": "Thứ Sáu, hai tuần sau đêm mưa. Ga Đài Bắc giờ tan tầm.",
    "alt": {
     "need": "eL",
     "l": [
      "明安……是我。信給了你以後，我還是……想自己來。",
      "Míng Ān… shì wǒ. Xìn gěi le nǐ yǐ hòu, wǒ hái shì… xiǎng zì jǐ lái.",
      "Minh An… chị đây. Đưa thư cho em rồi, chị vẫn… muốn tự mình tới."
     ]
    },
    "pl": "Điện thoại",
    "at": [
     5,
     1090
    ]
   },
   "t2": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "這條街……都沒變。那家麵店，也還在。",
     "Zhè tiáo jiē… dōu méi biàn. Nà jiā miàn diàn, yě hái zài.",
     "Con phố này… chẳng đổi gì cả. Quán mì kia vẫn còn."
    ],
    "g": "Trò chuyện để chị bớt lo.",
    "o": [
     {
      "t": "ok",
      "l": [
       "您以前常常來這裡嗎？",
       "Nín yǐ qián cháng cháng lái zhè lǐ ma?",
       "Ngày trước chị hay tới đây không ạ?"
      ],
      "rel": 2,
      "go": "t3",
      "r": [
       "小時候，爸爸每個星期五……都帶我來吃麵。",
       "Xiǎo shí hòu, bà ba měi ge xīng qí wǔ… dōu dài wǒ lái chī miàn.",
       "Hồi nhỏ, thứ Sáu nào bố… cũng dẫn chị tới ăn mì."
      ],
      "set": "mi"
     },
     {
      "t": "ok",
      "l": [
       "要不要先吃一點東西？",
       "Yào bú yào xiān chī yì diǎn dōng xi?",
       "Chị có muốn ăn chút gì trước không?"
      ],
      "rel": 1,
      "go": "t3",
      "r": [
       "我……吃不下。等一下，再吃吧。",
       "Wǒ… chī bú xià. Děng yí xià, zài chī ba.",
       "Chị… nuốt không nổi. Lát nữa hãy ăn."
      ]
     },
     {
      "t": "bad",
      "l": [
       "麵店沒變，可是您變老了。",
       "Miàn diàn méi biàn, kě shì nín biàn lǎo le.",
       "Quán mì không đổi, nhưng chị già đi rồi."
      ],
      "rel": 0,
      "r": [
       "……呵，你很誠實。",
       "… hē, nǐ hěn chéng shí.",
       "…Hì, em thật thà ghê."
      ],
      "why": "Chê người khác già là điều kiêng. Nói 您也沒變 thì ai cũng vui."
     }
    ],
    "pl": "Phố Nguyệt Hà",
    "at": [
     5,
     1115
    ]
   },
   "t3": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "哎唷！這是……小蓮嗎？！阿姨有沒有看錯啊？",
     "Āi yō! Zhè shì… Xiǎo Lián ma?! Ā yí yǒu méi yǒu kàn cuò a?",
     "Ối dào! Đây là… Tiểu Liên phải không?! Cô có nhìn nhầm không đấy?"
    ],
    "g": "Trả lời cô Lâm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "阿姨，您沒看錯，小蓮姐回來了。",
       "Ā yí, nín méi kàn cuò, Xiǎo Lián jiě huí lái le.",
       "Cô không nhìn nhầm đâu, chị Tiểu Liên về rồi ạ."
      ],
      "rel": 1,
      "go": "t4",
      "r": [
       "哎唷，瘦了瘦了！吃飽了沒？晚上有湯，一定要喝啦！",
       "Āi yō, shòu le shòu le! Chī bǎo le méi? Wǎn shàng yǒu tāng, yí dìng yào hē la!",
       "Ối dào, gầy đi rồi! Ăn cơm chưa? Tối nay có súp, nhất định phải ăn đấy!"
      ],
      "nat": [
       "對啊阿姨，小蓮姐回來了啦。",
       "Duì a ā yí, Xiǎo Lián jiě huí lái le la.",
       "Thêm 啦 cuối câu báo tin vui, nghe thân như người nhà."
      ]
     },
     {
      "t": "ok",
      "l": [
       "阿姨，先別告訴何爺爺，好嗎？",
       "Ā yí, xiān bié gào sù Hé yé ye, hǎo ma?",
       "Cô ơi, đừng nói với ông Hà vội nhé?"
      ],
      "rel": 1,
      "go": "t4",
      "r": [
       "好好好，阿姨什麼都沒看到啦！",
       "Hǎo hǎo hǎo, ā yí shén me dōu méi kàn dào la!",
       "Được được được, cô chẳng nhìn thấy gì hết!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "阿姨，您看到鬼了。",
       "Ā yí, nín kàn dào guǐ le.",
       "Cô ơi, cô thấy ma rồi."
      ],
      "rel": 0,
      "r": [
       "哎唷！不可以亂說這種話啦！",
       "Āi yō! Bù kě yǐ luàn shuō zhè zhǒng huà la!",
       "Ối dào! Không được nói linh tinh thế!"
      ],
      "why": "Người lớn tuổi ở Đài Loan kiêng nói tới ma quỷ 鬼, nhất là buổi tối."
     }
    ],
    "pl": "Nhà trọ",
    "at": [
     5,
     1125
    ]
   },
   "t4": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "等一下……我的手在發抖。第一句話，我該說什麼？",
     "Děng yí xià… wǒ de shǒu zài fā dǒu. Dì yī jù huà, wǒ gāi shuō shén me?",
     "Khoan… tay chị đang run. Câu đầu tiên, chị nên nói gì?"
    ],
    "g": "Gợi ý cho chị một câu.",
    "o": [
     {
      "t": "ok",
      "l": [
       "說「爸，我回來了」就夠了。",
       "Shuō “bà, wǒ huí lái le” jiù gòu le.",
       "Nói \"Bố, con về rồi\" là đủ ạ."
      ],
      "rel": 2,
      "go": "t5",
      "r": [
       "「爸……我回來了。」……好，我試試看。",
       "“bà… wǒ huí lái le.”… hǎo, wǒ shì shì kàn.",
       "\"Bố… con về rồi.\"… Được, chị thử xem."
      ]
     },
     {
      "t": "ok",
      "l": [
       "不用想太多，坐下來就好。",
       "Bú yòng xiǎng tài duō, zuò xià lái jiù hǎo.",
       "Chị đừng nghĩ nhiều, ngồi xuống là được."
      ],
      "rel": 1,
      "go": "t5",
      "r": [
       "……坐下來就好。嗯。",
       "… zuò xià lái jiù hǎo. Ēn.",
       "…Ngồi xuống là được. Ừm."
      ]
     },
     {
      "t": "bad",
      "l": [
       "說「歡迎光臨」吧。",
       "Shuō “huān yíng guāng lín” ba.",
       "Nói \"Chào mừng quý khách\" đi ạ."
      ],
      "rel": 0,
      "r": [
       "……呵呵，那是店員說的。不過，謝謝你讓我笑了。",
       "… hē hē, nà shì diàn yuán shuō de. Bú guò, xiè xie nǐ ràng wǒ xiào le.",
       "…Hì hì, câu đó là nhân viên nói mà. Nhưng cảm ơn em đã làm chị cười."
      ],
      "why": "歡迎光臨 là lời nhân viên chào khách bước vào tiệm."
     }
    ],
    "nar": "Trước cửa quán treo đầy đèn lồng giấy. Bên trong có tiếng cười.",
    "pl": "Phố Nguyệt Hà",
    "at": [
     5,
     1136
    ]
   },
   "t5": {
    "bg": "quan",
    "who": "hai",
    "mood": "calm",
    "l": [
     "歡迎光臨！啊，明安！今天客滿了，請問幾位？",
     "Huān yíng guāng lín! A, Míng Ān! Jīn tiān kè mǎn le, qǐng wèn jǐ wèi?",
     "Chào mừng quý khách! A, Minh An! Hôm nay hết chỗ rồi, bạn đi mấy người?"
    ],
    "g": "Nói rõ bạn cần chỗ nào.",
    "o": [
     {
      "t": "ok",
      "l": [
       "兩位。窗邊那個位子，有人在等我們。",
       "Liǎng wèi. Chuāng biān nà ge wèi zi, yǒu rén zài děng wǒ mén.",
       "Hai người. Chỗ bên cửa sổ, có người đang chờ bọn mình."
      ],
      "rel": 1,
      "go": "t6",
      "r": [
       "窗邊……啊！我懂了，馬上帶你們過去！",
       "Chuāng biān… a! Wǒ dǒng le, mǎ shàng dài nǐ mén guò qù!",
       "Bên cửa sổ… A! Mình hiểu rồi, dẫn hai người qua ngay!"
      ],
      "nat": [
       "兩位，我們跟窗邊的爺爺一起的。",
       "Liǎng wèi, wǒ mén gēn chuāng biān de yé ye yì qǐ de.",
       "跟……一起的: \"đi cùng với…\", dùng khi vào nhập bàn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "兩位，可以幫我們想想辦法嗎？",
       "Liǎng wèi, kě yǐ bāng wǒ mén xiǎng xiǎng bàn fǎ ma?",
       "Hai người, bạn giúp bọn mình nghĩ cách được không?"
      ],
      "rel": 1,
      "go": "t6",
      "r": [
       "沒問題，馬上想！……窗邊那桌，應該可以！",
       "Méi wèn tí, mǎ shàng xiǎng!… chuāng biān nà zhuō, yīng gāi kě yǐ!",
       "Không vấn đề, nghĩ ngay đây!… Bàn cạnh cửa sổ chắc là được!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我們是兩個杯子。",
       "Wǒ mén shì liǎng ge bēi zi.",
       "Bọn mình là hai cái tách."
      ],
      "rel": 0,
      "r": [
       "咦？我是問有幾位客人啦！",
       "Yí? Wǒ shì wèn yǒu jǐ wèi kè rén la!",
       "Ơ? Mình hỏi có mấy khách mà!"
      ],
      "why": "位 là lượng từ lịch sự cho người. Đáp: 兩位."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     1145
    ]
   },
   "t6": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "明安啊，你來了……旁邊這位是……？",
     "Míng Ān a, nǐ lái le… páng biān zhè wèi shì…?",
     "Minh An đấy à, cháu tới rồi… Người bên cạnh đây là…?"
    ],
    "g": "Giới thiệu thật nhẹ nhàng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "爺爺，有人想見您，她等很久了。",
       "Yé ye, yǒu rén xiǎng jiàn nín, tā děng hěn jiǔ le.",
       "Ông ơi, có người muốn gặp ông, chị ấy chờ lâu lắm rồi."
      ],
      "rel": 2,
      "go": "t7",
      "r": [
       "……這個聲音，這雙眼睛……小蓮？",
       "… zhè ge shēng yīn, zhè shuāng yǎn jīng… Xiǎo Lián?",
       "…Giọng này, đôi mắt này… Tiểu Liên?"
      ]
     },
     {
      "t": "off",
      "l": [
       "爺爺，您猜猜看她是誰！",
       "Yé ye, nín cāi cāi kàn tā shì shuí!",
       "Ông ơi, ông đoán thử xem chị ấy là ai!"
      ],
      "rel": 0,
      "r": [
       "孩子啊，爺爺老了……別讓我猜。",
       "Hái zi a, yé ye lǎo le… bié ràng wǒ cāi.",
       "Cháu à, ông già rồi… đừng bắt ông đoán."
      ],
      "why": "Chuyện hệ trọng thì đừng đố vui. Nói thẳng nhưng nhẹ: 有人想見您."
     },
     {
      "t": "bad",
      "l": [
       "她是新來的客人，您不認識。",
       "Tā shì xīn lái de kè rén, nín bú rèn shì.",
       "Chị ấy là khách mới, ông không quen đâu."
      ],
      "rel": 0,
      "r": [
       "是嗎……可是，她為什麼在哭呢？",
       "Shì ma… kě shì, tā wèi shén me zài kū ne?",
       "Vậy à… nhưng sao cô ấy lại khóc?"
      ],
      "why": "Câu này sai sự thật và làm lỡ mất khoảnh khắc. Bạn đưa chị tới đây là để hai người gặp nhau."
     }
    ],
    "alt": {
     "need": "h6",
     "l": [
      "明安啊，你來了……今天有個年輕人，騎車載我來的。旁邊這位是……？",
      "Míng Ān a, nǐ lái le… jīn tiān yǒu ge nián qīng rén, qí chē zài wǒ lái de. Páng biān zhè wèi shì…?",
      "Minh An đấy à, cháu tới rồi… Hôm nay có cậu thanh niên chở ông tới. Người bên cạnh đây là…?"
     ]
    },
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     1150
    ]
   },
   "t7": {
    "bg": "quan",
    "who": "lian",
    "mood": "calm",
    "l": [
     "……爸。我回來了。",
     "… bà. Wǒ huí lái le.",
     "…Bố. Con về rồi."
    ],
    "g": "Lúc này bạn nên làm gì?",
    "o": [
     {
      "t": "ok",
      "l": [
       "你們慢慢聊，我先過去幫忙。",
       "Nǐ mén màn màn liáo, wǒ xiān guò qù bāng máng.",
       "Hai bố con cứ từ từ nói chuyện, em qua phụ một tay."
      ],
      "rel": 2,
      "go": "t8",
      "r": [
       "……謝謝你，明安。真的，謝謝你。",
       "… xiè xie nǐ, Míng Ān. Zhēn de, xiè xie nǐ.",
       "…Cảm ơn em, Minh An. Thật lòng, cảm ơn em."
      ],
      "nat": [
       "你們聊，我去幫忙。",
       "Nǐ mén liáo, wǒ qù bāng máng.",
       "你們聊: \"hai người nói chuyện đi nhé\", câu rút lui lịch sự."
      ]
     },
     {
      "t": "ok",
      "l": [
       "何爺爺，這本筆記本，還是給您看吧。",
       "Hé yé ye, zhè běn bǐ jì běn, hái shì gěi nín kàn ba.",
       "Ông Hà ơi, cuốn sổ này, ông xem đi ạ."
      ],
      "rel": 1,
      "go": "t8",
      "r": [
       "……爸，裡面寫的，都是你泡給我喝的咖啡。",
       "… bà, lǐ miàn xiě de, dōu shì nǐ pào gěi wǒ hē de kā fēi.",
       "…Bố, trong đó viết, toàn là cà phê bố pha cho con."
      ]
     },
     {
      "t": "bad",
      "l": [
       "你們怎麼不說話？快說啊！",
       "Nǐ mén zěn me bù shuō huà? Kuài shuō a!",
       "Sao hai người không nói gì? Nói nhanh lên!"
      ],
      "rel": 0,
      "r": [
       "……讓我，喘一口氣。",
       "… ràng wǒ, chuǎn yì kǒu qì.",
       "…Để chị, thở một chút."
      ],
      "why": "Có lúc im lặng là đúng. Lui ra bằng 你們慢慢聊 để họ có chỗ riêng."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "t8": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "這個杯子啊……等了你五年。咖啡冷了，可是……人回來了。",
     "Zhè ge bēi zi a… děng le nǐ wǔ nián. Kā fēi lěng le, kě shì… rén huí lái le.",
     "Cái tách này… chờ con năm năm rồi. Cà phê nguội mất, nhưng… người đã về."
    ],
    "g": "Bạn làm gì cho hai cha con?",
    "o": [
     {
      "t": "ok",
      "l": [
       "我去請老闆再做兩杯熱的。",
       "Wǒ qù qǐng lǎo bǎn zài zuò liǎng bēi rè de.",
       "Cháu nhờ ông chủ pha thêm hai ly nóng nhé."
      ],
      "rel": 2,
      "go": "eM"
     },
     {
      "t": "ok",
      "l": [
       "爺爺，我可以幫你們拍一張照片嗎？",
       "Yé ye, wǒ kě yǐ bāng nǐ mén pāi yì zhāng zhào piān ma?",
       "Ông ơi, cháu chụp cho hai người một tấm ảnh được không ạ?"
      ],
      "rel": 2,
      "go": "eN"
     },
     {
      "t": "bad",
      "l": [
       "冷的咖啡比較便宜。",
       "Lěng de kā fēi bǐ jiào pián yi.",
       "Cà phê nguội rẻ hơn."
      ],
      "rel": 0,
      "r": [
       "呵呵……孩子啊，爺爺說的，不是咖啡。",
       "Hē hē… hái zi a, yé ye shuō de, bú shì kā fēi.",
       "Hà hà… cháu à, ông có nói chuyện cà phê đâu."
      ],
      "why": "Ông mượn ly cà phê nguội để nói về năm năm chờ đợi."
     }
    ],
    "nar": "Ông Hà đẩy chiếc tách không sang phía đối diện. Tay ông cũng run.",
    "pl": "Quán Nguyệt Hà"
   },
   "eM": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "兩杯熱美式。……不收錢。",
     "Liǎng bēi rè měi shì.… bù shōu qián.",
     "Hai ly Americano nóng. …Không lấy tiền."
    ],
    "end": [
     "Hai tách đều đầy",
     "Lần đầu tiên sau năm năm, ông Chu bưng ra bàn cạnh cửa sổ hai tách đầy. Không ai xin tách không nữa."
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "eN": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "好啊，好啊……孩子，你也一起來。",
     "Hǎo a, hǎo a… hái zi, nǐ yě yì qǐ lái.",
     "Được chứ, được chứ… cháu cũng vào chụp cùng đi."
    ],
    "end": [
     "Tấm ảnh bên cửa sổ",
     "Trong ảnh có ba người. Người ngồi giữa là bạn, và sau lưng là con phố Nguyệt Hà sáng đèn."
    ],
    "pl": "Quán Nguyệt Hà"
   }
  },
  "lvs": [],
  "voc": [
   [
    "緊張",
    "jǐn zhāng",
    "căng thẳng, hồi hộp",
    "A2"
   ],
   [
    "發抖",
    "fā dǒu",
    "run rẩy",
    "C1"
   ],
   [
    "瘦",
    "shòu",
    "gầy",
    "A1"
   ],
   [
    "聲音",
    "shēng yīn",
    "giọng nói, âm thanh",
    "A2"
   ],
   [
    "猜",
    "cāi",
    "đoán",
    "B2"
   ],
   [
    "誠實",
    "chéng shí",
    "thành thật",
    "C1"
   ],
   [
    "拍照",
    "pāi zhào",
    "chụp ảnh",
    "B1"
   ],
   [
    "冷",
    "lěng",
    "lạnh, nguội",
    "A1"
   ]
  ]
 },
 "hai3": {
  "start": "u1",
  "nodes": {
   "u1": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "合約，找到了。房東……姓林。",
     "Hé yuē, zhǎo dào le. Fáng dōng… xìng lín.",
     "Hợp đồng, tìm thấy rồi. Chủ nhà… họ Lâm."
    ],
    "g": "Bạn nghĩ ra điều gì?",
    "o": [
     {
      "t": "ok",
      "l": [
       "姓林？不會是前面那位林阿姨吧？",
       "Xìng lín? Bú huì shì qián miàn nà wèi Lín ā yí ba?",
       "Họ Lâm? Không lẽ là cô Lâm ở phía trước ạ?"
      ],
      "rel": 1,
      "go": "u2",
      "r": [
       "……就是她。",
       "… jiù shì tā.",
       "…Chính bà ấy."
      ],
      "nat": [
       "該不會是林阿姨吧？",
       "Gāi bú huì shì Lín ā yí ba?",
       "該不會……吧: \"không lẽ là…\", mẫu câu đoán rất hay dùng."
      ]
     },
     {
      "t": "ok",
      "l": [
       "那我們今天就去找她談談。",
       "Nà wǒ mén jīn tiān jiù qù zhǎo tā tán tan.",
       "Vậy hôm nay mình đi nói chuyện với bà ấy luôn ạ."
      ],
      "rel": 1,
      "go": "u2",
      "r": [
       "嗯。帶水果去。",
       "Ēn. Dài shuǐ guǒ qù.",
       "Ừ. Mang trái cây theo."
      ]
     },
     {
      "t": "off",
      "l": [
       "姓林的人很多，算了吧。",
       "Xìng lín de rén hěn duō, suàn le ba.",
       "Người họ Lâm nhiều lắm, thôi bỏ đi ạ."
      ],
      "rel": 0,
      "r": [
       "算了？這是我的店。",
       "Suàn le? Zhè shì wǒ de diàn.",
       "Bỏ? Đây là quán của tôi."
      ],
      "why": "算了吧 là buông xuôi. Khi người khác đang lo, hãy đưa ra việc có thể làm."
     }
    ],
    "nar": "Chủ nhật. Trên quầy là tờ hợp đồng đã ố vàng.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     7,
     600
    ]
   },
   "u2": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "哎唷，周老闆！阿海！什麼風把你們吹來的啊？快進來坐！",
     "Āi yō, Zhōu lǎo bǎn! Ā Hǎi! Shén me fēng bǎ nǐ mén chuī lái de a? Kuài jìn lái zuò!",
     "Ối dào, ông chủ Chu! A Hải! Ngọn gió nào thổi hai người tới đây thế? Vào ngồi đi!"
    ],
    "g": "Mở lời cho khéo.",
    "o": [
     {
      "t": "ok",
      "l": [
       "阿姨，這是一點水果，請您收下。",
       "Ā yí, zhè shì yì diǎn shuǐ guǒ, qǐng nín shōu xià.",
       "Cô ơi, có chút trái cây, mời cô nhận ạ."
      ],
      "rel": 2,
      "go": "u3",
      "r": [
       "哎唷，人來就好了，帶什麼東西啦！",
       "Āi yō, rén lái jiù hǎo le, dài shén me dōng xi la!",
       "Ối dào, người tới là được rồi, mang quà cáp làm gì!"
      ]
     },
     {
      "t": "off",
      "l": [
       "阿姨，請您不要賣房子。",
       "Ā yí, qǐng nín bú yào mài fáng zi.",
       "Cô ơi, xin cô đừng bán nhà."
      ],
      "rel": 0,
      "r": [
       "哎唷，茶都還沒喝，怎麼就說這個啦？",
       "Āi yō, chá dōu hái méi hē, zěn me jiù shuō zhè ge la?",
       "Ối dào, trà còn chưa uống, sao đã nói chuyện đó?"
      ],
      "why": "Vào thẳng việc lớn thì hơi vội. Người lớn tuổi thường hỏi thăm, uống trà rồi mới bàn việc."
     },
     {
      "t": "bad",
      "l": [
       "今天沒有風。",
       "Jīn tiān méi yǒu fēng.",
       "Hôm nay không có gió ạ."
      ],
      "rel": 0,
      "r": [
       "哎唷，阿姨是說「你們怎麼來了」啦！",
       "Āi yō, ā yí shì shuō “nǐ mén zěn me lái le” la!",
       "Ối dào, ý cô là \"sao hai người lại tới đây\" ấy!"
      ],
      "why": "什麼風把你吹來的 là câu đón khách vui vẻ: \"ngọn gió nào đưa anh tới\", không hỏi về gió."
     }
    ],
    "pl": "Nhà trọ",
    "at": [
     7,
     840
    ]
   },
   "u3": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "阿姨跟你們說，那棟房子舊了，屋頂會漏水，修理要很多錢啊。",
     "Ā yí gēn nǐ mén shuō, nà dòng fáng zi jiù le, wū dǐng huì lòu shuǐ, xiū lǐ yào hěn duō qián a.",
     "Cô bảo này, căn nhà đó cũ rồi, mái dột, sửa tốn nhiều tiền lắm."
    ],
    "g": "Tỏ ý đã hiểu nỗi khó của cô.",
    "o": [
     {
      "t": "ok",
      "l": [
       "原來您是因為修理費才想賣的。",
       "Yuán lái nín shì yīn wèi xiū lǐ fèi cái xiǎng mài de.",
       "Hóa ra cô muốn bán là vì tiền sửa nhà."
      ],
      "rel": 1,
      "go": "u4",
      "r": [
       "對啊！不然誰想賣啊？那是我爸爸留下來的。",
       "Duì a! Bù rán shuí xiǎng mài a? Nà shì wǒ bà ba liú xià lái de.",
       "Đúng đấy! Chứ ai muốn bán? Đó là của bố cô để lại."
      ],
      "nat": [
       "原來是為了修房子喔。",
       "Yuán lái shì wèi le xiū fáng zi o.",
       "原來是……喔: \"à ra là…\", tỏ ý vừa hiểu ra."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請問大概要多少錢呢？",
       "Qǐng wèn dà gài yào duō shǎo qián ne?",
       "Khoảng bao nhiêu tiền ạ?"
      ],
      "rel": 1,
      "go": "u4",
      "r": [
       "三十萬啊！阿姨哪有那麼多錢啦？",
       "Sān shí wàn a! Ā yí nǎ yǒu nà me duō qián la?",
       "Ba trăm nghìn tệ đấy! Cô lấy đâu ra ngần ấy tiền?"
      ]
     },
     {
      "t": "bad",
      "l": [
       "漏水很好，可以洗澡。",
       "Lòu shuǐ hěn hǎo, kě yǐ xǐ zǎo.",
       "Dột cũng tốt, tắm được luôn."
      ],
      "rel": 0,
      "r": [
       "哎唷，你這孩子，阿姨是說真的啦！",
       "Āi yō, nǐ zhè hái zi, ā yí shì shuō zhēn de la!",
       "Ối dào, cái cậu này, cô nói nghiêm túc đấy!"
      ],
      "why": "Người ta đang kể khó khăn thì đừng đùa. Nói 原來是這樣 hoặc 辛苦您了."
     }
    ],
    "pl": "Nhà trọ"
   },
   "u4": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "那個陳經理說，月底以前簽約，就多給五十萬。你說，阿姨怎麼辦啊？",
     "Nà ge Chén jīng lǐ shuō, yuè dǐ yǐ qián qiān yuē, jiù duō gěi wǔ shí wàn. Nǐ shuō, ā yí zěn me bàn a?",
     "Cái cậu trưởng phòng Trần bảo ký trước cuối tháng thì thêm năm trăm nghìn. Cháu nói xem, cô phải làm sao?"
    ],
    "g": "Đề nghị một hướng khác.",
    "o": [
     {
      "t": "ok",
      "l": [
       "如果我們幫您修屋頂，您願意再等等嗎？",
       "Rú guǒ wǒ mén bāng nín xiū wū dǐng, nín yuàn yì zài děng děng ma?",
       "Nếu tụi cháu giúp cô sửa mái nhà, cô có chịu chờ thêm chút không ạ?"
      ],
      "rel": 2,
      "go": "u5",
      "r": [
       "你們幫阿姨修？哎唷……讓阿姨想一想。",
       "Nǐ mén bāng ā yí xiū? Āi yō… ràng ā yí xiǎng yì xiǎng.",
       "Tụi cháu sửa cho cô á? Ối dào… để cô nghĩ đã."
      ],
      "set": "sua",
      "nat": [
       "您先不要急著簽，我們一起想辦法。",
       "Nín xiān bú yào jí zhe qiān, wǒ mén yì qǐ xiǎng bàn fǎ.",
       "一起想辦法: \"cùng nghĩ cách\", nghe là thấy có đồng minh."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您先別急著簽約，給我們幾天，好嗎？",
       "Nín xiān bié jí zhe qiān yuē, gěi wǒ mén jǐ tiān, hǎo ma?",
       "Cô khoan ký đã, cho tụi cháu vài ngày được không ạ?"
      ],
      "rel": 1,
      "go": "u5",
      "r": [
       "好啦好啦，阿姨也不急這幾天。",
       "Hǎo la hǎo la, ā yí yě bù jí zhè jǐ tiān.",
       "Được rồi được rồi, cô cũng không vội mấy ngày này."
      ]
     },
     {
      "t": "bad",
      "l": [
       "五十萬很多，您快簽！",
       "Wǔ shí wàn hěn duō, nín kuài qiān!",
       "Năm trăm nghìn nhiều lắm, cô ký nhanh đi!"
      ],
      "rel": 0,
      "r": [
       "咦？你到底是哪一邊的啊？",
       "Yí? Nǐ dào dǐ shì nǎ yì biān de a?",
       "Ơ? Rốt cuộc cháu đứng về phía nào đấy?"
      ],
      "why": "快簽 là giục ký. Bạn tới để xin cô chờ: 先別急著簽."
     }
    ],
    "pl": "Nhà trọ"
   },
   "u5": {
    "bg": "quan",
    "who": "bao",
    "mood": "calm",
    "l": [
     "您好，我是阿寶，小晴的朋友。不好意思，請問現在方便說話嗎？",
     "Nín hǎo, wǒ shì Ā Bǎo, Xiǎo Qíng de péng you. Bù hǎo yì si, qǐng wèn xiàn zài fāng biàn shuō huà ma?",
     "Chào bạn, mình là A Bảo, bạn của Tiểu Tình. Xin lỗi, giờ nói chuyện có tiện không?"
    ],
    "g": "Trả lời người của công ty kia.",
    "o": [
     {
      "t": "ok",
      "l": [
       "方便，謝謝你願意幫忙。",
       "Fāng biàn, xiè xie nǐ yuàn yì bāng máng.",
       "Tiện chứ, cảm ơn bạn đã chịu giúp."
      ],
      "rel": 1,
      "go": "u6",
      "r": [
       "不會。我去過你們店裡，咖啡很好喝。",
       "Bú huì. Wǒ qù guò nǐ mén diàn lǐ, kā fēi hěn hǎo hē.",
       "Không có gì. Mình từng ghé quán bạn rồi, cà phê ngon lắm."
      ]
     },
     {
      "t": "off",
      "l": [
       "你們公司為什麼要拆我們的店？",
       "Nǐ mén gōng sī wèi shén me yào chāi wǒ mén de diàn?",
       "Sao công ty bạn lại đòi phá quán của bọn mình?"
      ],
      "rel": 0,
      "r": [
       "真的很抱歉。其實，我也在找別的辦法。",
       "Zhēn de hěn bào qiàn. Qí shí, wǒ yě zài zhǎo bié de bàn fǎ.",
       "Thật sự xin lỗi. Thật ra mình cũng đang tìm cách khác."
      ],
      "why": "Bạn ấy tới để giúp. Trách ngay câu đầu thì khó hợp tác, cảm ơn trước đã."
     },
     {
      "t": "bad",
      "l": [
       "我不吃泡麵，謝謝。",
       "Wǒ bù chī pào miàn, xiè xie.",
       "Mình không ăn mì gói, cảm ơn."
      ],
      "rel": 0,
      "r": [
       "呃，我是說「方便」，不是「方便麵」……",
       "È, wǒ shì shuō “fāng biàn”, bú shì “fāng biàn miàn”…",
       "Ờ, mình nói \"tiện\", đâu phải \"mì ăn liền\"…"
      ],
      "why": "方便 = tiện. 方便麵 là mì gói theo cách gọi ở Trung Quốc, còn Đài Loan gọi 泡麵."
     }
    ],
    "pl": "Tin nhắn",
    "at": [
     7,
     1200
    ]
   },
   "u6": {
    "bg": "quan",
    "who": "bao",
    "mood": "calm",
    "l": [
     "老實說，總經理還沒決定。如果能證明這家店對大家很重要，也許還有機會。",
     "Lǎo shí shuō, zǒng jīng lǐ hái méi jué dìng. Rú guǒ néng zhèng míng zhè jiā diàn duì dà jiā hěn zhòng yào, yě xǔ hái yǒu jī huì.",
     "Nói thật là tổng giám đốc chưa quyết. Nếu chứng minh được quán này quan trọng với mọi người, có lẽ vẫn còn cơ hội."
    ],
    "g": "Hỏi cách làm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "要怎麼證明呢？",
       "Yào zěn me zhèng míng ne?",
       "Chứng minh bằng cách nào?"
      ],
      "rel": 1,
      "go": "u7",
      "r": [
       "可以收集簽名，或是辦一個活動。",
       "Kě yǐ shōu jí qiān míng, huò shì bàn yí ge huó dòng.",
       "Có thể thu chữ ký, hoặc tổ chức một sự kiện."
      ],
      "nat": [
       "那我們該怎麼做比較好？",
       "Nà wǒ mén gāi zěn me zuò bǐ jiào hǎo?",
       "該怎麼做比較好: hỏi xin lời khuyên một cách khiêm tốn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我們可以請客人寫下他們的故事。",
       "Wǒ mén kě yǐ qǐng kè rén xiě xià tā mén de gù shì.",
       "Bọn mình có thể nhờ khách viết lại câu chuyện của họ."
      ],
      "rel": 2,
      "go": "u7",
      "r": [
       "這個很好。故事比數字更容易記住。",
       "Zhè ge hěn hǎo. Gù shì bǐ shù zì gèng róng yì jì zhù.",
       "Ý này hay đấy. Câu chuyện dễ nhớ hơn con số."
      ],
      "set": "chuyen"
     },
     {
      "t": "bad",
      "l": [
       "那你去跟總經理吵架！",
       "Nà nǐ qù gēn zǒng jīng lǐ chǎo jià!",
       "Vậy bạn đi cãi nhau với tổng giám đốc đi!"
      ],
      "rel": 0,
      "r": [
       "呃……這樣我可能會先沒有工作。",
       "È… zhè yàng wǒ kě néng huì xiān méi yǒu gōng zuò.",
       "Ờ… làm thế chắc mình mất việc trước."
      ],
      "why": "吵架 là cãi nhau. Muốn nhờ nói giúp thì dùng 跟……說說看 hoặc 跟……溝通."
     }
    ],
    "pl": "Tin nhắn"
   },
   "u7": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "欸欸，我想到了！星期五晚上辦一個「月河之夜」，超棒的吧！",
     "Èi èi, wǒ xiǎng dào le! Xīng qí wǔ wǎn shàng bàn yí ge “Yuè Hé zhī yè”, chāo bàng de ba!",
     "Này này, mình nghĩ ra rồi! Tối thứ Sáu mình tổ chức \"Đêm Nguyệt Hà\", siêu hay đúng không!"
    ],
    "g": "Góp ý cho sự kiện.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好主意！可以請大家帶老照片來。",
       "Hǎo zhǔ yì! Kě yǐ qǐng dà jiā dài lǎo zhào piān lái.",
       "Ý hay đó! Mình mời mọi người mang ảnh cũ tới."
      ],
      "rel": 2,
      "go": "u8",
      "r": [
       "哇，老照片超有感覺的耶！我來做海報！",
       "Wā, lǎo zhào piān chāo yǒu gǎn jué de ye! Wǒ lái zuò hǎi bào!",
       "Oa, ảnh cũ siêu có không khí luôn! Để mình làm áp phích!"
      ],
      "set": "anh",
      "nat": [
       "這個可以耶！再請大家帶老照片來。",
       "Zhè ge kě yǐ ye! Zài qǐng dà jiā dài lǎo zhào piān lái.",
       "這個可以耶: \"cái này được đó\", cách khen ý tưởng của người trẻ."
      ]
     },
     {
      "t": "ok",
      "l": [
       "聽起來很棒，可是只剩四天，來得及嗎？",
       "Tīng qǐ lái hěn bàng, kě shì zhǐ shèng sì tiān, lái de jí ma?",
       "Nghe hay lắm, nhưng còn có bốn ngày, kịp không?"
      ],
      "rel": 1,
      "go": "u8",
      "r": [
       "來得及來得及！我今天就開始做海報！",
       "Lái de jí lái de jí! Wǒ jīn tiān jiù kāi shǐ zuò hǎi bào!",
       "Kịp mà kịp mà! Hôm nay mình bắt tay làm áp phích luôn!"
      ]
     },
     {
      "t": "off",
      "l": [
       "星期五晚上我想睡覺。",
       "Xīng qí wǔ wǎn shàng wǒ xiǎng shuì jué.",
       "Tối thứ Sáu mình muốn ngủ."
      ],
      "rel": 0,
      "r": [
       "蛤～？不要這樣啦！",
       "Há? Bú yào zhè yàng la!",
       "Hả? Đừng thế mà!"
      ],
      "why": "Câu này dập tắt ý tưởng của bạn. Nếu lo thì nêu cái lo cụ thể: 來得及嗎？"
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     1,
     630
    ]
   },
   "u8": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "辦活動？……我不會說話。",
     "Bàn huó dòng?… wǒ bú huì shuō huà.",
     "Tổ chức sự kiện?… Chú không biết ăn nói."
    ],
    "g": "Động viên ông chủ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "您不用說話，泡咖啡就好，我們來說。",
       "Nín bú yòng shuō huà, pào kā fēi jiù hǎo, wǒ mén lái shuō.",
       "Chú không cần nói, pha cà phê là được, để tụi cháu nói."
      ],
      "rel": 1,
      "go": "u9",
      "r": [
       "……這個，我會。",
       "… zhè ge, wǒ huì.",
       "…Cái đó thì chú biết làm."
      ]
     },
     {
      "t": "ok",
      "l": [
       "老闆，您的咖啡就會替您說話。",
       "Lǎo bǎn, nín de kā fēi jiù huì tì nín shuō huà.",
       "Ông chủ ơi, cà phê của chú sẽ nói thay chú."
      ],
      "rel": 2,
      "go": "u9",
      "r": [
       "……少來。",
       "… shǎo lái.",
       "…Thôi đi."
      ]
     },
     {
      "t": "bad",
      "l": [
       "對，您說話很難聽。",
       "Duì, nín shuō huà hěn nán tīng.",
       "Vâng, chú nói chuyện khó nghe lắm."
      ],
      "rel": 0,
      "r": [
       "……你明天早一點來，洗廁所。",
       "… nǐ míng tiān zǎo yì diǎn lái, xǐ cè suǒ.",
       "…Mai cháu tới sớm, cọ nhà vệ sinh."
      ],
      "why": "難聽 là khó nghe, thô lỗ. 不會說話 là lời khiêm tốn, nên đáp để người ta yên tâm."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     1,
     660
    ]
   },
   "u9": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "辦活動喔？哎唷，好熱鬧。那阿姨能做什麼啊？",
     "Bàn huó dòng o? Āi yō, hǎo rè nào. Nà ā yí néng zuò shén me a?",
     "Tổ chức sự kiện à? Ối dào, vui thế. Thế cô làm được gì nào?"
    ],
    "g": "Mời cô Lâm tham gia.",
    "o": [
     {
      "t": "ok",
      "l": [
       "想請您來坐坐，聽聽大家怎麼說。",
       "Xiǎng qǐng nín lái zuò zuò, tīng ting dà jiā zěn me shuō.",
       "Tụi cháu muốn mời cô tới ngồi, nghe mọi người kể chuyện ạ."
      ],
      "rel": 1,
      "go": "eO",
      "nat": [
       "阿姨的湯超有名的，可以拜託您嗎？",
       "Ā yí de tāng chāo yǒu míng de, kě yǐ bài tuō nín ma?",
       "拜託您 thân hơn 麻煩您 một chút, có ý năn nỉ dễ thương."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您煮的湯最有名了，可以麻煩您嗎？",
       "Nín zhǔ de tāng zuì yǒu míng le, kě yǐ má fan nín ma?",
       "Súp cô nấu là nổi tiếng nhất, nhờ cô được không ạ?"
      ],
      "rel": 2,
      "go": "eP"
     },
     {
      "t": "bad",
      "l": [
       "您在家看電視就好。",
       "Nín zài jiā kàn diàn shì jiù hǎo.",
       "Cô cứ ở nhà xem tivi là được ạ."
      ],
      "rel": 0,
      "r": [
       "哎唷，你是嫌阿姨老喔？",
       "Āi yō, nǐ shì xián ā yí lǎo o?",
       "Ối dào, cháu chê cô già đấy hả?"
      ],
      "why": "……就好 ở đây nghe như gạt cô ra. Muốn mời thì nói 想請您……."
     }
    ],
    "pl": "Nhà trọ",
    "at": [
     1,
     1140
    ]
   },
   "eO": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "好啦好啦，阿姨去聽聽看。合約嘛……星期五以後再說啦。",
     "Hǎo la hǎo la, ā yí qù tīng ting kàn. Hé yuē ma… xīng qí wǔ yǐ hòu zài shuō la.",
     "Được rồi được rồi, cô tới nghe thử. Còn hợp đồng ấy mà… để sau thứ Sáu hẵng nói."
    ],
    "end": [
     "Tờ hợp đồng nằm lại trong ngăn kéo",
     "Cô Lâm cất cây bút vào hộp. Trên tường nhà cô có một tấm ảnh cũ: chính quán cà phê, ngày khai trương."
    ],
    "pl": "Nhà trọ"
   },
   "eP": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "湯喔？哎唷，這個阿姨最會了啦！煮一大鍋，夠不夠？",
     "Tāng o? Āi yō, zhè ge ā yí zuì huì le la! Zhǔ yí dà guō, gòu bú gòu?",
     "Súp hả? Ối dào, cái này cô giỏi nhất! Nấu một nồi thật to, đủ không?"
    ],
    "end": [
     "Nồi súp của cô Lâm",
     "Cô lôi ra chiếc nồi to nhất phố. Lần cuối nó được dùng là đám cưới của chính cô."
    ],
    "pl": "Nhà trọ"
   }
  },
  "lvs": [],
  "voc": [
   [
    "合約",
    "hé yuē",
    "hợp đồng",
    "B2"
   ],
   [
    "房東",
    "fáng dōng",
    "chủ nhà",
    "A2"
   ],
   [
    "屋頂",
    "wū dǐng",
    "mái nhà",
    "B2"
   ],
   [
    "修理",
    "xiū lǐ",
    "sửa chữa",
    "B2"
   ],
   [
    "證明",
    "zhèng míng",
    "chứng minh",
    "B2"
   ],
   [
    "活動",
    "huó dòng",
    "hoạt động, sự kiện",
    "A2"
   ],
   [
    "主意",
    "zhǔ yì",
    "ý kiến, sáng kiến",
    "B2"
   ],
   [
    "來得及",
    "lái de jí",
    "kịp",
    "B2"
   ]
  ]
 },
 "hai4": {
  "start": "v1",
  "nodes": {
   "v1": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "怎麼辦怎麼辦！燈還沒掛，杯子也不夠，七點就要開始了耶！",
     "Zěn me bàn zěn me bàn! Dēng hái méi guà, bēi zi yě bú gòu, qī diǎn jiù yào kāi shǐ le ye!",
     "Làm sao đây làm sao đây! Đèn chưa treo, tách cũng thiếu, bảy giờ là bắt đầu rồi!"
    ],
    "g": "Giúp bạn ấy bình tĩnh lại.",
    "o": [
     {
      "t": "ok",
      "l": [
       "別慌，我掛燈，你去跟麵店借杯子。",
       "Bié huāng, wǒ guà dēng, nǐ qù gēn miàn diàn jiè bēi zi.",
       "Đừng cuống, mình treo đèn, bạn qua quán mì mượn tách."
      ],
      "rel": 2,
      "go": "v2",
      "r": [
       "好！哇，你今天超可靠的！",
       "Hǎo! Wā, nǐ jīn tiān chāo kě kào de!",
       "Được! Oa, hôm nay bạn siêu đáng tin luôn!"
      ],
      "nat": [
       "冷靜冷靜，我們分工一下。",
       "Lěng jìng lěng jìng, wǒ mén fēn gōng yí xià.",
       "分工一下: \"mình chia việc nhé\", rất hay dùng khi làm nhóm."
      ]
     },
     {
      "t": "ok",
      "l": [
       "先把要做的事寫下來，一件一件來。",
       "Xiān bǎ yào zuò de shì xiě xià lái, yí jiàn yí jiàn lái.",
       "Viết hết việc cần làm ra đã, rồi làm từng việc một."
      ],
      "rel": 1,
      "go": "v2",
      "r": [
       "對喔！寫下來……哇，只有五件嘛！",
       "Duì o! Xiě xià lái… wā, zhǐ yǒu wǔ jiàn ma!",
       "Ừ ha! Viết ra… oa, có năm việc thôi mà!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "那我們取消吧。",
       "Nà wǒ mén qǔ xiāo ba.",
       "Vậy mình hủy đi."
      ],
      "rel": 0,
      "r": [
       "蛤？！海報都貼了耶！",
       "Há?! Hǎi bào dōu tiē le ye!",
       "Hả?! Áp phích dán hết rồi mà!"
      ],
      "why": "取消 là hủy. Bạn ấy cần người chia việc, không phải bỏ cuộc."
     }
    ],
    "nar": "Thứ Sáu. Chiều nay phố Nguyệt Hà rực áp phích vẽ tay.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     990
    ]
   },
   "v2": {
    "bg": "quan",
    "who": "de",
    "mood": "calm",
    "l": [
     "您好，外送！林阿姨的湯，一大鍋，小心燙喔！",
     "Nín hǎo, wài sòng! Lín ā yí de tāng, yí dà guō, xiǎo xīn tàng o!",
     "Xin chào, giao hàng đây! Súp của cô Lâm, một nồi to, coi chừng nóng nha!"
    ],
    "g": "Nhận hàng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "辛苦了！放這邊就好，喝杯水再走吧。",
       "Xīn kǔ le! Fàng zhè biān jiù hǎo, hē bēi shuǐ zài zǒu ba.",
       "Vất vả cho anh rồi! Để đây là được, uống cốc nước rồi hãy đi."
      ],
      "rel": 2,
      "go": "v3",
      "r": [
       "謝啦！不過我還要去接一個人，先走囉！",
       "Xiè la! Bú guò wǒ hái yào qù jiē yí ge rén, xiān zǒu luo!",
       "Cảm ơn nha! Nhưng tôi còn phải đi đón một người, đi trước đây!"
      ],
      "nat": [
       "辛苦了，放這邊就可以了。",
       "Xīn kǔ le, fàng zhè biān jiù kě yǐ le.",
       "辛苦了 là câu cửa miệng khi nhận hàng ở Đài Loan."
      ]
     },
     {
      "t": "ok",
      "l": [
       "好重！來，我們一起抬。",
       "Hǎo zhòng! Lái, wǒ mén yì qǐ tái.",
       "Nặng quá! Nào, mình cùng khiêng."
      ],
      "rel": 1,
      "go": "v3",
      "r": [
       "一、二、三！……好，安全送到！",
       "Yī, èr, sān!… hǎo, ān quán sòng dào!",
       "Một, hai, ba!… Rồi, giao tới nơi an toàn!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我們沒有點外送，請拿走。",
       "Wǒ mén méi yǒu diǎn wài sòng, qǐng ná zǒu.",
       "Bọn em không đặt đồ, anh mang đi đi."
      ],
      "rel": 0,
      "r": [
       "咦？可是地址寫這裡耶，月河咖啡館。",
       "Yí? Kě shì dì zhǐ xiě zhè lǐ ye, Yuè Hé kā fēi guǎn.",
       "Ơ? Nhưng địa chỉ ghi ở đây mà, quán Nguyệt Hà."
      ],
      "why": "Súp này cô Lâm gửi tới. Chưa chắc thì hỏi: 請問是誰送的？"
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     1078
    ]
   },
   "v3": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "人怎麼這麼多？我說過會再來，我來了。拿鐵！",
     "Rén zěn me zhè me duō? Wǒ shuō guò huì zài lái, wǒ lái le. Ná tiě!",
     "Sao đông thế này? Tôi đã bảo sẽ quay lại, tôi tới rồi đây. Latte!"
    ],
    "g": "Đón vị khách cũ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好久不見！半糖少冰，對嗎？",
       "Hǎo jiǔ bú jiàn! Bàn táng shǎo bīng, duì ma?",
       "Lâu rồi không gặp chị! Nửa đường ít đá, đúng không ạ?"
      ],
      "rel": 2,
      "go": "v4",
      "r": [
       "……你還記得？好啦，今天不趕時間。",
       "… nǐ hái jì de? Hǎo la, jīn tiān bù gǎn shí jiān.",
       "…Bạn vẫn nhớ à? Thôi được, hôm nay tôi không vội."
      ],
      "nat": [
       "好久不見！一樣半糖少冰嗎？",
       "Hǎo jiǔ bú jiàn! Yí yàng bàn táng shǎo bīng ma?",
       "一樣……嗎: \"vẫn như cũ… chứ?\", câu dành cho khách quen."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝您來！今天人多，要等十分鐘，可以嗎？",
       "Xiè xie nín lái! Jīn tiān rén duō, yào děng shí fēn zhōng, kě yǐ ma?",
       "Cảm ơn chị đã tới! Hôm nay đông, phải đợi mười phút, được không ạ?"
      ],
      "rel": 1,
      "go": "v4",
      "r": [
       "十分鐘？可以可以。先說清楚就好嘛。",
       "Shí fēn zhōng? Kě yǐ kě yǐ. Xiān shuō qīng chu jiù hǎo ma.",
       "Mười phút? Được được. Nói rõ trước thế là được mà."
      ]
     },
     {
      "t": "bad",
      "l": [
       "您又趕時間了嗎？真可憐。",
       "Nín yòu gǎn shí jiān le ma? Zhēn kě lián.",
       "Chị lại vội nữa à? Tội nghiệp ghê."
      ],
      "rel": 0,
      "r": [
       "可憐？你說誰可憐？",
       "Kě lián? Nǐ shuō shuí kě lián?",
       "Tội nghiệp? Bạn nói ai tội nghiệp?"
      ],
      "why": "真可憐 là \"thật đáng thương\", nói với khách nghe như coi thường. Nói 您辛苦了."
     }
    ],
    "alt": {
     "need": "khach",
     "l": [
      "是我！上次那杯你們請客，今天我帶了六個同事來！快，七杯拿鐵！",
      "Shì wǒ! Shàng cì nà bēi nǐ mén qǐng kè, jīn tiān wǒ dài le liù ge tóng shì lái! Kuài, qī bēi ná tiě!",
      "Tôi đây! Ly lần trước quán mời, hôm nay tôi dẫn sáu đồng nghiệp tới! Nhanh, bảy ly latte!"
     ]
    },
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     1125
    ]
   },
   "v4": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "七點了。阿海，你去開場。",
     "Qī diǎn le. Ā Hǎi, nǐ qù kāi chǎng.",
     "Bảy giờ rồi. A Hải, cháu ra mở màn."
    ],
    "g": "Mở lời trước đám đông.",
    "o": [
     {
      "t": "ok",
      "l": [
       "各位晚安，謝謝大家今天來到月河咖啡館。",
       "Gè wèi wǎn ān, xiè xie dà jiā jīn tiān lái dào Yuè Hé kā fēi guǎn.",
       "Chào buổi tối mọi người, cảm ơn mọi người đã tới quán Nguyệt Hà."
      ],
      "rel": 1,
      "go": "v5",
      "r": [
       "……不錯。",
       "… bú cuò.",
       "…Được đấy."
      ],
      "nat": [
       "大家晚安！謝謝你們今天過來。",
       "Dà jiā wǎn ān! Xiè xie nǐ mén jīn tiān guò lái.",
       "Trong không khí thân mật, 大家晚安 tự nhiên hơn 各位晚安."
      ]
     },
     {
      "t": "ok",
      "l": [
       "大家好，今天我們不賣咖啡，請大家說故事。",
       "Dà jiā hǎo, jīn tiān wǒ mén bú mài kā fēi, qǐng dà jiā shuō gù shì.",
       "Chào mọi người, hôm nay quán không bán cà phê, mời mọi người kể chuyện."
      ],
      "rel": 2,
      "go": "v5",
      "r": [
       "不賣？……好。今天，我請客。",
       "Bú mài?… hǎo. Jīn tiān, wǒ qǐng kè.",
       "Không bán?… Được. Hôm nay, chú mời."
      ]
     },
     {
      "t": "bad",
      "l": [
       "大家好，時間到了，請回家。",
       "Dà jiā hǎo, shí jiān dào le, qǐng huí jiā.",
       "Chào mọi người, hết giờ rồi, mời về nhà."
      ],
      "rel": 0,
      "r": [
       "……你叫他們回家？",
       "… nǐ jiào tā mén huí jiā?",
       "…Cháu bảo họ về nhà?"
      ],
      "why": "時間到了，請回家 là lời đóng cửa. Mở màn thì nói 謝謝大家今天來到……."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     1140
    ]
   },
   "v5": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "我先說！我每天都趕時間，只有在這裡，有人問我「今天累不累」。",
     "Wǒ xiān shuō! Wǒ měi tiān dōu gǎn shí jiān, zhǐ yǒu zài zhè lǐ, yǒu rén wèn wǒ “jīn tiān lèi bú lèi”.",
     "Tôi nói trước! Ngày nào tôi cũng vội, chỉ ở đây mới có người hỏi tôi \"hôm nay mệt không\"."
    ],
    "g": "Đáp lại câu chuyện của chị.",
    "o": [
     {
      "t": "ok",
      "l": [
       "那今天呢？今天累不累？",
       "Nà jīn tiān ne? Jīn tiān lèi bú lèi?",
       "Thế hôm nay thì sao? Hôm nay chị mệt không ạ?"
      ],
      "rel": 2,
      "go": "v6",
      "r": [
       "……累。可是，很開心。",
       "… lèi. Kě shì, hěn kāi xīn.",
       "…Mệt. Nhưng mà, vui."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝您告訴我們，這句話我會記得。",
       "Xiè xie nín gào sù wǒ mén, zhè jù huà wǒ huì jì de.",
       "Cảm ơn chị đã kể, câu này em sẽ nhớ."
      ],
      "rel": 1,
      "go": "v6",
      "r": [
       "不用謝！下一個，快快快！",
       "Bú yòng xiè! Xià yí ge, kuài kuài kuài!",
       "Khỏi cảm ơn! Người tiếp theo, nhanh nhanh nhanh!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "那您應該換工作。",
       "Nà nín yīng gāi huàn gōng zuò.",
       "Vậy chị nên đổi việc đi."
      ],
      "rel": 0,
      "r": [
       "……我是來說故事的，不是來找工作的。",
       "… wǒ shì lái shuō gù shì de, bú shì lái zhǎo gōng zuò de.",
       "…Tôi tới để kể chuyện, có phải đi tìm việc đâu."
      ],
      "why": "Người ta tâm sự thì cần được nghe, chưa cần lời khuyên."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "v6": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "晚安。我是來……看一看現場的。",
     "Wǎn ān. Wǒ shì lái… kàn yí kàn xiàn chǎng de.",
     "Chào buổi tối. Tôi tới để… xem qua hiện trường."
    ],
    "g": "Cả quán im phăng phắc. Bạn nói gì?",
    "o": [
     {
      "t": "ok",
      "l": [
       "陳經理，歡迎。您要喝點什麼？",
       "Chén jīng lǐ, huān yíng. Nín yào hē diǎn shén me?",
       "Trưởng phòng Trần, chào mừng ông. Ông uống gì ạ?"
      ],
      "rel": 2,
      "go": "v7",
      "r": [
       "……熱美式。跟十五年前一樣。",
       "… rè měi shì. Gēn shí wǔ nián qián yí yàng.",
       "…Americano nóng. Như mười lăm năm trước."
      ],
      "nat": [
       "陳經理，請坐，喝點什麼？",
       "Chén jīng lǐ, qǐng zuò, hē diǎn shén me?",
       "Bỏ 您要 vẫn lịch sự vì đã có 請坐."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請坐。今天的每一個故事，您都可以聽。",
       "Qǐng zuò. Jīn tiān de měi yí ge gù shì, nín dōu kě yǐ tīng.",
       "Mời ông ngồi. Mọi câu chuyện hôm nay, ông đều nghe được ạ."
      ],
      "rel": 1,
      "go": "v7",
      "r": [
       "謝謝。我會仔細聽。",
       "Xiè xie. Wǒ huì zǎi xì tīng.",
       "Cảm ơn. Tôi sẽ nghe kỹ."
      ]
     },
     {
      "t": "off",
      "l": [
       "你來做什麼？這裡不歡迎你！",
       "Nǐ lái zuò shén me? Zhè lǐ bù huān yíng nǐ!",
       "Ông tới làm gì? Ở đây không hoan nghênh ông!"
      ],
      "rel": 0,
      "r": [
       "……我了解你的心情。請讓我把話說完。",
       "… wǒ liǎo jiě nǐ de xīn qíng. Qǐng ràng wǒ bǎ huà shuō wán.",
       "…Tôi hiểu tâm trạng của cậu. Xin để tôi nói hết."
      ],
      "why": "Đuổi đi thì mất cơ hội thuyết phục. Đón tiếp lịch sự lại là cách mạnh nhất."
     }
    ],
    "nar": "Cửa mở. Người bước vào mặc vest xám, tay không mang cặp.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     1170
    ]
   },
   "v7": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "小陳。十五年前，你在這裡準備考試。還欠我三杯咖啡。",
     "Xiǎo chén. Shí wǔ nián qián, nǐ zài zhè lǐ zhǔn bèi kǎo shì. Hái qiàn wǒ sān bēi kā fēi.",
     "Tiểu Trần. Mười lăm năm trước, cậu ngồi đây ôn thi. Còn nợ tôi ba ly cà phê."
    ],
    "g": "Làm không khí nhẹ đi.",
    "o": [
     {
      "t": "ok",
      "l": [
       "原來陳經理是我們的老客人啊！",
       "Yuán lái Chén jīng lǐ shì wǒ mén de lǎo kè rén a!",
       "Hóa ra trưởng phòng Trần là khách quen của quán mình!"
      ],
      "rel": 1,
      "go": "v8",
      "r": [
       "哼。最老的那一個。",
       "Hēng. Zuì lǎo de nà yí ge.",
       "Hừ. Người quen lâu nhất."
      ]
     },
     {
      "t": "ok",
      "l": [
       "老闆，那今天可以還了，還有十五年的利息。",
       "Lǎo bǎn, nà jīn tiān kě yǐ huán le, hái yǒu shí wǔ nián de lì xī.",
       "Ông chủ ơi, vậy hôm nay trả được rồi, kèm mười lăm năm tiền lãi."
      ],
      "rel": 2,
      "go": "v8",
      "r": [
       "……利息，不用。人來就好。",
       "… lì xī, bú yòng. Rén lái jiù hǎo.",
       "…Lãi thì khỏi. Người tới là được."
      ]
     },
     {
      "t": "bad",
      "l": [
       "欠錢不還？我要報警！",
       "Qiàn qián bù huán? Wǒ yào bào jǐng!",
       "Nợ không trả? Cháu báo cảnh sát!"
      ],
      "rel": 0,
      "r": [
       "三杯咖啡，你報警？",
       "Sān bēi kā fēi, nǐ bào jǐng?",
       "Ba ly cà phê mà cháu báo cảnh sát?"
      ],
      "why": "Ông Chu đang trêu người quen cũ. 報警 là báo cảnh sát, nặng quá."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "v8": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "大家聽阿姨說！那個合約的事啊，阿姨想好了……",
     "Dà jiā tīng ā yí shuō! Nà ge hé yuē de shì a, ā yí xiǎng hǎo le…",
     "Mọi người nghe cô nói này! Chuyện cái hợp đồng ấy, cô nghĩ xong rồi…"
    ],
    "g": "Nói gì với cô lúc này?",
    "o": [
     {
      "t": "ok",
      "l": [
       "阿姨，修屋頂的錢，我們已經收到十二萬了！",
       "Ā yí, xiū wū dǐng de qián, wǒ mén yǐ jīng shōu dào shí èr wàn le!",
       "Cô ơi, tiền sửa mái nhà, tụi cháu quyên được một trăm hai mươi nghìn rồi!"
      ],
      "rel": 3,
      "go": "v9",
      "r": [
       "哎唷！你們這些孩子……害阿姨想哭啦！",
       "Āi yō! Nǐ mén zhè xiē hái zi… hài ā yí xiǎng kū la!",
       "Ối dào! Mấy đứa này… làm cô muốn khóc!"
      ],
      "need": "sua",
      "by": "Nhờ bạn đã đề nghị giúp sửa mái nhà"
     },
     {
      "t": "ok",
      "l": [
       "阿姨，不管您怎麼決定，我們都謝謝您。",
       "Ā yí, bù guǎn nín zěn me jué dìng, wǒ mén dōu xiè xie nín.",
       "Cô ơi, dù cô quyết thế nào, tụi cháu cũng cảm ơn cô."
      ],
      "rel": 2,
      "go": "v9",
      "r": [
       "哎唷，你這樣說，阿姨怎麼捨得啦！",
       "Āi yō, nǐ zhè yàng shuō, ā yí zěn me shě de la!",
       "Ối dào, cháu nói thế, cô nỡ lòng nào!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "請大家安靜一下，聽阿姨說。",
       "Qǐng dà jiā ān jìng yí xià, tīng ā yí shuō.",
       "Mời mọi người trật tự một chút, nghe cô nói ạ."
      ],
      "rel": 1,
      "go": "v9",
      "r": [
       "對對對，安靜，阿姨很少上台的啦！",
       "Duì duì duì, ān jìng, ā yí hěn shǎo shàng tái de la!",
       "Đúng đúng, trật tự, cô ít khi lên sân khấu lắm!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "阿姨，快說，我很忙。",
       "Ā yí, kuài shuō, wǒ hěn máng.",
       "Cô nói nhanh lên, cháu bận lắm."
      ],
      "rel": 0,
      "r": [
       "哎唷，急什麼啦，讓阿姨喘口氣嘛！",
       "Āi yō, jí shén me la, ràng ā yí chuǎn kǒu qì ma!",
       "Ối dào, vội gì, để cô thở cái đã!"
      ],
      "why": "Giục người lớn là thiếu lễ phép, nhất là lúc họ sắp nói điều quan trọng."
     }
    ],
    "nar": "Cô Lâm đứng lên, tay còn cầm muôi múc súp.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     1215
    ]
   },
   "v9": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "那棟房子，阿姨不賣了啦！可是周老闆，你要答應我一件事。",
     "Nà dòng fáng zi, ā yí bú mài le la! Kě shì Zhōu lǎo bǎn, nǐ yào dā yìng wǒ yí jiàn shì.",
     "Căn nhà đó, cô không bán nữa! Nhưng ông chủ Chu này, ông phải hứa với tôi một việc."
    ],
    "g": "Trả lời thay ông chủ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "什麼事？您說，我們一定做到。",
       "Shén me shì? Nín shuō, wǒ mén yí dìng zuò dào.",
       "Việc gì ạ? Cô nói đi, tụi cháu nhất định làm được."
      ],
      "rel": 2,
      "go": "eQ"
     },
     {
      "t": "ok",
      "l": [
       "太好了！我們馬上寫新的合約！",
       "Tài hǎo le! Wǒ mén mǎ shàng xiě xīn de hé yuē!",
       "Tuyệt quá! Tụi cháu viết hợp đồng mới ngay!"
      ],
      "rel": 2,
      "go": "eR"
     },
     {
      "t": "bad",
      "l": [
       "不賣？那您會很窮。",
       "Bú mài? Nà nín huì hěn qióng.",
       "Không bán? Vậy cô sẽ nghèo lắm."
      ],
      "rel": 0,
      "r": [
       "哎唷，你這孩子會不會說話啊！",
       "Āi yō, nǐ zhè hái zi huì bú huì shuō huà a!",
       "Ối dào, cái cậu này có biết ăn nói không đấy!"
      ],
      "why": "窮 là nghèo. Người ta vừa hy sinh vì mình thì phải cảm ơn trước."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "eQ": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "每個星期五，留一碗熱湯，給沒吃飯的孩子，聽到沒？",
     "Měi ge xīng qí wǔ, liú yì wǎn rè tāng, gěi méi chī fàn de hái zi, tīng dào méi?",
     "Mỗi thứ Sáu, để dành một bát súp nóng cho đứa nào chưa ăn cơm, nghe chưa?"
    ],
    "end": [
     "Luật mới của quán",
     "Từ hôm đó, bảng thực đơn có thêm một dòng không ghi giá: 星期五的湯."
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "eR": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "新合約，十五年。……謝謝。",
     "Xīn hé yuē, shí wǔ nián.… xiè xie.",
     "Hợp đồng mới, mười lăm năm. …Cảm ơn."
    ],
    "end": [
     "Thêm mười lăm năm",
     "Ông Chu ký tên xong thì quay đi lau tách. Tiểu Tình thì thầm: đó là lần đầu ông nói 謝謝 trước mặt nhiều người như vậy."
    ],
    "pl": "Quán Nguyệt Hà"
   }
  },
  "lvs": [],
  "voc": [
   [
    "取消",
    "qǔ xiāo",
    "hủy",
    "C1"
   ],
   [
    "可靠",
    "kě kào",
    "đáng tin",
    "B2"
   ],
   [
    "故事",
    "gù shì",
    "câu chuyện",
    "A2"
   ],
   [
    "記得",
    "jì de",
    "nhớ",
    "A2"
   ],
   [
    "歡迎",
    "huān yíng",
    "hoan nghênh",
    "A2"
   ],
   [
    "欠",
    "qiàn",
    "nợ",
    "C1"
   ],
   [
    "利息",
    "lì xī",
    "tiền lãi",
    "C1"
   ],
   [
    "請客",
    "qǐng kè",
    "mời, đãi",
    "B1"
   ]
  ]
 },
 "bao2": {
  "start": "c1",
  "nodes": {
   "c1": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "嘿，聽說你在報告裡寫「不要拆」？拜託，你膽子也太大了吧！",
     "Hēi, tīng shuō nǐ zài bào gào lǐ xiě “bú yào chāi”? Bài tuō, nǐ dǎn zi yě tài dà le ba!",
     "Hê, nghe nói trong báo cáo cậu viết \"đừng phá\"? Trời ạ, cậu gan quá đi!"
    ],
    "g": "Đáp lại đồng nghiệp.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我只是把看到的事寫下來。",
       "Wǒ zhǐ shì bǎ kàn dào de shì xiě xià lái.",
       "Mình chỉ viết lại những gì đã thấy thôi."
      ],
      "rel": 1,
      "go": "c2",
      "r": [
       "厲害。我看到的只有便當。",
       "Lì hài. Wǒ kàn dào de zhǐ yǒu biàn dāng.",
       "Đỉnh. Mình thì chỉ thấy mỗi cơm hộp."
      ],
      "nat": [
       "沒有啦，我只是實話實說。",
       "Méi yǒu la, wǒ zhǐ shì shí huà shí shuō.",
       "實話實說: \"có sao nói vậy\", thành ngữ rất thông dụng."
      ]
     },
     {
      "t": "ok",
      "l": [
       "你覺得我做錯了嗎？",
       "Nǐ jué de wǒ zuò cuò le ma?",
       "Cậu thấy mình làm sai à?"
      ],
      "rel": 2,
      "go": "c2",
      "r": [
       "沒有啦，我是佩服你！安啦，我挺你！",
       "Méi yǒu la, wǒ shì pèi fú nǐ! Ān la, wǒ tǐng nǐ!",
       "Đâu có, mình phục cậu ấy chứ! Yên tâm, mình ủng hộ cậu!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我的膽子不大，我很瘦。",
       "Wǒ de dǎn zi bú dà, wǒ hěn shòu.",
       "Gan mình không to, mình gầy lắm."
      ],
      "rel": 0,
      "r": [
       "哈哈哈，救命，不是那個意思啦！",
       "Hā hā hā, jiù mìng, bú shì nà ge yì si la!",
       "Ha ha ha, cứu với, có phải nghĩa đó đâu!"
      ],
      "why": "膽子大 là gan dạ, không nói về cơ thể."
     }
    ],
    "nar": "Thứ Hai. Tin về bản báo cáo của bạn đã lan khắp tầng năm.",
    "pl": "Công ty Thần Quang",
    "at": [
     1,
     545
    ]
   },
   "c2": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "要說服總經理，光有感情是不夠的。請準備數字。",
     "Yào shuō fú zǒng jīng lǐ, guāng yǒu gǎn qíng shì bú gòu de. Qǐng zhǔn bèi shù zì.",
     "Muốn thuyết phục tổng giám đốc, chỉ có tình cảm là chưa đủ. Hãy chuẩn bị số liệu."
    ],
    "g": "Nhận việc và nêu cách làm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我可以做一份問卷，調查居民的意見。",
       "Wǒ kě yǐ zuò yí fèn wèn juǎn, diào chá jū mín de yì jiàn.",
       "Tôi có thể làm một bảng hỏi, khảo sát ý kiến người dân."
      ],
      "rel": 2,
      "go": "c3",
      "r": [
       "可以。至少三十份，星期四以前完成。",
       "Kě yǐ. Zhì shǎo sān shí fèn, xīng qí sì yǐ qián wán chéng.",
       "Được. Ít nhất ba mươi bản, xong trước thứ Năm."
      ],
      "set": "khaosat",
      "nat": [
       "了解，我先做一份問卷。",
       "Liǎo jiě, wǒ xiān zuò yí fèn wèn juǎn.",
       "Với cấp trên, 了解 + việc sẽ làm ngay là câu trả lời ghi điểm."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請問需要哪方面的數字？",
       "Qǐng wèn xū yào nǎ fāng miàn de shù zì?",
       "Xin hỏi cần số liệu về mặt nào ạ?"
      ],
      "rel": 1,
      "go": "c3",
      "r": [
       "成本、時間、風險。三項，缺一不可。",
       "Chéng běn, shí jiān, fēng xiǎn. Sān xiàng, quē yí bù kě.",
       "Chi phí, thời gian, rủi ro. Ba mục, không được thiếu mục nào."
      ]
     },
     {
      "t": "bad",
      "l": [
       "數字我會，一二三四五。",
       "Shù zì wǒ huì, yī èr sān sì wǔ.",
       "Số thì tôi biết, một hai ba bốn năm."
      ],
      "rel": 0,
      "r": [
       "……我指的是，資料與數據。",
       "… wǒ zhǐ de shì, zī liào yǔ shù jù.",
       "…Ý tôi là, tài liệu và dữ liệu."
      ],
      "why": "數字 trong công việc là số liệu chứng minh, không phải đếm số."
     }
    ],
    "pl": "Công ty Thần Quang",
    "at": [
     1,
     600
    ]
   },
   "c3": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "哎唷，你是那個公司的人喔？問卷？阿姨眼睛不好，看不清楚啦。",
     "Āi yō, nǐ shì nà ge gōng sī de rén o? Wèn juǎn? Ā yí yǎn jīng bù hǎo, kàn bù qīng chu la.",
     "Ối dào, cháu là người công ty đó hả? Bảng hỏi à? Mắt cô kém, nhìn không rõ đâu."
    ],
    "g": "Thuyết phục cô trả lời.",
    "o": [
     {
      "t": "ok",
      "l": [
       "沒關係，我唸給您聽，您說，我來寫。",
       "Méi guān xi, wǒ niàn gěi nín tīng, nín shuō, wǒ lái xiě.",
       "Không sao ạ, cháu đọc cho cô nghe, cô nói, cháu viết."
      ],
      "rel": 2,
      "go": "c4",
      "r": [
       "這樣喔？好啦，你這孩子有耐心。",
       "Zhè yàng o? Hǎo la, nǐ zhè hái zi yǒu nài xīn.",
       "Thế à? Được rồi, cháu kiên nhẫn đấy."
      ]
     },
     {
      "t": "ok",
      "l": [
       "不會耽誤您太久，三分鐘就好。",
       "Bú huì dān wù nín tài jiǔ, sān fēn zhōng jiù hǎo.",
       "Không làm mất nhiều thời gian của cô đâu, ba phút thôi ạ."
      ],
      "rel": 1,
      "go": "c4",
      "r": [
       "三分鐘喔？阿姨講話，三分鐘是不夠的啦！",
       "Sān fēn zhōng o? Ā yí jiǎng huà, sān fēn zhōng shì bú gòu de la!",
       "Ba phút á? Cô mà nói thì ba phút không đủ đâu!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "那您應該去買眼鏡。",
       "Nà nín yīng gāi qù mǎi yǎn jìng.",
       "Vậy cô nên đi mua kính."
      ],
      "rel": 0,
      "r": [
       "哎唷，這麼沒禮貌！不寫了不寫了！",
       "Āi yō, zhè me méi lǐ mào! Bù xiě le bù xiě le!",
       "Ối dào, vô lễ thế! Không viết nữa, không viết nữa!"
      ],
      "why": "Có thể cô nói mắt kém để từ chối khéo. Đề nghị giúp thì cô mới mở lòng."
     }
    ],
    "pl": "Phố Nguyệt Hà",
    "at": [
     2,
     600
    ]
   },
   "c4": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "來，第一題是什麼？阿姨準備好了啦。",
     "Lái, dì yī tí shì shén me? Ā yí zhǔn bèi hǎo le la.",
     "Nào, câu thứ nhất là gì? Cô sẵn sàng rồi."
    ],
    "g": "Đặt câu hỏi cho khéo.",
    "o": [
     {
      "t": "ok",
      "l": [
       "如果這條街拆了，您最捨不得什麼？",
       "Rú guǒ zhè tiáo jiē chāi le, nín zuì shě bù dé shén me?",
       "Nếu con phố này bị phá, cô tiếc nhất điều gì ạ?"
      ],
      "rel": 2,
      "go": "c5",
      "r": [
       "捨不得人啊。房子可以再蓋，人散了，就回不來了啦。",
       "Shě bù dé rén a. Fáng zi kě yǐ zài gài, rén sàn le, jiù huí bù lái le la.",
       "Tiếc người chứ. Nhà thì xây lại được, người tản đi rồi là không về nữa đâu."
      ],
      "set": "nguoi",
      "nat": [
       "要是這條街沒了，您最捨不得什麼？",
       "Yào shì zhè tiáo jiē méi le, nín zuì shě bù dé shén me?",
       "要是……沒了 nghe đời thường hơn 如果……拆了."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請問您在這條街住了多久？",
       "Qǐng wèn nín zài zhè tiáo jiē zhù le duō jiǔ?",
       "Cô sống ở con phố này bao lâu rồi ạ?"
      ],
      "rel": 1,
      "go": "c5",
      "r": [
       "四十年囉！我嫁來的時候，台北還沒有捷運呢。",
       "Sì shí nián luo! Wǒ jià lái de shí hòu, Tái Běi hái méi yǒu jié yùn ne.",
       "Bốn mươi năm rồi! Hồi cô về làm dâu, Đài Bắc còn chưa có tàu điện ngầm."
      ]
     },
     {
      "t": "bad",
      "l": [
       "您幾歲？有錢嗎？",
       "Nín jǐ suì? Yǒu qián ma?",
       "Cô mấy tuổi? Có tiền không?"
      ],
      "rel": 0,
      "r": [
       "哎唷！第一題就問這個喔？",
       "Āi yō! Dì yī tí jiù wèn zhè ge o?",
       "Ối dào! Câu đầu tiên đã hỏi thế à?"
      ],
      "why": "幾歲 dùng cho trẻ nhỏ hoặc người ngang hàng. Hỏi người lớn thì 您今年貴庚, còn tiền bạc thì tránh."
     }
    ],
    "pl": "Phố Nguyệt Hà"
   },
   "c5": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "又是你。",
     "Yòu shì nǐ.",
     "Lại là cậu."
    ],
    "g": "Nói rõ lần này bạn tới làm gì.",
    "o": [
     {
      "t": "ok",
      "l": [
       "這次不是來買房子的，是來請教您的。",
       "Zhè cì bú shì lái mǎi fáng zi de, shì lái qǐng jiào nín de.",
       "Lần này tôi không tới mua nhà, tôi tới xin chú chỉ giáo ạ."
      ],
      "rel": 1,
      "go": "c6",
      "r": [
       "……請教？說吧。",
       "… qǐng jiào? Shuō ba.",
       "…Chỉ giáo? Nói đi."
      ]
     },
     {
      "t": "ok",
      "l": [
       "今天我是客人，一杯熱美式，謝謝。",
       "Jīn tiān wǒ shì kè rén, yì bēi rè měi shì, xiè xie.",
       "Hôm nay cháu là khách, một Americano nóng ạ, cảm ơn chú."
      ],
      "rel": 2,
      "go": "c6",
      "r": [
       "……坐。",
       "… zuò.",
       "…Ngồi."
      ]
     },
     {
      "t": "bad",
      "l": [
       "對，又是我，您高興嗎？",
       "Duì, yòu shì wǒ, nín gāo xìng ma?",
       "Vâng, lại là tôi đây, chú vui không?"
      ],
      "rel": 0,
      "r": [
       "你看我像高興嗎？",
       "Nǐ kàn wǒ xiàng gāo xìng ma?",
       "Cậu nhìn tôi có giống đang vui không?"
      ],
      "why": "又是你 thường mang ý \"lại là cậu à\", không vui. Nên nói ngay lý do mình tới."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     2,
     840
    ]
   },
   "c6": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "數字？一天八十杯。一杯六十塊。沒了。",
     "Shù zì? Yì tiān bā shí bēi. Yì bēi liù shí kuài. Méi le.",
     "Số liệu? Một ngày tám mươi ly. Một ly sáu mươi tệ. Hết."
    ],
    "g": "Hỏi thêm cho có ích.",
    "o": [
     {
      "t": "ok",
      "l": [
       "八十杯裡面，有多少是老客人？",
       "Bā shí bēi lǐ miàn, yǒu duō shǎo shì lǎo kè rén?",
       "Trong tám mươi ly, bao nhiêu là khách quen ạ?"
      ],
      "rel": 2,
      "go": "c7",
      "r": [
       "六十杯。名字，我都記得。",
       "Liù shí bēi. Míng zì, wǒ dōu jì de.",
       "Sáu mươi ly. Tên từng người, tôi nhớ hết."
      ],
      "set": "khachquen",
      "nat": [
       "八十杯裡面，老客人占幾成？",
       "Bā shí bēi lǐ miàn, lǎo kè rén zhàn jǐ chéng?",
       "幾成: mấy phần mười. 六成 = 60%."
      ]
     },
     {
      "t": "ok",
      "l": [
       "所以一天的收入大概是四千八，對嗎？",
       "Suǒ yǐ yì tiān de shōu rù dà gài shì sì qiān bā, duì ma?",
       "Vậy một ngày thu khoảng bốn nghìn tám, đúng không ạ?"
      ],
      "rel": 1,
      "go": "c7",
      "r": [
       "嗯。算得快。",
       "Ēn. Suàn de kuài.",
       "Ừ. Tính nhanh đấy."
      ]
     },
     {
      "t": "bad",
      "l": [
       "所以一天的收入是四百八，對嗎？",
       "Suǒ yǐ yì tiān de shōu rù shì sì bǎi bā, duì ma?",
       "Vậy một ngày thu bốn trăm tám, đúng không ạ?"
      ],
      "rel": 0,
      "r": [
       "……我早就關門了。",
       "… wǒ zǎo jiù guān mén le.",
       "…Thế thì tôi dẹp tiệm lâu rồi."
      ],
      "why": "80 × 60 = 4.800, đọc là 四千八. 四百八 là 480."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "c7": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "年輕人啊，你在寫什麼……寫得這麼認真？",
     "Nián qīng rén a, nǐ zài xiě shén me… xiě de zhè me rèn zhēn?",
     "Cháu trẻ à, cháu viết gì… mà chăm chú thế?"
    ],
    "g": "Trả lời ông cụ bàn bên.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我在寫這條街的故事，可以請教您嗎？",
       "Wǒ zài xiě zhè tiáo jiē de gù shì, kě yǐ qǐng jiào nín ma?",
       "Cháu đang viết câu chuyện của con phố này, cháu hỏi ông được không ạ?"
      ],
      "rel": 2,
      "go": "c8",
      "r": [
       "故事啊……爺爺這裡，倒是有一個。",
       "Gù shì a… yé ye zhè lǐ, dào shì yǒu yí ge.",
       "Chuyện à… ông thì có một chuyện đây."
      ]
     },
     {
      "t": "ok",
      "l": [
       "公司的報告，下個月要用的。",
       "Gōng sī de bào gào, xià ge yuè yào yòng de.",
       "Báo cáo của công ty ạ, tháng sau cần dùng."
      ],
      "rel": 1,
      "go": "c8",
      "r": [
       "報告啊……那要寫真的事情，對吧？",
       "Bào gào a… nà yào xiě zhēn de shì qíng, duì ba?",
       "Báo cáo à… vậy phải viết chuyện thật, đúng không?"
      ]
     },
     {
      "t": "off",
      "l": [
       "跟您沒有關係。",
       "Gēn nín méi yǒu guān xì.",
       "Không liên quan tới ông."
      ],
      "rel": 0,
      "r": [
       "是嗎……那爺爺不打擾你了。",
       "Shì ma… nà yé ye bù dǎ rǎo nǐ le.",
       "Vậy à… thế ông không làm phiền cháu nữa."
      ],
      "why": "Rất lạnh lùng với người lớn tuổi. Muốn từ chối nhẹ thì nói 沒什麼，只是工作."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     2,
     870
    ]
   },
   "c8": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "這裡啊……有我女兒的椅子。你的報告裡，有沒有地方……寫一張椅子呢？",
     "Zhè lǐ a… yǒu wǒ nǚ ér de yǐ zi. Nǐ de bào gào lǐ, yǒu méi yǒu dì fāng… xiě yì zhāng yǐ zi ne?",
     "Ở đây… có chiếc ghế của con gái ông. Trong báo cáo của cháu, có chỗ nào… viết về một chiếc ghế không?"
    ],
    "g": "Hứa với ông điều gì?",
    "o": [
     {
      "t": "ok",
      "l": [
       "有的。我會把它寫在第一頁。",
       "Yǒu de. Wǒ huì bǎ tā xiě zài dì yī yè.",
       "Có ạ. Cháu sẽ viết nó ở trang đầu tiên."
      ],
      "rel": 3,
      "go": "c9",
      "r": [
       "第一頁啊……那爺爺要去買一副新眼鏡了。",
       "Dì yī yè a… nà yé ye yào qù mǎi yí fù xīn yǎn jìng le.",
       "Trang đầu à… thế thì ông phải đi mua kính mới thôi."
      ],
      "set": "ghe"
     },
     {
      "t": "ok",
      "l": [
       "數字寫不出來的，我會用說的。",
       "Shù zì xiě bù chū lái de, wǒ huì yòng shuō de.",
       "Điều gì con số không viết được, cháu sẽ nói bằng lời."
      ],
      "rel": 2,
      "go": "c9",
      "r": [
       "好孩子……那就麻煩你，替我說了。",
       "Hǎo hái zi… nà jiù má fan nǐ, tì wǒ shuō le.",
       "Ngoan lắm… vậy nhờ cháu nói thay ông nhé."
      ]
     },
     {
      "t": "bad",
      "l": [
       "有，椅子一張多少錢？",
       "Yǒu, yǐ zi yì zhāng duō shǎo qián?",
       "Có ạ, ghế một chiếc bao nhiêu tiền?"
      ],
      "rel": 0,
      "r": [
       "呵呵……孩子，那張椅子，不賣的。",
       "Hē hē… hái zi, nà zhāng yǐ zi, bú mài de.",
       "Hà hà… cháu à, chiếc ghế đó không bán."
      ],
      "why": "Ông nói về nỗi nhớ con, không phải giá đồ đạc."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "c9": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "救命，都八點半了，你還在加班？要不要我幫你看一下？",
     "Jiù mìng, dōu bā diǎn bàn le, nǐ hái zài jiā bān? Yào bú yào wǒ bāng nǐ kàn yí xià?",
     "Cứu với, tám rưỡi rồi mà cậu còn tăng ca? Có cần mình xem giúp không?"
    ],
    "g": "Nhận hay từ chối cho khéo.",
    "o": [
     {
      "t": "ok",
      "l": [
       "太好了，你幫我看看哪裡不清楚。",
       "Tài hǎo le, nǐ bāng wǒ kàn kan nǎ lǐ bù qīng chu.",
       "Hay quá, cậu xem giúp mình chỗ nào chưa rõ."
      ],
      "rel": 2,
      "go": "c10",
      "r": [
       "第三頁！字太多了，我看到一半就餓了。",
       "Dì sān yè! Zì tài duō le, wǒ kàn dào yí bàn jiù è le.",
       "Trang ba! Nhiều chữ quá, mình đọc tới nửa là đói rồi."
      ],
      "nat": [
       "好啊，那就麻煩你了！",
       "Hǎo a, nà jiù má fan nǐ le!",
       "那就麻煩你了: nhận lời giúp đỡ vừa vui vừa lịch sự."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝，你先回家吧，我快寫完了。",
       "Xiè xie, nǐ xiān huí jiā ba, wǒ kuài xiě wán le.",
       "Cảm ơn, cậu về trước đi, mình sắp viết xong rồi."
      ],
      "rel": 1,
      "go": "c10",
      "r": [
       "好吧，桌上的泡麵給你，別餓死喔！",
       "Hǎo ba, zhuō shàng de pào miàn gěi nǐ, bié è sǐ o!",
       "Thôi được, mì gói trên bàn cho cậu đấy, đừng chết đói nha!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "好，你看我，我很帥。",
       "Hǎo, nǐ kàn wǒ, wǒ hěn shuài.",
       "Được, cậu nhìn mình đi, mình đẹp trai lắm."
      ],
      "rel": 0,
      "r": [
       "拜託，我是說看報告！",
       "Bài tuō, wǒ shì shuō kàn bào gào!",
       "Trời ạ, mình nói xem báo cáo cơ!"
      ],
      "why": "幫你看一下 là xem hộ việc của bạn, không phải ngắm bạn."
     }
    ],
    "pl": "Công ty Thần Quang",
    "at": [
     3,
     1230
    ]
   },
   "c10": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "你還沒走。……這張照片，是從哪裡來的？",
     "Nǐ hái méi zǒu.… zhè zhāng zhào piān, shì cóng nǎ lǐ lái de?",
     "Cậu chưa về. …Tấm ảnh này, ở đâu ra?"
    ],
    "g": "Trả lời thật cẩn thận.",
    "o": [
     {
      "t": "ok",
      "l": [
       "是周老闆借我的。照片裡的人，是您嗎？",
       "Shì Zhōu lǎo bǎn jiè wǒ de. Zhào piān lǐ de rén, shì nín ma?",
       "Chú Chu cho tôi mượn. Người trong ảnh, là ông phải không ạ?"
      ],
      "rel": 2,
      "go": "eS"
     },
     {
      "t": "ok",
      "l": [
       "居民提供的。如果不方便，我可以拿掉。",
       "Jū mín tí gōng de. Rú guǒ bù fāng biàn, wǒ kě yǐ ná diào.",
       "Người dân cung cấp ạ. Nếu không tiện, tôi có thể bỏ ra."
      ],
      "rel": 1,
      "go": "eT"
     },
     {
      "t": "bad",
      "l": [
       "網路上隨便找的。",
       "Wǎng lù shàng suí biàn zhǎo de.",
       "Tôi tìm bừa trên mạng."
      ],
      "rel": 0,
      "r": [
       "隨便？報告裡，沒有「隨便」這兩個字。",
       "Suí biàn? Bào gào lǐ, méi yǒu “suí biàn” zhè liǎng ge zì.",
       "Bừa? Trong báo cáo không có hai chữ \"bừa\"."
      ],
      "why": "隨便 là đại khái, bừa. Trong công việc phải nêu nguồn rõ ràng."
     }
    ],
    "nar": "Trong ảnh, quán cà phê mười lăm năm trước. Bên cửa sổ có một thanh niên gục ngủ trên chồng sách.",
    "pl": "Công ty Thần Quang",
    "at": [
     3,
     1270
    ]
   },
   "eS": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "……是我。這一頁，請保留。",
     "… shì wǒ. Zhè yí yè, qǐng bǎo liú.",
     "…Là tôi. Trang này, hãy giữ lại."
    ],
    "end": [
     "Người trong tấm ảnh",
     "Ông Trần tắt đèn phòng mình rồi đứng đó một lúc. Lần đầu bạn thấy ông không nhìn đồng hồ."
    ],
    "pl": "Công ty Thần Quang"
   },
   "eT": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "不必。事實，就應該留下來。",
     "Bú bì. Shì shí, jiù yīng gāi liú xià lái.",
     "Không cần. Sự thật thì nên được giữ lại."
    ],
    "end": [
     "Không gỡ trang nào",
     "Sáng hôm sau, trên bàn bạn có một mẩu giấy viết tay: \"Trang ba nhiều chữ quá.\" Nét chữ rất ngay ngắn."
    ],
    "pl": "Công ty Thần Quang"
   }
  },
  "lvs": [],
  "voc": [
   [
    "膽子",
    "dǎn zi",
    "gan, lòng can đảm",
    "C1"
   ],
   [
    "說服",
    "shuō fú",
    "thuyết phục",
    "C1"
   ],
   [
    "問卷",
    "wèn juǎn",
    "bảng hỏi",
    "C2"
   ],
   [
    "調查",
    "diào chá",
    "điều tra, khảo sát",
    "B2"
   ],
   [
    "耽誤",
    "dān wù",
    "làm lỡ, làm mất thời gian",
    "C1"
   ],
   [
    "捨不得",
    "shě bù dé",
    "tiếc, không nỡ",
    "C1"
   ],
   [
    "收入",
    "shōu rù",
    "thu nhập",
    "B2"
   ],
   [
    "加班",
    "jiā bān",
    "tăng ca",
    "B1"
   ]
  ]
 },
 "bao3": {
  "start": "d1",
  "nodes": {
   "d1": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "嘿，今天就是大日子了！你昨天有沒有睡覺啊？黑眼圈超大的！",
     "Hēi, jīn tiān jiù shì dà rì zi le! Nǐ zuó tiān yǒu méi yǒu shuì jué a? Hēi yǎn quān chāo dà de!",
     "Hê, hôm nay là ngày trọng đại rồi! Tối qua cậu có ngủ không đấy? Quầng mắt to đùng!"
    ],
    "g": "Đáp lại bạn ấy.",
    "o": [
     {
      "t": "ok",
      "l": [
       "有一點緊張，你有什麼建議嗎？",
       "Yǒu yì diǎn jǐn zhāng, nǐ yǒu shén me jiàn yì ma?",
       "Hơi run, cậu có lời khuyên gì không?"
      ],
      "rel": 2,
      "go": "d2",
      "r": [
       "拜託，看著我就好，我會一直點頭！",
       "Bài tuō, kàn zhe wǒ jiù hǎo, wǒ huì yì zhí diǎn tóu!",
       "Trời ạ, cứ nhìn mình là được, mình sẽ gật đầu liên tục!"
      ],
      "set": "gatdau",
      "nat": [
       "超緊張的，有什麼建議嗎？",
       "Chāo jǐn zhāng de, yǒu shén me jiàn yì ma?",
       "超緊張的: cách nói của người trẻ, mạnh hơn 有一點緊張."
      ]
     },
     {
      "t": "ok",
      "l": [
       "睡了三個小時，喝杯咖啡就沒事了。",
       "Shuì le sān ge xiǎo shí, hē bēi kā fēi jiù méi shì le.",
       "Ngủ ba tiếng, uống ly cà phê là ổn thôi."
      ],
      "rel": 1,
      "go": "d2",
      "r": [
       "三個小時？救命，你是機器人嗎？",
       "Sān ge xiǎo shí? Jiù mìng, nǐ shì jī qì rén ma?",
       "Ba tiếng? Cứu với, cậu là robot à?"
      ]
     },
     {
      "t": "bad",
      "l": [
       "黑眼圈是我朋友送的。",
       "Hēi yǎn quān shì wǒ péng you sòng de.",
       "Quầng mắt là bạn mình tặng."
      ],
      "rel": 0,
      "r": [
       "哈哈，那你朋友對你也太差了吧！",
       "Hā hā, nà nǐ péng you duì nǐ yě tài chà le ba!",
       "Ha ha, vậy bạn cậu tệ với cậu quá đấy!"
      ],
      "why": "黑眼圈 là quầng thâm mắt do thiếu ngủ, không phải món quà."
     }
    ],
    "nar": "Một tháng sau. Phòng họp lớn nhất công ty, tầng mười hai.",
    "pl": "Công ty Thần Quang",
    "at": [
     1,
     520
    ]
   },
   "d2": {
    "bg": "quan",
    "who": "gm",
    "mood": "calm",
    "l": [
     "早。我只有十五分鐘。你想讓我記住哪一句話？",
     "Zǎo. Wǒ zhǐ yǒu shí wǔ fēn zhōng. Nǐ xiǎng ràng wǒ jì zhù nǎ yí jù huà?",
     "Chào. Tôi chỉ có mười lăm phút. Cậu muốn tôi nhớ câu nào?"
    ],
    "g": "Nói câu quan trọng nhất trước.",
    "o": [
     {
      "t": "ok",
      "l": [
       "八成的居民，希望這條街留下來。",
       "Bā chéng de jū mín, xī wàng zhè tiáo jiē liú xià lái.",
       "Tám mươi phần trăm người dân mong con phố này được giữ lại."
      ],
      "rel": 3,
      "go": "d3",
      "r": [
       "八成。很清楚。然後呢？",
       "Bā chéng. Hěn qīng chu. Rán hòu ne?",
       "Tám mươi phần trăm. Rất rõ. Rồi sao nữa?"
      ],
      "need": "khaosat",
      "by": "Nhờ bạn đã làm bảng hỏi"
     },
     {
      "t": "ok",
      "l": [
       "留下這條街，比拆掉它更有價值。",
       "Liú xià zhè tiáo jiē, bǐ chāi diào tā gèng yǒu jià zhí.",
       "Giữ con phố này lại có giá trị hơn phá nó đi."
      ],
      "rel": 2,
      "go": "d3",
      "r": [
       "更有價值？好，證明給我看。",
       "Gèng yǒu jià zhí? Hǎo, zhèng míng gěi wǒ kàn.",
       "Có giá trị hơn? Được, chứng minh cho tôi xem."
      ],
      "nat": [
       "一句話：留比拆更值得。",
       "Yí jù huà: liú bǐ chāi gèng zhí dé.",
       "一句話： \"tóm một câu\", cách mở bài rất gọn."
      ]
     },
     {
      "t": "off",
      "l": [
       "我有很多話想說，請您慢慢聽。",
       "Wǒ yǒu hěn duō huà xiǎng shuō, qǐng nín màn màn tīng.",
       "Tôi có nhiều điều muốn nói, mời bà nghe từ từ ạ."
      ],
      "rel": 0,
      "r": [
       "那就是沒有重點。再想一次。",
       "Nà jiù shì méi yǒu zhòng diǎn. Zài xiǎng yí cì.",
       "Vậy tức là không có trọng tâm. Nghĩ lại đi."
      ],
      "why": "Người bận muốn nghe kết luận trước. Nói một câu chốt, rồi mới giải thích."
     }
    ],
    "pl": "Công ty Thần Quang",
    "at": [
     1,
     540
    ]
   },
   "d3": {
    "bg": "quan",
    "who": "gm",
    "mood": "calm",
    "l": [
     "可是不拆的話，公司要賺什麼？",
     "Kě shì bù chāi de huà, gōng sī yào zhuàn shén me?",
     "Nhưng nếu không phá, công ty kiếm lời từ đâu?"
    ],
    "g": "Trả lời về lợi ích.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我們可以整修舊房子，做成有特色的商店街。",
       "Wǒ mén kě yǐ zhěng xiū jiù fáng zi, zuò chéng yǒu tè sè de shāng diàn jiē.",
       "Ta có thể sửa sang nhà cũ, làm thành phố thương mại có nét riêng."
      ],
      "rel": 1,
      "go": "d4",
      "r": [
       "有特色。這三個字，要花多少錢？",
       "Yǒu tè sè. Zhè sān ge zì, yào huā duō shǎo qián?",
       "Có nét riêng. Ba chữ đó tốn bao nhiêu tiền?"
      ],
      "nat": [
       "短期賺得少，長期更穩。",
       "Duǎn qí zhuàn de shǎo, cháng qí gèng wěn.",
       "Cặp 短期……，長期…… rất gọn khi thuyết trình."
      ]
     },
     {
      "t": "ok",
      "l": [
       "雖然短期賺得比較少，但是長期的收入更穩定。",
       "Suī rán duǎn qí zhuàn de bǐ jiào shǎo, dàn shì cháng qí de shōu rù gèng wěn dìng.",
       "Tuy ngắn hạn lời ít hơn, nhưng về dài hạn thu nhập ổn định hơn."
      ],
      "rel": 2,
      "go": "d4",
      "r": [
       "穩定。我喜歡這兩個字。",
       "Wěn dìng. Wǒ xǐ huān zhè liǎng ge zì.",
       "Ổn định. Tôi thích hai chữ này."
      ]
     },
     {
      "t": "bad",
      "l": [
       "公司已經很有錢了，不用賺。",
       "Gōng sī yǐ jīng hěn yǒu qián le, bú yòng zhuàn.",
       "Công ty giàu lắm rồi, không cần kiếm lời."
      ],
      "rel": 0,
      "r": [
       "是嗎？那下個月的薪水，你也不用拿了？",
       "Shì ma? Nà xià ge yuè de xīn shuǐ, nǐ yě bú yòng ná le?",
       "Vậy à? Thế tháng sau cậu cũng khỏi nhận lương nhé?"
      ],
      "why": "Với người điều hành, phải nói lợi ích: 短期……，長期……."
     }
    ],
    "pl": "Công ty Thần Quang"
   },
   "d4": {
    "bg": "quan",
    "who": "gm",
    "mood": "calm",
    "l": [
     "你這份報告，最弱的地方在哪裡？",
     "Nǐ zhè fèn bào gào, zuì ruò de dì fāng zài nǎ lǐ?",
     "Báo cáo này của cậu, điểm yếu nhất nằm ở đâu?"
    ],
    "g": "Trả lời trung thực mà vẫn vững.",
    "o": [
     {
      "t": "ok",
      "l": [
       "是整修的時間，可能會延後三個月。",
       "Shì zhěng xiū de shí jiān, kě néng huì yán hòu sān ge yuè.",
       "Là thời gian sửa chữa, có thể bị chậm ba tháng ạ."
      ],
      "rel": 1,
      "go": "d5",
      "r": [
       "敢說出來，很好。怎麼解決？",
       "Gǎn shuō chū lái, hěn hǎo. Zěn me jiě jué?",
       "Dám nói ra, tốt. Giải quyết thế nào?"
      ],
      "nat": [
       "老實說，是時間，可能會晚三個月。",
       "Lǎo shí shuō, shì shí jiān, kě néng huì wǎn sān ge yuè.",
       "老實說 mở đầu câu thừa nhận, nghe thành thật."
      ]
     },
     {
      "t": "ok",
      "l": [
       "是第一年的收入，所以我準備了第二個方案。",
       "Shì dì yī nián de shōu rù, suǒ yǐ wǒ zhǔn bèi le dì èr ge fāng àn.",
       "Là thu nhập năm đầu, nên tôi đã chuẩn bị phương án thứ hai."
      ],
      "rel": 2,
      "go": "d5",
      "r": [
       "有準備的人，我願意多聽五分鐘。",
       "Yǒu zhǔn bèi de rén, wǒ yuàn yì duō tīng wǔ fēn zhōng.",
       "Người có chuẩn bị, tôi sẵn lòng nghe thêm năm phút."
      ]
     },
     {
      "t": "off",
      "l": [
       "沒有弱點，我的報告很完美。",
       "Méi yǒu ruò diǎn, wǒ de bào gào hěn wán měi.",
       "Không có điểm yếu, báo cáo của tôi rất hoàn hảo."
      ],
      "rel": 0,
      "r": [
       "完美的報告，我一份都沒看過。",
       "Wán měi de bào gào, wǒ yí fèn dōu méi kàn guò.",
       "Báo cáo hoàn hảo, tôi chưa từng thấy bản nào."
      ],
      "why": "Nói không có điểm yếu sẽ mất lòng tin. Nêu một điểm thật, kèm cách xử lý."
     }
    ],
    "pl": "Công ty Thần Quang"
   },
   "d5": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "容我補充一點。這條街，我個人也非常熟悉。",
     "Róng wǒ bǔ chōng yì diǎn. Zhè tiáo jiē, wǒ gè rén yě fēi cháng shú xī.",
     "Cho phép tôi bổ sung một điểm. Con phố này, cá nhân tôi cũng rất quen thuộc."
    ],
    "g": "Đón lời cấp trên.",
    "o": [
     {
      "t": "ok",
      "l": [
       "謝謝經理。您的經驗，正好可以說明這一點。",
       "Xiè xie jīng lǐ. Nín de jīng yàn, zhèng hǎo kě yǐ shuō míng zhè yì diǎn.",
       "Cảm ơn trưởng phòng. Kinh nghiệm của ông vừa khéo minh họa cho điểm này."
      ],
      "rel": 2,
      "go": "d6",
      "r": [
       "沒錯。所以，我支持這個方案。",
       "Méi cuò. Suǒ yǐ, wǒ zhī chí zhè ge fāng àn.",
       "Đúng vậy. Vì thế, tôi ủng hộ phương án này."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝經理的補充，我接著說明第四頁。",
       "Xiè xie jīng lǐ de bǔ chōng, wǒ jiē zhe shuō míng dì sì yè.",
       "Cảm ơn trưởng phòng đã bổ sung, tôi xin nói tiếp trang bốn."
      ],
      "rel": 1,
      "go": "d6",
      "r": [
       "請。",
       "Qǐng.",
       "Mời."
      ]
     },
     {
      "t": "bad",
      "l": [
       "經理，現在是我在說話。",
       "Jīng lǐ, xiàn zài shì wǒ zài shuō huà.",
       "Trưởng phòng, giờ là tôi đang nói."
      ],
      "rel": 0,
      "r": [
       "……我知道。我是在幫你。",
       "… wǒ zhī dào. Wǒ shì zài bāng nǐ.",
       "…Tôi biết. Tôi đang giúp cậu."
      ],
      "why": "Ông đang nói đỡ cho bạn. Đón bằng 謝謝經理的補充 rồi nói tiếp."
     }
    ],
    "alt": {
     "need": "eS",
     "l": [
      "容我補充一點。第一張照片裡的年輕人，就是我本人。",
      "Róng wǒ bǔ chōng yì diǎn. Dì yī zhāng zhào piān lǐ de nián qīng rén, jiù shì wǒ běn rén.",
      "Cho phép tôi bổ sung một điểm. Người thanh niên trong tấm ảnh đầu tiên, chính là tôi."
     ]
    },
    "pl": "Công ty Thần Quang"
   },
   "d6": {
    "bg": "quan",
    "who": "gm",
    "mood": "calm",
    "l": [
     "有居民反對嗎？你怎麼處理？",
     "Yǒu jū mín fǎn duì ma? Nǐ zěn me chǔ lǐ?",
     "Có người dân nào phản đối không? Cậu xử lý thế nào?"
    ],
    "g": "Nêu cách giải quyết.",
    "o": [
     {
      "t": "ok",
      "l": [
       "有幾位擔心租金上漲，所以我們建議三年內不漲。",
       "Yǒu jǐ wèi dān xīn zū jīn shàng zhǎng, suǒ yǐ wǒ mén jiàn yì sān nián nèi bù zhǎng.",
       "Vài người lo tiền thuê tăng, nên chúng tôi đề nghị không tăng trong ba năm."
      ],
      "rel": 2,
      "go": "d7",
      "r": [
       "三年。可以談。",
       "Sān nián. Kě yǐ tán.",
       "Ba năm. Có thể bàn."
      ],
      "nat": [
       "有，主要是怕漲租金，所以我們先保證三年不漲。",
       "Yǒu, zhǔ yào shì pà zhǎng zū jīn, suǒ yǐ wǒ mén xiān bǎo zhèng sān nián bù zhǎng.",
       "主要是……，所以……: nêu lý do rồi giải pháp trong một hơi."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我們每個月跟居民開一次會，聽他們的意見。",
       "Wǒ mén měi ge yuè gēn jū mín kāi yí cì huì, tīng tā mén de yì jiàn.",
       "Mỗi tháng chúng tôi họp với người dân một lần để nghe ý kiến."
      ],
      "rel": 1,
      "go": "d7",
      "r": [
       "聽了以後呢？要做得到，才叫溝通。",
       "Tīng le yǐ hòu ne? Yào zuò de dào, cái jiào gōu tōng.",
       "Nghe xong rồi sao? Làm được thì mới gọi là trao đổi."
      ]
     },
     {
      "t": "bad",
      "l": [
       "反對的人，請他們搬走。",
       "Fǎn duì de rén, qǐng tā mén bān zǒu.",
       "Ai phản đối thì mời họ dọn đi."
      ],
      "rel": 0,
      "r": [
       "那你跟拆房子的人，有什麼不同？",
       "Nà nǐ gēn chāi fáng zi de rén, yǒu shén me bù tóng?",
       "Vậy cậu khác gì những người muốn phá nhà?"
      ],
      "why": "Câu này mâu thuẫn với chính đề xuất của bạn. Hãy nêu nỗi lo của họ và cách giải."
     }
    ],
    "pl": "Công ty Thần Quang"
   },
   "d7": {
    "bg": "quan",
    "who": "gm",
    "mood": "calm",
    "l": [
     "最後一個問題。這件事，跟你有什麼關係？",
     "Zuì hòu yí ge wèn tí. Zhè jiàn shì, gēn nǐ yǒu shén me guān xì?",
     "Câu hỏi cuối. Chuyện này thì liên quan gì tới cậu?"
    ],
    "g": "Nói điều bạn thật sự nghĩ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "有一位老先生問我，報告裡能不能寫一張椅子。",
       "Yǒu yí wèi lǎo xiān shēng wèn wǒ, bào gào lǐ néng bù néng xiě yì zhāng yǐ zi.",
       "Có một ông cụ hỏi tôi, trong báo cáo có thể viết về một chiếc ghế không."
      ],
      "rel": 3,
      "go": "d8",
      "r": [
       "……就是第一頁的那張椅子。我記住了。",
       "… jiù shì dì yī yè de nà zhāng yǐ zi. Wǒ jì zhù le.",
       "…Chính là chiếc ghế ở trang đầu. Tôi nhớ rồi."
      ],
      "need": "ghe",
      "by": "Nhờ bạn đã hứa với ông Hà"
     },
     {
      "t": "ok",
      "l": [
       "有人告訴我，房子可以再蓋，人散了就回不來了。",
       "Yǒu rén gào sù wǒ, fáng zi kě yǐ zài gài, rén sàn le jiù huí bù lái le.",
       "Có người nói với tôi, nhà có thể xây lại, người tản đi rồi thì không về nữa."
      ],
      "rel": 3,
      "go": "d8",
      "r": [
       "這句話，比你的數字更有力。",
       "Zhè jù huà, bǐ nǐ de shù zì gèng yǒu lì.",
       "Câu này còn mạnh hơn số liệu của cậu."
      ],
      "need": "nguoi",
      "by": "Nhờ bạn đã hỏi cô Lâm tiếc điều gì"
     },
     {
      "t": "ok",
      "l": [
       "本來沒有。可是看到了，就不能當作沒看到。",
       "Běn lái méi yǒu. Kě shì kàn dào le, jiù bù néng dāng zuò méi kàn dào.",
       "Vốn dĩ thì không. Nhưng đã thấy rồi thì không thể coi như chưa thấy."
      ],
      "rel": 2,
      "go": "d8",
      "r": [
       "嗯。這才是我想聽的。",
       "Ēn. Zhè cái shì wǒ xiǎng tīng de.",
       "Ừm. Đây mới là điều tôi muốn nghe."
      ]
     },
     {
      "t": "bad",
      "l": [
       "沒關係，沒關係。",
       "Méi guān xi, méi guān xi.",
       "Không sao, không sao."
      ],
      "rel": 0,
      "r": [
       "我不是在道歉，我是在問你。",
       "Wǒ bú shì zài dào qiàn, wǒ shì zài wèn nǐ.",
       "Tôi có xin lỗi đâu, tôi đang hỏi cậu."
      ],
      "why": "沒關係 đứng một mình là \"không sao\". Muốn nói \"không liên quan\" thì 跟我沒有關係."
     }
    ],
    "pl": "Công ty Thần Quang"
   },
   "d8": {
    "bg": "quan",
    "who": "gm",
    "mood": "calm",
    "l": [
     "先做一年，做不好就停。誰負責？",
     "Xiān zuò yì nián, zuò bù hǎo jiù tíng. Shuí fù zé?",
     "Làm thử một năm, không tốt thì dừng. Ai chịu trách nhiệm?"
    ],
    "g": "Câu trả lời của bạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我負責。",
       "Wǒ fù zé.",
       "Tôi chịu trách nhiệm."
      ],
      "rel": 3,
      "go": "eU"
     },
     {
      "t": "ok",
      "l": [
       "我負責，也希望陳經理可以帶著我做。",
       "Wǒ fù zé, yě xī wàng Chén jīng lǐ kě yǐ dài zhe wǒ zuò.",
       "Tôi chịu trách nhiệm, và mong trưởng phòng Trần dẫn dắt tôi."
      ],
      "rel": 2,
      "go": "eV"
     },
     {
      "t": "bad",
      "l": [
       "小傑負責。",
       "Xiǎo Jié fù zé.",
       "Tiểu Kiệt chịu trách nhiệm."
      ],
      "rel": 0,
      "r": [
       "小傑？後面那位一直搖頭的？",
       "Xiǎo Jié? Hòu miàn nà wèi yì zhí yáo tóu de?",
       "Tiểu Kiệt? Cái cậu đằng sau đang lắc đầu lia lịa kia à?"
      ],
      "why": "Đẩy việc cho người khác ngay trước mặt sếp là mất điểm. 我負責 là đủ."
     }
    ],
    "pl": "Công ty Thần Quang"
   },
   "eU": {
    "bg": "quan",
    "who": "gm",
    "mood": "calm",
    "l": [
     "記住你今天說的話。散會。",
     "Jì zhù nǐ jīn tiān shuō de huà. Sàn huì.",
     "Hãy nhớ lời cậu nói hôm nay. Tan họp."
    ],
    "end": [
     "Một năm để chứng minh",
     "Cửa phòng họp khép lại. Tiểu Kiệt gật đầu nhiều tới mức trẹo cả cổ."
    ],
    "pl": "Công ty Thần Quang"
   },
   "eV": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "……由我們兩個人，一起負責。",
     "… yóu wǒ mén liǎng ge rén, yì qǐ fù zé.",
     "…Do hai chúng tôi cùng chịu trách nhiệm."
    ],
    "end": [
     "Hai chữ ký",
     "Dưới bản kế hoạch có hai chữ ký. Chiều hôm đó, ông Trần rủ bạn đi uống cà phê: \"Tôi còn nợ người ta ba ly.\""
    ],
    "pl": "Công ty Thần Quang"
   }
  },
  "lvs": [],
  "voc": [
   [
    "建議",
    "jiàn yì",
    "đề nghị, lời khuyên",
    "B1"
   ],
   [
    "價值",
    "jià zhí",
    "giá trị",
    "B2"
   ],
   [
    "穩定",
    "wěn dìng",
    "ổn định",
    "B2"
   ],
   [
    "特色",
    "tè sè",
    "nét riêng",
    "B2"
   ],
   [
    "補充",
    "bǔ chōng",
    "bổ sung",
    "C1"
   ],
   [
    "反對",
    "fǎn duì",
    "phản đối",
    "B2"
   ],
   [
    "溝通",
    "gōu tōng",
    "trao đổi, giao tiếp",
    "B2"
   ],
   [
    "方案",
    "fāng àn",
    "phương án",
    "C2"
   ]
  ]
 },
 "giao": {
  "start": "g1",
  "nodes": {
   "g1": {
    "bg": "quan",
    "who": "hai",
    "mood": "calm",
    "l": [
     "您好，外送嗎？請問是幾號的單？",
     "Nín hǎo, wài sòng ma? Qǐng wèn shì jǐ hào de dān?",
     "Chào anh, lấy đồ giao ạ? Đơn số mấy ạ?"
    ],
    "g": "Nói số đơn hàng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "四七二號，兩杯拿鐵、一個三明治。",
       "Sì qī èr hào, liǎng bēi ná tiě, yí ge sān míng zhì.",
       "Số 472, hai latte, một bánh sandwich."
      ],
      "rel": 1,
      "go": "g2",
      "r": [
       "四七二……有！馬上來！",
       "Sì qī èr… yǒu! Mǎ shàng lái!",
       "Bốn bảy hai… có! Tới ngay!"
      ],
      "nat": [
       "四七二，謝謝！",
       "Sì qī èr, xiè xie!",
       "Shipper thường chỉ đọc số rồi cảm ơn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "等一下，我看一下手機……四七二號。",
       "Děng yí xià, wǒ kàn yí xià shǒu jī… sì qī èr hào.",
       "Chờ chút, để tôi xem điện thoại… số 472."
      ],
      "rel": 1,
      "go": "g2",
      "r": [
       "好的，不急不急，馬上幫您裝！",
       "Hǎo de, bù jí bù jí, mǎ shàng bāng nín zhuāng!",
       "Vâng, không vội không vội, em đóng gói ngay ạ!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我三十號，生日快到了。",
       "Wǒ sān shí hào, shēng rì kuài dào le.",
       "Tôi ngày ba mươi, sắp sinh nhật rồi."
      ],
      "rel": 0,
      "r": [
       "咦？生日快樂！……不過，我是問單號啦！",
       "Yí? Shēng rì kuài lè!… bú guò, wǒ shì wèn dān hào la!",
       "Ơ? Chúc mừng sinh nhật!… Nhưng em hỏi số đơn mà!"
      ],
      "why": "幾號 có thể là ngày mấy hoặc số mấy. Ở đây là 單號, số đơn hàng."
     }
    ],
    "nar": "Thứ Năm, trời âm u. Bạn là 阿德, chạy xe giao đồ ăn khắp Đài Bắc.",
    "pl": "Quán Nguyệt Hà",
    "at": [
     4,
     680
    ]
   },
   "g2": {
    "bg": "quan",
    "who": "hai",
    "mood": "calm",
    "l": [
     "一杯熱的，一杯冰的，要幫您分開裝嗎？",
     "Yì bēi rè de, yì bēi bīng de, yào bāng nín fēn kāi zhuāng ma?",
     "Một ly nóng, một ly đá, em đóng riêng cho anh nhé?"
    ],
    "g": "Chọn cách đóng gói.",
    "o": [
     {
      "t": "ok",
      "l": [
       "麻煩分開裝，謝謝。",
       "Má fan fēn kāi zhuāng, xiè xie.",
       "Phiền bạn đóng riêng, cảm ơn."
      ],
      "rel": 1,
      "go": "g3",
      "r": [
       "沒問題，馬上好！路上小心喔！",
       "Méi wèn tí, mǎ shàng hǎo! Lù shàng xiǎo xīn o!",
       "Không vấn đề, xong ngay! Đi đường cẩn thận nha!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "放一起就好，很近，五分鐘就到。",
       "Fàng yì qǐ jiù hǎo, hěn jìn, wǔ fēn zhōng jiù dào.",
       "Để chung là được, gần thôi, năm phút là tới."
      ],
      "rel": 1,
      "go": "g3",
      "r": [
       "好！那我中間放紙板，才不會變溫。",
       "Hǎo! Nà wǒ zhōng jiān fàng zhǐ bǎn, cái bú huì biàn wēn.",
       "Vâng! Vậy em kẹp tấm bìa ở giữa cho khỏi bị nguội."
      ]
     },
     {
      "t": "bad",
      "l": [
       "分開？我們沒有在一起啊。",
       "Fēn kāi? Wǒ mén méi yǒu zài yì qǐ a.",
       "Chia tay? Mình có quen nhau đâu."
      ],
      "rel": 0,
      "r": [
       "呃……我是說咖啡啦！",
       "È… wǒ shì shuō kā fēi la!",
       "Ờ… em nói cà phê cơ!"
      ],
      "why": "分開 vừa là \"tách riêng\" vừa là \"chia tay\". Đi với 裝 thì là đóng gói riêng."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "g3": {
    "bg": "quan",
    "who": "guard",
    "mood": "calm",
    "l": [
     "少年仔，等一下！外送不能直接上樓喔，要先登記。",
     "Shào nián zǎi, děng yí xià! Wài sòng bù néng zhí jiē shàng lóu o, yào xiān dēng jì.",
     "Cậu trai trẻ, khoan đã! Giao hàng không được lên thẳng đâu, phải ghi tên trước."
    ],
    "g": "Làm theo quy định, hoặc xin châm chước.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，請問要寫在哪裡？",
       "Hǎo, qǐng wèn yào xiě zài nǎ lǐ?",
       "Vâng, ghi ở đâu ạ?"
      ],
      "rel": 1,
      "go": "g4",
      "r": [
       "這邊這邊，名字、電話、幾點，寫一寫就好。",
       "Zhè biān zhè biān, míng zì, diàn huà, jǐ diǎn, xiě yì xiě jiù hǎo.",
       "Đây đây, tên, số điện thoại, mấy giờ, ghi ghi là xong."
      ],
      "nat": [
       "好，寫這邊嗎？",
       "Hǎo, xiě zhè biān ma?",
       "Vừa cầm bút vừa hỏi 寫這邊嗎 là tự nhiên nhất."
      ]
     },
     {
      "t": "ok",
      "l": [
       "伯伯，客人在開會，我可以送上去嗎？",
       "Bó bo, kè rén zài kāi huì, wǒ kě yǐ sòng shàng qù ma?",
       "Bác ơi, khách đang họp, cháu mang lên được không ạ?"
      ],
      "rel": 2,
      "go": "g4",
      "r": [
       "開會喔？好啦，登記一下，快去快回。",
       "Kāi huì o? Hǎo la, dēng jì yí xià, kuài qù kuài huí.",
       "Họp à? Được rồi, ghi tên đi, đi nhanh về nhanh."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我不是少年，我二十五歲了。",
       "Wǒ bú shì shào nián, wǒ èr shí wǔ suì le.",
       "Cháu không phải thiếu niên, cháu hai mươi lăm rồi."
      ],
      "rel": 0,
      "r": [
       "哈哈，二十五歲，在伯伯眼裡都是少年仔啦！",
       "Hā hā, èr shí wǔ suì, zài bó bo yǎn lǐ dōu shì shào nián zǎi la!",
       "Ha ha, hai mươi lăm, trong mắt bác vẫn là cậu nhóc thôi!"
      ],
      "why": "少年仔 là cách các bác lớn tuổi ở Đài Loan gọi thân mật người trẻ."
     }
    ],
    "pl": "Công ty Thần Quang",
    "at": [
     4,
     705
    ]
   },
   "g4": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "救命，我的午餐呢？我餓到可以吃桌子了！",
     "Jiù mìng, wǒ de wǔ cān ne? Wǒ è dào kě yǐ chī zhuō zi le!",
     "Cứu với, bữa trưa của tôi đâu? Tôi đói tới mức ăn được cả cái bàn rồi!"
    ],
    "g": "Báo cho khách.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我在一樓大廳，您方便下來拿嗎？",
       "Wǒ zài yì lóu dà tīng, nín fāng biàn xià lái ná ma?",
       "Tôi ở sảnh tầng một, anh xuống lấy được không ạ?"
      ],
      "rel": 1,
      "go": "g5",
      "r": [
       "方便方便！我用跑的！",
       "Fāng biàn fāng biàn! Wǒ yòng pǎo de!",
       "Được được! Tôi chạy xuống đây!"
      ],
      "nat": [
       "外送到了喔，在一樓大廳。",
       "Wài sòng dào le o, zài yì lóu dà tīng.",
       "……到了喔: câu báo quen thuộc nhất của shipper Đài Loan."
      ]
     },
     {
      "t": "ok",
      "l": [
       "已經到了，請問要放在哪裡？",
       "Yǐ jīng dào le, qǐng wèn yào fàng zài nǎ lǐ?",
       "Tới rồi ạ, để ở đâu ạ?"
      ],
      "rel": 2,
      "go": "g5",
      "r": [
       "五樓門口！大哥，你是我的英雄！",
       "Wǔ lóu mén kǒu! Dà gē, nǐ shì wǒ de yīng xióng!",
       "Cửa tầng năm! Đại ca, anh là anh hùng của tôi!"
      ]
     },
     {
      "t": "off",
      "l": [
       "那您先吃桌子吧。",
       "Nà nín xiān chī zhuō zi ba.",
       "Vậy anh ăn cái bàn trước đi."
      ],
      "rel": 0,
      "r": [
       "哈哈哈，拜託，桌子沒有醬料啦！",
       "Hā hā hā, bài tuō, zhuō zi méi yǒu jiàng liào la!",
       "Ha ha ha, trời ạ, bàn có nước chấm đâu!"
      ],
      "why": "May là gặp khách vui tính. Với khách chưa quen, báo chỗ mình đang đứng là đủ."
     }
    ],
    "pl": "Điện thoại",
    "at": [
     4,
     710
    ]
   },
   "g5": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "喂？我的便當怎麼還沒到？我兩點要開會！",
     "Wéi? Wǒ de biàn dāng zěn me hái méi dào? Wǒ liǎng diǎn yào kāi huì!",
     "A lô? Cơm hộp của tôi sao chưa tới? Hai giờ tôi họp đấy!"
    ],
    "g": "Trả lời khách đang sốt ruột.",
    "o": [
     {
      "t": "ok",
      "l": [
       "不好意思，路上塞車，再五分鐘就到。",
       "Bù hǎo yì si, lù shàng sāi chē, zài wǔ fēn zhōng jiù dào.",
       "Xin lỗi chị, đường kẹt xe, năm phút nữa tôi tới."
      ],
      "rel": 1,
      "go": "g6",
      "r": [
       "五分鐘？好，快快快！",
       "Wǔ fēn zhōng? Hǎo, kuài kuài kuài!",
       "Năm phút? Được, nhanh nhanh nhanh!"
      ],
      "nat": [
       "抱歉抱歉，塞車，五分鐘到！",
       "Bào qiàn bào qiàn, sāi chē, wǔ fēn zhōng dào!",
       "Lặp 抱歉抱歉 và nói ngắn, hợp với khách đang vội."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我到巷口了，請問是哪一棟？",
       "Wǒ dào xiàng kǒu le, qǐng wèn shì nǎ yí dòng?",
       "Tôi tới đầu hẻm rồi, tòa nào vậy chị?"
      ],
      "rel": 1,
      "go": "g6",
      "r": [
       "巷子裡，紅色的門！快！",
       "Xiàng zi lǐ, hóng sè de mén! Kuài!",
       "Trong hẻm, cửa màu đỏ! Nhanh!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "您要開會，就不要吃了吧。",
       "Nín yào kāi huì, jiù bú yào chī le ba.",
       "Chị phải họp thì thôi đừng ăn nữa."
      ],
      "rel": 0,
      "r": [
       "什麼？！我從早上餓到現在耶！",
       "Shén me?! Wǒ cóng zǎo shàng è dào xiàn zài ye!",
       "Cái gì?! Tôi nhịn đói từ sáng tới giờ đấy!"
      ],
      "why": "Câu này như đẩy lỗi cho khách. Xin lỗi, nêu lý do ngắn, rồi báo giờ tới."
     }
    ],
    "pl": "Điện thoại",
    "at": [
     4,
     790
    ]
   },
   "g6": {
    "bg": "quan",
    "who": "ke",
    "mood": "calm",
    "l": [
     "湯灑出來了！你看，袋子都濕了！",
     "Tāng sǎ chū lái le! Nǐ kàn, dài zi dōu shī le!",
     "Súp đổ ra rồi! Nhìn này, túi ướt hết!"
    ],
    "g": "Xử lý sự cố.",
    "o": [
     {
      "t": "ok",
      "l": [
       "對不起，是我騎太快了，湯的錢我退給您。",
       "Duì bù qǐ, shì wǒ qí tài kuài le, tāng de qián wǒ tuì gěi nín.",
       "Xin lỗi chị, tại tôi chạy nhanh quá, tiền súp tôi trả lại chị."
      ],
      "rel": 2,
      "go": "g7",
      "r": [
       "……算了，你也不是故意的。騎慢一點！",
       "… suàn le, nǐ yě bú shì gù yì de. Qí màn yì diǎn!",
       "…Thôi, bạn cũng đâu cố ý. Chạy chậm thôi!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "真的很抱歉，我馬上幫您聯絡店家。",
       "Zhēn de hěn bào qiàn, wǒ mǎ shàng bāng nín lián luò diàn jiā.",
       "Thật sự xin lỗi chị, tôi liên hệ quán giúp chị ngay."
      ],
      "rel": 1,
      "go": "g7",
      "r": [
       "好，快打。……其實，還剩一半啦。",
       "Hǎo, kuài dǎ.… qí shí, hái shèng yí bàn la.",
       "Được, gọi nhanh đi. …Thật ra vẫn còn một nửa."
      ]
     },
     {
      "t": "bad",
      "l": [
       "沒關係，還可以喝。",
       "Méi guān xi, hái kě yǐ hē.",
       "Không sao, vẫn uống được mà."
      ],
      "rel": 0,
      "r": [
       "沒關係？這句話是我說的吧！",
       "Méi guān xi? Zhè jù huà shì wǒ shuō de ba!",
       "Không sao? Câu đó phải là tôi nói chứ!"
      ],
      "why": "沒關係 là lời của người được xin lỗi. Người làm đổ thì phải nói 對不起."
     }
    ],
    "pl": "Phố Nguyệt Hà",
    "at": [
     4,
     800
    ]
   },
   "g7": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "少年仔！騎那麼快幹嘛？雨這麼大，進來躲一下啦！",
     "Shào nián zǎi! Qí nà me kuài gàn ma? Yǔ zhè me dà, jìn lái duǒ yí xià la!",
     "Này cậu kia! Chạy nhanh thế làm gì? Mưa to thế này, vào trú một lát đi!"
    ],
    "g": "Đáp lại lòng tốt của cô.",
    "o": [
     {
      "t": "ok",
      "l": [
       "謝謝阿姨，我還有一單，送完再來。",
       "Xiè xie ā yí, wǒ hái yǒu yì dān, sòng wán zài lái.",
       "Cảm ơn cô, cháu còn một đơn, giao xong cháu quay lại ạ."
      ],
      "rel": 2,
      "go": "g8",
      "r": [
       "哎唷，那這件雨衣拿去，拿去拿去！",
       "Āi yō, nà zhè jiàn yǔ yī ná qù, ná qù ná qù!",
       "Ối dào, thế cầm cái áo mưa này đi, cầm đi cầm đi!"
      ],
      "nat": [
       "謝謝阿姨，我趕這一單，等等回來！",
       "Xiè xie ā yí, wǒ gǎn zhè yì dān, děng děng huí lái!",
       "等等回來: \"lát nữa quay lại\", 等等 thân hơn 等一下."
      ]
     },
     {
      "t": "ok",
      "l": [
       "好，那我躲五分鐘就好，謝謝阿姨。",
       "Hǎo, nà wǒ duǒ wǔ fēn zhōng jiù hǎo, xiè xie ā yí.",
       "Vâng, vậy cháu trú năm phút thôi, cảm ơn cô."
      ],
      "rel": 1,
      "go": "g8",
      "r": [
       "坐坐坐！吃飽了沒？這裡有餅乾啦！",
       "Zuò zuò zuò! Chī bǎo le méi? Zhè lǐ yǒu bǐng qián la!",
       "Ngồi ngồi ngồi! Ăn cơm chưa? Có bánh quy đây này!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "您為什麼罵我？",
       "Nín wèi shén me mà wǒ?",
       "Sao cô mắng cháu?"
      ],
      "rel": 0,
      "r": [
       "哎唷，阿姨是擔心你啦！",
       "Āi yō, ā yí shì dān xīn nǐ la!",
       "Ối dào, cô lo cho cháu mà!"
      ],
      "why": "幹嘛 với giọng này là lo lắng, không phải mắng."
     }
    ],
    "pl": "Phố Nguyệt Hà",
    "at": [
     4,
     1060
    ]
   },
   "g8": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "年輕人啊……月河咖啡館，是往這邊走嗎？我好像……走錯了。",
     "Nián qīng rén a… Yuè Hé kā fēi guǎn, shì wǎng zhè biān zǒu ma? Wǒ hǎo xiàng… zǒu cuò le.",
     "Cháu trẻ ơi… quán Nguyệt Hà đi hướng này phải không? Hình như ông… đi nhầm rồi."
    ],
    "g": "Giúp ông cụ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "爺爺，在那邊，我陪您走過去。",
       "Yé ye, zài nà biān, wǒ péi nín zǒu guò qù.",
       "Ông ơi, ở đằng kia, cháu đi cùng ông qua đó."
      ],
      "rel": 3,
      "go": "g9",
      "r": [
       "不用趕去送東西嗎？……謝謝你啊。",
       "Bú yòng gǎn qù sòng dōng xi ma?… xiè xie nǐ a.",
       "Cháu không vội đi giao đồ à?… Cảm ơn cháu nhé."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您別急，先躲一下雨，我幫您看地圖。",
       "Nín bié jí, xiān duǒ yí xià yǔ, wǒ bāng nín kàn dì tú.",
       "Ông đừng vội, trú mưa một chút đã, cháu xem bản đồ giúp ông."
      ],
      "rel": 2,
      "go": "g9",
      "r": [
       "地圖啊……以前，我不用地圖的。",
       "Dì tú a… yǐ qián, wǒ bú yòng dì tú de.",
       "Bản đồ à… ngày trước, ông đâu cần bản đồ."
      ]
     },
     {
      "t": "off",
      "l": [
       "您自己看手機就知道了。",
       "Nín zì jǐ kàn shǒu jī jiù zhī dào le.",
       "Ông tự xem điện thoại là biết."
      ],
      "rel": 0,
      "r": [
       "手機啊……爺爺的手機，只能打電話。",
       "Shǒu jī a… yé ye de shǒu jī, zhǐ néng dǎ diàn huà.",
       "Điện thoại à… điện thoại của ông chỉ gọi được thôi."
      ],
      "why": "Người già không phải ai cũng dùng bản đồ trên máy. Chỉ tay hoặc đi cùng là tốt nhất."
     }
    ],
    "nar": "Chập tối. Dưới mái hiên, một ông cụ đội mũ đứng một mình, không có ô.",
    "pl": "Phố Nguyệt Hà",
    "at": [
     4,
     1100
    ]
   },
   "g9": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "可是今天……不是星期五啊。我怎麼……記錯了呢？",
     "Kě shì jīn tiān… bú shì xīng qí wǔ a. Wǒ zěn me… jì cuò le ne?",
     "Nhưng hôm nay… có phải thứ Sáu đâu. Sao ông… lại nhớ nhầm nhỉ?"
    ],
    "g": "Nói gì để ông yên lòng?",
    "o": [
     {
      "t": "ok",
      "l": [
       "沒關係，我也常常記錯。我送您回家，好嗎？",
       "Méi guān xi, wǒ yě cháng cháng jì cuò. Wǒ sòng nín huí jiā, hǎo ma?",
       "Không sao đâu ạ, cháu cũng hay nhớ nhầm. Cháu đưa ông về nhà nhé?"
      ],
      "rel": 2,
      "go": "eW",
      "nat": [
       "沒事啦爺爺，我也常記錯。我載您回去。",
       "Méi shì la yé ye, wǒ yě cháng jì cuò. Wǒ zài nín huí qù.",
       "沒事啦: \"không sao đâu ạ\", ấm hơn 沒關係."
      ]
     },
     {
      "t": "ok",
      "l": [
       "爺爺，您有家人的電話嗎？我幫您打。",
       "Yé ye, nín yǒu jiā rén de diàn huà ma? Wǒ bāng nín dǎ.",
       "Ông có số điện thoại người nhà không ạ? Cháu gọi giúp ông."
      ],
      "rel": 2,
      "go": "eX"
     },
     {
      "t": "bad",
      "l": [
       "您老了，不要一個人出門。",
       "Nín lǎo le, bú yào yí ge rén chū mén.",
       "Ông già rồi, đừng ra ngoài một mình."
      ],
      "rel": 0,
      "r": [
       "……是啊。老了。",
       "… shì a. Lǎo le.",
       "…Ừ. Già rồi."
      ],
      "why": "Nói thẳng 您老了 làm ông buồn. An ủi bằng 我也常常記錯 thì nhẹ hơn nhiều."
     }
    ],
    "pl": "Phố Nguyệt Hà"
   },
   "eW": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "謝謝你，孩子。明天……明天才是星期五，對吧？",
     "Xiè xie nǐ, hái zi. Míng tiān… míng tiān cái shì xīng qí wǔ, duì ba?",
     "Cảm ơn cháu. Mai… mai mới là thứ Sáu, phải không?"
    ],
    "end": [
     "Đơn hàng không có trên ứng dụng",
     "Bạn đưa ông về tận cửa và ghi số mình lên tờ lịch, ngay ô thứ Sáu. Ứng dụng báo bạn giao trễ một đơn. Bạn không thấy tiếc."
    ],
    "pl": "Phố Nguyệt Hà"
   },
   "eX": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "有一個號碼……五年沒打了。孩子，你幫爺爺……收著。",
     "Yǒu yí ge hào mǎ… wǔ nián méi dǎ le. Hái zi, nǐ bāng yé ye… shōu zhe.",
     "Có một số… năm năm rồi không gọi. Cháu… giữ hộ ông nhé."
    ],
    "end": [
     "Số điện thoại trên mẩu giấy",
     "Mẩu giấy ghi mã vùng 06, Đài Nam. Bên dưới là một cái tên: 小蓮. Bạn cũng viết số của mình đưa lại cho ông."
    ],
    "pl": "Phố Nguyệt Hà"
   }
  },
  "lvs": [],
  "voc": [
   [
    "外送",
    "wài sòng",
    "giao đồ ăn",
    ""
   ],
   [
    "登記",
    "dēng jì",
    "đăng ký, ghi tên",
    "C1"
   ],
   [
    "分開",
    "fēn kāi",
    "tách riêng",
    ""
   ],
   [
    "大廳",
    "dà tīng",
    "sảnh",
    "B2"
   ],
   [
    "巷子",
    "xiàng zi",
    "con hẻm",
    "B2"
   ],
   [
    "聯絡",
    "lián luò",
    "liên lạc",
    "B2"
   ],
   [
    "雨衣",
    "yǔ yī",
    "áo mưa",
    "B1"
   ],
   [
    "故意",
    "gù yì",
    "cố ý",
    "B2"
   ]
  ]
 },
 "giao2": {
  "start": "h1",
  "nodes": {
   "h1": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "阿德啊，阿姨煮了一大鍋湯，要送到咖啡館，你敢不敢接這一單？",
     "Ā Dé a, ā yí zhǔ le yí dà guō tāng, yào sòng dào kā fēi guǎn, nǐ gǎn bù gǎn jiē zhè yì dān?",
     "A Đức à, cô nấu một nồi súp to, cần chở tới quán cà phê, cháu dám nhận đơn này không?"
    ],
    "g": "Nhận chuyến giao lạ đời.",
    "o": [
     {
      "t": "ok",
      "l": [
       "沒問題，綁緊一點就好。",
       "Méi wèn tí, bǎng jǐn yì diǎn jiù hǎo.",
       "Không vấn đề ạ, buộc chặt chút là được."
      ],
      "rel": 1,
      "go": "h2",
      "r": [
       "好！阿姨這裡有繩子，三條夠不夠？",
       "Hǎo! Ā yí zhè lǐ yǒu shéng zi, sān tiáo gòu bú gòu?",
       "Được! Cô có dây đây, ba sợi đủ không?"
      ],
      "nat": [
       "可以啊，綁好就沒問題。",
       "Kě yǐ a, bǎng hǎo jiù méi wèn tí.",
       "可以啊: nhận lời nhẹ nhàng, thân mật."
      ]
     },
     {
      "t": "ok",
      "l": [
       "這麼大一鍋？要給幾個人喝啊？",
       "Zhè me dà yì guō? Yào gěi jǐ ge rén hē a?",
       "Nồi to thế ạ? Cho mấy người ăn vậy cô?"
      ],
      "rel": 1,
      "go": "h2",
      "r": [
       "整條街的人啊！今天晚上有活動啦！",
       "Zhěng tiáo jiē de rén a! Jīn tiān wǎn shàng yǒu huó dòng la!",
       "Cả phố chứ mấy! Tối nay có sự kiện mà!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我不敢，我怕湯。",
       "Wǒ bù gǎn, wǒ pà tāng.",
       "Cháu không dám, cháu sợ súp."
      ],
      "rel": 0,
      "r": [
       "哎唷，湯又不會咬你！",
       "Āi yō, tāng yòu bú huì yǎo nǐ!",
       "Ối dào, súp có cắn cháu đâu!"
      ],
      "why": "敢不敢 là lời thách vui. Nếu ngại vì khó chở thì nói 我怕會灑出來."
     }
    ],
    "nar": "Thứ Sáu. Bạn quay lại trả áo mưa, và thấy một chiếc nồi khổng lồ.",
    "pl": "Nhà trọ",
    "at": [
     5,
     1045
    ]
   },
   "h2": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "慢慢騎，湯灑了阿姨不怪你，你摔倒了，阿姨會罵人喔！",
     "Màn màn qí, tāng sǎ le ā yí bú guài nǐ, nǐ shuāi dǎo le, ā yí huì mà rén o!",
     "Chạy từ từ thôi, súp đổ cô không trách, cháu mà ngã là cô mắng đấy!"
    ],
    "g": "Đáp lại lời dặn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "知道了，我到了打電話給您。",
       "Zhī dào le, wǒ dào le dǎ diàn huà gěi nín.",
       "Cháu biết rồi, tới nơi cháu gọi cho cô."
      ],
      "rel": 2,
      "go": "h3",
      "r": [
       "這樣才乖！去吧去吧！",
       "Zhè yàng cái guāi! Qù ba qù ba!",
       "Thế mới ngoan! Đi đi đi đi!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "放心，我今天特別小心。",
       "Fàng xīn, wǒ jīn tiān tè bié xiǎo xīn.",
       "Cô yên tâm, hôm nay cháu cẩn thận đặc biệt."
      ],
      "rel": 1,
      "go": "h3",
      "r": [
       "好好好，喔對了，安全帽戴好！",
       "Hǎo hǎo hǎo, o duì le, ān quán mào dài hǎo!",
       "Được được, à phải rồi, đội mũ bảo hiểm cho kỹ!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我還沒摔倒，您為什麼要罵人？",
       "Wǒ hái méi shuāi dǎo, nín wèi shén me yào mà rén?",
       "Cháu đã ngã đâu, sao cô lại mắng?"
      ],
      "rel": 0,
      "r": [
       "哎唷，這是關心，關心啦！",
       "Āi yō, zhè shì guān xīn, guān xīn la!",
       "Ối dào, đấy là quan tâm, quan tâm đấy!"
      ],
      "why": "Dọa mắng ở đây là cách thương của người lớn: đừng để bị ngã nhé."
     }
    ],
    "pl": "Nhà trọ"
   },
   "h3": {
    "bg": "quan",
    "who": "guard",
    "mood": "calm",
    "l": [
     "少年仔，前面在修路，不能過喔！",
     "Shào nián zǎi, qián miàn zài xiū lù, bù néng guò o!",
     "Cậu trai trẻ, phía trước đang sửa đường, không qua được đâu!"
    ],
    "g": "Hỏi đường khác.",
    "o": [
     {
      "t": "ok",
      "l": [
       "請問有沒有別的路可以到月河街？",
       "Qǐng wèn yǒu méi yǒu bié de lù kě yǐ dào Yuè Hé jiē?",
       "Bác ơi, có đường khác tới phố Nguyệt Hà không ạ?"
      ],
      "rel": 1,
      "go": "h4",
      "r": [
       "有啊！前面右轉，看到廟再左轉，兩分鐘就到。",
       "Yǒu a! Qián miàn yòu zhuǎn, kàn dào miào zài zuǒ zhuǎn, liǎng fēn zhōng jiù dào.",
       "Có chứ! Phía trước rẽ phải, thấy ngôi đền thì rẽ trái, hai phút là tới."
      ],
      "nat": [
       "伯伯，那要怎麼繞？",
       "Bó bo, nà yào zěn me rào?",
       "繞 (rào) là đi vòng. 怎麼繞: \"đi vòng thế nào\"."
      ]
     },
     {
      "t": "ok",
      "l": [
       "伯伯，我載了熱湯，哪一條路比較平？",
       "Bó bo, wǒ zài le rè tāng, nǎ yì tiáo lù bǐ jiào píng?",
       "Bác ơi, cháu chở súp nóng, đường nào phẳng hơn ạ?"
      ],
      "rel": 2,
      "go": "h4",
      "r": [
       "聰明喔！前面右轉，看到廟再左轉，那條最平。",
       "Cōng míng o! Qián miàn yòu zhuǎn, kàn dào miào zài zuǒ zhuǎn, nà tiáo zuì píng.",
       "Khôn đấy! Phía trước rẽ phải, thấy ngôi đền thì rẽ trái, đường đó phẳng nhất."
      ]
     },
     {
      "t": "bad",
      "l": [
       "那我不送了，湯給您喝。",
       "Nà wǒ bú sòng le, tāng gěi nín hē.",
       "Vậy cháu không giao nữa, súp cho bác uống."
      ],
      "rel": 0,
      "r": [
       "哈哈，我也想喝，可是人家在等你啦！",
       "Hā hā, wǒ yě xiǎng hē, kě shì rén jiā zài děng nǐ la!",
       "Ha ha, bác cũng muốn uống, nhưng người ta đang đợi cháu kìa!"
      ],
      "why": "Đường chính bị chặn thì hỏi đường khác: 有沒有別的路？"
     }
    ],
    "nar": "Bác bảo vệ hôm qua hôm nay đứng chỉ đường giúp tổ dân phố.",
    "pl": "Phố Nguyệt Hà",
    "at": [
     5,
     1060
    ]
   },
   "h4": {
    "bg": "quan",
    "who": "guard",
    "mood": "calm",
    "l": [
     "記得住嗎？來，你說一次給伯伯聽。",
     "Jì de zhù ma? Lái, nǐ shuō yí cì gěi bó bo tīng.",
     "Nhớ nổi không? Nào, cháu nói lại một lần cho bác nghe."
    ],
    "g": "Nhắc lại đường đi.",
    "o": [
     {
      "t": "ok",
      "l": [
       "前面右轉，看到廟再左轉。",
       "Qián miàn yòu zhuǎn, kàn dào miào zài zuǒ zhuǎn.",
       "Phía trước rẽ phải, thấy ngôi đền thì rẽ trái."
      ],
      "rel": 2,
      "go": "h5",
      "r": [
       "對對對！記性比伯伯好！",
       "Duì duì duì! Jì xìng bǐ bó bo hǎo!",
       "Đúng đúng đúng! Trí nhớ tốt hơn bác!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "前面左轉，看到廟再右轉。",
       "Qián miàn zuǒ zhuǎn, kàn dào miào zài yòu zhuǎn.",
       "Phía trước rẽ trái, thấy ngôi đền thì rẽ phải."
      ],
      "rel": 0,
      "r": [
       "不對不對，你會騎到河裡去啦！",
       "Bú duì bú duì, nǐ huì qí dào hé lǐ qù la!",
       "Không không, thế là cháu chạy xuống sông đấy!"
      ],
      "why": "右 là phải, 左 là trái. Bác nói: 前面右轉 trước, rồi mới 左轉."
     },
     {
      "t": "bad",
      "l": [
       "前面右轉，看到廟就進去拜拜。",
       "Qián miàn yòu zhuǎn, kàn dào miào jiù jìn qù bài bài.",
       "Phía trước rẽ phải, thấy ngôi đền thì vào thắp hương."
      ],
      "rel": 0,
      "r": [
       "拜拜也不錯，可是湯會冷掉啦！",
       "Bài bài yě bú cuò, kě shì tāng huì lěng diào la!",
       "Thắp hương cũng hay, nhưng súp nguội mất!"
      ],
      "why": "看到廟再左轉: thấy đền rồi mới rẽ trái. 拜拜 là cúng, thắp hương."
     }
    ],
    "pl": "Phố Nguyệt Hà"
   },
   "h5": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "喂……年輕人嗎？今天是星期五……可是爺爺的腳，走不動了。",
     "Wéi… nián qīng rén ma? Jīn tiān shì xīng qí wǔ… kě shì yé ye de jiǎo, zǒu bú dòng le.",
     "A lô… cháu trẻ đấy à? Hôm nay là thứ Sáu… mà chân ông, đi không nổi nữa."
    ],
    "g": "Bạn làm gì?",
    "o": [
     {
      "t": "ok",
      "l": [
       "您在哪裡？我馬上過去接您。",
       "Nín zài nǎ lǐ? Wǒ mǎ shàng guò qù jiē nín.",
       "Ông đang ở đâu ạ? Cháu tới đón ông ngay."
      ],
      "rel": 2,
      "go": "h6",
      "r": [
       "在家門口……坐著呢。不急，不急。",
       "Zài jiā mén kǒu… zuò zhe ne. Bù jí, bù jí.",
       "Trước cửa nhà… đang ngồi đây. Không vội, không vội."
      ],
      "nat": [
       "您在哪？我現在過去。",
       "Nín zài nǎ? Wǒ xiàn zài guò qù.",
       "Lúc gấp, câu càng ngắn càng làm người ta yên tâm."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您先坐著別動，要不要叫醫生？",
       "Nín xiān zuò zhe bié dòng, yào bú yào jiào yī shēng?",
       "Ông cứ ngồi yên đã, có cần gọi bác sĩ không ạ?"
      ],
      "rel": 2,
      "go": "h6",
      "r": [
       "不用，不用……只是老毛病。爺爺想去咖啡館。",
       "Bú yòng, bú yòng… zhǐ shì lǎo máo bìng. Yé ye xiǎng qù kā fēi guǎn.",
       "Không cần, không cần… bệnh cũ thôi. Ông muốn tới quán cà phê."
      ]
     },
     {
      "t": "off",
      "l": [
       "走不動就不要去了。",
       "Zǒu bú dòng jiù bú yào qù le.",
       "Đi không nổi thì đừng đi nữa ạ."
      ],
      "rel": 0,
      "r": [
       "可是……今天是星期五啊。",
       "Kě shì… jīn tiān shì xīng qí wǔ a.",
       "Nhưng mà… hôm nay là thứ Sáu mà cháu."
      ],
      "why": "Với ông, thứ Sáu là ngày không thể bỏ. Hỏi xem mình giúp được gì trước đã."
     }
    ],
    "nar": "Giao súp xong, điện thoại bạn rung. Là số của ông cụ hôm qua.",
    "pl": "Điện thoại",
    "at": [
     5,
     1090
    ]
   },
   "h6": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "摩托車啊……爺爺上次坐，是三十年前的事了。",
     "Mó tuō chē a… yé ye shàng cì zuò, shì sān shí nián qián de shì le.",
     "Xe máy à… lần cuối ông ngồi là chuyện ba mươi năm trước rồi."
    ],
    "g": "Đưa ông lên xe.",
    "o": [
     {
      "t": "ok",
      "l": [
       "安全帽戴好，抱緊我，我騎很慢。",
       "Ān quán mào dài hǎo, bào jǐn wǒ, wǒ qí hěn màn.",
       "Ông đội mũ cẩn thận, ôm chặt cháu nhé, cháu chạy chậm lắm."
      ],
      "rel": 3,
      "go": "h7",
      "r": [
       "好……哎呀，風好涼啊。像年輕的時候。",
       "Hǎo… āi yā, fēng hǎo liáng a. Xiàng nián qīng de shí hòu.",
       "Ừ… ái chà, gió mát quá. Như hồi còn trẻ."
      ],
      "nat": [
       "帽子戴好，抓緊喔，我慢慢騎。",
       "Mào zi dài hǎo, zhuā jǐn o, wǒ màn màn qí.",
       "抓緊喔: \"bám chắc nhé\", câu ai chở người khác cũng nói."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您會怕嗎？怕的話，我們叫計程車。",
       "Nín huì pà ma? Pà de huà, wǒ mén jiào jì chéng chē.",
       "Ông có sợ không ạ? Nếu sợ thì mình gọi taxi."
      ],
      "rel": 2,
      "go": "h7",
      "r": [
       "不怕，不怕……爺爺只怕遲到。",
       "Bú pà, bú pà… yé ye zhǐ pà chí dào.",
       "Không sợ, không sợ… ông chỉ sợ tới muộn thôi."
      ]
     },
     {
      "t": "bad",
      "l": [
       "三十年前的車，還能騎嗎？",
       "Sān shí nián qián de chē, hái néng qí ma?",
       "Xe ba mươi năm trước còn chạy được ạ?"
      ],
      "rel": 0,
      "r": [
       "呵呵……不是車，是我啊。",
       "Hē hē… bú shì chē, shì wǒ a.",
       "Hà hà… không phải xe, là ông cơ."
      ],
      "why": "Ông nói lần cuối ông ngồi xe máy, không nói tuổi chiếc xe."
     }
    ],
    "pl": "Phố Nguyệt Hà",
    "at": [
     5,
     1105
    ]
   },
   "h7": {
    "bg": "quan",
    "who": "hai",
    "mood": "calm",
    "l": [
     "歡迎光臨！啊，何爺爺！我們正在擔心您呢，位子留好了！",
     "Huān yíng guāng lín! A, Hé yé ye! Wǒ mén zhèng zài dān xīn nín ne, wèi zi liú hǎo le!",
     "Chào mừng quý khách! A, ông Hà! Tụi cháu đang lo cho ông, chỗ giữ sẵn rồi ạ!"
    ],
    "g": "Bàn giao vị khách đặc biệt.",
    "o": [
     {
      "t": "ok",
      "l": [
       "爺爺腳不舒服，可以給他一杯溫水嗎？",
       "Yé ye jiǎo bù shū fú, kě yǐ gěi tā yì bēi wēn shuǐ ma?",
       "Chân ông đang đau, cho ông một cốc nước ấm được không?"
      ],
      "rel": 2,
      "go": "h8",
      "r": [
       "沒問題，馬上來！爺爺，慢慢走。",
       "Méi wèn tí, mǎ shàng lái! Yé ye, màn màn zǒu.",
       "Không vấn đề, có ngay! Ông ơi, đi từ từ ạ."
      ]
     },
     {
      "t": "ok",
      "l": [
       "最重要的一單，安全送到了。",
       "Zuì zhòng yào de yì dān, ān quán sòng dào le.",
       "Đơn quan trọng nhất, đã giao an toàn."
      ],
      "rel": 2,
      "go": "h8",
      "r": [
       "哈哈，收到！這一單，給您五顆星！",
       "Hā hā, shōu dào! Zhè yì dān, gěi nín wǔ kē xīng!",
       "Ha ha, đã nhận! Đơn này cho anh năm sao!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "運費一百二，誰付？",
       "Yùn fèi yì bǎi èr, shuí fù?",
       "Phí giao một trăm hai, ai trả?"
      ],
      "rel": 0,
      "r": [
       "呃……爺爺也要算運費喔？",
       "È… yé ye yě yào suàn yùn fèi o?",
       "Ờ… ông mà cũng tính phí giao ạ?"
      ],
      "why": "運費 là phí giao hàng. Ông cụ đâu phải món hàng."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     5,
     1130
    ]
   },
   "h8": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "年輕人啊，你也坐下來……喝碗湯，再走吧。",
     "Nián qīng rén a, nǐ yě zuò xià lái… hē wǎn tāng, zài zǒu ba.",
     "Cháu trẻ à, cháu cũng ngồi xuống đây… uống bát súp rồi hãy đi."
    ],
    "g": "Ở lại hay đi tiếp?",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，今天我下班了。",
       "Hǎo, jīn tiān wǒ xià bān le.",
       "Vâng, hôm nay cháu tan làm rồi."
      ],
      "rel": 2,
      "go": "eY",
      "nat": [
       "好啊，那我就不客氣了。",
       "Hǎo a, nà wǒ jiù bú kè qì le.",
       "那我就不客氣了: \"vậy cháu xin phép không khách sáo\", câu nhận lời mời ăn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝爺爺，我還有一單，送完就回來。",
       "Xiè xie yé ye, wǒ hái yǒu yì dān, sòng wán jiù huí lái.",
       "Cảm ơn ông, cháu còn một đơn, giao xong cháu quay lại."
      ],
      "rel": 2,
      "go": "eZ"
     },
     {
      "t": "off",
      "l": [
       "不用了，湯是我送的，我看膩了。",
       "Bú yòng le, tāng shì wǒ sòng de, wǒ kàn nì le.",
       "Thôi ạ, súp là cháu chở tới, cháu nhìn chán rồi."
      ],
      "rel": 0,
      "r": [
       "呵呵……看的，跟喝的，不一樣啊。",
       "Hē hē… kàn de, gēn hē de, bù yí yàng a.",
       "Hà hà… nhìn với uống, khác nhau chứ."
      ],
      "why": "膩 là chán ngấy, nghe phụ lòng người mời. Từ chối thì 謝謝，我還有事."
     }
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "eY": {
    "bg": "quan",
    "who": "qing",
    "mood": "calm",
    "l": [
     "哇，外送大哥終於坐下來了耶！來，最大碗的給你！",
     "Wā, wài sòng dà gē zhōng yú zuò xià lái le ye! Lái, zuì dà wǎn de gěi nǐ!",
     "Oa, anh giao hàng cuối cùng cũng ngồi xuống rồi! Đây, bát to nhất cho anh!"
    ],
    "end": [
     "Người giao hàng được phục vụ",
     "Lần đầu tiên hôm nay có người bưng đồ ăn tới cho bạn. Ngoài cửa sổ, hai bóng người đang đứng ngập ngừng dưới đèn lồng."
    ],
    "pl": "Quán Nguyệt Hà"
   },
   "eZ": {
    "bg": "quan",
    "who": "he",
    "mood": "calm",
    "l": [
     "好……那爺爺幫你，留一個位子。",
     "Hǎo… nà yé ye bāng nǐ, liú yí ge wèi zi.",
     "Ừ… vậy ông giữ cho cháu một chỗ."
    ],
    "end": [
     "Một chỗ để dành",
     "Bạn nổ máy. Qua kính chiếu hậu, bạn thấy một cô gái trẻ và một người phụ nữ tóc ngắn đang bước tới cửa quán."
    ],
    "pl": "Quán Nguyệt Hà"
   }
  },
  "lvs": [],
  "voc": [
   [
    "綁",
    "bǎng",
    "buộc",
    "C1"
   ],
   [
    "摔倒",
    "shuāi dǎo",
    "ngã",
    ""
   ],
   [
    "轉",
    "zhuǎn",
    "rẽ, quay",
    ""
   ],
   [
    "廟",
    "miào",
    "đền, miếu",
    "C1"
   ],
   [
    "安全帽",
    "ān quán mào",
    "mũ bảo hiểm",
    ""
   ],
   [
    "放心",
    "fàng xīn",
    "yên tâm",
    "B1"
   ],
   [
    "接",
    "jiē",
    "đón, nhận",
    "A2"
   ],
   [
    "擔心",
    "dān xīn",
    "lo lắng",
    "B1"
   ]
  ]
 },
 "song1": {
  "start": "k1",
  "nodes": {
   "k1": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "哎唷，都九點了，你怎麼還在睡？臉這麼紅，是不是發燒了啊？",
     "Āi yō, dōu jiǔ diǎn le, nǐ zěn me hái zài shuì? Liǎn zhè me hóng, shì bú shì fā shāo le a?",
     "Ối dào, chín giờ rồi, sao cháu còn ngủ? Mặt đỏ thế kia, có phải sốt rồi không?"
    ],
    "g": "Nói cho cô biết bạn thấy thế nào.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我頭很痛，喉嚨也不舒服。",
       "Wǒ tóu hěn tòng, hóu lóng yě bù shū fú.",
       "Cháu đau đầu lắm, họng cũng khó chịu."
      ],
      "rel": 2,
      "go": "k2",
      "r": [
       "哎唷，一定是感冒了啦！",
       "Āi yō, yí dìng shì gǎn mào le la!",
       "Ối dào, chắc chắn là cảm rồi!"
      ],
      "nat": [
       "頭好痛，喉嚨也怪怪的。",
       "Tóu hǎo tòng, hóu lóng yě guài guài de.",
       "怪怪的: thấy \"sao sao ấy\", cách tả cơ thể khó chịu rất hay dùng."
      ]
     },
     {
      "t": "ok",
      "l": [
       "好像有一點發燒，全身沒有力氣。",
       "Hǎo xiàng yǒu yì diǎn fā shāo, quán shēn méi yǒu lì qì.",
       "Hình như cháu hơi sốt, cả người không có sức."
      ],
      "rel": 1,
      "go": "k2",
      "r": [
       "發燒還不說！阿姨去拿體溫計！",
       "Fā shāo hái bù shuō! Ā yí qù ná tǐ wēn jì!",
       "Sốt mà không nói! Cô đi lấy nhiệt kế!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我的頭很大。",
       "Wǒ de tóu hěn dà.",
       "Đầu cháu to lắm."
      ],
      "rel": 0,
      "r": [
       "哎唷，頭大？是頭痛吧？",
       "Āi yō, tóu dà? Shì tóu tòng ba?",
       "Ối dào, đầu to? Là đau đầu chứ?"
      ],
      "why": "頭很大 là đầu to, hoặc bóng gió \"nhức đầu vì chuyện rắc rối\". Đau đầu là 頭痛."
     }
    ],
    "nar": "Sáng thứ Hai. Bạn tỉnh dậy và thấy trần nhà đang quay.",
    "pl": "Nhà trọ",
    "at": [
     1,
     540
    ],
    "lv": {
     "A2": {
      "l": [
       "九點了！你的臉很紅，不舒服嗎？",
       "Jiǔ diǎn le! Nǐ de liǎn hěn hóng, bù shū fú ma?",
       "Chín giờ rồi! Mặt cháu đỏ quá, khó chịu à?"
      ],
      "o": [
       {
        "l": [
         "我頭痛。",
         "Wǒ tóu tòng.",
         "Cháu đau đầu."
        ],
        "r": [
         "哎唷，你感冒了！",
         "Āi yō, nǐ gǎn mào le!",
         "Ối dào, cháu bị cảm rồi!"
        ]
       },
       {
        "l": [
         "我很不舒服，也很累。",
         "Wǒ hěn bù shū fú, yě hěn lèi.",
         "Cháu khó chịu lắm, cũng rất mệt."
        ],
        "r": [
         "哎唷，你發燒了！",
         "Āi yō, nǐ fā shāo le!",
         "Ối dào, cháu sốt rồi!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "哎唷，都日上三竿了還賴床？臉紅成這樣，該不會是發燒了吧？",
       "Āi yō, dōu rì shàng sān gān le hái lài chuáng? Liǎn hóng chéng zhè yàng, gāi bú huì shì fā shāo le ba?",
       "Ối dào, mặt trời lên tới ngọn sào rồi còn nằm ườn? Mặt đỏ thế này, chẳng lẽ sốt rồi?"
      ],
      "o": [
       {
        "l": [
         "昨晚就覺得頭重腳輕，今天連吞口水都會痛。",
         "Zuó wǎn jiù jué de tóu zhòng jiǎo qīng, jīn tiān lián tūn kǒu shuǐ dōu huì tòng.",
         "Tối qua cháu đã thấy đầu nặng chân nhẹ, hôm nay nuốt nước bọt cũng đau."
        ],
        "r": [
         "哎唷，這八成是重感冒，拖不得啦！",
         "Āi yō, zhè bā chéng shì zhòng gǎn mào, tuō bù dé la!",
         "Ối dào, chắc tám phần là cảm nặng, để lâu không được đâu!"
        ]
       },
       {
        "l": [
         "全身痠痛，一點力氣都使不上來。",
         "Quán shēn suān tòng, yì diǎn lì qì dōu shǐ bú shàng lái.",
         "Cả người đau ê ẩm, chẳng dùng được chút sức nào."
        ],
        "r": [
         "發燒還硬撐！阿姨去拿體溫計！",
         "Fā shāo hái yìng chēng! Ā yí qù ná tǐ wēn jì!",
         "Sốt mà còn cố! Cô đi lấy nhiệt kế!"
        ]
       },
       {
        "l": [
         "沒事啦，我只是有點頭大。",
         "Méi shì la, wǒ zhǐ shì yǒu diǎn tóu dà.",
         "Không sao đâu ạ, cháu chỉ hơi nhức đầu vì rắc rối thôi."
        ],
        "r": [
         "頭大？你在煩惱什麼？阿姨是問你的身體啦！",
         "Tóu dà? Nǐ zài fán nǎo shén me? Ā yí shì wèn nǐ de shēn tǐ la!",
         "Nhức đầu? Cháu lo chuyện gì? Cô hỏi sức khỏe của cháu cơ!"
        ],
        "why": "頭大 nghĩa là đau đầu vì chuyện rắc rối. Tả triệu chứng phải nói 頭痛, 頭暈 hoặc 頭重腳輕."
       }
      ]
     }
    }
   },
   "k2": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "三十八度半！要去看醫生啦。巷口那家診所很不錯，要不要阿姨陪你去？",
     "Sān shí bā dù bàn! Yào qù kàn yī shēng la. Xiàng kǒu nà jiā zhěn suǒ hěn bú cuò, yào bú yào ā yí péi nǐ qù?",
     "Ba mươi tám độ rưỡi! Phải đi khám thôi. Phòng khám đầu hẻm tốt lắm, có cần cô đi cùng không?"
    ],
    "g": "Nhận lời hoặc từ chối khéo.",
    "o": [
     {
      "t": "ok",
      "l": [
       "謝謝阿姨，我可以自己去，您不用擔心。",
       "Xiè xie ā yí, wǒ kě yǐ zì jǐ qù, nín bú yòng dān xīn.",
       "Cảm ơn cô, cháu tự đi được, cô đừng lo ạ."
      ],
      "rel": 1,
      "go": "k3",
      "r": [
       "那外套穿好，看完打電話給阿姨喔！",
       "Nà wài tào chuān hǎo, kàn wán dǎ diàn huà gěi ā yí o!",
       "Thế mặc áo khoác vào, khám xong gọi cho cô nhé!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "那就麻煩阿姨了，我怕聽不懂醫生說的話。",
       "Nà jiù má fan ā yí le, wǒ pà tīng bù dǒng yī shēng shuō de huà.",
       "Vậy phiền cô ạ, cháu sợ nghe không hiểu bác sĩ nói."
      ],
      "rel": 2,
      "go": "k3",
      "r": [
       "走走走！不懂就問，醫生人很好啦！",
       "Zǒu zǒu zǒu! Bù dǒng jiù wèn, yī shēng rén hěn hǎo la!",
       "Đi đi đi! Không hiểu thì hỏi, bác sĩ tốt lắm!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我不要看醫生，醫生不好看。",
       "Wǒ bú yào kàn yī shēng, yī shēng bù hǎo kàn.",
       "Cháu không muốn ngắm bác sĩ, bác sĩ không đẹp."
      ],
      "rel": 0,
      "r": [
       "哎唷，不是叫你看他帥不帥啦！",
       "Āi yō, bú shì jiào nǐ kàn tā shuài bú shuài la!",
       "Ối dào, có bảo cháu xem ông ấy đẹp trai không đâu!"
      ],
      "why": "看醫生 là đi khám bệnh, không phải ngắm bác sĩ."
     }
    ],
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "你要去看醫生。阿姨跟你去，好不好？",
       "Nǐ yào qù kàn yī shēng. Ā yí gēn nǐ qù, hǎo bù hǎo?",
       "Cháu phải đi khám. Cô đi với cháu nhé?"
      ],
      "o": [
       {
        "l": [
         "謝謝阿姨，我可以自己去。",
         "Xiè xie ā yí, wǒ kě yǐ zì jǐ qù.",
         "Cảm ơn cô, cháu tự đi được."
        ],
        "r": [
         "好，要穿外套喔！",
         "Hǎo, yào chuān wài tào o!",
         "Được, nhớ mặc áo khoác nhé!"
        ]
       },
       {
        "l": [
         "好，謝謝阿姨！",
         "Hǎo, xiè xie ā yí!",
         "Vâng, cảm ơn cô!"
        ],
        "r": [
         "走，我們一起去！",
         "Zǒu, wǒ mén yì qǐ qù!",
         "Đi, mình cùng đi!"
        ]
       },
       {
        "l": [
         "我不要看醫生，醫生不好看。",
         "Wǒ bú yào kàn yī shēng, yī shēng bù hǎo kàn.",
         "Cháu không muốn ngắm bác sĩ, bác sĩ không đẹp."
        ],
        "r": [
         "哎唷，醫生好不好看，沒關係啦！",
         "Āi yō, yī shēng hǎo bù hǎo kàn, méi guān xi la!",
         "Ối dào, bác sĩ đẹp hay không có sao đâu!"
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "三十八度半！再拖下去會變成肺炎啦。巷口那家診所口碑很好，要不要阿姨陪你跑一趟？",
       "Sān shí bā dù bàn! Zài tuō xià qù huì biàn chéng fèi yán la. Xiàng kǒu nà jiā zhěn suǒ kǒu bēi hěn hǎo, yào bú yào ā yí péi nǐ pǎo yí tàng?",
       "Ba mươi tám độ rưỡi! Để nữa là thành viêm phổi đấy. Phòng khám đầu hẻm có tiếng tốt, có cần cô đi cùng một chuyến không?"
      ],
      "o": [
       {
        "l": [
         "不好意思讓您跑一趟，我自己去就行了，有狀況再打給您。",
         "Bù hǎo yì si ràng nín pǎo yí tàng, wǒ zì jǐ qù jiù xíng le, yǒu zhuàng kuàng zài dǎ gěi nín.",
         "Cháu ngại để cô phải đi, cháu tự đi được ạ, có gì cháu gọi cô."
        ],
        "r": [
         "好啦，那看完一定要跟阿姨報平安喔！",
         "Hǎo la, nà kàn wán yí dìng yào gēn ā yí bào píng ān o!",
         "Thôi được, khám xong nhất định phải báo cho cô yên tâm nhé!"
        ]
       },
       {
        "l": [
         "那就麻煩您了，我擔心那些醫學名詞我聽不懂。",
         "Nà jiù má fan nín le, wǒ dān xīn nà xiē yī xué míng cí wǒ tīng bù dǒng.",
         "Vậy phiền cô ạ, cháu lo không hiểu mấy từ y học."
        ],
        "r": [
         "放心，阿姨幫你聽，不懂的一起問！",
         "Fàng xīn, ā yí bāng nǐ tīng, bù dǒng de yì qǐ wèn!",
         "Yên tâm, cô nghe giúp, chỗ nào không hiểu thì cùng hỏi!"
        ]
       },
       {
        "l": [
         "不必了，這不關您的事。",
         "Bú bì le, zhè bù guān nín de shì.",
         "Khỏi cần, đây không phải việc của cô."
        ],
        "r": [
         "哎唷……阿姨是關心你耶。",
         "Āi yō… ā yí shì guān xīn nǐ ye.",
         "Ối dào… cô lo cho cháu mà."
        ],
        "why": "Câu đúng ngữ pháp nhưng gạt phắt lòng tốt. Từ chối khéo: 不好意思讓您跑一趟，我自己去就行了."
       }
      ]
     }
    }
   },
   "k3": {
    "bg": "quan",
    "who": "hu",
    "mood": "calm",
    "l": [
     "您好，掛號嗎？第一次來？",
     "Nín hǎo, guà hào ma? Dì yī cì lái?",
     "Chào bạn, đăng ký khám à? Lần đầu tới phải không?"
    ],
    "g": "Đăng ký ở quầy.",
    "o": [
     {
      "t": "ok",
      "l": [
       "對，第一次來，我想看感冒。",
       "Duì, dì yī cì lái, wǒ xiǎng kàn gǎn mào.",
       "Vâng, lần đầu ạ, tôi muốn khám cảm."
      ],
      "rel": 1,
      "go": "k4",
      "r": [
       "好，這張初診單麻煩填一下。",
       "Hǎo, zhè zhāng chū zhěn dān má fan tián yí xià.",
       "Vâng, phiền bạn điền tờ khám lần đầu này."
      ],
      "nat": [
       "對，初診，看感冒。",
       "Duì, chū zhěn, kàn gǎn mào.",
       "初診: khám lần đầu. Nói vậy là quầy hiểu ngay."
      ]
     },
     {
      "t": "ok",
      "l": [
       "對，請問需要什麼證件？",
       "Duì, qǐng wèn xū yào shén me zhèng jiàn?",
       "Vâng, cho hỏi cần giấy tờ gì ạ?"
      ],
      "rel": 1,
      "go": "k4",
      "r": [
       "健保卡，或是居留證、護照都可以。",
       "Jiàn bǎo kǎ, huò shì jū liú zhèng, hù zhào dōu kě yǐ.",
       "Thẻ bảo hiểm y tế, hoặc thẻ cư trú, hộ chiếu đều được."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我沒有掛，我站著。",
       "Wǒ méi yǒu guà, wǒ zhàn zhe.",
       "Tôi có treo đâu, tôi đang đứng."
      ],
      "rel": 0,
      "r": [
       "呵呵，「掛號」就是登記看醫生的意思。",
       "Hē hē, “guà hào” jiù shì dēng jì kàn yī shēng de yì si.",
       "Hì hì, \"quải hiệu\" nghĩa là đăng ký khám bệnh ấy."
      ],
      "why": "掛 là treo, nhưng 掛號 là đăng ký khám hoặc gửi thư bảo đảm."
     }
    ],
    "pl": "Phòng khám",
    "at": [
     1,
     580
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，第一次來嗎？",
       "Nín hǎo, dì yī cì lái ma?",
       "Chào bạn, lần đầu tới à?"
      ],
      "o": [
       {
        "l": [
         "對，我第一次來。我感冒了。",
         "Duì, wǒ dì yī cì lái. Wǒ gǎn mào le.",
         "Vâng, tôi tới lần đầu. Tôi bị cảm."
        ],
        "r": [
         "好，請寫名字和電話。",
         "Hǎo, qǐng xiě míng zì hé diàn huà.",
         "Vâng, mời bạn viết tên và số điện thoại."
        ]
       },
       {
        "l": [
         "對。要給您什麼？",
         "Duì. Yào gěi nín shén me?",
         "Vâng. Cần đưa gì cho chị ạ?"
        ],
        "r": [
         "請給我您的居留證。",
         "Qǐng gěi wǒ nín de jū liú zhèng.",
         "Cho tôi xin thẻ cư trú của bạn."
        ]
       },
       {
        "l": [
         "不對，我是一個人來。",
         "Bú duì, wǒ shì yí ge rén lái.",
         "Không, tôi tới một mình."
        ],
        "r": [
         "呵呵，我是問：您以前來過嗎？",
         "Hē hē, wǒ shì wèn: nín yǐ qián lái guò ma?",
         "Hì hì, tôi hỏi là: trước đây bạn từng tới chưa?"
        ],
        "why": "第一次 là lần đầu tiên, không phải \"một người\". Đáp 對，第一次 hoặc 不是，我來過."
       }
      ]
     },
     "B2": {
      "l": [
       "您好，請問是初診還是複診？有事先預約嗎？",
       "Nín hǎo, qǐng wèn shì chū zhěn hái shì fù zhěn? Yǒu shì xiān yù yuē ma?",
       "Chào bạn, bạn khám lần đầu hay tái khám? Có hẹn trước không ạ?"
      ],
      "o": [
       {
        "l": [
         "初診，沒有預約，請問現在還掛得到號嗎？",
         "Chū zhěn, méi yǒu yù yuē, qǐng wèn xiàn zài hái guà de dào hào ma?",
         "Lần đầu, tôi không hẹn trước, giờ còn đăng ký được không ạ?"
        ],
        "r": [
         "可以的，不過前面還有七位，麻煩先填初診單。",
         "Kě yǐ de, bú guò qián miàn hái yǒu qī wèi, má fan xiān tián chū zhěn dān.",
         "Được ạ, nhưng phía trước còn bảy người, phiền bạn điền tờ khám lần đầu."
        ]
       },
       {
        "l": [
         "是初診，請問除了證件，還需要準備什麼？",
         "Shì chū zhěn, qǐng wèn chú le zhèng jiàn, hái xū yào zhǔn bèi shén me?",
         "Khám lần đầu, ngoài giấy tờ ra còn cần chuẩn bị gì ạ?"
        ],
        "r": [
         "有在服用的藥，也請一併告訴我們。",
         "Yǒu zài fú yòng de yào, yě qǐng yí bìng gào sù wǒ mén.",
         "Thuốc bạn đang dùng, cũng xin báo luôn cho chúng tôi."
        ]
       },
       {
        "l": [
         "我是複診，今天第一次來。",
         "Wǒ shì fù zhěn, jīn tiān dì yī cì lái.",
         "Tôi tái khám, hôm nay tới lần đầu."
        ],
        "r": [
         "不好意思，第一次來的話，就是初診喔。",
         "Bù hǎo yì si, dì yī cì lái de huà, jiù shì chū zhěn o.",
         "Xin lỗi, tới lần đầu thì là khám lần đầu ạ."
        ],
        "why": "初診 là khám lần đầu, 複診 là khám lại. Hai vế trong câu này trái nhau."
       }
      ]
     }
    }
   },
   "k4": {
    "bg": "quan",
    "who": "hu",
    "mood": "calm",
    "l": [
     "有帶健保卡嗎？",
     "Yǒu dài jiàn bǎo kǎ ma?",
     "Bạn có mang thẻ bảo hiểm không?"
    ],
    "g": "Bạn mới tới Đài Loan, chưa có bảo hiểm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我還沒有健保，可以自費嗎？",
       "Wǒ hái méi yǒu jiàn bǎo, kě yǐ zì fèi ma?",
       "Tôi chưa có bảo hiểm, tự trả tiền được không ạ?"
      ],
      "rel": 1,
      "go": "k5",
      "r": [
       "可以，自費大概六百塊，先給您這張號碼牌。",
       "Kě yǐ, zì fèi dà gài liù bǎi kuài, xiān gěi nín zhè zhāng hào mǎ pái.",
       "Được, tự trả khoảng sáu trăm tệ, bạn cầm số thứ tự này nhé."
      ],
      "set": "tuphi"
     },
     {
      "t": "ok",
      "l": [
       "沒有，我剛來台灣，請問大概要多少錢？",
       "Méi yǒu, wǒ gāng lái Tái Wān, qǐng wèn dà gài yào duō shǎo qián?",
       "Không ạ, tôi mới tới Đài Loan, cho hỏi khoảng bao nhiêu tiền?"
      ],
      "rel": 1,
      "go": "k5",
      "r": [
       "大概六百塊，含藥。您先坐，叫到號碼再進去。",
       "Dà gài liù bǎi kuài, hán yào. Nín xiān zuò, jiào dào hào mǎ zài jìn qù.",
       "Khoảng sáu trăm, gồm cả thuốc. Bạn ngồi đợi, gọi tới số thì vào."
      ]
     },
     {
      "t": "bad",
      "l": [
       "有，我有很多卡片。",
       "Yǒu, wǒ yǒu hěn duō kǎ piàn.",
       "Có, tôi có nhiều thiệp lắm."
      ],
      "rel": 0,
      "r": [
       "不是喔，是健康保險的那張卡。",
       "Bú shì o, shì jiàn kāng bǎo xiǎn de nà zhāng kǎ.",
       "Không phải, là tấm thẻ bảo hiểm sức khỏe cơ."
      ],
      "why": "健保卡 là thẻ bảo hiểm y tế. 卡片 nói chung là thẻ hoặc tấm thiệp."
     }
    ],
    "pl": "Phòng khám",
    "lv": {
     "A2": {
      "l": [
       "您有健保卡嗎？",
       "Nín yǒu jiàn bǎo kǎ ma?",
       "Bạn có thẻ bảo hiểm không?"
      ],
      "o": [
       {
        "l": [
         "沒有。我可以付錢嗎？",
         "Méi yǒu. Wǒ kě yǐ fù qián ma?",
         "Không có. Tôi trả tiền được không?"
        ],
        "r": [
         "可以，六百塊。請坐，等一下。",
         "Kě yǐ, liù bǎi kuài. Qǐng zuò, děng yí xià.",
         "Được, sáu trăm tệ. Mời ngồi đợi một chút."
        ]
       },
       {
        "l": [
         "我沒有。要多少錢？",
         "Wǒ méi yǒu. Yào duō shǎo qián?",
         "Tôi không có. Bao nhiêu tiền ạ?"
        ],
        "r": [
         "六百塊。請坐，等一下。",
         "Liù bǎi kuài. Qǐng zuò, děng yí xià.",
         "Sáu trăm tệ. Mời ngồi đợi một chút."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "請問健保有加保了嗎？沒有的話，今天就要以自費計算。",
       "Qǐng wèn jiàn bǎo yǒu jiā bǎo le ma? Méi yǒu de huà, jīn tiān jiù yào yǐ zì fèi jì suàn.",
       "Bạn đã tham gia bảo hiểm chưa? Nếu chưa thì hôm nay phải tính theo diện tự trả."
      ],
      "o": [
       {
        "l": [
         "我來台灣還不到六個月，還沒有資格加保，只能自費。",
         "Wǒ lái Tái Wān hái bú dào liù ge yuè, hái méi yǒu zī gé jiā bǎo, zhǐ néng zì fèi.",
         "Tôi tới Đài Loan chưa đầy sáu tháng, chưa đủ điều kiện tham gia, đành tự trả."
        ],
        "r": [
         "了解，那掛號費加診察費，大約六百塊。",
         "Liǎo jiě, nà guà hào fèi jiā zhěn chá fèi, dà yuē liù bǎi kuài.",
         "Vâng, vậy phí đăng ký cộng phí khám khoảng sáu trăm tệ."
        ]
       },
       {
        "l": [
         "還沒有。自費的話，收據可以拿去申請學校的保險嗎？",
         "Hái méi yǒu. Zì fèi de huà, shōu jù kě yǐ ná qù shēn qǐng xué xiào de bǎo xiǎn ma?",
         "Chưa ạ. Nếu tự trả thì hóa đơn có dùng để xin bảo hiểm của trường được không?"
        ],
        "r": [
         "可以喔，我另外開一張診斷證明給您。",
         "Kě yǐ o, wǒ lìng wài kāi yì zhāng zhěn duàn zhèng míng gěi nín.",
         "Được ạ, tôi làm thêm giấy chứng nhận chẩn đoán cho bạn."
        ]
       },
       {
        "l": [
         "自費就是免費，對不對？太好了！",
         "Zì fèi jiù shì miǎn fèi, duì bú duì? Tài hǎo le!",
         "Tự phí là miễn phí đúng không? Tốt quá!"
        ],
        "r": [
         "呃，剛好相反，自費是要自己付錢的喔。",
         "È, gāng hǎo xiāng fǎn, zì fèi shì yào zì jǐ fù qián de o.",
         "Ờ, ngược lại ạ, tự phí là phải tự trả tiền."
        ],
        "why": "自費 là tự trả tiền, 免費 mới là miễn phí. Khác một chữ mà nghĩa trái ngược."
       }
      ]
     }
    }
   },
   "k5": {
    "bg": "quan",
    "who": "yi",
    "mood": "calm",
    "l": [
     "請坐。哪裡不舒服？多久了？",
     "Qǐng zuò. Nǎ lǐ bù shū fú? Duō jiǔ le?",
     "Mời ngồi. Khó chịu ở đâu? Bao lâu rồi?"
    ],
    "g": "Trả lời cả hai câu hỏi.",
    "o": [
     {
      "t": "ok",
      "l": [
       "頭痛、喉嚨痛，從昨天晚上開始的。",
       "Tóu tòng, hóu lóng tòng, cóng zuó tiān wǎn shàng kāi shǐ de.",
       "Đau đầu, đau họng, bắt đầu từ tối qua ạ."
      ],
      "rel": 1,
      "go": "k6",
      "r": [
       "昨天晚上。好，嘴巴張開，啊——",
       "Zuó tiān wǎn shàng. Hǎo, zuǐ bā zhāng kāi, a —",
       "Tối qua. Được, há miệng ra, a…"
      ],
      "nat": [
       "昨晚開始頭痛，喉嚨也痛。",
       "Zuó wǎn kāi shǐ tóu tòng, hóu lóng yě tòng.",
       "昨晚 là cách nói gọn của 昨天晚上."
      ]
     },
     {
      "t": "ok",
      "l": [
       "發燒，還有一直咳嗽，大概兩天了。",
       "Fā shāo, hái yǒu yì zhí ké sòu, dà gài liǎng tiān le.",
       "Sốt, lại ho suốt, khoảng hai ngày rồi ạ."
      ],
      "rel": 1,
      "go": "k6",
      "r": [
       "兩天。有痰嗎？好，我聽一下。",
       "Liǎng tiān. Yǒu tán ma? Hǎo, wǒ tīng yí xià.",
       "Hai ngày. Có đờm không? Được, để tôi nghe phổi."
      ]
     },
     {
      "t": "off",
      "l": [
       "全部都不舒服。",
       "Quán bù dōu bù shū fú.",
       "Chỗ nào cũng khó chịu."
      ],
      "rel": 0,
      "r": [
       "全部？一個一個說，先說最不舒服的。",
       "Quán bù? Yí ge yí ge shuō, xiān shuō zuì bù shū fú de.",
       "Tất cả? Nói từng cái một, cái khó chịu nhất trước."
      ],
      "why": "Bác sĩ cần chỗ đau và thời gian: 喉嚨痛, 從昨天開始. Nói chung chung thì khó chẩn đoán."
     }
    ],
    "pl": "Phòng khám",
    "at": [
     1,
     605
    ],
    "lv": {
     "A2": {
      "l": [
       "請坐。你怎麼了？",
       "Qǐng zuò. Nǐ zěn me le?",
       "Mời ngồi. Bạn bị sao?"
      ],
      "o": [
       {
        "l": [
         "我昨天開始頭痛。",
         "Wǒ zuó tiān kāi shǐ tóu tòng.",
         "Tôi đau đầu từ hôm qua."
        ],
        "r": [
         "昨天開始。好，我看一下。",
         "Zuó tiān kāi shǐ. Hǎo, wǒ kàn yí xià.",
         "Từ hôm qua. Được, để tôi xem."
        ]
       },
       {
        "l": [
         "我發燒兩天了。",
         "Wǒ fā shāo liǎng tiān le.",
         "Tôi sốt hai ngày rồi."
        ],
        "r": [
         "兩天。好，我看一下。",
         "Liǎng tiān. Hǎo, wǒ kàn yí xià.",
         "Hai ngày. Được, để tôi xem."
        ]
       },
       {
        "l": [
         "我都不好。",
         "Wǒ dōu bù hǎo.",
         "Tôi cái gì cũng không tốt."
        ],
        "r": [
         "都不好？哪裡痛？",
         "Dōu bù hǎo? Nǎ lǐ tòng?",
         "Gì cũng không tốt? Đau ở đâu?"
        ],
        "why": "Nói với bác sĩ cần chỗ đau và thời gian: 我昨天開始頭痛."
       }
      ]
     },
     "B2": {
      "l": [
       "請坐。說說看你的症狀，什麼時候開始的？有沒有越來越嚴重？",
       "Qǐng zuò. Shuō shuō kàn nǐ de zhèng zhuàng, shén me shí hòu kāi shǐ de? Yǒu méi yǒu yuè lái yuè yán zhòng?",
       "Mời ngồi. Kể triệu chứng xem, bắt đầu từ khi nào? Có nặng dần lên không?"
      ],
      "o": [
       {
        "l": [
         "昨晚先是喉嚨痛，半夜開始發燒，今天早上頭痛得更厲害。",
         "Zuó wǎn xiān shì hóu lóng tòng, bàn yè kāi shǐ fā shāo, jīn tiān zǎo shàng tóu tòng de gèng lì hài.",
         "Tối qua thoạt đầu đau họng, nửa đêm bắt đầu sốt, sáng nay đau đầu dữ hơn."
        ],
        "r": [
         "先喉嚨痛，後發燒。說得很清楚。嘴巴張開。",
         "Xiān hóu lóng tòng, hòu fā shāo. Shuō de hěn qīng chu. Zuǐ bā zhāng kāi.",
         "Đau họng trước, sốt sau. Kể rất rõ. Há miệng ra."
        ]
       },
       {
        "l": [
         "咳了兩天，吃了成藥也不見好轉，晚上還咳到睡不著。",
         "Ké le liǎng tiān, chī le chéng yào yě bú jiàn hǎo zhuǎn, wǎn shàng hái ké dào shuì bú zháo.",
         "Tôi ho hai ngày, uống thuốc mua sẵn không thấy đỡ, đêm còn ho tới mất ngủ."
        ],
        "r": [
         "咳到睡不著。成藥先停掉，我聽一下。",
         "Ké dào shuì bú zháo. Chéng yào xiān tíng diào, wǒ tīng yí xià.",
         "Ho tới mất ngủ. Ngừng thuốc mua sẵn đã, để tôi nghe phổi."
        ]
       },
       {
        "l": [
         "我上網查過，應該是絕症，您直接開藥吧。",
         "Wǒ shàng wǎng chá guò, yīng gāi shì jué zhèng, nín zhí jiē kāi yào ba.",
         "Tôi tra mạng rồi, chắc là bệnh nan y, bác sĩ cứ kê thuốc đi."
        ],
        "r": [
         "診斷是我的工作。你先告訴我症狀。",
         "Zhěn duàn shì wǒ de gōng zuò. Nǐ xiān gào sù wǒ zhèng zhuàng.",
         "Chẩn đoán là việc của tôi. Bạn cho tôi biết triệu chứng trước."
        ],
        "why": "Bác sĩ hỏi 症狀 (triệu chứng). Hãy kể theo thứ tự thời gian: 先……，後來……，現在……."
       }
      ]
     }
    }
   },
   "k6": {
    "bg": "quan",
    "who": "yi",
    "mood": "calm",
    "l": [
     "是感冒，不嚴重。對什麼藥過敏嗎？",
     "Shì gǎn mào, bù yán zhòng. Duì shén me yào guò mǐn ma?",
     "Cảm thôi, không nặng. Có dị ứng thuốc gì không?"
    ],
    "g": "Trả lời về dị ứng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "沒有，我對藥不過敏。",
       "Méi yǒu, wǒ duì yào bú guò mǐn.",
       "Không ạ, tôi không dị ứng thuốc."
      ],
      "rel": 1,
      "go": "k7",
      "r": [
       "好。開三天的藥，多喝水，多休息。",
       "Hǎo. Kāi sān tiān de yào, duō hē shuǐ, duō xiū xī.",
       "Tốt. Tôi kê thuốc ba ngày, uống nhiều nước, nghỉ nhiều vào."
      ]
     },
     {
      "t": "ok",
      "l": [
       "不好意思，「過敏」是什麼意思？",
       "Bù hǎo yì si, “guò mǐn” shì shén me yì si?",
       "Xin lỗi, \"quá mẫn\" nghĩa là gì ạ?"
      ],
      "rel": 2,
      "go": "k7",
      "r": [
       "就是吃了會癢、會喘。沒有？好，那開三天的藥。",
       "Jiù shì chī le huì yǎng, huì chuǎn. Méi yǒu? Hǎo, nà kāi sān tiān de yào.",
       "Là ăn vào thì ngứa, khó thở. Không có? Được, vậy tôi kê thuốc ba ngày."
      ]
     },
     {
      "t": "bad",
      "l": [
       "有，我對藥很有興趣。",
       "Yǒu, wǒ duì yào hěn yǒu xìng qù.",
       "Có, tôi rất hứng thú với thuốc."
      ],
      "rel": 0,
      "r": [
       "興趣？我問的是過敏。這很重要，想清楚。",
       "Xìng qù? Wǒ wèn de shì guò mǐn. Zhè hěn zhòng yào, xiǎng qīng chu.",
       "Hứng thú? Tôi hỏi dị ứng. Quan trọng đấy, nghĩ cho kỹ."
      ],
      "why": "對……過敏 là dị ứng với. Không hiểu từ y tế thì phải hỏi lại, đừng đoán."
     }
    ],
    "pl": "Phòng khám",
    "lv": {
     "A2": {
      "l": [
       "你感冒了，沒關係。有沒有不能吃的藥？",
       "Nǐ gǎn mào le, méi guān xi. Yǒu méi yǒu bù néng chī de yào?",
       "Bạn bị cảm, không sao. Có thuốc nào không uống được không?"
      ],
      "o": [
       {
        "l": [
         "沒有，都可以吃。",
         "Méi yǒu, dōu kě yǐ chī.",
         "Không ạ, thuốc nào cũng uống được."
        ],
        "r": [
         "好。多喝水，多睡覺。",
         "Hǎo. Duō hē shuǐ, duō shuì jué.",
         "Tốt. Uống nhiều nước, ngủ nhiều vào."
        ]
       },
       {
        "l": [
         "對不起，請您再說一次。",
         "Duì bù qǐ, qǐng nín zài shuō yí cì.",
         "Xin lỗi, bác sĩ nói lại một lần được không ạ?"
        ],
        "r": [
         "有的人吃藥會不舒服。你會嗎？不會？好。",
         "Yǒu de rén chī yào huì bù shū fú. Nǐ huì ma? Bú huì? Hǎo.",
         "Có người uống thuốc bị khó chịu. Bạn có bị không? Không à? Được."
        ]
       },
       {
        "l": [
         "我不能吃藥，藥不好吃。",
         "Wǒ bù néng chī yào, yào bù hǎo chī.",
         "Tôi không uống thuốc được, thuốc không ngon."
        ],
        "r": [
         "藥都不好吃。我是問：吃了會不舒服嗎？",
         "Yào dōu bù hǎo chī. Wǒ shì wèn: chī le huì bù shū fú ma?",
         "Thuốc nào chẳng dở. Tôi hỏi là: uống vào có khó chịu không?"
        ],
        "why": "不能吃的藥 là thuốc uống vào sẽ có hại cho bạn, không phải thuốc dở."
       }
      ]
     },
     "B2": {
      "l": [
       "一般感冒，沒有併發症。有沒有藥物過敏史，或是正在服用其他藥物？",
       "Yì bān gǎn mào, méi yǒu bìng fā zhèng. Yǒu méi yǒu yào wù guò mǐn shǐ, huò shì zhèng zài fú yòng qí tā yào wù?",
       "Cảm thông thường, không có biến chứng. Có tiền sử dị ứng thuốc, hay đang dùng thuốc khác không?"
      ],
      "o": [
       {
        "l": [
         "沒有過敏史，目前也沒有服用其他藥物。",
         "Méi yǒu guò mǐn shǐ, mù qián yě méi yǒu fú yòng qí tā yào wù.",
         "Tôi không có tiền sử dị ứng, hiện cũng không dùng thuốc nào khác."
        ],
        "r": [
         "好。三天的藥，症狀沒有改善就回診。",
         "Hǎo. Sān tiān de yào, zhèng zhuàng méi yǒu gǎi shàn jiù huí zhěn.",
         "Tốt. Thuốc ba ngày, nếu triệu chứng không đỡ thì tái khám."
        ]
       },
       {
        "l": [
         "不好意思，「併發症」我不太懂，可以請您解釋一下嗎？",
         "Bù hǎo yì si, “bìng fā zhèng” wǒ bú tài dǒng, kě yǐ qǐng nín jiě shì yí xià ma?",
         "Xin lỗi, từ \"biến chứng\" tôi chưa hiểu lắm, bác sĩ giải thích giúp được không ạ?"
        ],
        "r": [
         "就是一個病引起另一個病。你沒有，放心。",
         "Jiù shì yí ge bìng yǐn qǐ lìng yí ge bìng. Nǐ méi yǒu, fàng xīn.",
         "Là bệnh này gây ra bệnh khác. Bạn không có, yên tâm."
        ]
       },
       {
        "l": [
         "我的病史很長，我從小就喜歡歷史。",
         "Wǒ de bìng shǐ hěn cháng, wǒ cóng xiǎo jiù xǐ huān lì shǐ.",
         "Bệnh sử của tôi dài lắm, từ nhỏ tôi đã thích lịch sử."
        ],
        "r": [
         "我問的是過敏史，不是歷史。",
         "Wǒ wèn de shì guò mǐn shǐ, bú shì lì shǐ.",
         "Tôi hỏi tiền sử dị ứng, không phải lịch sử."
        ],
        "why": "過敏史, 病史 là tiền sử dị ứng, tiền sử bệnh. Chữ 史 ở đây không phải môn lịch sử."
       }
      ]
     }
    }
   },
   "k7": {
    "bg": "quan",
    "who": "hu",
    "mood": "calm",
    "l": [
     "這是您的藥，三餐飯後吃，睡前再吃一包。這樣清楚嗎？",
     "Zhè shì nín de yào, sān cān fàn hòu chī, shuì qián zài chī yì bāo. Zhè yàng qīng chu ma?",
     "Đây là thuốc của bạn, uống sau ba bữa ăn, trước khi ngủ uống thêm một gói. Rõ chưa ạ?"
    ],
    "g": "Nhắc lại để chắc chắn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "一天四次，三餐飯後跟睡前，對嗎？",
       "Yì tiān sì cì, sān cān fàn hòu gēn shuì qián, duì ma?",
       "Một ngày bốn lần, sau ba bữa và trước khi ngủ, đúng không ạ?"
      ],
      "rel": 2,
      "go": "k8",
      "r": [
       "對，完全正確。",
       "Duì, wán quán zhèng què.",
       "Đúng, hoàn toàn chính xác."
      ],
      "nat": [
       "所以是三餐飯後加睡前，一天四包？",
       "Suǒ yǐ shì sān cān fàn hòu jiā shuì qián, yì tiān sì bāo?",
       "所以是……？ là cách nhắc lại để xác nhận rất tự nhiên."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請問吃了藥會想睡覺嗎？",
       "Qǐng wèn chī le yào huì xiǎng shuì jué ma?",
       "Cho hỏi uống thuốc có buồn ngủ không ạ?"
      ],
      "rel": 1,
      "go": "k8",
      "r": [
       "會喔，所以吃藥以後不要騎車。",
       "Huì o, suǒ yǐ chī yào yǐ hòu bú yào qí chē.",
       "Có đấy, nên uống thuốc xong đừng chạy xe."
      ]
     },
     {
      "t": "bad",
      "l": [
       "一天三包，吃飯以前吃，對嗎？",
       "Yì tiān sān bāo, chī fàn yǐ qián chī, duì ma?",
       "Một ngày ba gói, uống trước bữa ăn, đúng không ạ?"
      ],
      "rel": 0,
      "r": [
       "不對喔，是飯後，而且睡前還有一包。",
       "Bú duì o, shì fàn hòu, ér qiě shuì qián hái yǒu yì bāo.",
       "Không đúng, là sau bữa ăn, với lại trước khi ngủ còn một gói."
      ],
      "why": "飯後 là sau bữa ăn, 飯前 là trước bữa ăn. Tính cả 睡前 là bốn gói."
     }
    ],
    "pl": "Phòng khám",
    "at": [
     1,
     620
    ],
    "lv": {
     "A2": {
      "l": [
       "這是您的藥。吃飯以後吃，睡覺以前也要吃。",
       "Zhè shì nín de yào. Chī fàn yǐ hòu chī, shuì jué yǐ qián yě yào chī.",
       "Đây là thuốc của bạn. Uống sau khi ăn cơm, trước khi ngủ cũng phải uống."
      ],
      "o": [
       {
        "l": [
         "吃飯以後吃，睡覺以前也吃，對嗎？",
         "Chī fàn yǐ hòu chī, shuì jué yǐ qián yě chī, duì ma?",
         "Uống sau khi ăn, trước khi ngủ cũng uống, đúng không ạ?"
        ],
        "r": [
         "對，一天四次。",
         "Duì, yì tiān sì cì.",
         "Đúng, một ngày bốn lần."
        ]
       },
       {
        "l": [
         "一天要吃幾次？",
         "Yì tiān yào chī jǐ cì?",
         "Một ngày uống mấy lần ạ?"
        ],
        "r": [
         "四次。吃了藥，不要騎車喔。",
         "Sì cì. Chī le yào, bú yào qí chē o.",
         "Bốn lần. Uống thuốc rồi đừng chạy xe nhé."
        ]
       },
       {
        "l": [
         "吃飯以前吃，對嗎？",
         "Chī fàn yǐ qián chī, duì ma?",
         "Uống trước khi ăn, đúng không ạ?"
        ],
        "r": [
         "不對喔，是吃飯以後。",
         "Bú duì o, shì chī fàn yǐ hòu.",
         "Không đúng, là sau khi ăn."
        ],
        "why": "以後 là sau, 以前 là trước."
       }
      ]
     },
     "B2": {
      "l": [
       "這包是退燒藥，超過三十八度半才需要吃；其他的，三餐飯後加睡前服用。",
       "Zhè bāo shì tuì shāo yào, chāo guò sān shí bā dù bàn cái xū yào chī; qí tā de, sān cān fàn hòu jiā shuì qián fú yòng.",
       "Gói này là thuốc hạ sốt, trên ba mươi tám độ rưỡi mới cần uống; còn lại uống sau ba bữa và trước khi ngủ."
      ],
      "o": [
       {
        "l": [
         "所以退燒藥視情況吃，其他的要按時吃完，對嗎？",
         "Suǒ yǐ tuì shāo yào shì qíng kuàng chī, qí tā de yào àn shí chī wán, duì ma?",
         "Vậy thuốc hạ sốt uống tùy lúc, còn lại phải uống đúng giờ cho hết, đúng không ạ?"
        ],
        "r": [
         "沒錯，您說得比單子上寫的還清楚。",
         "Méi cuò, nín shuō de bǐ dān zi shàng xiě de hái qīng chu.",
         "Đúng rồi, bạn nói còn rõ hơn tờ hướng dẫn."
        ]
       },
       {
        "l": [
         "請問兩次退燒藥之間，至少要隔幾個小時？",
         "Qǐng wèn liǎng cì tuì shāo yào zhī jiān, zhì shǎo yào gé jǐ ge xiǎo shí?",
         "Cho hỏi giữa hai lần uống thuốc hạ sốt phải cách ít nhất mấy tiếng?"
        ],
        "r": [
         "至少四到六個小時，請不要自己加量喔。",
         "Zhì shǎo sì dào liù ge xiǎo shí, qǐng bú yào zì jǐ jiā liàng o.",
         "Ít nhất bốn tới sáu tiếng, xin đừng tự tăng liều nhé."
        ]
       },
       {
        "l": [
         "只要發燒，就把所有的藥一次吃完，對嗎？",
         "Zhǐ yào fā shāo, jiù bǎ suǒ yǒu de yào yí cì chī wán, duì ma?",
         "Hễ sốt là uống hết tất cả thuốc một lần, đúng không ạ?"
        ],
        "r": [
         "千萬不可以！請照單子上的時間吃。",
         "Qiān wàn bù kě yǐ! Qǐng zhào dān zi shàng de shí jiān chī.",
         "Tuyệt đối không được! Xin uống theo giờ ghi trên tờ."
        ],
        "why": "超過……才需要…… là \"chỉ khi vượt quá… mới cần…\", và chỉ nói về gói hạ sốt."
       }
      ]
     }
    }
   },
   "k8": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸，你今天怎麼沒來上課？還好嗎？",
     "Èi, nǐ jīn tiān zěn me méi lái shàng kè? Hái hǎo ma?",
     "Ê, sao hôm nay bạn không đi học? Ổn không đấy?"
    ],
    "g": "Báo cho bạn học.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我感冒了，可以幫我跟老師請假嗎？",
       "Wǒ gǎn mào le, kě yǐ bāng wǒ gēn lǎo shī qǐng jiǎ ma?",
       "Mình bị cảm, xin phép cô giúp mình được không?"
      ],
      "rel": 2,
      "go": "fA",
      "r": [
       "沒問題！筆記我也幫你抄，超完整的！",
       "Méi wèn tí! Bǐ jì wǒ yě bāng nǐ chāo, chāo wán zhěng de!",
       "Không vấn đề! Mình chép bài cho bạn luôn, siêu đầy đủ!"
      ],
      "nat": [
       "我感冒了，幫我請個假，拜託！",
       "Wǒ gǎn mào le, bāng wǒ qǐng ge jiǎ, bài tuō!",
       "請個假: thêm 個 cho nhẹ câu, thân mật."
      ]
     },
     {
      "t": "ok",
      "l": [
       "發燒了，不過看過醫生，好多了。",
       "Fā shāo le, bú guò kàn guò yī shēng, hǎo duō le.",
       "Mình bị sốt, nhưng khám rồi, đỡ nhiều rồi."
      ],
      "rel": 1,
      "go": "fB",
      "r": [
       "太好了！晚上帶粥去看你！",
       "Tài hǎo le! Wǎn shàng dài zhōu qù kàn nǐ!",
       "Tốt quá! Tối mình mang cháo qua thăm!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "老師生病了，所以我沒去。",
       "Lǎo shī shēng bìng le, suǒ yǐ wǒ méi qù.",
       "Cô giáo ốm nên mình không đi."
      ],
      "rel": 0,
      "r": [
       "蛤？老師今天在啊，還問你去哪裡了耶。",
       "Há? Lǎo shī jīn tiān zài a, hái wèn nǐ qù nǎ lǐ le ye.",
       "Hả? Hôm nay cô có mà, còn hỏi bạn đi đâu đấy."
      ],
      "why": "Câu này nói người ốm là cô giáo. Phải là 我生病了，所以沒去."
     }
    ],
    "pl": "Tin nhắn",
    "at": [
     1,
     735
    ],
    "lv": {
     "A2": {
      "l": [
       "你今天沒有來上課，怎麼了？",
       "Nǐ jīn tiān méi yǒu lái shàng kè, zěn me le?",
       "Hôm nay bạn không đi học, sao thế?"
      ],
      "o": [
       {
        "l": [
         "我感冒了，請你告訴老師。",
         "Wǒ gǎn mào le, qǐng nǐ gào sù lǎo shī.",
         "Mình bị cảm, nhờ bạn báo cô giáo."
        ],
        "r": [
         "好！你好好休息！",
         "Hǎo! Nǐ hǎo hǎo xiū xī!",
         "Được! Bạn nghỉ ngơi cho khỏe nhé!"
        ]
       },
       {
        "l": [
         "我生病了，可是看過醫生了。",
         "Wǒ shēng bìng le, kě shì kàn guò yī shēng le.",
         "Mình ốm, nhưng khám bác sĩ rồi."
        ],
        "r": [
         "晚上我去看你！",
         "Wǎn shàng wǒ qù kàn nǐ!",
         "Tối mình qua thăm bạn!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "欸，你怎麼人間蒸發了？老師點名點到你，全班安靜三秒耶！",
       "Èi, nǐ zěn me rén jiān zhēng fā le? Lǎo shī diǎn míng diǎn dào nǐ, quán bān ān jìng sān miǎo ye!",
       "Ê, sao bạn bốc hơi khỏi nhân gian vậy? Cô điểm danh tới bạn, cả lớp im phăng phắc ba giây luôn!"
      ],
      "o": [
       {
        "l": [
         "我發燒在家躺平，麻煩幫我跟老師說一聲，診斷證明我再補。",
         "Wǒ fā shāo zài jiā tǎng píng, má fan bāng wǒ gēn lǎo shī shuō yì shēng, zhěn duàn zhèng míng wǒ zài bǔ.",
         "Mình sốt nằm bẹp ở nhà, nhờ bạn nói với cô một tiếng, giấy khám mình nộp bù sau."
        ],
        "r": [
         "收到！筆記包在我身上，你安心躺！",
         "Shōu dào! Bǐ jì bāo zài wǒ shēn shàng, nǐ ān xīn tǎng!",
         "Đã rõ! Bài ghi cứ để mình lo, bạn yên tâm nằm!"
        ]
       },
       {
        "l": [
         "本來想硬撐去上課，結果被房東阿姨押去看醫生了。",
         "Běn lái xiǎng yìng chēng qù shàng kè, jié guǒ bèi fáng dōng ā yí yā qù kàn yī shēng le.",
         "Vốn định cố đi học, ai ngờ bị cô chủ nhà áp giải đi khám."
        ],
        "r": [
         "哈哈，房東阿姨最強！晚上帶粥去救你！",
         "Hā hā, fáng dōng ā yí zuì qiáng! Wǎn shàng dài zhōu qù jiù nǐ!",
         "Ha ha, cô chủ nhà đỉnh nhất! Tối mang cháo tới cứu bạn!"
        ]
       },
       {
        "l": [
         "我又不是故意的，你點什麼名？",
         "Wǒ yòu bú shì gù yì de, nǐ diǎn shén me míng?",
         "Mình có cố ý đâu, bạn điểm danh cái gì?"
        ],
        "r": [
         "蛤？點名的是老師，我是在關心你耶！",
         "Há? Diǎn míng de shì lǎo shī, wǒ shì zài guān xīn nǐ ye!",
         "Hả? Người điểm danh là cô giáo, mình đang lo cho bạn mà!"
        ],
        "why": "Người 點名 (điểm danh) là cô giáo. Bạn mình trêu để hỏi thăm, đáp gắt là hiểu lầm giọng đùa."
       }
      ]
     }
    }
   },
   "fA": {
    "bg": "quan",
    "who": "wang",
    "mood": "calm",
    "l": [
     "明安同學，請好好休息。功課不急，身體最重要。",
     "Míng Ān tóng xué, qǐng hǎo hǎo xiū xī. Gōng kè bù jí, shēn tǐ zuì zhòng yào.",
     "Em Minh An, em nghỉ ngơi cho tốt nhé. Bài tập không vội, sức khỏe quan trọng nhất."
    ],
    "end": [
     "Một ngày nghỉ có phép",
     "Bên dưới tin nhắn của cô là 23 cái nhãn dán của cả lớp. Bạn nhận ra mình không còn là \"học viên mới\" nữa."
    ],
    "pl": "Tin nhắn",
    "lv": {
     "A2": {
      "l": [
       "明安，好好休息。功課不急。",
       "Míng Ān, hǎo hǎo xiū xī. Gōng kè bù jí.",
       "Minh An, nghỉ ngơi cho tốt nhé. Bài tập không vội."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "明安同學，病好了再來，請不要勉強自己。落後的進度，老師會幫你補上。",
       "Míng Ān tóng xué, bìng hǎo le zài lái, qǐng bú yào miǎn qiáng zì jǐ. Luò hòu de jìn dù, lǎo shī huì bāng nǐ bǔ shàng.",
       "Em Minh An, khỏi hẳn rồi hãy đi học, đừng gắng quá. Bài bị chậm cô sẽ giúp em bù."
      ],
      "o": []
     }
    }
   },
   "fB": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸，粥來了！阿姨煮的比我買的還多，也太誇張了吧！",
     "Èi, zhōu lái le! Ā yí zhǔ de bǐ wǒ mǎi de hái duō, yě tài kuā zhāng le ba!",
     "Ê, cháo tới đây! Cô nấu còn nhiều hơn mình mua, quá trời luôn!"
    ],
    "end": [
     "Hai tô cháo",
     "Trên bàn có hai tô cháo, một của cô Lâm, một của Vũ Tường. Hai người tranh nhau xem bạn ăn tô nào trước."
    ],
    "pl": "Nhà trọ",
    "at": [
     1,
     1120
    ],
    "lv": {
     "A2": {
      "l": [
       "粥來了！我買一碗，阿姨也煮了一碗！",
       "Zhōu lái le! Wǒ mǎi yì wǎn, ā yí yě zhǔ le yì wǎn!",
       "Cháo tới đây! Mình mua một tô, cô cũng nấu một tô!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "欸，粥來了！結果阿姨早就煮了一大鍋，我根本是多此一舉嘛！",
       "Èi, zhōu lái le! Jié guǒ ā yí zǎo jiù zhǔ le yí dà guō, wǒ gēn běn shì duō cǐ yì jǔ ma!",
       "Ê, cháo tới đây! Ai dè cô đã nấu cả nồi to từ lâu, mình đúng là làm chuyện thừa!"
      ],
      "o": []
     }
    }
   }
  },
  "lvs": [
   "A2",
   "B1",
   "B2"
  ],
  "voc": [
   [
    "感冒",
    "gǎn mào",
    "cảm",
    "A1"
   ],
   [
    "發燒",
    "fā shāo",
    "sốt",
    "B1"
   ],
   [
    "喉嚨",
    "hóu lóng",
    "cổ họng",
    "B2"
   ],
   [
    "咳嗽",
    "ké sòu",
    "ho",
    "B1"
   ],
   [
    "掛號",
    "guà hào",
    "đăng ký khám",
    "B2"
   ],
   [
    "過敏",
    "guò mǐn",
    "dị ứng",
    "B2"
   ],
   [
    "藥",
    "yào",
    "thuốc",
    "A1"
   ],
   [
    "請假",
    "qǐng jiǎ",
    "xin nghỉ",
    "B2"
   ]
  ]
 },
 "song2": {
  "start": "l1",
  "nodes": {
   "l1": {
    "bg": "quan",
    "who": "guard2",
    "mood": "calm",
    "l": [
     "您好，請問要辦什麼？先抽號碼牌喔。",
     "Nín hǎo, qǐng wèn yào bàn shén me? Xiān chōu hào mǎ pái o.",
     "Chào bạn, bạn cần làm gì? Lấy số thứ tự trước nhé."
    ],
    "g": "Nói việc bạn cần làm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我想開戶，請問要抽哪一個？",
       "Wǒ xiǎng kāi hù, qǐng wèn yào chōu nǎ yí ge?",
       "Tôi muốn mở tài khoản, lấy số nào ạ?"
      ],
      "rel": 1,
      "go": "l2",
      "r": [
       "開戶按這個，在二樓，前面還有五個人。",
       "Kāi hù àn zhè ge, zài èr lóu, qián miàn hái yǒu wǔ ge rén.",
       "Mở tài khoản bấm nút này, ở tầng hai, phía trước còn năm người."
      ],
      "nat": [
       "您好，我要開戶。",
       "Nín hǎo, wǒ yào kāi hù.",
       "我要…… ở quầy dịch vụ là bình thường, không hề cộc."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我是留學生，第一次來開戶。",
       "Wǒ shì liú xué shēng, dì yī cì lái kāi hù.",
       "Tôi là du học sinh, lần đầu tới mở tài khoản."
      ],
      "rel": 2,
      "go": "l2",
      "r": [
       "來來來，我幫你按，二樓喔。",
       "Lái lái lái, wǒ bāng nǐ àn, èr lóu o.",
       "Lại đây, tôi bấm giúp, tầng hai nhé."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我要打開窗戶。",
       "Wǒ yào dǎ kāi chuāng hù.",
       "Tôi muốn mở cửa sổ."
      ],
      "rel": 0,
      "r": [
       "窗戶？冷氣開著呢，不能開喔。",
       "Chuāng hù? Lěng qì kāi zhe ne, bù néng kāi o.",
       "Cửa sổ? Đang bật máy lạnh, không mở được đâu."
      ],
      "why": "開戶 là mở tài khoản. 開窗戶 mới là mở cửa sổ."
     }
    ],
    "nar": "Thứ Tư. Bạn cần tài khoản để nhận học bổng.",
    "pl": "Ngân hàng",
    "at": [
     3,
     810
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，您要做什麼？",
       "Nín hǎo, nín yào zuò shén me?",
       "Chào bạn, bạn cần làm gì?"
      ],
      "o": [
       {
        "l": [
         "我想開戶。",
         "Wǒ xiǎng kāi hù.",
         "Tôi muốn mở tài khoản."
        ],
        "r": [
         "好，請到二樓。",
         "Hǎo, qǐng dào èr lóu.",
         "Vâng, mời lên tầng hai."
        ]
       },
       {
        "l": [
         "我是學生，我想開戶。",
         "Wǒ shì xué shēng, wǒ xiǎng kāi hù.",
         "Tôi là sinh viên, tôi muốn mở tài khoản."
        ],
        "r": [
         "來，我幫你。在二樓喔。",
         "Lái, wǒ bāng nǐ. Zài èr lóu o.",
         "Lại đây, tôi giúp. Ở tầng hai nhé."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "您好，請問今天要辦理什麼業務？櫃檯業務請先抽號碼牌喔。",
       "Nín hǎo, qǐng wèn jīn tiān yào bàn lǐ shén me yè wù? Guì tái yè wù qǐng xiān chōu hào mǎ pái o.",
       "Chào bạn, hôm nay bạn cần làm thủ tục gì? Việc ở quầy xin lấy số trước nhé."
      ],
      "o": [
       {
        "l": [
         "我想開立一個台幣帳戶，請問是在這一層辦理嗎？",
         "Wǒ xiǎng kāi lì yí ge tái bì zhàng hù, qǐng wèn shì zài zhè yì céng bàn lǐ ma?",
         "Tôi muốn mở một tài khoản Đài tệ, làm ở tầng này phải không ạ?"
        ],
        "r": [
         "開戶在二樓喔，前面還有五位，可能要等半小時。",
         "Kāi hù zài èr lóu o, qián miàn hái yǒu wǔ wèi, kě néng yào děng bàn xiǎo shí.",
         "Mở tài khoản ở tầng hai nhé, trước còn năm người, chắc phải chờ nửa tiếng."
        ]
       },
       {
        "l": [
         "我是外籍學生，第一次開戶，不太清楚流程。",
         "Wǒ shì wài jí xué shēng, dì yī cì kāi hù, bú tài qīng chu liú chéng.",
         "Tôi là sinh viên nước ngoài, lần đầu mở tài khoản, chưa rõ quy trình."
        ],
        "r": [
         "別擔心喔，我先幫您確認證件有沒有帶齊。",
         "Bié dān xīn o, wǒ xiān bāng nín què rèn zhèng jiàn yǒu méi yǒu dài qí.",
         "Đừng lo nhé, để tôi xem giúp giấy tờ mang đủ chưa."
        ]
       },
       {
        "l": [
         "我想辦理業務員，請問要抽幾號？",
         "Wǒ xiǎng bàn lǐ yè wù yuán, qǐng wèn yào chōu jǐ hào?",
         "Tôi muốn làm thủ tục nhân viên kinh doanh, lấy số mấy ạ?"
        ],
        "r": [
         "您是要應徵，還是要開戶喔？",
         "Nín shì yào yìng zhēng, hái shì yào kāi hù o?",
         "Bạn muốn xin việc hay mở tài khoản?"
        ],
        "why": "業務 là công việc, nghiệp vụ; 業務員 là nhân viên kinh doanh. Nói 我想辦理開戶."
       }
      ]
     }
    }
   },
   "l2": {
    "bg": "quan",
    "who": "hang",
    "mood": "calm",
    "l": [
     "您好，六十八號。請給我您的居留證和護照。",
     "Nín hǎo, liù shí bā hào. Qǐng gěi wǒ nín de jū liú zhèng hé hù zhào.",
     "Chào quý khách số sáu mươi tám. Xin cho tôi thẻ cư trú và hộ chiếu."
    ],
    "g": "Đưa giấy tờ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "在這裡。請問需要印章嗎？",
       "Zài zhè lǐ. Qǐng wèn xū yào yìn zhāng ma?",
       "Đây ạ. Có cần con dấu không ạ?"
      ],
      "rel": 2,
      "go": "l3",
      "r": [
       "有印章最好，沒有的話，簽名也可以。",
       "Yǒu yìn zhāng zuì hǎo, méi yǒu de huà, qiān míng yě kě yǐ.",
       "Có con dấu thì tốt nhất, không có thì ký tên cũng được."
      ]
     },
     {
      "t": "ok",
      "l": [
       "這是居留證，護照我也帶了。",
       "Zhè shì jū liú zhèng, hù zhào wǒ yě dài le.",
       "Đây là thẻ cư trú, hộ chiếu tôi cũng mang."
      ],
      "rel": 1,
      "go": "l3",
      "r": [
       "好的，我影印一下，馬上還給您。",
       "Hǎo de, wǒ yǐng yìn yí xià, mǎ shàng huán gěi nín.",
       "Vâng, tôi photo một chút rồi trả lại ngay."
      ]
     },
     {
      "t": "bad",
      "l": [
       "護照不能給您，我要回國。",
       "Hù zhào bù néng gěi nín, wǒ yào huí guó.",
       "Hộ chiếu không đưa cho chị được, tôi còn phải về nước."
      ],
      "rel": 0,
      "r": [
       "您放心，只是看一下，會馬上還給您。",
       "Nín fàng xīn, zhǐ shì kàn yí xià, huì mǎ shàng huán gěi nín.",
       "Quý khách yên tâm, chỉ xem một chút rồi trả ngay."
      ],
      "why": "請給我看 trong thủ tục là \"cho tôi xem\", họ sẽ trả lại ngay."
     }
    ],
    "pl": "Ngân hàng",
    "at": [
     3,
     835
    ],
    "lv": {
     "A2": {
      "l": [
       "您好。請給我居留證和護照。",
       "Nín hǎo. Qǐng gěi wǒ jū liú zhèng hé hù zhào.",
       "Chào quý khách. Cho tôi xin thẻ cư trú và hộ chiếu."
      ],
      "o": [
       {
        "l": [
         "在這裡。要寫名字嗎？",
         "Zài zhè lǐ. Yào xiě míng zì ma?",
         "Đây ạ. Có cần viết tên không?"
        ],
        "r": [
         "要，請在這裡寫名字。",
         "Yào, qǐng zài zhè lǐ xiě míng zì.",
         "Có, mời viết tên ở đây."
        ]
       },
       {
        "l": [
         "好，這是我的居留證和護照。",
         "Hǎo, zhè shì wǒ de jū liú zhèng hé hù zhào.",
         "Vâng, đây là thẻ cư trú và hộ chiếu của tôi."
        ],
        "r": [
         "謝謝，請等一下。",
         "Xiè xie, qǐng děng yí xià.",
         "Cảm ơn, xin chờ một chút."
        ]
       },
       {
        "l": [
         "對不起，我不要給你。",
         "Duì bù qǐ, wǒ bú yào gěi nǐ.",
         "Xin lỗi, tôi không muốn đưa cho chị."
        ],
        "r": [
         "我看一下，馬上還給您。",
         "Wǒ kàn yí xià, mǎ shàng huán gěi nín.",
         "Tôi xem một chút rồi trả ngay."
        ],
        "why": "請給我…… ở quầy là lời yêu cầu bình thường: họ xem giấy tờ rồi trả lại."
       }
      ]
     },
     "B2": {
      "l": [
       "您好，六十八號。除了居留證和護照，也麻煩您提供在學證明。",
       "Nín hǎo, liù shí bā hào. Chú le jū liú zhèng hé hù zhào, yě má fan nín tí gōng zài xué zhèng míng.",
       "Chào quý khách số sáu mươi tám. Ngoài thẻ cư trú và hộ chiếu, phiền quý khách cung cấp cả giấy xác nhận sinh viên."
      ],
      "o": [
       {
        "l": [
         "都帶了。另外，如果沒有印章，可以用簽名代替嗎？",
         "Dōu dài le. Lìng wài, rú guǒ méi yǒu yìn zhāng, kě yǐ yòng qiān míng dài tì ma?",
         "Tôi mang đủ rồi. Ngoài ra, nếu không có con dấu thì ký tên thay được không?"
        ],
        "r": [
         "可以的，不過以後臨櫃辦理，都要用同一種簽名。",
         "Kě yǐ de, bú guò yǐ hòu lín guì bàn lǐ, dōu yào yòng tóng yì zhǒng qiān míng.",
         "Được ạ, nhưng sau này làm ở quầy đều phải dùng cùng một chữ ký."
        ]
       },
       {
        "l": [
         "在學證明我只有電子檔，請問可以接受嗎？",
         "Zài xué zhèng míng wǒ zhǐ yǒu diàn zi dàng, qǐng wèn kě yǐ jiē shòu ma?",
         "Giấy xác nhận tôi chỉ có bản điện tử, có được chấp nhận không ạ?"
        ],
        "r": [
         "可以，麻煩寄到這個信箱，我幫您列印。",
         "Kě yǐ, má fan jì dào zhè ge xìn xiāng, wǒ bāng nín liè yìn.",
         "Được, phiền quý khách gửi vào địa chỉ thư này, tôi in giúp."
        ]
       },
       {
        "l": [
         "我可以證明，我在學中文。",
         "Wǒ kě yǐ zhèng míng, wǒ zài xué zhōng wén.",
         "Tôi chứng minh được là tôi đang học tiếng Trung."
        ],
        "r": [
         "呵呵，我說的是學校開的「在學證明」文件。",
         "Hē hē, wǒ shuō de shì xué xiào kāi de “zài xué zhèng míng” wén jiàn.",
         "Hì hì, ý tôi là giấy \"xác nhận đang học\" do trường cấp."
        ],
        "why": "在學證明 là tên một loại giấy tờ do trường cấp, không phải lời nói để chứng minh."
       }
      ]
     }
    }
   },
   "l3": {
    "bg": "quan",
    "who": "hang",
    "mood": "calm",
    "l": [
     "請問您開戶的目的是什麼？",
     "Qǐng wèn nín kāi hù de mù dì shì shén me?",
     "Xin hỏi quý khách mở tài khoản để làm gì?"
    ],
    "g": "Nêu mục đích.",
    "o": [
     {
      "t": "ok",
      "l": [
       "學校要把獎學金匯給我。",
       "Xué xiào yào bǎ jiǎng xué jīn huì gěi wǒ.",
       "Trường sẽ chuyển học bổng cho tôi."
      ],
      "rel": 1,
      "go": "l4",
      "r": [
       "好的，那我幫您勾「學費與生活費」。",
       "Hǎo de, nà wǒ bāng nín gōu “xué fèi yǔ shēng huó fèi”.",
       "Vâng, vậy tôi đánh dấu mục \"học phí và sinh hoạt phí\"."
      ],
      "nat": [
       "主要是領獎學金跟付房租。",
       "Zhǔ yào shì lǐng jiǎng xué jīn gēn fù fáng zū.",
       "主要是……跟……: \"chủ yếu là… và…\", gọn và rõ."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我想存錢，也要付房租。",
       "Wǒ xiǎng cún qián, yě yào fù fáng zū.",
       "Tôi muốn gửi tiền, và trả tiền thuê nhà."
      ],
      "rel": 1,
      "go": "l4",
      "r": [
       "了解。這裡請填地址，還有電話號碼。",
       "Liǎo jiě. Zhè lǐ qǐng tián dì zhǐ, hái yǒu diàn huà hào mǎ.",
       "Tôi hiểu. Chỗ này xin điền địa chỉ và số điện thoại."
      ]
     },
     {
      "t": "bad",
      "l": [
       "因為我很有錢。",
       "Yīn wèi wǒ hěn yǒu qián.",
       "Vì tôi giàu lắm."
      ],
      "rel": 0,
      "r": [
       "呃……請問，是哪一方面的用途呢？",
       "È… qǐng wèn, shì nǎ yì fāng miàn de yòng tú ne?",
       "Ờ… xin hỏi, dùng vào việc gì ạ?"
      ],
      "why": "目的 là mục đích. Hãy nói bạn sẽ dùng tài khoản để làm gì."
     }
    ],
    "pl": "Ngân hàng",
    "lv": {
     "A2": {
      "l": [
       "請問您為什麼要開戶？",
       "Qǐng wèn nín wèi shén me yào kāi hù?",
       "Xin hỏi vì sao quý khách muốn mở tài khoản?"
      ],
      "o": [
       {
        "l": [
         "學校會給我錢。",
         "Xué xiào huì gěi wǒ qián.",
         "Trường sẽ gửi tiền cho tôi."
        ],
        "r": [
         "好的，是獎學金。",
         "Hǎo de, shì jiǎng xué jīn.",
         "Vâng, là học bổng."
        ]
       },
       {
        "l": [
         "我要付房租。",
         "Wǒ yào fù fáng zū.",
         "Tôi cần trả tiền nhà."
        ],
        "r": [
         "好的。請寫您的地址。",
         "Hǎo de. Qǐng xiě nín de dì zhǐ.",
         "Vâng. Mời quý khách viết địa chỉ."
        ]
       },
       {
        "l": [
         "因為今天銀行有開。",
         "Yīn wèi jīn tiān yín háng yǒu kāi.",
         "Vì hôm nay ngân hàng mở cửa."
        ],
        "r": [
         "呃……我是問，您要用這個帳戶做什麼？",
         "È… wǒ shì wèn, nín yào yòng zhè ge zhàng hù zuò shén me?",
         "Ờ… tôi hỏi là quý khách dùng tài khoản này làm gì?"
        ],
        "why": "Câu hỏi là dùng tài khoản để làm gì. Đáp 我要付房租 hoặc 學校會給我錢."
       }
      ]
     },
     "B2": {
      "l": [
       "依照規定，我需要了解您開戶的用途，以及資金的主要來源。",
       "Yī zhào guī dìng, wǒ xū yào liǎo jiě nín kāi hù de yòng tú, yǐ jí zī jīn de zhǔ yào lái yuán.",
       "Theo quy định, tôi cần biết mục đích mở tài khoản và nguồn tiền chính của quý khách."
      ],
      "o": [
       {
        "l": [
         "主要用來領取獎學金，每個月由學校直接匯入。",
         "Zhǔ yào yòng lái lǐng qǔ jiǎng xué jīn, měi ge yuè yóu xué xiào zhí jiē huì rù.",
         "Chủ yếu để nhận học bổng, mỗi tháng trường chuyển thẳng vào."
        ],
        "r": [
         "了解，那資金來源我幫您填「獎學金」。",
         "Liǎo jiě, nà zī jīn lái yuán wǒ bāng nín tián “jiǎng xué jīn”.",
         "Tôi hiểu, vậy nguồn tiền tôi ghi giúp là \"học bổng\"."
        ]
       },
       {
        "l": [
         "用來繳房租和日常開銷，資金來自家人的匯款。",
         "Yòng lái jiǎo fáng zū hé rì cháng kāi xiāo, zī jīn lái zì jiā rén de huì kuǎn.",
         "Để đóng tiền nhà và chi tiêu hằng ngày, tiền do gia đình chuyển."
        ],
        "r": [
         "了解。提醒您，國外匯款會另外收手續費。",
         "Liǎo jiě. Tí xǐng nín, guó wài huì kuǎn huì lìng wài shōu shǒu xù fèi.",
         "Tôi hiểu. Xin nhắc, chuyển tiền từ nước ngoài có thu thêm phí."
        ]
       },
       {
        "l": [
         "這是我的隱私，您沒有權利過問。",
         "Zhè shì wǒ de yǐn sī, nín méi yǒu quán lì guò wèn.",
         "Đây là riêng tư của tôi, chị không có quyền hỏi."
        ],
        "r": [
         "不好意思，這是法規要求，每位客戶都要填寫。",
         "Bù hǎo yì si, zhè shì fǎ guī yāo qiú, měi wèi kè hù dōu yào tián xiě.",
         "Xin lỗi, đây là yêu cầu của pháp luật, khách nào cũng phải điền."
        ],
        "why": "Ngân hàng hỏi 用途 và 資金來源 vì luật chống rửa tiền, không phải tò mò. Trả lời ngắn gọn là đủ."
       }
      ]
     }
    }
   },
   "l4": {
    "bg": "quan",
    "who": "hang",
    "mood": "calm",
    "l": [
     "請問要不要辦提款卡？也可以開通網路銀行。",
     "Qǐng wèn yào bú yào bàn tí kuǎn kǎ? Yě kě yǐ kāi tōng wǎng lù yín háng.",
     "Quý khách có làm thẻ rút tiền không? Cũng có thể mở ngân hàng trực tuyến."
    ],
    "g": "Chọn dịch vụ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "都要，謝謝。提款要手續費嗎？",
       "Dōu yào, xiè xie. Tí kuǎn yào shǒu xù fèi ma?",
       "Lấy cả hai, cảm ơn. Rút tiền có mất phí không ạ?"
      ],
      "rel": 2,
      "go": "l5",
      "r": [
       "本行不用，在別家銀行提款，一次五塊。",
       "Běn háng bú yòng, zài bié jiā yín háng tí kuǎn, yí cì wǔ kuài.",
       "Rút ở ngân hàng chúng tôi thì không, rút ở ngân hàng khác mỗi lần năm tệ."
      ]
     },
     {
      "t": "ok",
      "l": [
       "先辦提款卡就好，網路銀行以後再說。",
       "Xiān bàn tí kuǎn kǎ jiù hǎo, wǎng lù yín háng yǐ hòu zài shuō.",
       "Làm thẻ rút tiền trước thôi, ngân hàng trực tuyến để sau."
      ],
      "rel": 1,
      "go": "l5",
      "r": [
       "好的，那密碼請您自己設定，六位數。",
       "Hǎo de, nà mì mǎ qǐng nín zì jǐ shè dìng, liù wèi shù.",
       "Vâng, mật khẩu mời quý khách tự đặt, sáu chữ số."
      ]
     },
     {
      "t": "bad",
      "l": [
       "不要，我會自己提，不重。",
       "Bú yào, wǒ huì zì jǐ tí, bú zhòng.",
       "Không cần, tôi tự xách được, không nặng."
      ],
      "rel": 0,
      "r": [
       "呵呵，提款是領錢，不是提東西。",
       "Hē hē, tí kuǎn shì lǐng qián, bú shì tí dōng xi.",
       "Hì hì, \"đề khoản\" là rút tiền, không phải xách đồ."
      ],
      "why": "提 là xách, nhưng 提款 là rút tiền."
     }
    ],
    "pl": "Ngân hàng",
    "lv": {
     "A2": {
      "l": [
       "您要提款卡嗎？可以用卡拿錢。",
       "Nín yào tí kuǎn kǎ ma? Kě yǐ yòng kǎ ná qián.",
       "Quý khách có cần thẻ rút tiền không? Có thể dùng thẻ để lấy tiền."
      ],
      "o": [
       {
        "l": [
         "要，謝謝。用卡要付錢嗎？",
         "Yào, xiè xie. Yòng kǎ yào fù qián ma?",
         "Có, cảm ơn. Dùng thẻ có mất tiền không?"
        ],
        "r": [
         "在我們銀行不用。",
         "Zài wǒ mén yín háng bú yòng.",
         "Ở ngân hàng chúng tôi thì không."
        ]
       },
       {
        "l": [
         "好，我要一張卡。",
         "Hǎo, wǒ yào yì zhāng kǎ.",
         "Vâng, tôi lấy một thẻ."
        ],
        "r": [
         "好的，請您想六個數字。",
         "Hǎo de, qǐng nín xiǎng liù ge shù zì.",
         "Vâng, mời quý khách nghĩ sáu chữ số."
        ]
       },
       {
        "l": [
         "我要一張生日卡。",
         "Wǒ yào yì zhāng shēng rì kǎ.",
         "Tôi muốn một tấm thiệp sinh nhật."
        ],
        "r": [
         "呵呵，我們這裡沒有生日卡。",
         "Hē hē, wǒ mén zhè lǐ méi yǒu shēng rì kǎ.",
         "Hì hì, chỗ chúng tôi không có thiệp sinh nhật."
        ],
        "why": "卡 có thể là thẻ hoặc thiệp. 提款卡 là thẻ rút tiền, 生日卡 là thiệp sinh nhật."
       }
      ]
     },
     "B2": {
      "l": [
       "請問提款卡要不要一併開通轉帳功能？預設是關閉的。",
       "Qǐng wèn tí kuǎn kǎ yào bú yào yí bìng kāi tōng zhuǎn zhàng gōng néng? Yù shè shì guān bì de.",
       "Quý khách có muốn mở luôn chức năng chuyển khoản của thẻ không? Mặc định là tắt."
      ],
      "o": [
       {
        "l": [
         "麻煩幫我開通。請問每天轉帳有上限嗎？",
         "Má fan bāng wǒ kāi tōng. Qǐng wèn měi tiān zhuǎn zhàng yǒu shàng xiàn ma?",
         "Phiền chị mở giúp. Mỗi ngày chuyển khoản có hạn mức không ạ?"
        ],
        "r": [
         "有的，每天最高三萬，也可以自己調低，比較安全。",
         "Yǒu de, měi tiān zuì gāo sān wàn, yě kě yǐ zì jǐ tiáo dī, bǐ jiào ān quán.",
         "Có ạ, mỗi ngày tối đa ba vạn, cũng có thể tự hạ xuống cho an toàn."
        ]
       },
       {
        "l": [
         "暫時不用，等有需要的時候，我再過來申請。",
         "Zàn shí bú yòng, děng yǒu xū yào de shí hòu, wǒ zài guò lái shēn qǐng.",
         "Tạm thời chưa cần, khi nào cần tôi tới đăng ký sau."
        ],
        "r": [
         "好的，屆時請攜帶證件和提款卡，臨櫃辦理。",
         "Hǎo de, jiè shí qǐng xié dài zhèng jiàn hé tí kuǎn kǎ, lín guì bàn lǐ.",
         "Vâng, khi đó xin mang giấy tờ và thẻ tới quầy làm."
        ]
       },
       {
        "l": [
         "好，那就請您幫我轉學。",
         "Hǎo, nà jiù qǐng nín bāng wǒ zhuǎn xué.",
         "Vâng, vậy nhờ chị giúp tôi chuyển trường."
        ],
        "r": [
         "不好意思，我們只能幫您轉帳喔。",
         "Bù hǎo yì si, wǒ mén zhǐ néng bāng nín zhuǎn zhàng o.",
         "Xin lỗi, chúng tôi chỉ giúp chuyển khoản được thôi ạ."
        ],
        "why": "轉帳 là chuyển khoản, 轉學 là chuyển trường. Cùng chữ 轉 nhưng khác hẳn việc."
       }
      ]
     }
    }
   },
   "l5": {
    "bg": "quan",
    "who": "hang",
    "mood": "calm",
    "l": [
     "提醒您，密碼不要告訴別人，帳戶也不能借給別人喔。",
     "Tí xǐng nín, mì mǎ bú yào gào sù bié rén, zhàng hù yě bù néng jiè gěi bié rén o.",
     "Xin nhắc quý khách, đừng cho ai biết mật khẩu, cũng không được cho người khác mượn tài khoản."
    ],
    "g": "Hỏi lại cho rõ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "為什麼不能借給別人？",
       "Wèi shén me bù néng jiè gěi bié rén?",
       "Sao lại không cho mượn được ạ?"
      ],
      "rel": 2,
      "go": "l6",
      "r": [
       "因為可能被拿去詐騙，您也會有法律責任。",
       "Yīn wèi kě néng bèi ná qù zhà piàn, nín yě huì yǒu fǎ lǜ zé rèn.",
       "Vì có thể bị dùng để lừa đảo, quý khách cũng phải chịu trách nhiệm pháp lý."
      ],
      "set": "lua"
     },
     {
      "t": "ok",
      "l": [
       "我知道了，我會小心。",
       "Wǒ zhī dào le, wǒ huì xiǎo xīn.",
       "Tôi hiểu rồi, tôi sẽ cẩn thận."
      ],
      "rel": 1,
      "go": "l6",
      "r": [
       "有問題可以打一六五，是反詐騙專線。",
       "Yǒu wèn tí kě yǐ dǎ yī liù wǔ, shì fǎn zhà piàn zhuān xiàn.",
       "Có vấn đề thì gọi 165, đường dây chống lừa đảo."
      ]
     },
     {
      "t": "bad",
      "l": [
       "好，我的密碼是一二三四五六。",
       "Hǎo, wǒ de mì mǎ shì yī èr sān sì wǔ liù.",
       "Vâng, mật khẩu của tôi là 123456."
      ],
      "rel": 0,
      "r": [
       "請不要說出來！而且，這個太簡單了！",
       "Qǐng bú yào shuō chū lái! Ér qiě, zhè ge tài jiǎn dān le!",
       "Xin đừng nói ra! Mà mật khẩu này dễ quá!"
      ],
      "why": "Không đọc mật khẩu cho bất kỳ ai, kể cả nhân viên ngân hàng."
     }
    ],
    "pl": "Ngân hàng",
    "lv": {
     "A2": {
      "l": [
       "請不要告訴別人您的密碼。",
       "Qǐng bú yào gào sù bié rén nín de mì mǎ.",
       "Xin đừng nói cho người khác biết mật khẩu của quý khách."
      ],
      "o": [
       {
        "l": [
         "朋友也不可以嗎？",
         "Péng you yě bù kě yǐ ma?",
         "Bạn bè cũng không được ạ?"
        ],
        "r": [
         "不可以。有人會騙您的錢。",
         "Bù kě yǐ. Yǒu rén huì piàn nín de qián.",
         "Không được. Có người sẽ lừa tiền của quý khách."
        ]
       },
       {
        "l": [
         "好，我知道了。",
         "Hǎo, wǒ zhī dào le.",
         "Vâng, tôi biết rồi."
        ],
        "r": [
         "有問題，請打一六五。",
         "Yǒu wèn tí, qǐng dǎ yī liù wǔ.",
         "Có vấn đề thì xin gọi 165."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "最後提醒您，近來詐騙集團常收購學生帳戶，千萬不要出借或販賣，以免觸法。",
       "Zuì hòu tí xǐng nín, jìn lái zhà piàn jí tuán cháng shōu gòu xué shēng zhàng hù, qiān wàn bú yào chū jiè huò fàn mài, yǐ miǎn chù fǎ.",
       "Cuối cùng xin nhắc, gần đây các nhóm lừa đảo hay thu mua tài khoản của sinh viên, tuyệt đối đừng cho mượn hay bán, kẻo phạm pháp."
      ],
      "o": [
       {
        "l": [
         "如果只是借同學收一次款，也算違法嗎？",
         "Rú guǒ zhǐ shì jiè tóng xué shōu yí cì kuǎn, yě suàn wéi fǎ ma?",
         "Nếu chỉ cho bạn học mượn để nhận tiền một lần thì có tính là phạm pháp không?"
        ],
        "r": [
         "只要被拿去洗錢，您就可能變成共犯，不要冒險。",
         "Zhǐ yào bèi ná qù xǐ qián, nín jiù kě néng biàn chéng gòng fàn, bú yào mào xiǎn.",
         "Chỉ cần bị dùng để rửa tiền là quý khách có thể thành đồng phạm, đừng mạo hiểm."
        ]
       },
       {
        "l": [
         "謝謝提醒，遇到可疑的情況，我會先打一六五查證。",
         "Xiè xie tí xǐng, yù dào kě yí de qíng kuàng, wǒ huì xiān dǎ yī liù wǔ chá zhèng.",
         "Cảm ơn chị nhắc, gặp chuyện khả nghi tôi sẽ gọi 165 xác minh trước."
        ],
        "r": [
         "沒錯，寧可多問一句，也不要急著匯款。",
         "Méi cuò, níng kě duō wèn yí jù, yě bú yào jí zhe huì kuǎn.",
         "Đúng vậy, thà hỏi thêm một câu, còn hơn vội chuyển tiền."
        ]
       },
       {
        "l": [
         "請問一個帳戶可以賣多少錢？",
         "Qǐng wèn yí ge zhàng hù kě yǐ mài duō shǎo qián?",
         "Cho hỏi một tài khoản bán được bao nhiêu tiền?"
        ],
        "r": [
         "請您千萬不要！賣帳戶是犯法的。",
         "Qǐng nín qiān wàn bú yào! Mài zhàng hù shì fàn fǎ de.",
         "Xin quý khách tuyệt đối đừng! Bán tài khoản là phạm pháp."
        ],
        "why": "千萬不要出借或販賣 là lời cấm: bán tài khoản ngân hàng là phạm pháp."
       }
      ]
     }
    }
   },
   "l6": {
    "bg": "quan",
    "who": "lua",
    "mood": "calm",
    "l": [
     "您好，這裡是銀行客服。您的帳戶有問題，請馬上去提款機操作。",
     "Nín hǎo, zhè lǐ shì yín háng kè fú. Nín de zhàng hù yǒu wèn tí, qǐng mǎ shàng qù tí kuǎn jī cāo zuò.",
     "Xin chào, đây là chăm sóc khách hàng ngân hàng. Tài khoản của quý khách có vấn đề, hãy ra ngay máy rút tiền thao tác."
    ],
    "g": "Cuộc gọi này lạ lắm. Bạn trả lời sao?",
    "o": [
     {
      "t": "ok",
      "l": [
       "真正的銀行不會叫我去操作提款機。",
       "Zhēn zhèng de yín háng bú huì jiào wǒ qù cāo zuò tí kuǎn jī.",
       "Ngân hàng thật sẽ không bảo tôi ra thao tác máy rút tiền."
      ],
      "rel": 0,
      "go": "l7",
      "r": [
       "呃……小姐、先生，您誤會了，請先不要掛——",
       "È… xiǎo jiě, xiān shēng, nín wù huì le, qǐng xiān bú yào guà —",
       "Ờ… thưa anh chị, anh chị hiểu lầm rồi, xin đừng cúp…"
      ],
      "need": "lua",
      "by": "Nhờ bạn đã hỏi kỹ ở ngân hàng"
     },
     {
      "t": "ok",
      "l": [
       "請問是哪一家分行？我自己打回去問。",
       "Qǐng wèn shì nǎ yì jiā fēn háng? Wǒ zì jǐ dǎ huí qù wèn.",
       "Xin hỏi là chi nhánh nào? Tôi sẽ tự gọi lại hỏi."
      ],
      "rel": 0,
      "go": "l7",
      "r": [
       "不用打回來！現在馬上去，不然錢會不見！",
       "Bú yòng dǎ huí lái! Xiàn zài mǎ shàng qù, bù rán qián huì bú jiàn!",
       "Không cần gọi lại! Đi ngay bây giờ, không thì mất tiền!"
      ],
      "nat": [
       "我自己打去銀行確認，再見。",
       "Wǒ zì jǐ dǎ qù yín háng què rèn, zài jiàn.",
       "Ngắn, lịch sự, rồi cúp máy. 確認 là xác nhận."
      ]
     },
     {
      "t": "off",
      "l": [
       "好，我馬上去，要按什麼？",
       "Hǎo, wǒ mǎ shàng qù, yào àn shén me?",
       "Vâng, tôi đi ngay, phải bấm gì ạ?"
      ],
      "rel": 0,
      "r": [
       "很好，先告訴我您的密碼。",
       "Hěn hǎo, xiān gào sù wǒ nín de mì mǎ.",
       "Tốt lắm, trước hết cho tôi biết mật khẩu."
      ],
      "why": "Đây là kịch bản lừa đảo rất phổ biến. Bị giục ra máy rút tiền thì cúp máy và gọi 165."
     },
     {
      "t": "bad",
      "l": [
       "你們銀行有問題，我沒有問題。",
       "Nǐ mén yín háng yǒu wèn tí, wǒ méi yǒu wèn tí.",
       "Ngân hàng các anh có vấn đề, tôi không có vấn đề."
      ],
      "rel": 0,
      "r": [
       "對對對，所以請您快去提款機！",
       "Duì duì duì, suǒ yǐ qǐng nín kuài qù tí kuǎn jī!",
       "Đúng đúng đúng, nên mời anh chị ra máy rút tiền nhanh lên!"
      ],
      "why": "Đùa cũng không đuổi được kẻ gian. Hỏi chi nhánh, tự gọi lại, hoặc cúp máy."
     }
    ],
    "nar": "Hai ngày sau, một số lạ gọi tới.",
    "pl": "Điện thoại",
    "at": [
     5,
     970
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，這裡是銀行。您的錢有問題，請快去提款機！",
       "Nín hǎo, zhè lǐ shì yín háng. Nín de qián yǒu wèn tí, qǐng kuài qù tí kuǎn jī!",
       "Xin chào, đây là ngân hàng. Tiền của quý khách có vấn đề, mau ra máy rút tiền!"
      ],
      "o": [
       {
        "l": [
         "銀行不會叫我去提款機。",
         "Yín háng bú huì jiào wǒ qù tí kuǎn jī.",
         "Ngân hàng sẽ không bảo tôi ra máy rút tiền."
        ],
        "r": [
         "呃……等一下，不要掛電話！",
         "È… děng yí xià, bú yào guà diàn huà!",
         "Ờ… khoan, đừng cúp máy!"
        ]
       },
       {
        "l": [
         "你是哪一家銀行？我打電話去問。",
         "Nǐ shì nǎ yì jiā yín háng? Wǒ dǎ diàn huà qù wèn.",
         "Anh là ngân hàng nào? Tôi gọi điện hỏi."
        ],
        "r": [
         "不要問！快一點，錢會不見！",
         "Bú yào wèn! Kuài yì diǎn, qián huì bú jiàn!",
         "Đừng hỏi! Nhanh lên, mất tiền bây giờ!"
        ]
       },
       {
        "l": [
         "好，我現在去。",
         "Hǎo, wǒ xiàn zài qù.",
         "Vâng, tôi đi bây giờ."
        ],
        "r": [
         "很好，請告訴我您的密碼。",
         "Hěn hǎo, qǐng gào sù wǒ nín de mì mǎ.",
         "Tốt lắm, xin cho tôi biết mật khẩu."
        ]
       },
       {
        "l": [
         "我沒有錢，你要給我嗎？",
         "Wǒ méi yǒu qián, nǐ yào gěi wǒ ma?",
         "Tôi không có tiền, anh định cho tôi à?"
        ],
        "r": [
         "不是！您快去提款機！",
         "Bú shì! Nín kuài qù tí kuǎn jī!",
         "Không! Quý khách mau ra máy rút tiền!"
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "您好，這裡是銀行風控中心。您的帳戶涉及一宗洗錢案，為了保護您的資產，請立即到提款機解除設定。",
       "Nín hǎo, zhè lǐ shì yín háng fēng kòng zhōng xīn. Nín de zhàng hù shè jí yì zōng xǐ qián àn, wèi le bǎo hù nín de zī chǎn, qǐng lì jí dào tí kuǎn jī jiě chú shè dìng.",
       "Xin chào, đây là trung tâm kiểm soát rủi ro ngân hàng. Tài khoản của quý khách liên quan tới một vụ rửa tiền, để bảo vệ tài sản, xin ra ngay máy rút tiền gỡ thiết lập."
      ],
      "o": [
       {
        "l": [
         "提款機只能提款和轉帳，根本沒有「解除設定」這種功能。",
         "Tí kuǎn jī zhǐ néng tí kuǎn hé zhuǎn zhàng, gēn běn méi yǒu “jiě chú shè dìng” zhè zhǒng gōng néng.",
         "Máy rút tiền chỉ rút và chuyển khoản được, làm gì có chức năng \"gỡ thiết lập\"."
        ],
        "r": [
         "呃……這、這是新的系統，您先別掛斷——",
         "È… zhè, zhè shì xīn de xì tǒng, nín xiān bié guà duàn —",
         "Ờ… đây, đây là hệ thống mới, xin đừng cúp…"
        ]
       },
       {
        "l": [
         "請告訴我您的員工編號，我會親自向分行查證。",
         "Qǐng gào sù wǒ nín de yuán gōng biān hào, wǒ huì qīn zì xiàng fēn háng chá zhèng.",
         "Xin cho tôi mã nhân viên của anh, tôi sẽ đích thân xác minh với chi nhánh."
        ],
        "r": [
         "查證就來不及了！再拖下去，您的存款會全部凍結！",
         "Chá zhèng jiù lái bù jí le! Zài tuō xià qù, nín de cún kuǎn huì quán bù dòng jié!",
         "Xác minh là không kịp nữa! Chần chừ thêm, tiền gửi của quý khách sẽ bị đóng băng hết!"
        ]
       },
       {
        "l": [
         "怎麼會這樣？請教我怎麼操作，我馬上配合。",
         "Zěn me huì zhè yàng? Qǐng jiāo wǒ zěn me cāo zuò, wǒ mǎ shàng pèi hé.",
         "Sao lại thế được? Xin chỉ tôi thao tác, tôi phối hợp ngay."
        ],
        "r": [
         "很好，請不要告訴任何人，先唸出您的卡號。",
         "Hěn hǎo, qǐng bú yào gào sù rèn hé rén, xiān niàn chū nín de kǎ hào.",
         "Tốt lắm, xin đừng nói với ai, đọc số thẻ của quý khách trước."
        ],
        "why": "Bị dọa, bị giục, bị bảo giấu mọi người: đủ ba dấu hiệu lừa đảo. Cúp máy và gọi 165."
       },
       {
        "l": [
         "洗錢？我的錢很乾淨，不用洗。",
         "Xǐ qián? Wǒ de qián hěn qián jìng, bú yòng xǐ.",
         "Rửa tiền? Tiền của tôi sạch lắm, không cần rửa."
        ],
        "r": [
         "請您嚴肅一點！現在馬上去提款機！",
         "Qǐng nín yán sù yì diǎn! Xiàn zài mǎ shàng qù tí kuǎn jī!",
         "Xin quý khách nghiêm túc! Ra máy rút tiền ngay!"
        ],
        "why": "洗錢 là rửa tiền (tội phạm). Đùa thì kẻ gian vẫn bám theo, tốt nhất là đòi xác minh hoặc cúp máy."
       }
      ]
     }
    }
   },
   "l7": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "剛剛誰打來的啊？你臉色怎麼那麼難看？",
     "Gāng gāng shuí dǎ lái de a? Nǐ liǎn sè zěn me nà me nán kàn?",
     "Vừa nãy ai gọi thế? Sao sắc mặt cháu khó coi vậy?"
    ],
    "g": "Kể lại cho cô nghe.",
    "o": [
     {
      "t": "ok",
      "l": [
       "是詐騙電話，叫我去操作提款機。",
       "Shì zhà piàn diàn huà, jiào wǒ qù cāo zuò tí kuǎn jī.",
       "Là điện thoại lừa đảo, bảo cháu ra thao tác máy rút tiền."
      ],
      "rel": 2,
      "go": "fC",
      "r": [
       "哎唷，又是他們！上次說阿姨的兒子被抓了，阿姨根本沒有兒子！",
       "Āi yō, yòu shì tā mén! Shàng cì shuō ā yí de ér zi bèi zhuā le, ā yí gēn běn méi yǒu ér zi!",
       "Ối dào, lại bọn đó! Lần trước nó bảo con trai cô bị bắt, cô làm gì có con trai!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "有人說我的帳戶有問題，我覺得怪怪的。",
       "Yǒu rén shuō wǒ de zhàng hù yǒu wèn tí, wǒ jué de guài guài de.",
       "Có người nói tài khoản cháu có vấn đề, cháu thấy sao sao ấy."
      ],
      "rel": 2,
      "go": "fD",
      "r": [
       "怪就對了！來，阿姨陪你打一六五。",
       "Guài jiù duì le! Lái, ā yí péi nǐ dǎ yī liù wǔ.",
       "Thấy lạ là đúng rồi! Nào, cô gọi 165 cùng cháu."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我的臉本來就這樣。",
       "Wǒ de liǎn běn lái jiù zhè yàng.",
       "Mặt cháu vốn thế mà."
      ],
      "rel": 0,
      "r": [
       "哎唷，阿姨是問你怎麼了啦！",
       "Āi yō, ā yí shì wèn nǐ zěn me le la!",
       "Ối dào, cô hỏi cháu bị làm sao ấy!"
      ],
      "why": "臉色難看 là trông nhợt nhạt, lo lắng, không phải chê xấu."
     }
    ],
    "pl": "Nhà trọ",
    "at": [
     5,
     980
    ],
    "lv": {
     "A2": {
      "l": [
       "誰打電話來？你還好嗎？",
       "Shuí dǎ diàn huà lái? Nǐ hái hǎo ma?",
       "Ai gọi thế? Cháu ổn không?"
      ],
      "o": [
       {
        "l": [
         "他要騙我的錢！",
         "Tā yào piàn wǒ de qián!",
         "Hắn định lừa tiền của cháu!"
        ],
        "r": [
         "哎唷，他們上次也騙阿姨！",
         "Āi yō, tā mén shàng cì yě piàn ā yí!",
         "Ối dào, lần trước chúng cũng lừa cô!"
        ]
       },
       {
        "l": [
         "他說我的錢有問題，我覺得很奇怪。",
         "Tā shuō wǒ de qián yǒu wèn tí, wǒ jué de hěn qí guài.",
         "Hắn nói tiền của cháu có vấn đề, cháu thấy lạ lắm."
        ],
        "r": [
         "對，很奇怪！我們打一六五！",
         "Duì, hěn qí guài! Wǒ mén dǎ yī liù wǔ!",
         "Đúng, lạ lắm! Mình gọi 165 đi!"
        ]
       },
       {
        "l": [
         "我很好，謝謝，您呢？",
         "Wǒ hěn hǎo, xiè xie, nín ne?",
         "Cháu khỏe, cảm ơn, còn cô?"
        ],
        "r": [
         "哎唷，你的臉都白了，還說很好！",
         "Āi yō, nǐ de liǎn dōu bái le, hái shuō hěn hǎo!",
         "Ối dào, mặt trắng bệch ra rồi còn bảo khỏe!"
        ],
        "why": "Cô đang lo thật chứ không chào xã giao. Hãy kể chuyện vừa xảy ra."
       }
      ]
     },
     "B2": {
      "l": [
       "剛剛是誰打來的？看你臉色發白，手還在抖，發生什麼事了？",
       "Gāng gāng shì shuí dǎ lái de? Kàn nǐ liǎn sè fā bái, shǒu hái zài dǒu, fā shēng shén me shì le?",
       "Vừa rồi ai gọi? Nhìn mặt cháu trắng bệch, tay còn run, có chuyện gì thế?"
      ],
      "o": [
       {
        "l": [
         "是詐騙集團，連我的名字都知道，差一點就上當了。",
         "Shì zhà piàn jí tuán, lián wǒ de míng zì dōu zhī dào, chà yì diǎn jiù shàng dāng le.",
         "Là bọn lừa đảo, đến tên cháu chúng cũng biết, suýt nữa thì mắc bẫy."
        ],
        "r": [
         "哎唷，現在的騙子真的很會演！上次還說我兒子被綁架，我哪來的兒子啦！",
         "Āi yō, xiàn zài de piàn zi zhēn de hěn huì yǎn! Shàng cì hái shuō wǒ ér zi bèi bǎng jià, wǒ nǎ lái de ér zi la!",
         "Ối dào, bọn lừa giờ diễn giỏi thật! Lần trước còn bảo con trai cô bị bắt cóc, cô đào đâu ra con trai!"
        ]
       },
       {
        "l": [
         "對方說我涉嫌洗錢，可是語氣很急，我越聽越覺得不對勁。",
         "Duì fāng shuō wǒ shè xián xǐ qián, kě shì yǔ qì hěn jí, wǒ yuè tīng yuè jué de bú duì jìn.",
         "Bên kia nói cháu dính vào rửa tiền, nhưng giọng rất giục giã, cháu càng nghe càng thấy không ổn."
        ],
        "r": [
         "不對勁就對了！走，我們現在就去檢舉，免得別人受害。",
         "Bú duì jìn jiù duì le! Zǒu, wǒ mén xiàn zài jiù qù jiǎn jǔ, miǎn de bié rén shòu hài.",
         "Thấy không ổn là đúng rồi! Đi, mình tố giác ngay, kẻo người khác bị hại."
        ]
       },
       {
        "l": [
         "沒什麼，反正我的錢也不多，被騙就算了。",
         "Méi shén me, fǎn zhèng wǒ de qián yě bù duō, bèi piàn jiù suàn le.",
         "Không có gì, đằng nào tiền cháu cũng chẳng nhiều, bị lừa thì thôi."
        ],
        "r": [
         "哎唷，怎麼可以這樣說！他們還會拿你的帳戶去騙別人耶！",
         "Āi yō, zěn me kě yǐ zhè yàng shuō! Tā mén hái huì ná nǐ de zhàng hù qù piàn bié rén ye!",
         "Ối dào, sao lại nói thế! Chúng còn lấy tài khoản của cháu đi lừa người khác đấy!"
        ],
        "why": "算了 là \"thôi bỏ đi\", hợp với chuyện nhỏ. Bị lừa thì phải báo, vì tài khoản có thể bị dùng để hại người khác."
       }
      ]
     }
    }
   },
   "fC": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "你很聰明，沒被騙！晚上阿姨煮麵給你吃啦！",
     "Nǐ hěn cōng míng, méi bèi piàn! Wǎn shàng ā yí zhǔ miàn gěi nǐ chī la!",
     "Cháu thông minh lắm, không bị lừa! Tối cô nấu mì cho cháu ăn!"
    ],
    "end": [
     "Cúp máy đúng lúc",
     "Bạn chặn số đó, rồi viết \"165\" lên giấy dán tường. Cô Lâm bảo chụp lại gửi cho cả phố."
    ],
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "你很聰明！晚上阿姨煮麵給你吃！",
       "Nǐ hěn cōng míng! Wǎn shàng ā yí zhǔ miàn gěi nǐ chī!",
       "Cháu thông minh lắm! Tối cô nấu mì cho cháu ăn!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "臨危不亂，不錯喔！晚上阿姨煮麵給你壓壓驚啦！",
       "Lín wēi bú luàn, bú cuò o! Wǎn shàng ā yí zhǔ miàn gěi nǐ yā yā jīng la!",
       "Gặp nguy mà không loạn, khá lắm! Tối cô nấu mì cho cháu hoàn hồn!"
      ],
      "o": []
     }
    }
   },
   "fD": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "喂，一六五嗎？我們要檢舉！對，現在！……來，你自己說。",
     "Wéi, yī liù wǔ ma? Wǒ mén yào jiǎn jǔ! Duì, xiàn zài!… lái, nǐ zì jǐ shuō.",
     "A lô, 165 à? Chúng tôi muốn tố giác! Đúng, ngay bây giờ!… Nào, cháu tự nói đi."
    ],
    "end": [
     "Cuộc gọi tới 165",
     "Bạn kể lại toàn bộ bằng tiếng Trung, từng câu một. Người ở đầu dây bên kia nói: \"您說得很清楚。\""
    ],
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "喂，一六五嗎？有人要騙我們！來，你說。",
       "Wéi, yī liù wǔ ma? Yǒu rén yào piàn wǒ mén! Lái, nǐ shuō.",
       "A lô, 165 à? Có người muốn lừa chúng tôi! Nào, cháu nói đi."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "喂，一六五嗎？我們要檢舉一通詐騙電話！……來，經過你最清楚，你從頭說。",
       "Wéi, yī liù wǔ ma? Wǒ mén yào jiǎn jǔ yí tòng zhà piàn diàn huà!… lái, jīng guò nǐ zuì qīng chu, nǐ cóng tóu shuō.",
       "A lô, 165 à? Chúng tôi muốn tố giác một cuộc gọi lừa đảo!… Nào, cháu rõ đầu đuôi nhất, kể từ đầu đi."
      ],
      "o": []
     }
    }
   }
  },
  "lvs": [
   "A2",
   "B1",
   "B2"
  ],
  "voc": [
   [
    "開戶",
    "kāi hù",
    "mở tài khoản",
    "C1"
   ],
   [
    "證件",
    "zhèng jiàn",
    "giấy tờ tùy thân",
    "C1"
   ],
   [
    "印章",
    "yìn zhāng",
    "con dấu",
    "C1"
   ],
   [
    "目的",
    "mù dì",
    "mục đích",
    "B1"
   ],
   [
    "提款",
    "tí kuǎn",
    "rút tiền",
    ""
   ],
   [
    "密碼",
    "mì mǎ",
    "mật khẩu",
    "B2"
   ],
   [
    "詐騙",
    "zhà piàn",
    "lừa đảo",
    "C1"
   ],
   [
    "確認",
    "què rèn",
    "xác nhận",
    "C1"
   ]
  ]
 },
 "song3": {
  "start": "m1",
  "nodes": {
   "m1": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸，第一次來夜市喔？今天我帶路，保證你吃到走不動！",
     "Èi, dì yī cì lái yè shì o? Jīn tiān wǒ dài lù, bǎo zhèng nǐ chī dào zǒu bú dòng!",
     "Ê, lần đầu đi chợ đêm hả? Hôm nay mình dẫn đường, đảm bảo bạn ăn tới đi không nổi!"
    ],
    "g": "Bạn muốn bắt đầu từ đâu?",
    "o": [
     {
      "t": "ok",
      "l": [
       "太好了！你最推薦哪一攤？",
       "Tài hǎo le! Nǐ zuì tuī jiàn nǎ yì tān?",
       "Hay quá! Bạn gợi ý sạp nào nhất?"
      ],
      "rel": 1,
      "go": "m2",
      "r": [
       "當然是前面那攤臭豆腐啊！超臭，超讚！",
       "Dāng rán shì qián miàn nà tān chòu dòu fǔ a! Chāo chòu, chāo zàn!",
       "Đương nhiên là sạp đậu phụ thối phía trước! Siêu thối, siêu ngon!"
      ],
      "nat": [
       "好耶！你最推哪一攤？",
       "Hǎo ye! Nǐ zuì tuī nǎ yì tān?",
       "推 là cách người trẻ nói tắt của 推薦."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我不太能吃辣，有不辣的嗎？",
       "Wǒ bú tài néng chī là, yǒu bú là de ma?",
       "Mình không ăn cay được lắm, có món nào không cay không?"
      ],
      "rel": 1,
      "go": "m2",
      "r": [
       "有啊，跟老闆說「不要辣」就好。",
       "Yǒu a, gēn lǎo bǎn shuō “bú yào là” jiù hǎo.",
       "Có chứ, bảo chủ sạp \"đừng cho cay\" là được."
      ],
      "set": "cay"
     },
     {
      "t": "bad",
      "l": [
       "我走不動，你背我。",
       "Wǒ zǒu bú dòng, nǐ bēi wǒ.",
       "Mình đi không nổi, cõng mình đi."
      ],
      "rel": 0,
      "r": [
       "哈哈，還沒開始吃耶！",
       "Hā hā, hái méi kāi shǐ chī ye!",
       "Ha ha, đã bắt đầu ăn đâu!"
      ],
      "why": "吃到走不動 là ăn no tới mức đi không nổi, nói quá cho vui."
     }
    ],
    "nar": "Tối thứ Bảy. Đèn, khói, và tiếng rao trộn vào nhau.",
    "pl": "Chợ đêm",
    "at": [
     6,
     1140
    ],
    "lv": {
     "A2": {
      "l": [
       "這裡就是夜市！你想吃什麼？",
       "Zhè lǐ jiù shì yè shì! Nǐ xiǎng chī shén me?",
       "Đây là chợ đêm! Bạn muốn ăn gì?"
      ],
      "o": [
       {
        "l": [
         "你喜歡吃什麼？我也想吃。",
         "Nǐ xǐ huān chī shén me? Wǒ yě xiǎng chī.",
         "Bạn thích ăn gì? Mình cũng muốn ăn."
        ],
        "r": [
         "臭豆腐！很臭，可是很好吃！",
         "Chòu dòu fǔ! Hěn chòu, kě shì hěn hǎo chī!",
         "Đậu phụ thối! Thối lắm, nhưng ngon lắm!"
        ]
       },
       {
        "l": [
         "我不能吃辣的。",
         "Wǒ bù néng chī là de.",
         "Mình không ăn cay được."
        ],
        "r": [
         "沒關係，有不辣的！",
         "Méi guān xi, yǒu bú là de!",
         "Không sao, có món không cay!"
        ]
       },
       {
        "l": [
         "我想吃夜市。",
         "Wǒ xiǎng chī yè shì.",
         "Mình muốn ăn chợ đêm."
        ],
        "r": [
         "哈哈，夜市太大了，你吃不完！",
         "Hā hā, yè shì tài dà le, nǐ chī bù wán!",
         "Ha ha, chợ đêm to quá, bạn ăn không hết đâu!"
        ],
        "why": "夜市 là nơi chốn. Phải nói món: 我想吃臭豆腐, hoặc 我想逛夜市."
       }
      ]
     },
     "B2": {
      "l": [
       "欸，第一次逛夜市齁？跟著我就對了，保證你扶著牆走出去！",
       "Èi, dì yī cì guàng yè shì hōu? Gēn zhe wǒ jiù duì le, bǎo zhèng nǐ fú zhe qiáng zǒu chū qù!",
       "Ê, lần đầu dạo chợ đêm chứ gì? Cứ theo mình là đúng, đảm bảo bạn phải vịn tường mà đi ra!"
      ],
      "o": [
       {
        "l": [
         "那就交給你了！有沒有觀光客不知道的隱藏版美食？",
         "Nà jiù jiāo gěi nǐ le! Yǒu méi yǒu guān guāng kè bù zhī dào de yǐn cáng bǎn měi shí?",
         "Vậy giao cho bạn đấy! Có món ngon ẩn giấu nào khách du lịch không biết không?"
        ],
        "r": [
         "內行！前面那攤臭豆腐，在地人才知道，超讚！",
         "Nèi xíng! Qián miàn nà tān chòu dòu fǔ, zài dì rén cái zhī dào, chāo zàn!",
         "Sành đấy! Sạp đậu phụ thối phía trước, dân ở đây mới biết, siêu ngon!"
        ]
       },
       {
        "l": [
         "我腸胃比較敏感，太油太辣的恐怕吃不消。",
         "Wǒ cháng wèi bǐ jiào mǐn gǎn, tài yóu tài là de kǒng pà chī bù xiāo.",
         "Bụng dạ mình hơi nhạy cảm, đồ dầu quá cay quá e là chịu không nổi."
        ],
        "r": [
         "沒問題，每一攤都可以調整辣度啦！",
         "Méi wèn tí, měi yì tān dōu kě yǐ tiáo zhěng là dù la!",
         "Không vấn đề, sạp nào cũng chỉnh độ cay được mà!"
        ]
       },
       {
        "l": [
         "為什麼要扶牆？牆壞了嗎？",
         "Wèi shén me yào fú qiáng? Qiáng huài le ma?",
         "Sao phải vịn tường? Tường hỏng à?"
        ],
        "r": [
         "哈哈哈，是吃太飽，站不直啦！",
         "Hā hā hā, shì chī tài bǎo, zhàn bù zhí la!",
         "Ha ha ha, là no quá đứng không thẳng ấy!"
        ],
        "why": "扶著牆走出去 là nói quá: ăn no tới mức phải vịn tường mới đi được."
       }
      ]
     }
    }
   },
   "m2": {
    "bg": "quan",
    "who": "tan",
    "mood": "calm",
    "l": [
     "來喔來喔！臭豆腐！帥哥美女，要幾份？要不要辣？",
     "Lái o lái o! Chòu dòu fǔ! Shuài gē měi nǚ, yào jǐ fèn? Yào bú yào là?",
     "Lại đây lại đây! Đậu phụ thối! Anh đẹp trai chị xinh gái, mấy phần? Có cay không?"
    ],
    "g": "Gọi món.",
    "o": [
     {
      "t": "ok",
      "l": [
       "一份，小辣就好，泡菜多一點，謝謝。",
       "Yí fèn, xiǎo là jiù hǎo, pào cài duō yì diǎn, xiè xie.",
       "Một phần, cay ít thôi, cho nhiều dưa chua, cảm ơn."
      ],
      "rel": 2,
      "go": "m3",
      "r": [
       "內行喔！泡菜給你加好加滿！",
       "Nèi xíng o! Pào cài gěi nǐ jiā hǎo jiā mǎn!",
       "Sành ăn ghê! Dưa chua cho đầy luôn!"
      ],
      "nat": [
       "一份小辣，泡菜多一點！",
       "Yí fèn xiǎo là, pào cài duō yì diǎn!",
       "Ở chợ đêm, gọi món càng ngắn càng tốt."
      ]
     },
     {
      "t": "ok",
      "l": [
       "兩份，都不要辣，謝謝。",
       "Liǎng fèn, dōu bú yào là, xiè xie.",
       "Hai phần, đều không cay, cảm ơn."
      ],
      "rel": 1,
      "go": "m3",
      "r": [
       "兩份不辣！馬上好！",
       "Liǎng fèn bú là! Mǎ shàng hǎo!",
       "Hai phần không cay! Xong ngay!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "你的豆腐壞掉了，好臭。",
       "Nǐ de dòu fǔ huài diào le, hǎo chòu.",
       "Đậu phụ của anh hỏng rồi, thối quá."
      ],
      "rel": 0,
      "r": [
       "哈哈哈！不臭的，我還不敢賣給你咧！",
       "Hā hā hā! Bú chòu de, wǒ hái bù gǎn mài gěi nǐ lie!",
       "Ha ha ha! Không thối tôi còn chẳng dám bán ấy!"
      ],
      "why": "臭豆腐 càng thối càng ngon. Chê \"hỏng\" thì hơi oan cho người bán."
     }
    ],
    "pl": "Chợ đêm",
    "lv": {
     "A2": {
      "l": [
       "來喔！臭豆腐！要幾份？要辣的嗎？",
       "Lái o! Chòu dòu fǔ! Yào jǐ fèn? Yào là de ma?",
       "Lại đây! Đậu phụ thối! Mấy phần? Có cay không?"
      ],
      "o": [
       {
        "l": [
         "一份，一點點辣，謝謝。",
         "Yí fèn, yì diǎn diǎn là, xiè xie.",
         "Một phần, cay một chút, cảm ơn."
        ],
        "r": [
         "好！馬上來！",
         "Hǎo! Mǎ shàng lái!",
         "Được! Có ngay!"
        ]
       },
       {
        "l": [
         "兩份，不要辣，謝謝。",
         "Liǎng fèn, bú yào là, xiè xie.",
         "Hai phần, không cay, cảm ơn."
        ],
        "r": [
         "兩份，不要辣！好！",
         "Liǎng fèn, bú yào là! Hǎo!",
         "Hai phần, không cay! Được!"
        ]
       },
       {
        "l": [
         "我要一個人。",
         "Wǒ yào yí ge rén.",
         "Tôi muốn một người."
        ],
        "r": [
         "一個人？這裡只有豆腐喔！",
         "Yí ge rén? Zhè lǐ zhǐ yǒu dòu fǔ o!",
         "Một người? Ở đây chỉ có đậu phụ thôi!"
        ],
        "why": "Gọi món dùng 份 (phần): 我要一份. 一個人 là một người."
       }
      ]
     },
     "B2": {
      "l": [
       "來喔來喔！現炸臭豆腐，外酥內嫩！帥哥美女，內用還是外帶？辣度怎麼調？",
       "Lái o lái o! Xiàn zhá chòu dòu fǔ, wài sū nèi nèn! Shuài gē měi nǚ, nèi yòng hái shì wài dài? Là dù zěn me tiáo?",
       "Lại đây lại đây! Đậu phụ thối chiên tại chỗ, ngoài giòn trong mềm! Anh chị ăn tại đây hay mang đi? Độ cay thế nào?"
      ],
      "o": [
       {
        "l": [
         "內用，一份小辣，醬汁多一點，泡菜另外放，謝謝。",
         "Nèi yòng, yí fèn xiǎo là, jiàng zhī duō yì diǎn, pào cài lìng wài fàng, xiè xie.",
         "Ăn tại đây, một phần cay ít, nhiều nước sốt, dưa chua để riêng, cảm ơn."
        ],
        "r": [
         "厲害喔，點得比在地人還專業！泡菜給你加好加滿！",
         "Lì hài o, diǎn de bǐ zài dì rén hái zhuān yè! Pào cài gěi nǐ jiā hǎo jiā mǎn!",
         "Giỏi đấy, gọi còn chuyên nghiệp hơn dân ở đây! Dưa chua cho đầy luôn!"
        ]
       },
       {
        "l": [
         "兩份外帶，都不要辣，醬料分開裝，謝謝。",
         "Liǎng fèn wài dài, dōu bú yào là, jiàng liào fēn kāi zhuāng, xiè xie.",
         "Hai phần mang đi, đều không cay, sốt để riêng, cảm ơn."
        ],
        "r": [
         "沒問題！分開裝才不會軟掉，懂吃喔！",
         "Méi wèn tí! Fēn kāi zhuāng cái bú huì ruǎn diào, dǒng chī o!",
         "Không vấn đề! Để riêng mới không bị mềm, biết ăn đấy!"
        ]
       },
       {
        "l": [
         "內用就好，我不太會用。",
         "Nèi yòng jiù hǎo, wǒ bú tài huì yòng.",
         "Ăn tại đây thôi, tôi không biết dùng lắm."
        ],
        "r": [
         "用什麼？內用就是在這裡吃啦！",
         "Yòng shén me? Nèi yòng jiù shì zài zhè lǐ chī la!",
         "Dùng gì? \"Nội dụng\" là ăn ở đây ấy mà!"
        ],
        "why": "內用 là ăn tại chỗ, 外帶 là mang đi. Chữ 用 ở đây là \"dùng bữa\"."
       }
      ]
     }
    }
   },
   "m3": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "怎麼樣？敢吃嗎？味道如何？",
     "Zěn me yàng? Gǎn chī ma? Wèi dào rú hé?",
     "Sao rồi? Dám ăn không? Vị thế nào?"
    ],
    "g": "Tả món ăn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "聞起來很臭，可是吃起來很香！",
       "Wén qǐ lái hěn chòu, kě shì chī qǐ lái hěn xiāng!",
       "Ngửi thì thối, nhưng ăn thì rất thơm!"
      ],
      "rel": 2,
      "go": "m4",
      "r": [
       "對吧對吧！你是台灣人了啦！",
       "Duì ba duì ba! Nǐ shì Tái Wān rén le la!",
       "Đúng chưa đúng chưa! Bạn thành người Đài Loan rồi!"
      ],
      "nat": [
       "聞起來臭，吃起來超香！",
       "Wén qǐ lái chòu, chī qǐ lái chāo xiāng!",
       "Cặp 聞起來……，吃起來…… là mẫu tả món ăn rất hay."
      ]
     },
     {
      "t": "ok",
      "l": [
       "外面脆脆的，裡面軟軟的，好吃！",
       "Wài miàn cuì cuì de, lǐ miàn ruǎn ruǎn de, hǎo chī!",
       "Bên ngoài giòn giòn, bên trong mềm mềm, ngon!"
      ],
      "rel": 2,
      "go": "m4",
      "r": [
       "你可以去當美食主播了吧！",
       "Nǐ kě yǐ qù dāng měi shí zhǔ bō le ba!",
       "Bạn đi làm người dẫn chương trình ẩm thực được đấy!"
      ]
     },
     {
      "t": "off",
      "l": [
       "還可以，沒有我媽媽做的好。",
       "Hái kě yǐ, méi yǒu wǒ mā mā zuò de hǎo.",
       "Cũng được, không ngon bằng mẹ mình làm."
      ],
      "rel": 0,
      "r": [
       "哇，你媽媽會做臭豆腐喔？",
       "Wā, nǐ mā mā huì zuò chòu dòu fǔ o?",
       "Oa, mẹ bạn biết làm đậu phụ thối hả?"
      ],
      "why": "Người ta háo hức mời, hãy khen một điểm trước rồi hẵng so sánh."
     }
    ],
    "pl": "Chợ đêm",
    "lv": {
     "A2": {
      "l": [
       "好吃嗎？",
       "Hǎo chī ma?",
       "Ngon không?"
      ],
      "o": [
       {
        "l": [
         "很臭，可是很好吃！",
         "Hěn chòu, kě shì hěn hǎo chī!",
         "Thối lắm, nhưng ngon lắm!"
        ],
        "r": [
         "對吧！我就說！",
         "Duì ba! Wǒ jiù shuō!",
         "Đúng chưa! Mình bảo mà!"
        ]
       },
       {
        "l": [
         "很熱，也很香，我喜歡！",
         "Hěn rè, yě hěn xiāng, wǒ xǐ huān!",
         "Nóng, lại thơm nữa, mình thích!"
        ],
        "r": [
         "太好了！再吃一個！",
         "Tài hǎo le! Zài chī yí ge!",
         "Tuyệt quá! Ăn thêm miếng nữa đi!"
        ]
       },
       {
        "l": [
         "不好看。",
         "Bù hǎo kàn.",
         "Không đẹp."
        ],
        "r": [
         "欸，是用吃的，不是用看的耶！",
         "Èi, shì yòng chī de, bú shì yòng kàn de ye!",
         "Ê, để ăn chứ có phải để ngắm đâu!"
        ],
        "why": "好看 là đẹp, 好吃 là ngon. Người ta hỏi vị thì dùng 好吃."
       }
      ]
     },
     "B2": {
      "l": [
       "怎麼樣？有沒有打破你對「臭」的偏見？",
       "Zěn me yàng? Yǒu méi yǒu dǎ pò nǐ duì “chòu” de piān jiàn?",
       "Sao nào? Có phá được định kiến của bạn về chữ \"thối\" không?"
      ],
      "o": [
       {
        "l": [
         "聞的時候想逃跑，咬下去卻停不下來！",
         "Wén de shí hòu xiǎng táo pǎo, yǎo xià qù què tíng bú xià lái!",
         "Lúc ngửi thì muốn bỏ chạy, cắn vào rồi lại không dừng được!"
        ],
        "r": [
         "這句可以拿去當廣告詞了吧！",
         "Zhè jù kě yǐ ná qù dāng guǎng gào cí le ba!",
         "Câu này đem làm lời quảng cáo được đấy!"
        ]
       },
       {
        "l": [
         "外皮酥脆，裡面卻吸滿了醬汁，層次很豐富。",
         "Wài pí sū cuì, lǐ miàn què xī mǎn le jiàng zhī, céng cì hěn fēng fù.",
         "Vỏ thì giòn rụm mà bên trong ngấm đầy nước sốt, vị rất nhiều tầng."
        ],
        "r": [
         "哇，美食評論家上身了耶！",
         "Wā, měi shí píng lùn jiā shàng shēn le ye!",
         "Oa, nhà phê bình ẩm thực nhập rồi!"
        ]
       },
       {
        "l": [
         "坦白說，我覺得你們的味覺有問題。",
         "Tǎn bái shuō, wǒ jué de nǐ mén de wèi jué yǒu wèn tí.",
         "Nói thẳng, mình thấy vị giác của các bạn có vấn đề."
        ],
        "r": [
         "欸，這樣講太傷人了吧！",
         "Èi, zhè yàng jiǎng tài shāng rén le ba!",
         "Ê, nói vậy tổn thương quá đấy!"
        ],
        "why": "Không thích thì nói về mình: 我可能還不太習慣這個味道, đừng chê vị giác của người khác."
       }
      ]
     }
    }
   },
   "m4": {
    "bg": "quan",
    "who": "tan2",
    "mood": "calm",
    "l": [
     "小姐先生看一下喔！這個包包八百，很便宜啦！",
     "Xiǎo jiě xiān shēng kàn yí xià o! Zhè ge bāo bāo bā bǎi, hěn pián yi la!",
     "Anh chị xem đi nào! Cái túi này tám trăm, rẻ lắm!"
    ],
    "g": "Trả giá cho khéo.",
    "o": [
     {
      "t": "ok",
      "l": [
       "買兩個的話，可以算便宜一點嗎？",
       "Mǎi liǎng ge de huà, kě yǐ suàn pián yi yì diǎn ma?",
       "Nếu mua hai cái thì tính rẻ hơn chút được không?"
      ],
      "rel": 2,
      "go": "m5",
      "r": [
       "兩個喔……好啦，一千四，不能再少了！",
       "Liǎng ge o… hǎo la, yì qiān sì, bù néng zài shǎo le!",
       "Hai cái à… thôi được, một nghìn tư, không bớt nữa đâu!"
      ],
      "nat": [
       "老闆，算便宜一點啦！",
       "Lǎo bǎn, suàn pián yi yì diǎn la!",
       "算便宜一點啦: nài giá thân thiện, thường kèm nụ cười."
      ]
     },
     {
      "t": "ok",
      "l": [
       "有一點貴，六百可以嗎？",
       "Yǒu yì diǎn guì, liù bǎi kě yǐ ma?",
       "Hơi đắt, sáu trăm được không?"
      ],
      "rel": 1,
      "go": "m5",
      "r": [
       "六百？我會賠錢啦！七百，交個朋友！",
       "Liù bǎi? Wǒ huì péi qián la! Qī bǎi, jiāo ge péng you!",
       "Sáu trăm? Tôi lỗ mất! Bảy trăm, coi như kết bạn!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "太貴了，你騙人！",
       "Tài guì le, nǐ piàn rén!",
       "Đắt quá, chị lừa người ta!"
      ],
      "rel": 0,
      "r": [
       "喂喂，不買沒關係，不要亂說話喔！",
       "Wéi wéi, bù mǎi méi guān xi, bú yào luàn shuō huà o!",
       "Này này, không mua không sao, đừng nói bậy nhé!"
      ],
      "why": "Trả giá mà nói 騙人 (lừa đảo) là gây sự. Dùng 可以算便宜一點嗎？"
     }
    ],
    "pl": "Chợ đêm",
    "at": [
     6,
     1180
    ],
    "lv": {
     "A2": {
      "l": [
       "看一下喔！這個包包八百塊！",
       "Kàn yí xià o! Zhè ge bāo bāo bā bǎi kuài!",
       "Xem đi nào! Cái túi này tám trăm tệ!"
      ],
      "o": [
       {
        "l": [
         "我買兩個，可以便宜一點嗎？",
         "Wǒ mǎi liǎng ge, kě yǐ pián yi yì diǎn ma?",
         "Tôi mua hai cái, rẻ hơn chút được không?"
        ],
        "r": [
         "好啦，兩個一千四！",
         "Hǎo la, liǎng ge yì qiān sì!",
         "Thôi được, hai cái một nghìn tư!"
        ]
       },
       {
        "l": [
         "太貴了，六百可以嗎？",
         "Tài guì le, liù bǎi kě yǐ ma?",
         "Đắt quá, sáu trăm được không?"
        ],
        "r": [
         "六百不行，七百好了！",
         "Liù bǎi bù xíng, qī bǎi hǎo le!",
         "Sáu trăm không được, bảy trăm nhé!"
        ]
       },
       {
        "l": [
         "八百？我只要一個。",
         "Bā bǎi? Wǒ zhǐ yào yí ge.",
         "Tám trăm? Tôi chỉ cần một cái."
        ],
        "r": [
         "一個就是八百塊啊！",
         "Yí ge jiù shì bā bǎi kuài a!",
         "Một cái là tám trăm mà!"
        ],
        "why": "八百塊 là giá tiền, không phải số lượng. Muốn bớt thì hỏi 可以便宜一點嗎？"
       }
      ]
     },
     "B2": {
      "l": [
       "小姐先生好眼光！這款是今年最流行的，原價一千二，今天特價八百，錯過就沒有了啦！",
       "Xiǎo jiě xiān shēng hǎo yǎn guāng! Zhè kuǎn shì jīn nián zuì liú xíng de, yuán jià yì qiān èr, jīn tiān tè jià bā bǎi, cuò guò jiù méi yǒu le la!",
       "Anh chị tinh mắt quá! Mẫu này mốt nhất năm nay, giá gốc nghìn hai, hôm nay còn tám trăm, bỏ lỡ là hết đấy!"
      ],
      "o": [
       {
        "l": [
         "我是真的喜歡，買兩個的話，您能不能再讓一點？",
         "Wǒ shì zhēn de xǐ huān, mǎi liǎng ge de huà, nín néng bù néng zài ràng yì diǎn?",
         "Tôi thích thật, nếu mua hai cái, chị bớt thêm chút được không?"
        ],
        "r": [
         "看你這麼有誠意，兩個一千四，不要跟別人說喔！",
         "Kàn nǐ zhè me yǒu chéng yì, liǎng ge yì qiān sì, bú yào gēn bié rén shuō o!",
         "Thấy bạn thành tâm vậy, hai cái một nghìn tư, đừng nói với ai nhé!"
        ]
       },
       {
        "l": [
         "隔壁攤差不多的才賣六百，您再考慮一下吧？",
         "Gé bì tān chà bù duō de cái mài liù bǎi, nín zài kǎo lǜ yí xià ba?",
         "Sạp bên cạnh cái na ná chỉ bán sáu trăm, chị cân nhắc lại nhé?"
        ],
        "r": [
         "哎，一分錢一分貨啦！不然七百，當作交個朋友！",
         "Āi, yì fēn qián yì fēn huò la! Bù rán qī bǎi, dāng zuò jiāo ge péng you!",
         "Ôi, tiền nào của nấy mà! Thôi thì bảy trăm, coi như kết bạn!"
        ]
       },
       {
        "l": [
         "特價？那是不是特別貴的意思？",
         "Tè jià? Nà shì bú shì tè bié guì de yì si?",
         "\"Đặc giá\"? Có phải nghĩa là đặc biệt đắt không?"
        ],
        "r": [
         "哪有！特價是比較便宜啦！",
         "Nǎ yǒu! Tè jià shì bǐ jiào pián yi la!",
         "Đâu có! Đặc giá là rẻ hơn chứ!"
        ],
        "why": "特價 là giá khuyến mãi, rẻ hơn 原價 (giá gốc)."
       }
      ]
     }
    }
   },
   "m5": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸，等等……我的錢包呢？剛剛還在啊！",
     "Èi, děng děng… wǒ de qián bāo ne? Gāng gāng hái zài a!",
     "Ê, khoan… ví mình đâu? Vừa nãy còn mà!"
    ],
    "g": "Giúp bạn ấy.",
    "o": [
     {
      "t": "ok",
      "l": [
       "你先別慌，想想看最後在哪裡用過。",
       "Nǐ xiān bié huāng, xiǎng xiǎng kàn zuì hòu zài nǎ lǐ yòng guò.",
       "Bạn đừng cuống, thử nhớ xem lần cuối dùng ở đâu."
      ],
      "rel": 2,
      "go": "m6",
      "r": [
       "最後……臭豆腐！我在那裡付錢的！",
       "Zuì hòu… chòu dòu fǔ! Wǒ zài nà lǐ fù qián de!",
       "Lần cuối… đậu phụ thối! Mình trả tiền ở đó!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "我們走回去，一攤一攤問。",
       "Wǒ mén zǒu huí qù, yì tān yì tān wèn.",
       "Mình quay lại, hỏi từng sạp một."
      ],
      "rel": 1,
      "go": "m6",
      "r": [
       "好，走！拜託不要被人拿走啊！",
       "Hǎo, zǒu! Bài tuō bú yào bèi rén ná zǒu a!",
       "Được, đi! Mong là đừng bị ai lấy mất!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "那今天你請客。",
       "Nà jīn tiān nǐ qǐng kè.",
       "Vậy hôm nay bạn bao nhé."
      ],
      "rel": 0,
      "r": [
       "我沒有錢包，怎麼請啦！",
       "Wǒ méi yǒu qián bāo, zěn me qǐng la!",
       "Mình có ví đâu mà bao!"
      ],
      "why": "請客 là đãi. Người vừa mất ví thì không đãi được, và cũng không vui nổi."
     }
    ],
    "pl": "Chợ đêm",
    "at": [
     6,
     1205
    ],
    "lv": {
     "A2": {
      "l": [
       "等一下！我的錢包不見了！",
       "Děng yí xià! Wǒ de qián bāo bú jiàn le!",
       "Khoan! Ví của mình mất rồi!"
      ],
      "o": [
       {
        "l": [
         "你剛剛在哪裡用錢？",
         "Nǐ gāng gāng zài nǎ lǐ yòng qián?",
         "Vừa nãy bạn trả tiền ở đâu?"
        ],
        "r": [
         "臭豆腐那裡！",
         "Chòu dòu fǔ nà lǐ!",
         "Chỗ đậu phụ thối!"
        ]
       },
       {
        "l": [
         "不要怕，我們回去找。",
         "Bú yào pà, wǒ mén huí qù zhǎo.",
         "Đừng sợ, mình quay lại tìm."
        ],
        "r": [
         "好，我們快走！",
         "Hǎo, wǒ mén kuài zǒu!",
         "Được, mình đi mau!"
        ]
       },
       {
        "l": [
         "太好了！",
         "Tài hǎo le!",
         "Tốt quá!"
        ],
        "r": [
         "蛤？哪裡好了！裡面有我的錢耶！",
         "Há? Nǎ lǐ hǎo le! Lǐ miàn yǒu wǒ de qián ye!",
         "Hả? Tốt chỗ nào! Trong đó có tiền của mình đấy!"
        ],
        "why": "不見了 là mất rồi, tin xấu. Đáp 你剛剛在哪裡用過？ hoặc 我們去找."
       }
      ]
     },
     "B2": {
      "l": [
       "欸，等等……完蛋了，我的錢包好像掉了！證件跟提款卡全在裡面耶！",
       "Èi, děng děng… wán dàn le, wǒ de qián bāo hǎo xiàng diào le! Zhèng jiàn gēn tí kuǎn kǎ quán zài lǐ miàn ye!",
       "Ê, khoan… toi rồi, hình như mình rơi ví! Giấy tờ với thẻ rút tiền ở trong đó hết!"
      ],
      "o": [
       {
        "l": [
         "先深呼吸，把剛才走過的路線從頭回想一遍。",
         "Xiān shēn hū xī, bǎ gāng cái zǒu guò de lù xiàn cóng tóu huí xiǎng yí biàn.",
         "Hít thở sâu đã, nhớ lại từ đầu những chỗ mình vừa đi qua."
        ],
        "r": [
         "剛才……買包包之前，臭豆腐！錢是我付的！",
         "Gāng cái… mǎi bāo bāo zhī qián, chòu dòu fǔ! Qián shì wǒ fù de!",
         "Vừa nãy… trước lúc xem túi, đậu phụ thối! Mình là người trả tiền!"
        ]
       },
       {
        "l": [
         "你先掛失提款卡，我陪你沿路問回去。",
         "Nǐ xiān guà shī tí kuǎn kǎ, wǒ péi nǐ yán lù wèn huí qù.",
         "Bạn báo khóa thẻ trước đi, mình cùng bạn hỏi ngược lại dọc đường."
        ],
        "r": [
         "對，先掛失！好險有你在，走！",
         "Duì, xiān guà shī! Hǎo xiǎn yǒu nǐ zài, zǒu!",
         "Đúng, khóa thẻ trước! May mà có bạn, đi!"
        ]
       },
       {
        "l": [
         "誰叫你這麼不小心，自己想辦法吧。",
         "Shuí jiào nǐ zhè me bù xiǎo xīn, zì jǐ xiǎng bàn fǎ ba.",
         "Ai bảo bạn bất cẩn thế, tự lo đi."
        ],
        "r": [
         "……我都急死了，你還講風涼話。",
         "… wǒ dōu jí sǐ le, nǐ hái jiǎng fēng liáng huà.",
         "…Mình cuống muốn chết, bạn còn nói mát."
        ],
        "why": "誰叫你…… là câu trách \"ai bảo…\". Lúc bạn đang cuống, hãy giúp trước, góp ý sau."
       }
      ]
     }
    }
   },
   "m6": {
    "bg": "quan",
    "who": "tan",
    "mood": "calm",
    "l": [
     "又來了？臭豆腐吃不夠喔？",
     "Yòu lái le? Chòu dòu fǔ chī bú gòu o?",
     "Lại tới à? Ăn đậu phụ thối chưa đã hả?"
    ],
    "g": "Hỏi về chiếc ví.",
    "o": [
     {
      "t": "ok",
      "l": [
       "請問您有沒有看到一個黑色的錢包？",
       "Qǐng wèn nín yǒu méi yǒu kàn dào yí ge hēi sè de qián bāo?",
       "Cho hỏi anh có thấy một cái ví màu đen không ạ?"
      ],
      "rel": 1,
      "go": "m7",
      "r": [
       "黑色的？裡面有什麼？你說說看。",
       "Hēi sè de? Lǐ miàn yǒu shén me? Nǐ shuō shuō kàn.",
       "Màu đen? Bên trong có gì? Nói thử xem."
      ],
      "nat": [
       "老闆，有沒有撿到黑色的錢包？",
       "Lǎo bǎn, yǒu méi yǒu jiǎn dào hēi sè de qián bāo?",
       "撿到 là nhặt được, từ khóa khi đi tìm đồ rơi."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我朋友的錢包不見了，可能掉在這裡。",
       "Wǒ péng you de qián bāo bú jiàn le, kě néng diào zài zhè lǐ.",
       "Ví của bạn tôi mất rồi, có thể rơi ở đây."
      ],
      "rel": 1,
      "go": "m7",
      "r": [
       "喔，有啊！不過我要先問，裡面有什麼？",
       "O, yǒu a! Bú guò wǒ yào xiān wèn, lǐ miàn yǒu shén me?",
       "Ồ, có! Nhưng tôi phải hỏi trước, bên trong có gì?"
      ]
     },
     {
      "t": "bad",
      "l": [
       "你偷了我們的錢包嗎？",
       "Nǐ tōu le wǒ mén de qián bāo ma?",
       "Anh trộm ví của bọn tôi à?"
      ],
      "rel": 0,
      "r": [
       "喂！我好心幫你收著，你說我偷？",
       "Wéi! Wǒ hǎo xīn bāng nǐ shōu zhe, nǐ shuō wǒ tōu?",
       "Này! Tôi tốt bụng giữ hộ, bạn lại bảo tôi trộm?"
      ],
      "why": "Chưa rõ thì đừng buộc tội. Hỏi trung tính: 有沒有看到……？"
     }
    ],
    "pl": "Chợ đêm",
    "at": [
     6,
     1215
    ],
    "lv": {
     "A2": {
      "l": [
       "你們又來了？還要吃嗎？",
       "Nǐ mén yòu lái le? Hái yào chī ma?",
       "Lại tới à? Còn muốn ăn nữa không?"
      ],
      "o": [
       {
        "l": [
         "請問，您有沒有看到錢包？黑色的。",
         "Qǐng wèn, nín yǒu méi yǒu kàn dào qián bāo? Hēi sè de.",
         "Cho hỏi, anh có thấy cái ví không? Màu đen."
        ],
        "r": [
         "黑色的？裡面有什麼？",
         "Hēi sè de? Lǐ miàn yǒu shén me?",
         "Màu đen? Bên trong có gì?"
        ]
       },
       {
        "l": [
         "我朋友的錢包不見了。",
         "Wǒ péng you de qián bāo bú jiàn le.",
         "Ví của bạn tôi mất rồi."
        ],
        "r": [
         "喔，我有看到！裡面有什麼？",
         "O, wǒ yǒu kàn dào! Lǐ miàn yǒu shén me?",
         "Ồ, tôi có thấy! Bên trong có gì?"
        ]
       },
       {
        "l": [
         "我們要買錢包。",
         "Wǒ mén yào mǎi qián bāo.",
         "Chúng tôi muốn mua ví."
        ],
        "r": [
         "錢包？這裡只有臭豆腐喔！",
         "Qián bāo? Zhè lǐ zhǐ yǒu chòu dòu fǔ o!",
         "Ví? Ở đây chỉ có đậu phụ thối!"
        ],
        "why": "Bạn đang tìm ví bị mất: 有沒有看到……？, không phải mua ví."
       }
      ]
     },
     "B2": {
      "l": [
       "哎呀，又是你們！怎麼跑得滿頭大汗？臭豆腐吃上癮了喔？",
       "Āi yā, yòu shì nǐ mén! Zěn me pǎo de mǎn tóu dà hàn? Chòu dòu fǔ chī shàng yǐn le o?",
       "Ái chà, lại là các bạn! Sao chạy mồ hôi đầm đìa vậy? Nghiện đậu phụ thối rồi à?"
      ],
      "o": [
       {
        "l": [
         "不好意思，請問剛才有沒有人撿到一個黑色的錢包？",
         "Bù hǎo yì si, qǐng wèn gāng cái yǒu méi yǒu rén jiǎn dào yí ge hēi sè de qián bāo?",
         "Xin lỗi, cho hỏi vừa nãy có ai nhặt được một cái ví màu đen không ạ?"
        ],
        "r": [
         "有喔，在我這裡。不過我得先核對一下，免得給錯人。",
         "Yǒu o, zài wǒ zhè lǐ. Bú guò wǒ děi xiān hé duì yí xià, miǎn de gěi cuò rén.",
         "Có, tôi đang giữ. Nhưng tôi phải đối chiếu đã, kẻo đưa nhầm người."
        ]
       },
       {
        "l": [
         "我朋友可能把錢包忘在您的桌上了，想跟您確認一下。",
         "Wǒ péng you kě néng bǎ qián bāo wàng zài nín de zhuō shàng le, xiǎng gēn nín què rèn yí xià.",
         "Có lẽ bạn tôi để quên ví trên bàn của anh, muốn hỏi lại anh cho chắc."
        ],
        "r": [
         "原來是你朋友的！我收起來了，先說說看長什麼樣子？",
         "Yuán lái shì nǐ péng you de! Wǒ shōu qǐ lái le, xiān shuō shuō kàn zhǎng shén me yàng zi?",
         "Hóa ra của bạn cậu! Tôi cất rồi, tả thử xem trông thế nào?"
        ]
       },
       {
        "l": [
         "少裝傻，錢包一定是你拿走的！",
         "Shǎo zhuāng shǎ, qián bāo yí dìng shì nǐ ná zǒu de!",
         "Đừng giả ngốc, ví chắc chắn anh lấy!"
        ],
        "r": [
         "喂！我特地幫你們收好，還被當小偷？",
         "Wéi! Wǒ tè dì bāng nǐ mén shōu hǎo, hái bèi dāng xiǎo tōu?",
         "Này! Tôi cất cẩn thận hộ, còn bị coi là kẻ trộm?"
        ],
        "why": "少裝傻 rất nặng lời. Chưa có chứng cứ thì hỏi 請問有沒有人撿到……？"
       }
      ]
     }
    }
   },
   "m7": {
    "bg": "quan",
    "who": "tan",
    "mood": "calm",
    "l": [
     "裡面有什麼證件？說對了，就還你們。",
     "Lǐ miàn yǒu shén me zhèng jiàn? Shuō duì le, jiù huán nǐ mén.",
     "Bên trong có giấy tờ gì? Nói đúng thì trả các bạn."
    ],
    "g": "Tả những thứ trong ví.",
    "o": [
     {
      "t": "ok",
      "l": [
       "有學生證，還有一張悠遊卡，名字是宇翔。",
       "Yǒu xué shēng zhèng, hái yǒu yì zhāng yōu yóu kǎ, míng zì shì Yǔ Xiáng.",
       "Có thẻ sinh viên, và một thẻ EasyCard, tên là Vũ Tường."
      ],
      "rel": 2,
      "go": "fE",
      "r": [
       "答對了！下次小心一點，錢包比臭豆腐重要啦！",
       "Dá duì le! Xià cì xiǎo xīn yì diǎn, qián bāo bǐ chòu dòu fǔ zhòng yào la!",
       "Đúng rồi! Lần sau cẩn thận nhé, ví quan trọng hơn đậu phụ thối đấy!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "有大概五百塊，跟一張他的照片。",
       "Yǒu dà gài wǔ bǎi kuài, gēn yì zhāng tā de zhào piān.",
       "Có khoảng năm trăm tệ, và một tấm ảnh của bạn ấy."
      ],
      "rel": 2,
      "go": "fF",
      "r": [
       "哈哈，那張照片很好笑！來，拿去！",
       "Hā hā, nà zhāng zhào piān hěn hǎo xiào! Lái, ná qù!",
       "Ha ha, tấm ảnh đó buồn cười lắm! Đây, cầm lấy!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "有一個人。",
       "Yǒu yí ge rén.",
       "Có một người."
      ],
      "rel": 0,
      "r": [
       "一個人？錢包裡面住人喔？",
       "Yí ge rén? Qián bāo lǐ miàn zhù rén o?",
       "Một người? Trong ví có người ở hả?"
      ],
      "why": "證件 là giấy tờ tùy thân: 身分證, 學生證, 居留證."
     }
    ],
    "pl": "Chợ đêm",
    "lv": {
     "A2": {
      "l": [
       "裡面有什麼？",
       "Lǐ miàn yǒu shén me?",
       "Bên trong có gì?"
      ],
      "o": [
       {
        "l": [
         "有學生證，上面的名字是宇翔。",
         "Yǒu xué shēng zhèng, shàng miàn de míng zì shì Yǔ Xiáng.",
         "Có thẻ sinh viên, tên trên đó là Vũ Tường."
        ],
        "r": [
         "對！還給你們！",
         "Duì! Huán gěi nǐ mén!",
         "Đúng! Trả các bạn này!"
        ]
       },
       {
        "l": [
         "有五百塊和一張照片。",
         "Yǒu wǔ bǎi kuài hé yì zhāng zhào piān.",
         "Có năm trăm tệ và một tấm ảnh."
        ],
        "r": [
         "對！照片很好笑！",
         "Duì! Zhào piān hěn hǎo xiào!",
         "Đúng! Tấm ảnh buồn cười lắm!"
        ]
       },
       {
        "l": [
         "有臭豆腐。",
         "Yǒu chòu dòu fǔ.",
         "Có đậu phụ thối."
        ],
        "r": [
         "哈哈，錢包裡面怎麼會有臭豆腐！",
         "Hā hā, qián bāo lǐ miàn zěn me huì yǒu chòu dòu fǔ!",
         "Ha ha, trong ví sao lại có đậu phụ thối được!"
        ],
        "why": "裡面 ở đây là bên trong cái ví. Hãy tả giấy tờ, tiền hoặc ảnh."
       }
      ]
     },
     "B2": {
      "l": [
       "為了確認是本人的，麻煩描述一下裡面的東西，越詳細越好。",
       "Wèi le què rèn shì běn rén de, má fan miáo shù yí xià lǐ miàn de dōng xi, yuè xiáng xì yuè hǎo.",
       "Để chắc là của chính chủ, phiền tả những thứ bên trong, càng chi tiết càng tốt."
      ],
      "o": [
       {
        "l": [
         "夾層裡有一張學生證，還有一張貼了貼紙的悠遊卡，都是宇翔的名字。",
         "Jiā céng lǐ yǒu yì zhāng xué shēng zhèng, hái yǒu yì zhāng tiē le tiē zhǐ de yōu yóu kǎ, dōu shì Yǔ Xiáng de míng zì.",
         "Trong ngăn có một thẻ sinh viên, và một thẻ EasyCard dán nhãn, đều tên Vũ Tường."
        ],
        "r": [
         "連貼紙都說對了！來，物歸原主，下次小心啦！",
         "Lián tiē zhǐ dōu shuō duì le! Lái, wù guī yuán zhǔ, xià cì xiǎo xīn la!",
         "Đến nhãn dán cũng nói đúng! Đây, của về chủ cũ, lần sau cẩn thận nhé!"
        ]
       },
       {
        "l": [
         "現金大概五百多，另外還有一張他小時候的大頭照。",
         "Xiàn jīn dà gài wǔ bǎi duō, lìng wài hái yǒu yì zhāng tā xiǎo shí hòu de dà tóu zhào.",
         "Tiền mặt khoảng hơn năm trăm, ngoài ra còn tấm ảnh thẻ hồi nhỏ của bạn ấy."
        ],
        "r": [
         "哈哈，就是那張照片，我笑了十分鐘！拿去吧！",
         "Hā hā, jiù shì nà zhāng zhào piān, wǒ xiào le shí fēn zhōng! Ná qù ba!",
         "Ha ha, chính tấm ảnh đó, tôi cười mười phút luôn! Cầm lấy đi!"
        ]
       },
       {
        "l": [
         "這個不方便透露，反正快還給我就對了。",
         "Zhè ge bù fāng biàn tòu lù, fǎn zhèng kuài huán gěi wǒ jiù duì le.",
         "Cái này không tiện tiết lộ, nói chung trả nhanh cho tôi là được."
        ],
        "r": [
         "那我也不方便還喔，萬一給錯人怎麼辦？",
         "Nà wǒ yě bù fāng biàn huán o, wàn yì gěi cuò rén zěn me bàn?",
         "Thế thì tôi cũng không tiện trả, lỡ đưa nhầm người thì sao?"
        ],
        "why": "Ông chủ hỏi để trả đúng người. Muốn nhận lại đồ rơi thì phải tả được đồ bên trong."
       }
      ]
     }
    }
   },
   "fE": {
    "bg": "quan",
    "who": "xiang",
    "mood": "calm",
    "l": [
     "欸，你剛剛超冷靜的！走，珍珠奶茶，我請客！",
     "Èi, nǐ gāng gāng chāo lěng jìng de! Zǒu, zhēn zhū nǎi chá, wǒ qǐng kè!",
     "Ê, lúc nãy bạn siêu bình tĩnh luôn! Đi, trà sữa trân châu, mình bao!"
    ],
    "end": [
     "Ví về, bạn ở lại",
     "Hai người ngồi bên lề đường uống trà sữa. Vũ Tường nói: lần đầu có người ngoài lớp học dẫn mình đi tìm đồ bằng tiếng Trung."
    ],
    "pl": "Chợ đêm",
    "lv": {
     "A2": {
      "l": [
       "謝謝你！走，我請你喝珍珠奶茶！",
       "Xiè xie nǐ! Zǒu, wǒ qǐng nǐ hē zhēn zhū nǎi chá!",
       "Cảm ơn bạn! Đi, mình mời bạn uống trà sữa trân châu!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "欸，你剛剛超可靠的！要不是有你，我今天就慘了。走，珍奶我請，不准跟我搶！",
       "Èi, nǐ gāng gāng chāo kě kào de! Yào bú shì yǒu nǐ, wǒ jīn tiān jiù cǎn le. Zǒu, zhēn nǎi wǒ qǐng, bù zhǔn gēn wǒ qiǎng!",
       "Ê, lúc nãy bạn siêu đáng tin! Không có bạn là hôm nay mình thảm rồi. Đi, trà sữa mình bao, cấm giành!"
      ],
      "o": []
     }
    }
   },
   "fF": {
    "bg": "quan",
    "who": "tan",
    "mood": "calm",
    "l": [
     "這份臭豆腐送你們！有緣啦，下次再來！",
     "Zhè fèn chòu dòu fǔ sòng nǐ mén! Yǒu yuán la, xià cì zài lái!",
     "Phần đậu phụ này tặng các bạn! Có duyên mà, lần sau lại tới!"
    ],
    "end": [
     "Phần đậu phụ có duyên",
     "Từ hôm đó, mỗi lần bạn đi ngang, ông chủ sạp đều gọi to: \"小辣，泡菜多一點！\" Cả dãy sạp quay lại nhìn."
    ],
    "pl": "Chợ đêm",
    "lv": {
     "A2": {
      "l": [
       "這個送你們吃！下次再來喔！",
       "Zhè ge sòng nǐ mén chī! Xià cì zài lái o!",
       "Cái này tặng các bạn ăn! Lần sau lại tới nhé!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "相逢就是有緣，這份臭豆腐算我的！以後來夜市，報我的名字就對了！",
       "Xiāng féng jiù shì yǒu yuán, zhè fèn chòu dòu fǔ suàn wǒ de! Yǐ hòu lái yè shì, bào wǒ de míng zì jiù duì le!",
       "Gặp nhau là có duyên, phần đậu phụ này tính cho tôi! Sau này tới chợ đêm, cứ xưng tên tôi ra!"
      ],
      "o": []
     }
    }
   }
  },
  "lvs": [
   "A2",
   "B1",
   "B2"
  ],
  "voc": [
   [
    "夜市",
    "yè shì",
    "chợ đêm",
    "A2"
   ],
   [
    "辣",
    "là",
    "cay",
    "A2"
   ],
   [
    "推薦",
    "tuī jiàn",
    "gợi ý, giới thiệu",
    "B2"
   ],
   [
    "聞",
    "wén",
    "ngửi",
    "B1"
   ],
   [
    "脆",
    "cuì",
    "giòn",
    "C2"
   ],
   [
    "軟",
    "ruǎn",
    "mềm",
    "B2"
   ],
   [
    "便宜",
    "pián yi",
    "rẻ",
    "A1"
   ],
   [
    "錢包",
    "qián bāo",
    "ví tiền",
    "A2"
   ]
  ]
 },
 "song4": {
  "start": "n1",
  "nodes": {
   "n1": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "嘿，你是來面試的吧？別緊張，經理今天心情不錯，他早上笑了一下！",
     "Hēi, nǐ shì lái miàn shì de ba? Bié jǐn zhāng, jīng lǐ jīn tiān xīn qíng bú cuò, tā zǎo shàng xiào le yí xià!",
     "Hê, bạn tới phỏng vấn phải không? Đừng căng thẳng, trưởng phòng hôm nay tâm trạng tốt, sáng nay ông ấy cười một cái!"
    ],
    "g": "Chào và hỏi thêm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "謝謝，我是明安，約了十點面試。",
       "Xiè xie, wǒ shì Míng Ān, yuē le shí diǎn miàn shì.",
       "Cảm ơn, mình là Minh An, hẹn phỏng vấn lúc mười giờ."
      ],
      "rel": 1,
      "go": "n2",
      "r": [
       "收到！這邊請，椅子不要坐那張，會搖！",
       "Shōu dào! Zhè biān qǐng, yǐ zi bú yào zuò nà zhāng, huì yáo!",
       "Đã rõ! Mời đi lối này, đừng ngồi cái ghế đó, nó lung lay đấy!"
      ],
      "nat": [
       "你好，我十點面試，我叫明安。",
       "Nǐ hǎo, wǒ shí diǎn miàn shì, wǒ jiào Míng Ān.",
       "Tới nơi thì nói giờ hẹn và tên, vậy là đủ."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝，請問有什麼要注意的嗎？",
       "Xiè xie, qǐng wèn yǒu shén me yào zhù yì de ma?",
       "Cảm ơn, có gì mình cần lưu ý không?"
      ],
      "rel": 2,
      "go": "n2",
      "r": [
       "有！說重點，還有，千萬不要遲到。你沒遲到，過關！",
       "Yǒu! Shuō zhòng diǎn, hái yǒu, qiān wàn bú yào chí dào. Nǐ méi chí dào, guò guān!",
       "Có! Nói vào trọng tâm, và tuyệt đối đừng tới muộn. Bạn không muộn, qua ải!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我是來面的，牛肉麵。",
       "Wǒ shì lái miàn de, niú ròu miàn.",
       "Mình tới ăn mì, mì bò."
      ],
      "rel": 0,
      "r": [
       "哈哈哈，救命，你比我還餓！",
       "Hā hā hā, jiù mìng, nǐ bǐ wǒ hái è!",
       "Ha ha ha, cứu với, bạn còn đói hơn cả mình!"
      ],
      "why": "面試 là phỏng vấn (面 là mặt, gặp mặt). 麵 trong 牛肉麵 là mì, chữ khác."
     }
    ],
    "nar": "Kế hoạch giữ phố Nguyệt Hà cần một người làm thêm, biết nhiều thứ tiếng. Bạn nộp đơn.",
    "pl": "Công ty Thần Quang",
    "at": [
     2,
     590
    ],
    "lv": {
     "A2": {
      "l": [
       "嘿，你來面試嗎？不要緊張！",
       "Hēi, nǐ lái miàn shì ma? Bú yào jǐn zhāng!",
       "Hê, bạn tới phỏng vấn à? Đừng căng thẳng!"
      ],
      "o": [
       {
        "l": [
         "謝謝，我是明安。我十點面試。",
         "Xiè xie, wǒ shì Míng Ān. Wǒ shí diǎn miàn shì.",
         "Cảm ơn, mình là Minh An. Mình phỏng vấn lúc mười giờ."
        ],
        "r": [
         "好，請跟我來！",
         "Hǎo, qǐng gēn wǒ lái!",
         "Được, mời đi theo mình!"
        ]
       },
       {
        "l": [
         "謝謝，經理人好嗎？",
         "Xiè xie, jīng lǐ rén hǎo ma?",
         "Cảm ơn, trưởng phòng có hiền không?"
        ],
        "r": [
         "他很好，可是不喜歡人家遲到！",
         "Tā hěn hǎo, kě shì bù xǐ huān rén jiā chí dào!",
         "Ông ấy tốt lắm, nhưng không thích người ta đi muộn!"
        ]
       },
       {
        "l": [
         "我不是面試，我是明安。",
         "Wǒ bú shì miàn shì, wǒ shì Míng Ān.",
         "Mình không phải là phỏng vấn, mình là Minh An."
        ],
        "r": [
         "哈哈，我知道你不是面試，你是「來」面試！",
         "Hā hā, wǒ zhī dào nǐ bú shì miàn shì, nǐ shì “lái” miàn shì!",
         "Ha ha, mình biết bạn không phải là buổi phỏng vấn, bạn \"tới\" phỏng vấn!"
        ],
        "why": "Hỏi 你來面試嗎 thì đáp 對，我來面試. 是 + danh từ nói bạn là ai."
       }
      ]
     },
     "B2": {
      "l": [
       "嘿，你就是十點那位吧？深呼吸！經理看起來像在生氣，其實他只是天生長那樣，救命！",
       "Hēi, nǐ jiù shì shí diǎn nà wèi ba? Shēn hū xī! Jīng lǐ kàn qǐ lái xiàng zài shēng qì, qí shí tā zhǐ shì tiān shēng zhǎng nà yàng, jiù mìng!",
       "Hê, bạn là người hẹn mười giờ phải không? Hít thở sâu! Trưởng phòng trông như đang giận, thật ra mặt ông ấy trời sinh thế, cứu với!"
      ],
      "o": [
       {
        "l": [
         "謝謝你，被你這麼一說，我反而放鬆多了。我是明安。",
         "Xiè xie nǐ, bèi nǐ zhè me yì shuō, wǒ fǎn ér fàng sōng duō le. Wǒ shì Míng Ān.",
         "Cảm ơn bạn, nghe bạn nói vậy mình lại thấy nhẹ người hơn nhiều. Mình là Minh An."
        ],
        "r": [
         "任務完成！這邊請，那張椅子會搖，千萬別坐！",
         "Rèn wù wán chéng! Zhè biān qǐng, nà zhāng yǐ zi huì yáo, qiān wàn bié zuò!",
         "Hoàn thành nhiệm vụ! Mời lối này, cái ghế kia lung lay, đừng có ngồi!"
        ]
       },
       {
        "l": [
         "謝謝，方便透露一下，經理最在意的是什麼嗎？",
         "Xiè xie, fāng biàn tòu lù yí xià, jīng lǐ zuì zài yì de shì shén me ma?",
         "Cảm ơn, có tiện hé lộ xem trưởng phòng để ý điều gì nhất không?"
        ],
        "r": [
         "兩個字，重點！講話別繞圈子，還有，數字要準！",
         "Liǎng ge zì, zhòng diǎn! Jiǎng huà bié rào quān zi, hái yǒu, shù zì yào zhǔn!",
         "Hai chữ: trọng tâm! Đừng nói vòng vo, và số liệu phải chuẩn!"
        ]
       },
       {
        "l": [
         "既然經理在生氣，那我改天再來好了。",
         "Jì rán jīng lǐ zài shēng qì, nà wǒ gǎi tiān zài lái hǎo le.",
         "Trưởng phòng đã đang giận thì hôm khác mình tới vậy."
        ],
        "r": [
         "不不不！我是說他沒有生氣啦！",
         "Bù bù bù! Wǒ shì shuō tā méi yǒu shēng qì la!",
         "Không không không! Ý mình là ông ấy không giận mà!"
        ],
        "why": "看起來像……，其實…… là \"trông như…, thật ra…\". Ý chính nằm sau 其實: ông ấy không giận."
       }
      ]
     }
    }
   },
   "n2": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "請坐。先請你用一分鐘介紹自己，請說重點。",
     "Qǐng zuò. Xiān qǐng nǐ yòng yì fēn zhōng jiè shào zì jǐ, qǐng shuō zhòng diǎn.",
     "Mời ngồi. Trước hết mời bạn giới thiệu bản thân trong một phút, nói vào trọng tâm."
    ],
    "g": "Tự giới thiệu khi phỏng vấn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我是明安，從越南來，會說越南文、中文和英文。",
       "Wǒ shì Míng Ān, cóng Yuè Nán lái, huì shuō Yuè Nán wén, zhōng wén hé yīng wén.",
       "Tôi là Minh An, đến từ Việt Nam, nói được tiếng Việt, tiếng Trung và tiếng Anh."
      ],
      "rel": 1,
      "go": "n3",
      "r": [
       "三種語言。很好，請繼續。",
       "Sān zhǒng yǔ yán. Hěn hǎo, qǐng jì xù.",
       "Ba ngôn ngữ. Tốt, mời tiếp tục."
      ],
      "nat": [
       "我叫明安，越南人，中文、英文都可以溝通。",
       "Wǒ jiào Míng Ān, Yuè Nán rén, zhōng wén, yīng wén dōu kě yǐ gōu tōng.",
       "都可以溝通: \"đều giao tiếp được\", vừa tự tin vừa khiêm tốn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我住在月河街，對這條街的人和故事都很熟。",
       "Wǒ zhù zài Yuè Hé jiē, duì zhè tiáo jiē de rén hé gù shì dōu hěn shú.",
       "Tôi sống ở phố Nguyệt Hà, rất quen người và chuyện của con phố này."
      ],
      "rel": 2,
      "go": "n3",
      "r": [
       "你住在那裡？……這一點，履歷上沒有寫。",
       "Nǐ zhù zài nà lǐ?… zhè yì diǎn, lǚ lì shàng méi yǒu xiě.",
       "Bạn sống ở đó?… Điểm này trong hồ sơ không ghi."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我喜歡睡覺，也喜歡吃臭豆腐。",
       "Wǒ xǐ huān shuì jué, yě xǐ huān chī chòu dòu fǔ.",
       "Tôi thích ngủ, cũng thích ăn đậu phụ thối."
      ],
      "rel": 0,
      "r": [
       "……請說跟工作有關的事。",
       "… qǐng shuō gēn gōng zuò yǒu guān de shì.",
       "…Xin nói những gì liên quan tới công việc."
      ],
      "why": "Giới thiệu khi phỏng vấn: tên, năng lực, điều liên quan tới công việc. Sở thích để sau."
     }
    ],
    "alt": {
     "need": "v7",
     "l": [
      "請坐。……我好像在月河之夜見過你。請你用一分鐘介紹自己。",
      "Qǐng zuò.… wǒ hǎo xiàng zài Yuè Hé zhī yè jiàn guò nǐ. Qǐng nǐ yòng yì fēn zhōng jiè shào zì jǐ.",
      "Mời ngồi. …Hình như tôi từng gặp bạn ở Đêm Nguyệt Hà. Mời bạn giới thiệu bản thân trong một phút."
     ]
    },
    "pl": "Công ty Thần Quang",
    "at": [
     2,
     600
    ],
    "lv": {
     "A2": {
      "l": [
       "請坐。請介紹一下你自己。",
       "Qǐng zuò. Qǐng jiè shào yí xià nǐ zì jǐ.",
       "Mời ngồi. Mời bạn giới thiệu bản thân."
      ],
      "alt": [
       "請坐。我好像見過你。請介紹一下你自己。",
       "Qǐng zuò. Wǒ hǎo xiàng jiàn guò nǐ. Qǐng jiè shào yí xià nǐ zì jǐ.",
       "Mời ngồi. Hình như tôi từng gặp bạn. Mời bạn giới thiệu bản thân."
      ],
      "o": [
       {
        "l": [
         "我是明安，我是越南人。我會說中文和英文。",
         "Wǒ shì Míng Ān, wǒ shì Yuè Nán rén. Wǒ huì shuō zhōng wén hé yīng wén.",
         "Tôi là Minh An, người Việt Nam. Tôi nói được tiếng Trung và tiếng Anh."
        ],
        "r": [
         "很好。你會三種語言。",
         "Hěn hǎo. Nǐ huì sān zhǒng yǔ yán.",
         "Tốt. Bạn biết ba thứ tiếng."
        ]
       },
       {
        "l": [
         "我住在月河街，我認識很多店的老闆。",
         "Wǒ zhù zài Yuè Hé jiē, wǒ rèn shì hěn duō diàn de lǎo bǎn.",
         "Tôi sống ở phố Nguyệt Hà, tôi quen nhiều chủ quán."
        ],
        "r": [
         "是嗎？這很重要。",
         "Shì ma? Zhè hěn zhòng yào.",
         "Thế à? Điều này quan trọng đấy."
        ]
       },
       {
        "l": [
         "您好，您是誰？",
         "Nín hǎo, nín shì shuí?",
         "Xin chào, ông là ai?"
        ],
        "r": [
         "……我是陳經理。請介紹你自己。",
         "… wǒ shì Chén jīng lǐ. Qǐng jiè shào nǐ zì jǐ.",
         "…Tôi là trưởng phòng Trần. Mời giới thiệu bản thân bạn."
        ],
        "why": "介紹你自己 là giới thiệu về chính bạn: tên, từ đâu tới, biết làm gì."
       }
      ]
     },
     "B2": {
      "l": [
       "請坐。履歷我看過了，請你用一分鐘說明，你跟其他應徵者有什麼不同。",
       "Qǐng zuò. Lǚ lì wǒ kàn guò le, qǐng nǐ yòng yì fēn zhōng shuō míng, nǐ gēn qí tā yìng zhēng zhě yǒu shén me bù tóng.",
       "Mời ngồi. Hồ sơ tôi xem rồi, mời bạn trong một phút nói rõ bạn khác các ứng viên khác ở chỗ nào."
      ],
      "alt": [
       "請坐。……月河之夜那天，我見過你。履歷我看了，請用一分鐘說明，你跟其他應徵者有什麼不同。",
       "Qǐng zuò.… Yuè Hé zhī yè nà tiān, wǒ jiàn guò nǐ. Lǚ lì wǒ kàn le, qǐng yòng yì fēn zhōng shuō míng, nǐ gēn qí tā yìng zhēng zhě yǒu shén me bù tóng.",
       "Mời ngồi. …Hôm Đêm Nguyệt Hà tôi đã gặp bạn. Hồ sơ tôi xem rồi, mời bạn trong một phút nói rõ bạn khác các ứng viên khác ở chỗ nào."
      ],
      "o": [
       {
        "l": [
         "除了中、越、英三語能力，我還長期協助同學跟店家溝通。",
         "Chú le zhōng, yuè, yīng sān yǔ néng lì, wǒ hái cháng qí xié zhù tóng xué gēn diàn jiā gōu tōng.",
         "Ngoài khả năng ba thứ tiếng Trung, Việt, Anh, tôi còn thường xuyên giúp bạn học trao đổi với cửa hàng."
        ],
        "r": [
         "語言是工具，溝通才是能力。請繼續。",
         "Yǔ yán shì gōng jù, gōu tōng cái shì néng lì. Qǐng jì xù.",
         "Ngôn ngữ là công cụ, trao đổi mới là năng lực. Mời tiếp tục."
        ]
       },
       {
        "l": [
         "我自己就是月河街的住戶，店家願意跟我說真心話。",
         "Wǒ zì jǐ jiù shì Yuè Hé jiē de zhù hù, diàn jiā yuàn yì gēn wǒ shuō zhēn xīn huà.",
         "Bản thân tôi là cư dân phố Nguyệt Hà, các chủ tiệm sẵn lòng nói thật với tôi."
        ],
        "r": [
         "居民的信任，花錢也買不到。這一點，很關鍵。",
         "Jū mín de xìn rèn, huā qián yě mǎi bú dào. Zhè yì diǎn, hěn guān jiàn.",
         "Lòng tin của cư dân có tiền cũng không mua được. Điểm này rất then chốt."
        ]
       },
       {
        "l": [
         "其他應徵者我不認識，應該都比我差吧。",
         "Qí tā yìng zhēng zhě wǒ bú rèn shì, yīng gāi dōu bǐ wǒ chà ba.",
         "Các ứng viên khác tôi không quen, chắc đều kém tôi thôi."
        ],
        "r": [
         "……請談你自己，不要評論別人。",
         "… qǐng tán nǐ zì jǐ, bú yào píng lùn bié rén.",
         "…Xin nói về bạn, đừng nhận xét người khác."
        ],
        "why": "So sánh khi phỏng vấn là nêu điểm mạnh của mình, không hạ thấp người khác."
       }
      ]
     }
    }
   },
   "n3": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "你為什麼想做這份工作？",
     "Nǐ wèi shén me xiǎng zuò zhè fèn gōng zuò?",
     "Vì sao bạn muốn làm công việc này?"
    ],
    "g": "Nêu lý do thuyết phục.",
    "o": [
     {
      "t": "ok",
      "l": [
       "因為我想幫不會說中文的居民表達意見。",
       "Yīn wèi wǒ xiǎng bāng bú huì shuō zhōng wén de jū mín biǎo dá yì jiàn.",
       "Vì tôi muốn giúp những người dân không nói được tiếng Trung bày tỏ ý kiến."
      ],
      "rel": 3,
      "go": "n4",
      "r": [
       "這條街，確實有很多外國店家。想得很周到。",
       "Zhè tiáo jiē, què shí yǒu hěn duō wài guó diàn jiā. Xiǎng de hěn zhōu dào.",
       "Con phố này đúng là có nhiều cửa hàng của người nước ngoài. Suy nghĩ chu đáo."
      ]
     },
     {
      "t": "ok",
      "l": [
       "這份工作可以用到我的語言能力，也能學習溝通。",
       "Zhè fèn gōng zuò kě yǐ yòng dào wǒ de yǔ yán néng lì, yě néng xué xí gōu tōng.",
       "Công việc này dùng được khả năng ngôn ngữ của tôi, và giúp tôi học cách trao đổi."
      ],
      "rel": 1,
      "go": "n4",
      "r": [
       "合理。那麼，談談你的經驗。",
       "Hé lǐ. Nà me, tán tan nǐ de jīng yàn.",
       "Hợp lý. Vậy nói về kinh nghiệm của bạn."
      ]
     },
     {
      "t": "off",
      "l": [
       "因為薪水很高。",
       "Yīn wèi xīn shuǐ hěn gāo.",
       "Vì lương cao."
      ],
      "rel": 0,
      "r": [
       "薪水的部分，最後會談。還有別的理由嗎？",
       "Xīn shuǐ de bù fèn, zuì hòu huì tán. Hái yǒu bié de lǐ yóu ma?",
       "Phần lương cuối buổi sẽ bàn. Còn lý do nào khác không?"
      ],
      "why": "Lương là lý do thật, nhưng nên hỏi ở cuối. Trước hết nêu điều bạn đóng góp được."
     }
    ],
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "你為什麼想來這裡工作？",
       "Nǐ wèi shén me xiǎng lái zhè lǐ gōng zuò?",
       "Vì sao bạn muốn làm việc ở đây?"
      ],
      "o": [
       {
        "l": [
         "因為我想幫月河街的人。",
         "Yīn wèi wǒ xiǎng bāng Yuè Hé jiē de rén.",
         "Vì tôi muốn giúp người ở phố Nguyệt Hà."
        ],
        "r": [
         "這個想法很好。",
         "Zhè ge xiǎng fǎ hěn hǎo.",
         "Ý nghĩ này rất tốt."
        ]
       },
       {
        "l": [
         "因為我想多說中文，也想學新的東西。",
         "Yīn wèi wǒ xiǎng duō shuō zhōng wén, yě xiǎng xué xīn de dōng xi.",
         "Vì tôi muốn nói tiếng Trung nhiều hơn, cũng muốn học điều mới."
        ],
        "r": [
         "好。你做過什麼？",
         "Hǎo. Nǐ zuò guò shén me?",
         "Được. Bạn từng làm gì rồi?"
        ]
       },
       {
        "l": [
         "因為我沒有錢了。",
         "Yīn wèi wǒ méi yǒu qián le.",
         "Vì tôi hết tiền rồi."
        ],
        "r": [
         "……還有別的原因嗎？",
         "… hái yǒu bié de yuán yīn ma?",
         "…Còn lý do nào khác không?"
        ],
        "why": "Lý do tiền là thật nhưng nên để sau. Trước hết nói bạn muốn giúp gì, học gì."
       }
      ]
     },
     "B2": {
      "l": [
       "以你的條件，應該有更輕鬆的選擇。為什麼偏偏選這份工作？",
       "Yǐ nǐ de tiáo jiàn, yīng gāi yǒu gèng qīng sōng de xuǎn zé. Wèi shén me piān piān xuǎn zhè fèn gōng zuò?",
       "Với điều kiện của bạn, chắc có lựa chọn nhàn hơn. Sao lại chọn đúng công việc này?"
      ],
      "o": [
       {
        "l": [
         "因為這條街有些聲音沒有人聽見，我想當那座橋。",
         "Yīn wèi zhè tiáo jiē yǒu xiē shēng yīn méi yǒu rén tīng jiàn, wǒ xiǎng dāng nà zuò qiáo.",
         "Vì con phố này có những tiếng nói không ai nghe thấy, tôi muốn làm cây cầu ấy."
        ],
        "r": [
         "……「那座橋」。說得好，希望你也做得到。",
         "… “nà zuò qiáo”. Shuō de hǎo, xī wàng nǐ yě zuò de dào.",
         "…\"Cây cầu ấy\". Nói hay lắm, mong bạn cũng làm được."
        ]
       },
       {
        "l": [
         "比起輕鬆，我更在意能不能把所學真正用在工作上。",
         "Bǐ qǐ qīng sōng, wǒ gèng zài yì néng bù néng bǎ suǒ xué zhēn zhèng yòng zài gōng zuò shàng.",
         "So với nhàn hạ, tôi để tâm hơn tới việc có thật sự dùng được điều đã học vào công việc không."
        ],
        "r": [
         "態度很務實。那麼，談談你的經驗。",
         "Tài dù hěn wù shí. Nà me, tán tan nǐ de jīng yàn.",
         "Thái độ rất thực tế. Vậy nói về kinh nghiệm của bạn."
        ]
       },
       {
        "l": [
         "因為更輕鬆的工作，都沒有錄取我。",
         "Yīn wèi gèng qīng sōng de gōng zuò, dōu méi yǒu lù qǔ wǒ.",
         "Vì mấy việc nhàn hơn đều không nhận tôi."
        ],
        "r": [
         "你很誠實。但是，這不是理由。",
         "Nǐ hěn chéng shí. Dàn shì, zhè bú shì lǐ yóu.",
         "Bạn thật thà đấy. Nhưng đó không phải lý do."
        ],
        "why": "Thật thà quá mức khiến công việc này thành phương án thừa. Hãy nói điều khiến bạn chọn nó."
       }
      ]
     }
    }
   },
   "n4": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "請舉一個例子，說明你怎麼解決問題。",
     "Qǐng jǔ yí ge lì zi, shuō míng nǐ zěn me jiě jué wèn tí.",
     "Hãy nêu một ví dụ, cho thấy bạn giải quyết vấn đề thế nào."
    ],
    "g": "Kể một chuyện có thật của bạn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我找到一本舊筆記本，後來幫主人跟家人見了面。",
       "Wǒ zhǎo dào yì běn jiù bǐ jì běn, hòu lái bāng zhǔ rén gēn jiā rén jiàn le miàn.",
       "Tôi tìm thấy một cuốn sổ cũ, rồi giúp chủ nhân của nó gặp lại người nhà."
      ],
      "rel": 3,
      "go": "n5",
      "r": [
       "……是何先生的那件事？原來是你。",
       "… shì Hé xiān shēng de nà jiàn shì? Yuán lái shì nǐ.",
       "…Là chuyện của ông Hà? Hóa ra là bạn."
      ],
      "need": "t7",
      "by": "Nhờ bạn đã đưa 小蓮 về gặp bố"
     },
     {
      "t": "ok",
      "l": [
       "有一次朋友掉了錢包，我陪他一攤一攤問，最後找到了。",
       "Yǒu yí cì péng you diào le qián bāo, wǒ péi tā yì tān yì tān wèn, zuì hòu zhǎo dào le.",
       "Có lần bạn tôi rơi ví, tôi cùng bạn hỏi từng sạp, cuối cùng tìm được."
      ],
      "rel": 2,
      "go": "n5",
      "r": [
       "有耐心，也不慌張。可以。",
       "Yǒu nài xīn, yě bù huāng zhāng. Kě yǐ.",
       "Kiên nhẫn, lại không hoảng. Được."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我接過詐騙電話，我先確認，沒有被騙。",
       "Wǒ jiē guò zhà piàn diàn huà, wǒ xiān què rèn, méi yǒu bèi piàn.",
       "Tôi từng nhận điện thoại lừa đảo, tôi xác minh trước nên không bị lừa."
      ],
      "rel": 1,
      "go": "n5",
      "r": [
       "先確認，再行動。很好的習慣。",
       "Xiān què rèn, zài xíng dòng. Hěn hǎo de xí guàn.",
       "Xác minh trước, hành động sau. Thói quen rất tốt."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我沒有問題，我很健康。",
       "Wǒ méi yǒu wèn tí, wǒ hěn jiàn kāng.",
       "Tôi không có vấn đề gì, tôi khỏe lắm."
      ],
      "rel": 0,
      "r": [
       "我問的是工作上的能力，不是身體。",
       "Wǒ wèn de shì gōng zuò shàng de néng lì, bú shì shēn tǐ.",
       "Tôi hỏi năng lực làm việc, không phải sức khỏe."
      ],
      "why": "解決問題 là giải quyết vấn đề. Trả lời theo thứ tự: chuyện gì, bạn làm gì, kết quả."
     }
    ],
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "你幫過別人嗎？請說一件事。",
       "Nǐ bāng guò bié rén ma? Qǐng shuō yí jiàn shì.",
       "Bạn từng giúp ai chưa? Hãy kể một chuyện."
      ],
      "o": [
       {
        "l": [
         "我幫何先生找到他的女兒。",
         "Wǒ bāng Hé xiān shēng zhǎo dào tā de nǚ ér.",
         "Tôi đã giúp ông Hà tìm được con gái."
        ],
        "r": [
         "……原來是你。",
         "… yuán lái shì nǐ.",
         "…Hóa ra là bạn."
        ]
       },
       {
        "l": [
         "朋友的錢包不見了，我陪他去找，找到了。",
         "Péng you de qián bāo bú jiàn le, wǒ péi tā qù zhǎo, zhǎo dào le.",
         "Bạn tôi mất ví, tôi đi tìm cùng bạn ấy, tìm được rồi."
        ],
        "r": [
         "很好。你很有耐心。",
         "Hěn hǎo. Nǐ hěn yǒu nài xīn.",
         "Tốt. Bạn rất kiên nhẫn."
        ]
       },
       {
        "l": [
         "有人打電話騙我，我沒有給他錢。",
         "Yǒu rén dǎ diàn huà piàn wǒ, wǒ méi yǒu gěi tā qián.",
         "Có người gọi điện lừa tôi, tôi không đưa tiền cho hắn."
        ],
        "r": [
         "很好。你很小心。",
         "Hěn hǎo. Nǐ hěn xiǎo xīn.",
         "Tốt. Bạn rất cẩn thận."
        ]
       },
       {
        "l": [
         "請您幫我。",
         "Qǐng nín bāng wǒ.",
         "Xin ông giúp tôi."
        ],
        "r": [
         "我是問，你幫過誰？",
         "Wǒ shì wèn, nǐ bāng guò shuí?",
         "Tôi hỏi là bạn từng giúp ai?"
        ],
        "why": "幫過 là \"đã từng giúp\". Kể một chuyện đã xảy ra: 我幫朋友找到錢包."
       }
      ]
     },
     "B2": {
      "l": [
       "請舉一個具體的例子，說明你在壓力之下如何處理問題，結果如何。",
       "Qǐng jǔ yí ge jù tǐ de lì zi, shuō míng nǐ zài yā lì zhī xià rú hé chǔ lǐ wèn tí, jié guǒ rú hé.",
       "Hãy nêu một ví dụ cụ thể, cho thấy bạn xử lý vấn đề dưới áp lực thế nào, và kết quả ra sao."
      ],
      "o": [
       {
        "l": [
         "我憑一本沒有署名的筆記本，一步一步查證，最後讓一對父女重逢。",
         "Wǒ píng yì běn méi yǒu shǔ míng de bǐ jì běn, yí bù yí bù chá zhèng, zuì hòu ràng yí duì fù nǚ chóng féng.",
         "Từ một cuốn sổ không ký tên, tôi xác minh từng bước, cuối cùng giúp hai cha con đoàn tụ."
        ],
        "r": [
         "……何先生的事，整條街都在說。原來是你。",
         "… Hé xiān shēng de shì, zhěng tiáo jiē dōu zài shuō. Yuán lái shì nǐ.",
         "…Chuyện của ông Hà cả phố đều kể. Hóa ra là bạn."
        ]
       },
       {
        "l": [
         "朋友弄丟錢包時很慌，我先請他掛失，再沿路詢問，半小時就找回來了。",
         "Péng you nòng diū qián bāo shí hěn huāng, wǒ xiān qǐng tā guà shī, zài yán lù xún wèn, bàn xiǎo shí jiù zhǎo huí lái le.",
         "Khi bạn tôi mất ví rất cuống, tôi bảo bạn khóa thẻ trước, rồi hỏi dọc đường, nửa tiếng là tìm lại được."
        ],
        "r": [
         "先止損，再找原因。順序是對的。",
         "Xiān zhǐ sǔn, zài zhǎo yuán yīn. Shùn xù shì duì de.",
         "Chặn thiệt hại trước, rồi tìm nguyên nhân. Thứ tự đúng."
        ]
       },
       {
        "l": [
         "我接到假冒銀行的電話，對方不斷施壓，我堅持先查證，因此沒有損失。",
         "Wǒ jiē dào jiǎ mào yín háng de diàn huà, duì fāng bú duàn shī yā, wǒ jiān chí xiān chá zhèng, yīn cǐ méi yǒu sǔn shī.",
         "Tôi nhận cuộc gọi giả danh ngân hàng, bên kia liên tục gây áp lực, tôi kiên quyết xác minh trước nên không mất gì."
        ],
        "r": [
         "壓力越大，越要查證。很好。",
         "Yā lì yuè dà, yuè yào chá zhèng. Hěn hǎo.",
         "Áp lực càng lớn càng phải xác minh. Rất tốt."
        ]
       },
       {
        "l": [
         "我壓力大的時候，通常會先睡一覺再說。",
         "Wǒ yā lì dà de shí hòu, tōng cháng huì xiān shuì yì jué zài shuō.",
         "Lúc áp lực lớn, tôi thường ngủ một giấc rồi tính."
        ],
        "r": [
         "……那問題呢？問題也睡著了嗎？",
         "… nà wèn tí ne? Wèn tí yě shuì zháo le ma?",
         "…Thế còn vấn đề? Vấn đề cũng ngủ luôn à?"
        ],
        "why": "Câu này hỏi cách xử lý và kết quả. Kể theo thứ tự: tình huống, bạn làm gì, kết quả."
       }
      ]
     }
    }
   },
   "n5": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "你的缺點是什麼？",
     "Nǐ de quē diǎn shì shén me?",
     "Nhược điểm của bạn là gì?"
    ],
    "g": "Trả lời khôn khéo mà thật.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我的中文還不夠好，所以我每天都練習。",
       "Wǒ de zhōng wén hái bú gòu hǎo, suǒ yǐ wǒ měi tiān dōu liàn xí.",
       "Tiếng Trung của tôi chưa đủ tốt, nên ngày nào tôi cũng luyện."
      ],
      "rel": 2,
      "go": "n6",
      "r": [
       "你剛剛說的每一句，我都聽得懂。",
       "Nǐ gāng gāng shuō de měi yí jù, wǒ dōu tīng de dǒng.",
       "Từng câu bạn vừa nói, tôi đều nghe hiểu."
      ],
      "nat": [
       "我比較急，不過我會先列清單再動手。",
       "Wǒ bǐ jiào jí, bú guò wǒ huì xiān liè qīng dān zài dòng shǒu.",
       "列清單: lập danh sách. 動手: bắt tay vào làm."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我有時候太急，現在會先寫下來再做。",
       "Wǒ yǒu shí hòu tài jí, xiàn zài huì xiān xiě xià lái zài zuò.",
       "Đôi khi tôi hơi vội, giờ tôi viết ra trước rồi mới làm."
      ],
      "rel": 1,
      "go": "n6",
      "r": [
       "知道問題，也有方法。很好。",
       "Zhī dào wèn tí, yě yǒu fāng fǎ. Hěn hǎo.",
       "Biết vấn đề, lại có cách. Rất tốt."
      ]
     },
     {
      "t": "off",
      "l": [
       "我沒有缺點。",
       "Wǒ méi yǒu quē diǎn.",
       "Tôi không có nhược điểm."
      ],
      "rel": 0,
      "r": [
       "每個人都有。請再想一想。",
       "Měi ge rén dōu yǒu. Qǐng zài xiǎng yì xiǎng.",
       "Ai cũng có. Xin nghĩ lại."
      ],
      "why": "Nói không có nhược điểm nghe thiếu thật. Nêu một điểm nhỏ và cách bạn đang sửa."
     }
    ],
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "你有什麼地方做得不好？",
       "Nǐ yǒu shén me dì fāng zuò de bù hǎo?",
       "Bạn có điểm nào làm chưa tốt?"
      ],
      "o": [
       {
        "l": [
         "我的中文不太好，可是我每天都學。",
         "Wǒ de zhōng wén bú tài hǎo, kě shì wǒ měi tiān dōu xué.",
         "Tiếng Trung của tôi chưa tốt lắm, nhưng ngày nào tôi cũng học."
        ],
        "r": [
         "我都聽得懂。很好。",
         "Wǒ dōu tīng de dǒng. Hěn hǎo.",
         "Tôi đều nghe hiểu. Rất tốt."
        ]
       },
       {
        "l": [
         "我做事太快，現在我會慢一點。",
         "Wǒ zuò shì tài kuài, xiàn zài wǒ huì màn yì diǎn.",
         "Tôi làm việc nhanh quá, giờ tôi làm chậm lại một chút."
        ],
        "r": [
         "知道問題，很好。",
         "Zhī dào wèn tí, hěn hǎo.",
         "Biết vấn đề là tốt."
        ]
       },
       {
        "l": [
         "沒有，我什麼都很好。",
         "Méi yǒu, wǒ shén me dōu hěn hǎo.",
         "Không có, cái gì tôi cũng giỏi."
        ],
        "r": [
         "每個人都有。請再想一想。",
         "Měi ge rén dōu yǒu. Qǐng zài xiǎng yì xiǎng.",
         "Ai cũng có. Xin nghĩ lại."
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "如果我去問你的同學，他們會說你最大的缺點是什麼？",
       "Rú guǒ wǒ qù wèn nǐ de tóng xué, tā mén huì shuō nǐ zuì dà de quē diǎn shì shén me?",
       "Nếu tôi đi hỏi bạn học của bạn, họ sẽ nói nhược điểm lớn nhất của bạn là gì?"
      ],
      "o": [
       {
        "l": [
         "他們大概會說我愛鑽牛角尖，所以我現在會替自己設定期限。",
         "Tā mén dà gài huì shuō wǒ ài zuān niú jiǎo jiān, suǒ yǐ wǒ xiàn zài huì tì zì jǐ shè dìng qí xiàn.",
         "Chắc họ sẽ nói tôi hay đâm đầu vào chi tiết, nên giờ tôi tự đặt hạn chót cho mình."
        ],
        "r": [
         "有自覺，也有對策。這比沒有缺點更難得。",
         "Yǒu zì jué, yě yǒu duì cè. Zhè bǐ méi yǒu quē diǎn gèng nán de.",
         "Tự biết mình, lại có cách đối phó. Điều này quý hơn là không có nhược điểm."
        ]
       },
       {
        "l": [
         "他們會說我不太會拒絕別人，我正在學著先排好優先順序。",
         "Tā mén huì shuō wǒ bú tài huì jù jué bié rén, wǒ zhèng zài xué zhe xiān pái hǎo yōu xiān shùn xù.",
         "Họ sẽ nói tôi không giỏi từ chối, tôi đang học cách xếp thứ tự ưu tiên trước."
        ],
        "r": [
         "在這裡，你會有很多機會練習拒絕。",
         "Zài zhè lǐ, nǐ huì yǒu hěn duō jī huì liàn xí jù jué.",
         "Ở đây, bạn sẽ có nhiều dịp luyện từ chối."
        ]
       },
       {
        "l": [
         "他們會說我太完美了，讓大家壓力很大。",
         "Tā mén huì shuō wǒ tài wán měi le, ràng dà jiā yā lì hěn dà.",
         "Họ sẽ nói tôi hoàn hảo quá, khiến mọi người áp lực."
        ],
        "r": [
         "……這個答案，我這星期聽過三次了。",
         "… zhè ge dá àn, wǒ zhè xīng qí tīng guò sān cì le.",
         "…Câu trả lời này, tuần này tôi nghe ba lần rồi."
        ],
        "why": "Khoe trá hình thì người phỏng vấn nhận ra ngay. Nêu điểm yếu thật và cách bạn đang sửa."
       }
      ]
     }
    }
   },
   "n6": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "時薪兩百二，每星期最多二十個小時。你有什麼問題要問嗎？",
     "Shí xīn liǎng bǎi èr, měi xīng qí zuì duō èr shí ge xiǎo shí. Nǐ yǒu shén me wèn tí yào wèn ma?",
     "Lương hai trăm hai một giờ, mỗi tuần tối đa hai mươi tiếng. Bạn có câu hỏi gì không?"
    ],
    "g": "Hỏi một câu hay ở cuối buổi.",
    "o": [
     {
      "t": "ok",
      "l": [
       "請問我需要先申請工作證嗎？",
       "Qǐng wèn wǒ xū yào xiān shēn qǐng gōng zuò zhèng ma?",
       "Cho hỏi tôi có cần xin giấy phép lao động trước không ạ?"
      ],
      "rel": 2,
      "go": "n7",
      "r": [
       "當然。留學生要有工作證才能打工，公司會協助你。",
       "Dāng rán. Liú xué shēng yào yǒu gōng zuò zhèng cái néng dǎ gōng, gōng sī huì xié zhù nǐ.",
       "Đương nhiên. Du học sinh phải có giấy phép mới được làm thêm, công ty sẽ hỗ trợ bạn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請問第一個月的工作內容是什麼？",
       "Qǐng wèn dì yī ge yuè de gōng zuò nèi róng shì shén me?",
       "Cho hỏi công việc tháng đầu tiên gồm những gì ạ?"
      ],
      "rel": 2,
      "go": "n7",
      "r": [
       "拜訪店家，記錄意見，每星期交一份報告。",
       "Bài fǎng diàn jiā, jì lù yì jiàn, měi xīng qí jiāo yí fèn bào gào.",
       "Đi thăm các cửa hàng, ghi lại ý kiến, mỗi tuần nộp một báo cáo."
      ]
     },
     {
      "t": "bad",
      "l": [
       "沒有問題，再見！",
       "Méi yǒu wèn tí, zài jiàn!",
       "Không có câu hỏi, tạm biệt!"
      ],
      "rel": 0,
      "r": [
       "等一下。面試還沒結束。",
       "Děng yí xià. Miàn shì hái méi jié shù.",
       "Khoan. Buổi phỏng vấn chưa kết thúc."
      ],
      "why": "Khi được hỏi \"có câu hỏi gì không\", hãy hỏi một câu về công việc để tỏ ra quan tâm."
     }
    ],
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "一個小時兩百二十塊。你有問題嗎？",
       "Yí ge xiǎo shí liǎng bǎi èr shí kuài. Nǐ yǒu wèn tí ma?",
       "Một giờ hai trăm hai mươi tệ. Bạn có câu hỏi không?"
      ],
      "o": [
       {
        "l": [
         "我是學生，我可以工作嗎？",
         "Wǒ shì xué shēng, wǒ kě yǐ gōng zuò ma?",
         "Tôi là sinh viên, tôi có được làm việc không ạ?"
        ],
        "r": [
         "可以，不過你要先有工作證。",
         "Kě yǐ, bú guò nǐ yào xiān yǒu gōng zuò zhèng.",
         "Được, nhưng bạn phải có giấy phép lao động trước."
        ]
       },
       {
        "l": [
         "我每天要做什麼？",
         "Wǒ měi tiān yào zuò shén me?",
         "Mỗi ngày tôi phải làm gì ạ?"
        ],
        "r": [
         "去店裡，聽老闆們說話，再寫下來。",
         "Qù diàn lǐ, tīng lǎo bǎn mén shuō huà, zài xiě xià lái.",
         "Tới các cửa tiệm, nghe các chủ tiệm nói, rồi ghi lại."
        ]
       },
       {
        "l": [
         "兩百二十個小時？太多了！",
         "Liǎng bǎi èr shí ge xiǎo shí? Tài duō le!",
         "Hai trăm hai mươi tiếng? Nhiều quá!"
        ],
        "r": [
         "不是。一個小時，兩百二十塊錢。",
         "Bú shì. Yí ge xiǎo shí, liǎng bǎi èr shí kuài qián.",
         "Không phải. Một giờ, hai trăm hai mươi tệ."
        ],
        "why": "塊 là đơn vị tiền. 一個小時兩百二十塊 là tiền công mỗi giờ."
       }
      ]
     },
     "B2": {
      "l": [
       "時薪兩百二，依規定每週不得超過二十小時，試用期一個月。你有什麼想進一步了解的？",
       "Shí xīn liǎng bǎi èr, yī guī dìng měi zhōu bù dé chāo guò èr shí xiǎo shí, shì yòng qí yí ge yuè. Nǐ yǒu shén me xiǎng jìn yí bù liǎo jiě de?",
       "Lương giờ hai trăm hai, theo quy định mỗi tuần không quá hai mươi tiếng, thử việc một tháng. Bạn muốn tìm hiểu thêm điều gì?"
      ],
      "o": [
       {
        "l": [
         "請問工作許可由我自行申請，還是由公司協助辦理？",
         "Qǐng wèn gōng zuò xǔ kě yóu wǒ zì xíng shēn qǐng, hái shì yóu gōng sī xié zhù bàn lǐ?",
         "Cho hỏi giấy phép lao động do tôi tự xin hay công ty hỗ trợ làm ạ?"
        ],
        "r": [
         "由你透過學校申請，公司會提供所需文件。許可下來之前，不能上班。",
         "Yóu nǐ tòu guò xué xiào shēn qǐng, gōng sī huì tí gōng suǒ xū wén jiàn. Xǔ kě xià lái zhī qián, bù néng shàng bān.",
         "Bạn xin qua trường, công ty sẽ cấp giấy tờ cần thiết. Chưa có giấy phép thì chưa được đi làm."
        ]
       },
       {
        "l": [
         "請問試用期的表現，會依照哪些標準來評估？",
         "Qǐng wèn shì yòng qí de biǎo xiàn, huì yī zhào nǎ xiē biāo zhǔn lái píng gū?",
         "Cho hỏi trong thời gian thử việc sẽ đánh giá theo những tiêu chuẩn nào ạ?"
        ],
        "r": [
         "準時、紀錄準確，還有，店家願不願意再見到你。",
         "Zhǔn shí, jì lù zhǔn què, hái yǒu, diàn jiā yuàn bú yuàn yì zài jiàn dào nǐ.",
         "Đúng giờ, ghi chép chính xác, và chủ tiệm có muốn gặp lại bạn không."
        ]
       },
       {
        "l": [
         "二十個小時不夠，我可以偷偷多做一點嗎？",
         "Èr shí ge xiǎo shí bú gòu, wǒ kě yǐ tōu tōu duō zuò yì diǎn ma?",
         "Hai mươi tiếng không đủ, tôi lén làm thêm được không?"
        ],
        "r": [
         "不行。違反規定，你跟公司都會受罰。",
         "Bù xíng. Wéi fǎn guī dìng, nǐ gēn gōng sī dōu huì shòu fá.",
         "Không được. Vi phạm quy định thì cả bạn lẫn công ty đều bị phạt."
        ],
        "why": "不得超過 là \"không được vượt quá\", quy định cho du học sinh trong kỳ học. Đừng đề nghị làm chui."
       }
      ]
     }
    }
   },
   "n7": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "今天就到這裡。結果，星期五以前通知你。",
     "Jīn tiān jiù dào zhè lǐ. Jié guǒ, xīng qí wǔ yǐ qián tōng zhī nǐ.",
     "Hôm nay tới đây thôi. Kết quả sẽ báo cho bạn trước thứ Sáu."
    ],
    "g": "Chào ra về.",
    "o": [
     {
      "t": "ok",
      "l": [
       "謝謝您給我這個機會，我等您的好消息。",
       "Xiè xie nín gěi wǒ zhè ge jī huì, wǒ děng nín de hǎo xiāo xī.",
       "Cảm ơn ông đã cho tôi cơ hội này, tôi chờ tin tốt của ông."
      ],
      "rel": 2,
      "go": "fG",
      "r": [
       "嗯。路上小心。",
       "Ēn. Lù shàng xiǎo xīn.",
       "Ừm. Đi đường cẩn thận."
      ],
      "nat": [
       "謝謝您今天的時間，期待您的通知。",
       "Xiè xie nín jīn tiān de shí jiān, qí dài nín de tōng zhī.",
       "期待您的通知: câu kết phỏng vấn trang trọng và rất chuẩn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝經理，不管結果怎麼樣，我都學到很多。",
       "Xiè xie jīng lǐ, bù guǎn jié guǒ zěn me yàng, wǒ dōu xué dào hěn duō.",
       "Cảm ơn trưởng phòng, dù kết quả thế nào tôi cũng học được nhiều."
      ],
      "rel": 2,
      "go": "fH",
      "r": [
       "……這句話，我記住了。",
       "… zhè jù huà, wǒ jì zhù le.",
       "…Câu này tôi nhớ rồi."
      ]
     },
     {
      "t": "bad",
      "l": [
       "如果不要我，您會後悔。",
       "Rú guǒ bú yào wǒ, nín huì hòu huǐ.",
       "Nếu không nhận tôi, ông sẽ hối hận."
      ],
      "rel": 0,
      "r": [
       "我做決定，不靠威脅。",
       "Wǒ zuò jué dìng, bú kào wēi xié.",
       "Tôi quyết định không dựa vào lời đe dọa."
      ],
      "why": "Câu này nghe như đe dọa. Kết thúc bằng 謝謝您給我這個機會."
     }
    ],
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "好，今天到這裡。星期五以前，我會打電話給你。",
       "Hǎo, jīn tiān dào zhè lǐ. Xīng qí wǔ yǐ qián, wǒ huì dǎ diàn huà gěi nǐ.",
       "Được, hôm nay tới đây. Trước thứ Sáu tôi sẽ gọi cho bạn."
      ],
      "o": [
       {
        "l": [
         "謝謝您，我等您的電話。",
         "Xiè xie nín, wǒ děng nín de diàn huà.",
         "Cảm ơn ông, tôi chờ điện thoại của ông."
        ],
        "r": [
         "好。路上小心。",
         "Hǎo. Lù shàng xiǎo xīn.",
         "Ừ. Đi đường cẩn thận."
        ]
       },
       {
        "l": [
         "謝謝您，今天我學到很多。",
         "Xiè xie nín, jīn tiān wǒ xué dào hěn duō.",
         "Cảm ơn ông, hôm nay tôi học được nhiều."
        ],
        "r": [
         "……很好。再見。",
         "… hěn hǎo. Zài jiàn.",
         "…Tốt lắm. Tạm biệt."
        ]
       },
       {
        "l": [
         "好，星期五我會打電話給您。",
         "Hǎo, xīng qí wǔ wǒ huì dǎ diàn huà gěi nín.",
         "Vâng, thứ Sáu tôi sẽ gọi cho ông."
        ],
        "r": [
         "不用。是我打給你。",
         "Bú yòng. Shì wǒ dǎ gěi nǐ.",
         "Không cần. Là tôi gọi cho bạn."
        ],
        "why": "我會打電話給你: người nói gọi cho bạn. Bạn chỉ cần đáp 我等您的電話."
       }
      ]
     },
     "B2": {
      "l": [
       "今天先談到這裡。最晚星期五會有結果，不論錄取與否，都會通知你。",
       "Jīn tiān xiān tán dào zhè lǐ. Zuì wǎn xīng qí wǔ huì yǒu jié guǒ, bú lùn lù qǔ yǔ fǒu, dōu huì tōng zhī nǐ.",
       "Hôm nay tạm bàn tới đây. Muộn nhất thứ Sáu có kết quả, dù nhận hay không đều sẽ báo cho bạn."
      ],
      "o": [
       {
        "l": [
         "感謝您撥冗面試，若需要補充任何資料，請隨時與我聯絡。",
         "Gǎn xiè nín bō rǒng miàn shì, ruò xū yào bǔ chōng rèn hé zī liào, qǐng suí shí yǔ wǒ lián luò.",
         "Cảm ơn ông dành thời gian phỏng vấn, nếu cần bổ sung tài liệu gì xin cứ liên lạc với tôi."
        ],
        "r": [
         "嗯。你很有禮貌，也很清楚。路上小心。",
         "Ēn. Nǐ hěn yǒu lǐ mào, yě hěn qīng chu. Lù shàng xiǎo xīn.",
         "Ừm. Bạn lễ phép, lại rõ ràng. Đi đường cẩn thận."
        ]
       },
       {
        "l": [
         "謝謝經理，今天的問題讓我重新認識了自己，不管結果如何，都很值得。",
         "Xiè xie jīng lǐ, jīn tiān de wèn tí ràng wǒ chóng xīn rèn shì le zì jǐ, bù guǎn jié guǒ rú hé, dōu hěn zhí dé.",
         "Cảm ơn trưởng phòng, câu hỏi hôm nay khiến tôi hiểu lại chính mình, dù kết quả thế nào cũng rất đáng."
        ],
        "r": [
         "……很少有人這樣說。我記住了。",
         "… hěn shǎo yǒu rén zhè yàng shuō. Wǒ jì zhù le.",
         "…Ít ai nói như vậy. Tôi nhớ rồi."
        ]
       },
       {
        "l": [
         "不論錄取與否？那就是一定會錄取囉？",
         "Bú lùn lù qǔ yǔ fǒu? Nà jiù shì yí dìng huì lù qǔ luo?",
         "Dù nhận hay không? Vậy là chắc chắn nhận rồi chứ gì?"
        ],
        "r": [
         "不是。是兩種結果都會通知你。",
         "Bú shì. Shì liǎng zhǒng jié guǒ dōu huì tōng zhī nǐ.",
         "Không. Là kết quả nào cũng sẽ báo cho bạn."
        ],
        "why": "不論……與否 là \"dù có… hay không\". 錄取 là được nhận."
       }
      ]
     }
    }
   },
   "fG": {
    "bg": "quan",
    "who": "chen",
    "mood": "calm",
    "l": [
     "恭喜。下星期一，早上九點，請準時。",
     "Gōng xǐ. Xià xīng qí yī, zǎo shàng jiǔ diǎn, qǐng zhǔn shí.",
     "Chúc mừng. Thứ Hai tuần sau, chín giờ sáng, xin đúng giờ."
    ],
    "end": [
     "Cuộc gọi sớm hơn hẹn",
     "Ông gọi ngay chiều thứ Tư, sớm hai ngày. Tiểu Kiệt kể lại: hôm đó ông Trần cười lần thứ hai."
    ],
    "pl": "Điện thoại",
    "at": [
     3,
     930
    ],
    "lv": {
     "A2": {
      "l": [
       "你好，我是陳經理。你可以來上班了。星期一早上九點，不要遲到。",
       "Nǐ hǎo, wǒ shì Chén jīng lǐ. Nǐ kě yǐ lái shàng bān le. Xīng qí yī zǎo shàng jiǔ diǎn, bú yào chí dào.",
       "Chào bạn, tôi là trưởng phòng Trần. Bạn có thể đi làm rồi. Thứ Hai chín giờ sáng, đừng tới muộn."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "恭喜，經過討論，我們決定錄取你。工作許可的文件已經寄出，核准之後，第一個星期一早上九點報到，請準時。",
       "Gōng xǐ, jīng guò tǎo lùn, wǒ mén jué dìng lù qǔ nǐ. Gōng zuò xǔ kě de wén jiàn yǐ jīng jì chū, hé zhǔn zhī hòu, dì yī ge xīng qí yī zǎo shàng jiǔ diǎn bào dào, qǐng zhǔn shí.",
       "Chúc mừng, sau khi bàn bạc, chúng tôi quyết định nhận bạn. Giấy tờ xin phép lao động đã gửi đi, sau khi được duyệt, chín giờ sáng thứ Hai đầu tiên tới nhận việc, xin đúng giờ."
      ],
      "o": []
     }
    }
   },
   "fH": {
    "bg": "quan",
    "who": "jie",
    "mood": "calm",
    "l": [
     "嘿，偷偷告訴你，你上了！不要說是我說的，不然我會沒命！",
     "Hēi, tōu tōu gào sù nǐ, nǐ shàng le! Bú yào shuō shì wǒ shuō de, bù rán wǒ huì méi mìng!",
     "Hê, nói nhỏ cho bạn biết, bạn đậu rồi! Đừng bảo là mình nói nhé, không là mình mất mạng!"
    ],
    "end": [
     "Tin mật từ tầng năm",
     "Hai phút sau, ông Trần gửi thư báo chính thức. Dòng cuối ghi: \"請轉告小傑，我知道了。\""
    ],
    "pl": "Tin nhắn",
    "at": [
     3,
     930
    ],
    "lv": {
     "A2": {
      "l": [
       "嘿，你可以來上班了！不要說是我說的！",
       "Hēi, nǐ kě yǐ lái shàng bān le! Bú yào shuō shì wǒ shuō de!",
       "Hê, bạn được nhận rồi! Đừng bảo là mình nói nhé!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "嘿，內部消息：你錄取了！拜託裝作不知道，不然下一個要找工作的人就是我，救命！",
       "Hēi, nèi bù xiāo xī: nǐ lù qǔ le! Bài tuō zhuāng zuò bù zhī dào, bù rán xià yí ge yào zhǎo gōng zuò de rén jiù shì wǒ, jiù mìng!",
       "Hê, tin nội bộ: bạn đậu rồi! Làm ơn giả vờ không biết, không thì người phải đi tìm việc tiếp theo là mình, cứu với!"
      ],
      "o": []
     }
    }
   }
  },
  "lvs": [
   "A2",
   "B1",
   "B2"
  ],
  "voc": [
   [
    "面試",
    "miàn shì",
    "phỏng vấn",
    "B2"
   ],
   [
    "履歷",
    "lǚ lì",
    "hồ sơ xin việc",
    "C2+"
   ],
   [
    "經驗",
    "jīng yàn",
    "kinh nghiệm",
    "A2"
   ],
   [
    "薪水",
    "xīn shuǐ",
    "lương",
    "B2"
   ],
   [
    "解決",
    "jiě jué",
    "giải quyết",
    "B2"
   ],
   [
    "缺點",
    "quē diǎn",
    "nhược điểm",
    "B2"
   ],
   [
    "申請",
    "shēn qǐng",
    "xin, nộp đơn",
    "B2"
   ],
   [
    "機會",
    "jī huì",
    "cơ hội",
    "A2"
   ]
  ]
 }
};
window.storyAt = (k, lv) => {
  const c = window.STORY[k], nodes = {};
  Object.keys(c.nodes).forEach((i) => {
    const x = c.nodes[i], v = x.lv && x.lv[lv];
    if (!v) { nodes[i] = x; return; }
    const y = nodes[i] = Object.assign({}, x, { l: v.l || x.l });
    if (x.alt && v.alt) y.alt = { need: x.alt.need, l: v.alt };
    if (x.o) y.o = x.o.map((o, j) => { const q = v.o[j]; if (!q) return o; const z = Object.assign({}, o, q); if (lv !== 'A2') delete z.nat; return z; });
  });
  return Object.assign({}, c, { nodes });
};
window.WORLD = {
 "place": {
  "hem": "Trước nhà trọ",
  "phong": "Phòng 302",
  "quan": "Quán Nguyệt Hà"
 },
 "people": {
  "lin": {
   "zh": "林阿姨",
   "py": "Lín ā yí",
   "vi": "cô Lâm, chủ nhà trọ",
   "ch": "林",
   "col": "r",
   "g": "f",
   "tone": [
    0.95,
    1.0
   ],
   "say": "Hay than 哎唷, cuối câu có 啦, tự xưng 阿姨. Càm ràm nhưng ấm áp."
  },
  "qing": {
   "zh": "小晴",
   "py": "Xiǎo Qíng",
   "vi": "Tiểu Tình, nhân viên quán",
   "ch": "晴",
   "col": "g",
   "g": "f",
   "tone": [
    1.5,
    1.08
   ],
   "say": "Vui và nhanh: 哇, 超……的, 耶, 喔."
  },
  "zhou": {
   "zh": "周老闆",
   "py": "Zhōu lǎo bǎn",
   "vi": "ông Chu, chủ quán cà phê",
   "ch": "周",
   "col": "b",
   "g": "m",
   "tone": [
    0.5,
    0.9
   ],
   "say": "Câu cụt, không thêm 啦 hay 喔. Nói ít, nghĩ nhiều."
  },
  "he": {
   "zh": "何爺爺",
   "py": "Hé yé ye",
   "vi": "ông Hà, khách quen",
   "ch": "何",
   "col": "y",
   "g": "m",
   "tone": [
    0.72,
    0.68
   ],
   "say": "Chậm, hay ngừng giữa câu. Gọi 年輕人啊, 孩子, tự xưng 爺爺."
  },
  "an": {
   "zh": "明安",
   "py": "Míng Ān",
   "vi": "Minh An, du học sinh",
   "ch": "安",
   "col": "o",
   "g": "",
   "tone": [
    1.2,
    0.88
   ],
   "say": "Rụt rè, lịch sự: 那個……, 不好意思, 請問."
  },
  "xiang": {
   "zh": "宇翔",
   "py": "Yǔ Xiáng",
   "vi": "Vũ Tường, trợ giảng",
   "ch": "翔",
   "col": "b",
   "g": "m",
   "tone": [
    0.98,
    1.1
   ],
   "say": "Kiểu sinh viên: 欸, 超強, 也太……了吧, OK."
  },
  "wang": {
   "zh": "王老師",
   "py": "Wáng lǎo shī",
   "vi": "cô Vương, giáo viên",
   "ch": "王",
   "col": "v",
   "g": "f",
   "tone": [
    1.15,
    0.84
   ],
   "say": "Kiểu lớp học: 來, 很好, 注意喔. Nói rõ từng ý."
  },
  "shu": {
   "zh": "書店店員",
   "py": "shū diàn diàn yuán",
   "vi": "nhân viên hiệu sách",
   "ch": "書",
   "col": "g",
   "g": "f",
   "tone": [
    1.32,
    0.98
   ],
   "say": "Kiểu tổng đài, rất khách sáo: 您, 請問……呢, 為您服務."
  },
  "lian": {
   "zh": "何小蓮",
   "py": "Hé Xiǎo Lián",
   "vi": "Hà Tiểu Liên",
   "ch": "蓮",
   "col": "v",
   "g": "f",
   "tone": [
    0.88,
    0.74
   ],
   "say": "Nhỏ, ngập ngừng, hay bỏ lửng ……"
  },
  "ke": {
   "zh": "客人",
   "py": "kè rén",
   "vi": "chị khách vội",
   "ch": "客",
   "col": "o",
   "g": "f",
   "tone": [
    1.1,
    1.22
   ],
   "say": "Gấp gáp, bỏ bớt chữ, lặp lại: 快點快點, 算了算了."
  },
  "chen": {
   "zh": "陳經理",
   "py": "Chén jīng lǐ",
   "vi": "trưởng phòng Trần",
   "ch": "陳",
   "col": "v",
   "g": "m",
   "tone": [
    0.6,
    0.96
   ],
   "say": "Trang trọng, kiểu công văn: 請, 必須, 重點, 由你負責."
  },
  "jie": {
   "zh": "小傑",
   "py": "Xiǎo Jié",
   "vi": "Tiểu Kiệt, đồng nghiệp",
   "ch": "傑",
   "col": "g",
   "g": "m",
   "tone": [
    0.86,
    1.16
   ],
   "say": "Hay đùa, nói quá: 拜託, 安啦, 救命, 我快瘋了."
  },
  "hai": {
   "zh": "阿海",
   "py": "Ā Hǎi",
   "vi": "A Hải, nhân viên quán",
   "ch": "海",
   "col": "b",
   "g": "m",
   "tone": [
    1.08,
    1.04
   ],
   "say": "Nhanh nhảu, hay nói 馬上, 沒問題, nói gì cũng muốn giúp ngay."
  },
  "bao": {
   "zh": "阿寶",
   "py": "Ā Bǎo",
   "vi": "A Bảo, nhân viên văn phòng",
   "ch": "寶",
   "col": "y",
   "g": "m",
   "tone": [
    0.92,
    0.9
   ],
   "say": "Từ tốn, thành thật: 老實說, 其實, hay xin lỗi trước."
  },
  "de": {
   "zh": "阿德",
   "py": "Ā Dé",
   "vi": "A Đức, người giao hàng",
   "ch": "德",
   "col": "o",
   "g": "m",
   "tone": [
    0.8,
    1.1
   ],
   "say": "Phóng khoáng, gọn: 謝啦, 先走囉, 小心燙."
  },
  "zhan": {
   "zh": "站務員",
   "py": "zhàn wù yuán",
   "vi": "nhân viên nhà ga",
   "ch": "站",
   "col": "g",
   "g": "f",
   "tone": [
    1.22,
    0.92
   ],
   "say": "Như loa thông báo: đủ giờ, đủ ga, câu nào cũng có 請."
  },
  "guard": {
   "zh": "管理員",
   "py": "guǎn lǐ yuán",
   "vi": "bác bảo vệ",
   "ch": "管",
   "col": "r",
   "g": "m",
   "tone": [
    0.66,
    0.86
   ],
   "say": "Gọi ai cũng là 少年仔, tự xưng 伯伯, hay cười 哈哈."
  },
  "gm": {
   "zh": "總經理",
   "py": "zǒng jīng lǐ",
   "vi": "tổng giám đốc",
   "ch": "總",
   "col": "r",
   "g": "f",
   "tone": [
    0.8,
    0.86
   ],
   "say": "Hỏi ngắn và sắc: 然後呢？ 怎麼解決？ Bắt lấy từng chữ của bạn."
  },
  "hu": {
   "zh": "護理師",
   "py": "hù lǐ shī",
   "vi": "y tá phòng khám",
   "ch": "護",
   "col": "g",
   "g": "f",
   "tone": [
    1.18,
    0.94
   ],
   "say": "Nhẹ nhàng, hay hỏi lại: 這樣清楚嗎？ 麻煩填一下."
  },
  "yi": {
   "zh": "醫師",
   "py": "yī shī",
   "vi": "bác sĩ",
   "ch": "醫",
   "col": "b",
   "g": "m",
   "tone": [
    0.74,
    0.98
   ],
   "say": "Hỏi nhanh, nhắc lại từng chữ của bệnh nhân rồi mới kết luận."
  },
  "guard2": {
   "zh": "保全",
   "py": "bǎo quán",
   "vi": "bảo vệ ngân hàng",
   "ch": "保",
   "col": "y",
   "g": "m",
   "tone": [
    0.84,
    0.9
   ],
   "say": "Đứng cửa chỉ đường, câu nào cũng có 喔."
  },
  "hang": {
   "zh": "行員",
   "py": "háng yuán",
   "vi": "nhân viên ngân hàng",
   "ch": "行",
   "col": "v",
   "g": "f",
   "tone": [
    1.05,
    0.9
   ],
   "say": "Chuẩn mực, theo thủ tục: 請問, 提醒您, 了解."
  },
  "lua": {
   "zh": "不明來電",
   "py": "bù míng lái diàn",
   "vi": "số lạ",
   "ch": "？",
   "col": "r",
   "g": "m",
   "tone": [
    0.9,
    1.18
   ],
   "say": "Giả giọng tổng đài, luôn giục 馬上, 不然錢會不見."
  },
  "tan": {
   "zh": "臭豆腐老闆",
   "py": "chòu dòu fǔ lǎo bǎn",
   "vi": "chủ sạp đậu phụ thối",
   "ch": "臭",
   "col": "o",
   "g": "m",
   "tone": [
    0.7,
    1.12
   ],
   "say": "Rao to, vui tính: 來喔來喔, 加好加滿, 有緣啦."
  },
  "tan2": {
   "zh": "包包攤老闆娘",
   "py": "bāo bāo tān lǎo bǎn niáng",
   "vi": "chủ sạp túi",
   "ch": "包",
   "col": "r",
   "g": "f",
   "tone": [
    1.0,
    1.14
   ],
   "say": "Dẻo miệng: 很便宜啦, 交個朋友, 不能再少了."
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
    "an2",
    "an3",
    "an4"
   ]
  },
  {
   "id": "hai",
   "zh": "店員 · 阿海",
   "vi": "Nhân viên quán cà phê",
   "ds": "A Hải, mới xin được việc ở quán Nguyệt Hà.",
   "chs": [
    "hai",
    "hai2",
    "hai3",
    "hai4"
   ]
  },
  {
   "id": "bao",
   "zh": "上班族 · 阿寶",
   "vi": "Nhân viên văn phòng",
   "ds": "A Bảo, nhân viên mới của công ty muốn mua cả con phố.",
   "chs": [
    "bao",
    "bao2",
    "bao3"
   ]
  },
  {
   "id": "giao",
   "zh": "外送員 · 阿德",
   "vi": "Người giao hàng",
   "ds": "A Đức, chạy xe khắp thành phố, gặp đủ mọi kiểu người.",
   "chs": [
    "giao",
    "giao2"
   ]
  },
  {
   "id": "song",
   "zh": "生活篇 · 明安",
   "vi": "Đời sống ở Đài Loan",
   "ds": "Minh An tự lo mọi việc: đi khám, ra ngân hàng, đi chợ đêm, xin việc.",
   "chs": [
    "song1",
    "song2",
    "song3",
    "song4"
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
  ],
  "an3": [
   "Chuyến tàu đi Đài Nam",
   "B1"
  ],
  "an4": [
   "Chiếc ghế đối diện",
   "B1"
  ],
  "hai3": [
   "Chủ nhà họ Lâm",
   "B1"
  ],
  "hai4": [
   "Đêm Nguyệt Hà",
   "B1–B2"
  ],
  "bao2": [
   "Hỏi cả con phố",
   "B1–B2"
  ],
  "bao3": [
   "Mười lăm phút",
   "B2"
  ],
  "giao": [
   "Một ngày mưa chạy đơn",
   "A2–B1"
  ],
  "giao2": [
   "Đơn hàng quan trọng nhất",
   "B1"
  ],
  "song1": [
   "Ba mươi tám độ rưỡi",
   "A2–B1"
  ],
  "song2": [
   "Mở tài khoản",
   "B1"
  ],
  "song3": [
   "Chợ đêm và chiếc ví",
   "A2–B1"
  ],
  "song4": [
   "Phỏng vấn",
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
  ],
  [
   "r7",
   "lian",
   "Từng mơ mở quán cà phê. Cuốn sổ ghi toàn mùi vị cà phê."
  ],
  [
   "r8",
   "lian",
   "Bỏ đi sau một trận cãi nhau với bố."
  ],
  [
   "mi",
   "lian",
   "Hồi nhỏ, thứ Sáu nào cũng được bố dẫn đi ăn mì."
  ],
  [
   "t7",
   "lian",
   "Đã về phố Nguyệt Hà."
  ],
  [
   "t7",
   "he",
   "Cuối cùng cũng gặp lại con gái."
  ],
  [
   "c8",
   "he",
   "Gọi chỗ trống đối diện là \"chiếc ghế của con gái ông\"."
  ],
  [
   "g9",
   "he",
   "Có hôm nhớ nhầm ngày, tưởng là thứ Sáu."
  ],
  [
   "h6",
   "he",
   "Lần đầu ngồi xe máy sau ba mươi năm, để kịp tới quán."
  ],
  [
   "u2",
   "lin",
   "Là chủ căn nhà của quán cà phê."
  ],
  [
   "u3",
   "lin",
   "Căn nhà là của bố cô để lại, mái đang dột."
  ],
  [
   "nguoi",
   "lin",
   "\"Nhà xây lại được, người tản đi rồi thì không về nữa.\""
  ],
  [
   "v9",
   "lin",
   "Quyết định không bán nhà."
  ],
  [
   "v7",
   "chen",
   "Mười lăm năm trước ngồi ở quán ôn thi, còn nợ ba ly cà phê."
  ],
  [
   "eS",
   "chen",
   "Là chàng trai ngủ gục trên chồng sách trong tấm ảnh cũ."
  ],
  [
   "d5",
   "chen",
   "Đứng ra nói đỡ cho A Bảo trước tổng giám đốc."
  ],
  [
   "khachquen",
   "zhou",
   "Nhớ tên cả sáu mươi khách quen mỗi ngày."
  ],
  [
   "v7",
   "zhou",
   "Nói cứng thế thôi, ai nợ cà phê cũng nhớ mà không đòi."
  ],
  [
   "u7",
   "qing",
   "Người nghĩ ra Đêm Nguyệt Hà."
  ],
  [
   "v5",
   "ke",
   "Quay lại vì quán hỏi chị \"hôm nay mệt không\"."
  ],
  [
   "c9",
   "jie",
   "Luôn đói. Nhường cả gói mì cuối cùng cho bạn."
  ],
  [
   "r5",
   "shu",
   "Đồng nghiệp của Tiểu Liên ở hiệu sách."
  ],
  [
   "g1",
   "hai",
   "Làm việc nhanh, hay chúc khách đi đường cẩn thận."
  ],
  [
   "t5",
   "hai",
   "Giữ chỗ bên cửa sổ cho hai cha con."
  ],
  [
   "u6",
   "bao",
   "Làm ở công ty muốn mua phố, nhưng đang tìm cách giữ quán."
  ],
  [
   "v2",
   "de",
   "Chở cả nồi súp bằng xe máy mà không đổ giọt nào."
  ],
  [
   "g3",
   "guard",
   "Gác cửa tòa nhà công ty Thần Quang."
  ],
  [
   "h3",
   "guard",
   "Thuộc mọi ngõ ngách quanh phố Nguyệt Hà."
  ],
  [
   "d2",
   "gm",
   "Chỉ cho mỗi người mười lăm phút."
  ],
  [
   "d8",
   "gm",
   "Đồng ý giữ phố thêm một năm."
  ],
  [
   "r2",
   "zhan",
   "Bán vé ở ga Đài Bắc."
  ],
  [
   "k2",
   "lin",
   "Có nhiệt kế sẵn cho cả khu trọ."
  ],
  [
   "l7",
   "lin",
   "Từng bị gọi báo \"con trai bị bắt\", dù cô không có con trai."
  ],
  [
   "k8",
   "xiang",
   "Chép bài hộ khi bạn ốm."
  ],
  [
   "m5",
   "xiang",
   "Hay để quên ví."
  ],
  [
   "k3",
   "hu",
   "Người chỉ bạn cách đăng ký khám."
  ],
  [
   "k5",
   "yi",
   "Khám ở phòng khám đầu hẻm."
  ],
  [
   "l1",
   "guard2",
   "Bấm số thứ tự giúp người mới tới."
  ],
  [
   "l5",
   "hang",
   "Dặn bạn gọi 165 khi nghi bị lừa."
  ],
  [
   "l6",
   "lua",
   "Kẻ lừa đảo. Đừng bao giờ làm theo."
  ],
  [
   "m2",
   "tan",
   "Nhớ khẩu vị từng khách."
  ],
  [
   "m6",
   "tan",
   "Nhặt được ví thì giữ lại chờ người mất."
  ],
  [
   "m4",
   "tan2",
   "Giá đầu tiên không bao giờ là giá cuối."
  ],
  [
   "n1",
   "jie",
   "Đếm số lần trưởng phòng cười."
  ],
  [
   "n6",
   "chen",
   "Nhắc du học sinh phải có giấy phép mới được làm thêm."
  ],
  [
   "fG",
   "chen",
   "Báo tin tốt sớm hơn lời hẹn."
  ]
 ]
};
