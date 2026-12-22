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
       "Xiè la! Bú guò wǒ hái yào qù jiē yí ge rén, xiān zǒu luō!",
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
       "Sì shí nián luō! Wǒ jià lái de shí hòu, Tái Běi hái méi yǒu jié yùn ne.",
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
       "Duǎn qí zhuàn de shǎo, zhǎng qí gèng wěn.",
       "Cặp 短期……，長期…… rất gọn khi thuyết trình."
      ]
     },
     {
      "t": "ok",
      "l": [
       "雖然短期賺得比較少，但是長期的收入更穩定。",
       "Suī rán duǎn qí zhuàn de bǐ jiào shǎo, dàn shì zhǎng qí de shōu rù gèng wěn dìng.",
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
 }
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
  ]
 ]
};
