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
    ],
    "wx": "mua",
    "lv": {
     "A2": {
      "l": [
       "下雨了！你找誰？",
       "Xià yǔ le! Nǐ zhǎo shuí?",
       "Trời mưa rồi! Cháu tìm ai?"
      ],
      "o": [
       {
        "l": [
         "阿姨好，我是明安。我今天來住這裡。",
         "Ā yí hǎo, wǒ shì Míng Ān. Wǒ jīn tiān lái zhù zhè lǐ.",
         "Cháu chào cô, cháu là Minh An. Hôm nay cháu tới ở đây."
        ],
        "r": [
         "啊，是你！",
         "A, shì nǐ!",
         "A, là cháu à!"
        ]
       },
       {
        "l": [
         "我的房間呢？",
         "Wǒ de fáng jiān ne?",
         "Phòng của tôi đâu?"
        ],
        "r": [
         "哎唷，等一下！你是誰？",
         "Āi yō, děng yí xià! Nǐ shì shuí?",
         "Ối dào, khoan đã! Cháu là ai?"
        ],
        "why": "Gặp người lớn lần đầu nên chào 阿姨好 và nói tên trước khi hỏi."
       },
       null
      ]
     },
     "B2": {
      "l": [
       "哎唷，這麼晚了，外頭又是風又是雨的，你怎麼拖著行李站在這裡？要找哪一位啊？",
       "Āi yō, zhè me wǎn le, wài tóu yòu shì fēng yòu shì yǔ de, nǐ zěn me tuō zhe xíng lǐ zhàn zài zhè lǐ? Yào zhǎo nǎ yí wèi a?",
       "Ối dào, muộn thế này, ngoài kia vừa gió vừa mưa, sao cháu kéo hành lý đứng đây? Cần tìm ai thế?"
      ],
      "o": [
       {
        "l": [
         "阿姨您好，我是之前跟您聯絡過的明安，不好意思，飛機誤點，所以晚到了。",
         "Ā yí nín hǎo, wǒ shì zhī qián gēn nín lián luò guò de Míng Ān, bù hǎo yì si, fēi jī wù diǎn, suǒ yǐ wǎn dào le.",
         "Cháu chào cô, cháu là Minh An từng liên lạc với cô, xin lỗi cô, máy bay trễ giờ nên cháu tới muộn."
        ],
        "r": [
         "平安到就好，誤點又不是你的錯！",
         "Píng ān dào jiù hǎo, wù diǎn yòu bú shì nǐ de cuò!",
         "Tới nơi bình an là tốt rồi, trễ giờ có phải lỗi của cháu đâu!"
        ]
       },
       {
        "l": [
         "我是明安，已經付過訂金了，麻煩直接帶我去房間。",
         "Wǒ shì Míng Ān, yǐ jīng fù guò dìng jīn le, má fan zhí jiē dài wǒ qù fáng jiān.",
         "Tôi là Minh An, đã trả tiền cọc rồi, phiền dẫn tôi thẳng lên phòng."
        ],
        "r": [
         "哎唷，先別急啦，進來擦乾再說嘛。",
         "Āi yō, xiān bié jí la, jìn lái cā gān zài shuō ma.",
         "Ối dào, đừng vội, vào lau khô đã rồi nói."
        ],
        "why": "Có 麻煩 nhưng cả câu vẫn như ra lệnh. Nên chào 您好 và xin lỗi vì tới muộn."
       },
       {
        "l": [
         "我想買您的房子，請問怎麼賣？",
         "Wǒ xiǎng mǎi nín de fáng zi, qǐng wèn zěn me mài?",
         "Tôi muốn mua nhà của cô, bán thế nào ạ?"
        ],
        "r": [
         "哎唷，阿姨是租房子給人，不是賣房子啦！",
         "Āi yō, ā yí shì zū fáng zi gěi rén, bú shì mài fáng zi la!",
         "Ối dào, cô cho thuê nhà chứ có bán nhà đâu!"
        ],
        "why": "租 là thuê hoặc cho thuê, 買 là mua, 賣 là bán."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "是明安啊！你吃飯了嗎？",
       "Shì Míng Ān a! Nǐ chī fàn le ma?",
       "Minh An đấy à! Cháu ăn cơm chưa?"
      ],
      "o": [
       {
        "l": [
         "還沒，我剛到。",
         "Hái méi, wǒ gāng dào.",
         "Dạ chưa, cháu vừa tới."
        ],
        "r": [
         "還沒吃？那怎麼可以！前面的咖啡館有熱湯，快去喝！",
         "Hái méi chī? Nà zěn me kě yǐ! Qián miàn de kā fēi guǎn yǒu rè tāng, kuài qù hē!",
         "Chưa ăn á? Sao thế được! Quán cà phê phía trước có súp nóng, đi uống mau!"
        ]
       },
       {
        "l": [
         "吃了，謝謝阿姨。",
         "Chī le, xiè xie ā yí.",
         "Cháu ăn rồi, cảm ơn cô."
        ],
        "r": [
         "那很好。前面有咖啡館，老闆人很好。",
         "Nà hěn hǎo. Qián miàn yǒu kā fēi guǎn, lǎo bǎn rén hěn hǎo.",
         "Thế thì tốt. Phía trước có quán cà phê, ông chủ tốt lắm."
        ]
       },
       {
        "l": [
         "為什麼問我吃飯？",
         "Wèi shén me wèn wǒ chī fàn?",
         "Sao lại hỏi tôi ăn cơm?"
        ],
        "r": [
         "哎唷，阿姨是關心你！",
         "Āi yō, ā yí shì guān xīn nǐ!",
         "Ối dào, cô quan tâm cháu mà!"
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "哎唷，原來是明安啊！我還以為你今天不來了呢。飛了這麼久，肚子一定餓扁了吧？",
       "Āi yō, yuán lái shì Míng Ān a! Wǒ hái yǐ wéi nǐ jīn tiān bù lái le ne. Fēi le zhè me jiǔ, dǔ zi yí dìng è biǎn le ba?",
       "Ối dào, hóa ra là Minh An! Cô cứ tưởng hôm nay cháu không tới nữa. Bay lâu thế, chắc bụng đói lép rồi?"
      ],
      "o": [
       {
        "l": [
         "說實話，從早上到現在，我只吃了一個麵包。",
         "Shuō shí huà, cóng zǎo shàng dào xiàn zài, wǒ zhǐ chī le yí ge miàn bāo.",
         "Nói thật, từ sáng tới giờ cháu mới ăn một cái bánh mì."
        ],
        "r": [
         "那怎麼撐得住！巷口的咖啡館有熱湯，放好行李就趕快去，聽到沒？",
         "Nà zěn me chēng de zhù! Xiàng kǒu de kā fēi guǎn yǒu rè tāng, fàng hǎo xíng lǐ jiù gǎn kuài qù, tīng dào méi?",
         "Thế sao chịu nổi! Quán cà phê đầu hẻm có súp nóng, cất hành lý xong đi ngay, nghe chưa?"
        ]
       },
       {
        "l": [
         "在機場吃過了，讓您費心了。",
         "Zài jī chǎng chī guò le, ràng nín fèi xīn le.",
         "Cháu ăn ở sân bay rồi, làm cô phải bận tâm."
        ],
        "r": [
         "什麼費心，應該的啦！想喝熱的，巷口有家咖啡館，老闆話少，人倒是很好。",
         "Shén me fèi xīn, yīng gāi de la! Xiǎng hē rè de, xiàng kǒu yǒu jiā kā fēi guǎn, lǎo bǎn huà shǎo, rén dào shì hěn hǎo.",
         "Bận tâm gì, chuyện nên làm mà! Muốn uống nóng thì đầu hẻm có quán cà phê, ông chủ ít lời nhưng tốt bụng."
        ]
       },
       {
        "l": [
         "我餓不餓，跟房租有關係嗎？",
         "Wǒ è bú è, gēn fáng zū yǒu guān xì ma?",
         "Tôi đói hay không có liên quan tới tiền nhà không?"
        ],
        "r": [
         "哎唷，當然沒關係，阿姨只是心疼你啦！",
         "Āi yō, dāng rán méi guān xi, ā yí zhǐ shì xīn téng nǐ la!",
         "Ối dào, đương nhiên không liên quan, cô chỉ thương cháu thôi!"
        ],
        "why": "Hỏi ăn chưa, đói không là cách người Đài Loan hỏi thăm. Đáp 還沒 hoặc 吃過了，讓您費心了."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "房租一個月八千五。水不用錢，電要錢。",
       "Fáng zū yí ge yuè bā qiān wǔ. Shuǐ bú yòng qián, diàn yào qián.",
       "Tiền nhà một tháng tám nghìn rưỡi. Nước không mất tiền, điện mất tiền."
      ],
      "o": [
       {
        "l": [
         "電要多少錢？",
         "Diàn yào duō shǎo qián?",
         "Điện bao nhiêu tiền ạ?"
        ],
        "r": [
         "來，阿姨告訴你。",
         "Lái, ā yí gào sù nǐ.",
         "Nào, để cô nói cho."
        ]
       },
       {
        "l": [
         "電是什麼？",
         "Diàn shì shén me?",
         "Điện là gì ạ?"
        ],
        "r": [
         "就是開燈、開冷氣要用的啊！",
         "Jiù shì kāi dēng, kāi lěng qì yào yòng de a!",
         "Là cái để bật đèn, bật máy lạnh đó!"
        ],
        "why": "Câu này hỏi \"điện là gì\". Muốn hỏi giá thì nói 電要多少錢？"
       },
       {
        "l": [
         "水和電都不用錢，對嗎？",
         "Shuǐ hé diàn dōu bú yòng qián, duì ma?",
         "Nước và điện đều không mất tiền, đúng không ạ?"
        ],
        "r": [
         "不對！水不用錢，電要錢。",
         "Bú duì! Shuǐ bú yòng qián, diàn yào qián.",
         "Không đúng! Nước không mất tiền, điện mất tiền."
        ],
        "why": "水不用錢，電要錢: chỉ có nước là miễn phí."
       }
      ]
     },
     "B2": {
      "l": [
       "來，先把話說清楚。房租每個月八千五，押金兩個月，水費和網路都包含在內，電費按電表另計。",
       "Lái, xiān bǎ huà shuō qīng chu. Fáng zū měi ge yuè bā qiān wǔ, yā jīn liǎng ge yuè, shuǐ fèi hé wǎng lù dōu bāo hán zài nèi, diàn fèi àn diàn biǎo lìng jì.",
       "Nào, nói rõ trước đã. Tiền nhà mỗi tháng tám nghìn rưỡi, cọc hai tháng, nước và mạng đều gồm trong đó, điện tính riêng theo công tơ."
      ],
      "o": [
       {
        "l": [
         "請問電費一度多少錢？是每個月結算一次嗎？",
         "Qǐng wèn diàn fèi yí dù duō shǎo qián? Shì měi ge yuè jié suàn yí cì ma?",
         "Cho cháu hỏi điện một số bao nhiêu tiền? Mỗi tháng tính một lần ạ?"
        ],
        "r": [
         "你很細心喔，這樣很好！",
         "Nǐ hěn xì xīn o, zhè yàng hěn hǎo!",
         "Cháu kỹ tính đấy, thế là tốt!"
        ]
       },
       {
        "l": [
         "電表長什麼樣子？",
         "Diàn biǎo zhǎng shén me yàng zi?",
         "Công tơ điện trông thế nào ạ?"
        ],
        "r": [
         "哎唷，門口牆上那個就是啦，重點是怎麼算錢吧？",
         "Āi yō, mén kǒu qiáng shàng nà ge jiù shì la, zhòng diǎn shì zěn me suàn qián ba?",
         "Ối dào, cái trên tường ngoài cửa ấy, quan trọng là tính tiền thế nào chứ?"
        ],
        "why": "Hỏi vậy không sai nhưng chưa trúng ý. Với 另計 (tính riêng), điều cần hỏi là 一度多少錢."
       },
       {
        "l": [
         "既然都包含在內，那我冷氣可以整天開著囉？",
         "Jì rán dōu bāo hán zài nèi, nà wǒ lěng qì kě yǐ zhěng tiān kāi zhe luo?",
         "Đã gồm hết rồi thì cháu bật máy lạnh cả ngày được chứ ạ?"
        ],
        "r": [
         "不行不行！電費是另計的，開整天你會哭喔！",
         "Bù xíng bù xíng! Diàn fèi shì lìng jì de, kāi zhěng tiān nǐ huì kū o!",
         "Không được không được! Điện tính riêng, bật cả ngày là cháu khóc đấy!"
        ],
        "why": "另計 (= 另外計算) là tính riêng. Chỉ có nước và mạng 包含在內."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "一度五塊。晚上十一點以後，請小聲一點。爺爺要睡覺。",
       "Yí dù wǔ kuài. Wǎn shàng shí yī diǎn yǐ hòu, qǐng xiǎo shēng yì diǎn. Yé ye yào shuì jué.",
       "Một số năm tệ. Sau mười một giờ đêm, nhớ nhỏ tiếng nhé. Ông cụ cần ngủ."
      ],
      "o": [
       {
        "l": [
         "好，我會小聲。",
         "Hǎo, wǒ huì xiǎo shēng.",
         "Vâng, cháu sẽ nhỏ tiếng."
        ],
        "r": [
         "很好，很好！",
         "Hěn hǎo, hěn hǎo!",
         "Tốt lắm, tốt lắm!"
        ]
       },
       {
        "l": [
         "我也想睡覺。",
         "Wǒ yě xiǎng shuì jué.",
         "Cháu cũng muốn ngủ."
        ],
        "r": [
         "哎唷，你可以睡，小聲就好。",
         "Āi yō, nǐ kě yǐ shuì, xiǎo shēng jiù hǎo.",
         "Ối dào, cháu cứ ngủ, nhỏ tiếng là được."
        ],
        "why": "Cô nhờ bạn giữ yên lặng. Hãy đáp là mình sẽ làm: 好，我會小聲."
       },
       {
        "l": [
         "爺爺不要睡，好嗎？",
         "Yé ye bú yào shuì, hǎo ma?",
         "Ông đừng ngủ nhé?"
        ],
        "r": [
         "明安，不可以這樣說喔。",
         "Míng Ān, bù kě yǐ zhè yàng shuō o.",
         "Minh An, không được nói thế đâu."
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "看電表，一度五塊，每個月月底結算。還有，這棟樓隔音不太好，十一點以後盡量別洗衣服，樓下的爺爺睡得淺。",
       "Kàn diàn biǎo, yí dù wǔ kuài, měi ge yuè yuè dǐ jié suàn. Hái yǒu, zhè dòng lóu gé yīn bú tài hǎo, shí yī diǎn yǐ hòu jǐn liàng bié xǐ yī fú, lóu xià de yé ye shuì de qiǎn.",
       "Xem công tơ, một số năm tệ, cuối tháng tính. Còn nữa, tòa nhà này cách âm không tốt, sau mười một giờ cố đừng giặt đồ, ông cụ tầng dưới ngủ tỉnh lắm."
      ],
      "o": [
       {
        "l": [
         "沒問題，我會注意音量，盡量不打擾到其他人。",
         "Méi wèn tí, wǒ huì zhù yì yīn liàng, jǐn liàng bù dǎ rǎo dào qí tā rén.",
         "Không vấn đề ạ, cháu sẽ để ý âm lượng, cố không làm phiền người khác."
        ],
        "r": [
         "懂事！阿姨就知道沒看錯人。",
         "Dǒng shì! Ā yí jiù zhī dào méi kàn cuò rén.",
         "Hiểu chuyện! Cô biết ngay là không nhìn nhầm người."
        ]
       },
       {
        "l": [
         "我習慣半夜洗衣服，應該沒關係吧？",
         "Wǒ xí guàn bàn yè xǐ yī fú, yīng gāi méi guān xi ba?",
         "Cháu quen giặt đồ nửa đêm, chắc không sao chứ ạ?"
        ],
        "r": [
         "哎唷，阿姨剛剛才說爺爺睡得淺嘛。",
         "Āi yō, ā yí gāng gāng cái shuō yé ye shuì de qiǎn ma.",
         "Ối dào, cô vừa nói ông cụ ngủ tỉnh mà."
        ],
        "why": "盡量別…… là lời nhắc lịch sự nhưng là quy định thật. Nên đáp là mình sẽ để ý."
       },
       {
        "l": [
         "睡得淺是他自己的問題，叫他戴耳塞吧。",
         "Shuì de qiǎn shì tā zì jǐ de wèn tí, jiào tā dài ěr sāi ba.",
         "Ngủ tỉnh là chuyện của ông ấy, bảo ông ấy đeo nút tai đi."
        ],
        "r": [
         "明安啊，大家住在一起，要互相體諒。",
         "Míng Ān a, dà jiā zhù zài yì qǐ, yào hù xiāng tǐ liàng.",
         "Minh An à, ở chung với nhau phải thông cảm cho nhau."
        ],
        "why": "睡得淺 là ngủ không sâu. Đẩy việc cho người lớn tuổi nghe rất vô lễ. 互相體諒 là thông cảm lẫn nhau."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "星期五晚上，我在咖啡館等你。",
       "Xīng qí wǔ wǎn shàng, wǒ zài kā fēi guǎn děng nǐ.",
       "Tối thứ Sáu, tôi chờ ở quán cà phê."
      ],
      "o": [
       {
        "l": [
         "問阿姨：「這是誰的？」",
         "Wèn ā yí: “Zhè shì shuí de?”",
         "Hỏi cô: \"Cái này của ai ạ?\""
        ],
        "r": [
         "你拿著筆記本，去找阿姨。",
         "Nǐ ná zhe bǐ jì běn, qù zhǎo ā yí.",
         "Bạn cầm cuốn sổ đi tìm cô Lâm."
        ]
       },
       {
        "l": [
         "帶筆記本去咖啡館。",
         "Dài bǐ jì běn qù kā fēi guǎn.",
         "Mang cuốn sổ tới quán cà phê."
        ],
        "r": [
         "你帶著筆記本出門。",
         "Nǐ dài zhe bǐ jì běn chū mén.",
         "Bạn mang cuốn sổ ra ngoài."
        ]
       },
       {
        "l": [
         "不要這本筆記本。",
         "Bú yào zhè běn bǐ jì běn.",
         "Không cần cuốn sổ này."
        ],
        "r": [
         "……好像有人還在等。",
         "… hǎo xiàng yǒu rén hái zài děng.",
         "…Hình như vẫn còn ai đó đang chờ."
        ],
        "why": "Câu đúng ngữ pháp. Nhưng bạn cầm sổ lên rồi lại đặt xuống: có người đang chờ ai đó trong dòng chữ này."
       }
      ]
     },
     "B2": {
      "l": [
       "每到星期五晚上，我都會在月河咖啡館，等你願意聽我說話的那一天。",
       "Měi dào xīng qí wǔ wǎn shàng, wǒ dōu huì zài Yuè Hé kā fēi guǎn, děng nǐ yuàn yì tīng wǒ shuō huà de nà yì tiān.",
       "Cứ tới tối thứ Sáu, tôi lại ở quán cà phê Nguyệt Hà, chờ ngày người ấy chịu nghe tôi nói."
      ],
      "o": [
       {
        "l": [
         "下樓請教阿姨：「您知道這本筆記本的主人是誰嗎？」",
         "Xià lóu qǐng jiào ā yí: “Nín zhī dào zhè běn bǐ jì běn de zhǔ rén shì shuí ma?”",
         "Xuống lầu hỏi cô: \"Cô có biết chủ nhân cuốn sổ này là ai không ạ?\""
        ],
        "r": [
         "你決定先弄清楚筆記本的來歷。",
         "Nǐ jué dìng xiān nòng qīng chu bǐ jì běn de lái lì.",
         "Bạn quyết định tìm hiểu lai lịch cuốn sổ trước."
        ]
       },
       {
        "l": [
         "把筆記本收進包包，親自去咖啡館看個究竟。",
         "Bǎ bǐ jì běn shōu jìn bāo bāo, qīn zì qù kā fēi guǎn kàn ge jiū jìng.",
         "Cất cuốn sổ vào túi, tự mình tới quán cà phê xem rốt cuộc ra sao."
        ],
        "r": [
         "你收好筆記本，撐著傘走進雨裡。",
         "Nǐ shōu hǎo bǐ jì běn, chēng zhe sǎn zǒu jìn yǔ lǐ.",
         "Bạn cất cuốn sổ, che ô bước vào màn mưa."
        ]
       },
       {
        "l": [
         "當作沒看見，把筆記本塞回抽屜。",
         "Dāng zuò méi kàn jiàn, bǎ bǐ jì běn sāi huí chōu tì.",
         "Coi như không thấy, nhét cuốn sổ lại vào ngăn kéo."
        ],
        "r": [
         "……那句話，卻一直留在心裡。",
         "… nà jù huà, què yì zhí liú zài xīn lǐ.",
         "…Nhưng câu ấy cứ đọng mãi trong lòng."
        ],
        "why": "當作沒看見 là câu đúng. Nhưng câu chuyện đang chờ bạn: hãy hỏi cô Lâm hoặc tới quán xem."
       }
      ]
     }
    }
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
    "nar": "Cô Lâm nhìn cuốn sổ, giọng nhỏ lại.",
    "lv": {
     "A2": {
      "l": [
       "那是以前住這裡的人的。她姓何，五年前走了。",
       "Nà shì yǐ qián zhù zhè lǐ de rén de. Tā xìng Hé, wǔ nián qián zǒu le.",
       "Cái đó của người từng ở đây. Cô ấy họ Hà, đi năm năm trước rồi."
      ],
      "o": [
       {
        "l": [
         "她去哪裡了？",
         "Tā qù nǎ lǐ le?",
         "Cô ấy đi đâu rồi ạ?"
        ],
        "r": [
         "她說想去南部。你去問咖啡館的周老闆。",
         "Tā shuō xiǎng qù nán bù. Nǐ qù wèn kā fēi guǎn de Zhōu lǎo bǎn.",
         "Cô ấy nói muốn xuống miền Nam. Cháu đi hỏi ông chủ Chu ở quán cà phê nhé."
        ]
       },
       {
        "l": [
         "我想還給她，可以嗎？",
         "Wǒ xiǎng huán gěi tā, kě yǐ ma?",
         "Cháu muốn trả lại cô ấy, được không ạ?"
        ],
        "r": [
         "你真好！去問咖啡館的周老闆，他認識很多人。",
         "Nǐ zhēn hǎo! Qù wèn kā fēi guǎn de Zhōu lǎo bǎn, tā rèn shì hěn duō rén.",
         "Cháu tốt quá! Đi hỏi ông chủ Chu ở quán cà phê, ông ấy quen nhiều người."
        ]
       },
       {
        "l": [
         "她姓什麼？",
         "Tā xìng shén me?",
         "Cô ấy họ gì ạ?"
        ],
        "r": [
         "哎唷，阿姨說了，她姓何。",
         "Āi yō, ā yí shuō le, tā xìng Hé.",
         "Ối dào, cô nói rồi, cô ấy họ Hà."
        ],
        "why": "Cô đã nói 她姓何. Nghe không kịp thì nói 不好意思，請您再說一次."
       }
      ]
     },
     "B2": {
      "l": [
       "啊，那個喔……應該是上一個房客忘了帶走的。姓何，人很安靜，五年前突然搬走，連地址都沒留。",
       "A, nà ge o… yīng gāi shì shàng yí ge fáng kè wàng le dài zǒu de. Xìng Hé, rén hěn ān jìng, wǔ nián qián tū rán bān zǒu, lián dì zhǐ dōu méi liú.",
       "À, cái đó à… chắc là của khách trọ trước bỏ quên. Họ Hà, người trầm lắm, năm năm trước bỗng dọn đi, đến địa chỉ cũng không để lại."
      ],
      "o": [
       {
        "l": [
         "她搬走以前，有沒有提過接下來的打算？",
         "Tā bān zǒu yǐ qián, yǒu méi yǒu tí guò jiē xià lái de dǎ suàn?",
         "Trước khi dọn đi, cô ấy có nhắc tới dự định tiếp theo không ạ?"
        ],
        "r": [
         "好像說想到南部重新開始，之後就音訊全無了，唉。你去問問周老闆，他記性好。",
         "Hǎo xiàng shuō xiǎng dào nán bù chóng xīn kāi shǐ, zhī hòu jiù yīn xùn quán wú le, āi. Nǐ qù wèn wen Zhōu lǎo bǎn, tā jì xìng hǎo.",
         "Hình như nói muốn xuống miền Nam làm lại từ đầu, sau đó bặt vô âm tín, ôi. Cháu hỏi ông chủ Chu xem, ông ấy nhớ dai."
        ]
       },
       {
        "l": [
         "這對她來說應該很重要，我想想辦法還給她。",
         "Zhè duì tā lái shuō yīng gāi hěn zhòng yào, wǒ xiǎng xiǎng bàn fǎ huán gěi tā.",
         "Thứ này chắc quan trọng với cô ấy, cháu muốn tìm cách trả lại."
        ],
        "r": [
         "難得你這麼有心！去問問咖啡館的周老闆，這條街的事他最清楚。",
         "Nán de nǐ zhè me yǒu xīn! Qù wèn wen kā fēi guǎn de Zhōu lǎo bǎn, zhè tiáo jiē de shì tā zuì qīng chu.",
         "Hiếm có người có lòng như cháu! Hỏi ông chủ Chu ở quán cà phê ấy, chuyện con phố này ông rõ nhất."
        ]
       },
       {
        "l": [
         "所以她是被您趕走的囉？",
         "Suǒ yǐ tā shì bèi nín gǎn zǒu de luo?",
         "Vậy là cô ấy bị cô đuổi đi chứ gì ạ?"
        ],
        "r": [
         "哎唷，話不能亂講！是她自己搬走的啦！",
         "Āi yō, huà bù néng luàn jiǎng! Shì tā zì jǐ bān zǒu de la!",
         "Ối dào, đừng nói bậy! Là cô ấy tự dọn đi mà!"
        ],
        "why": "搬走 là tự dọn đi, 被趕走 là bị đuổi đi. Nghe chưa rõ thì hỏi lại, đừng suy đoán."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "歡迎光臨！哇，你都濕了！你要毛巾嗎？",
       "Huān yíng guāng lín! Wā, nǐ dōu shī le! Nǐ yào máo jīn ma?",
       "Chào mừng bạn! Oa, bạn ướt hết rồi! Bạn cần khăn không?"
      ],
      "o": [
       {
        "l": [
         "好，謝謝你！",
         "Hǎo, xiè xie nǐ!",
         "Có, cảm ơn bạn!"
        ],
        "r": [
         "來，給你！",
         "Lái, gěi nǐ!",
         "Đây, cho bạn!"
        ]
       },
       {
        "l": [
         "不要，我要喝咖啡。",
         "Bú yào, wǒ yào hē kā fēi.",
         "Không, tôi muốn uống cà phê."
        ],
        "r": [
         "喔……好，我知道了。",
         "O… hǎo, wǒ zhī dào le.",
         "Ồ… được, mình biết rồi."
        ],
        "why": "Khi người ta có ý tốt, đừng nói 不要. Nói 不用了，謝謝 sẽ lịch sự hơn."
       },
       {
        "l": [
         "好，我想洗澡。",
         "Hǎo, wǒ xiǎng xǐ zǎo.",
         "Được, tôi muốn tắm."
        ],
        "r": [
         "蛤？我們這裡不能洗澡耶！",
         "Há? Wǒ mén zhè lǐ bù néng xǐ zǎo ye!",
         "Hả? Chỗ bọn mình không tắm được đâu!"
        ],
        "why": "毛巾 ở đây để lau khô người. 洗澡 là tắm."
       }
      ]
     },
     "B2": {
      "l": [
       "歡迎光臨～！天啊，你根本是從河裡爬出來的吧！先站在這裡別動，我去拿毛巾！",
       "Huān yíng guāng lín! Tiān a, nǐ gēn běn shì cóng hé lǐ pá chū lái de ba! Xiān zhàn zài zhè lǐ bié dòng, wǒ qù ná máo jīn!",
       "Chào mừng bạn! Trời ơi, bạn vừa bò từ dưới sông lên đấy à! Đứng yên đây, mình đi lấy khăn!"
      ],
      "o": [
       {
        "l": [
         "真是救了我一命，不好意思把地板弄濕了。",
         "Zhēn shì jiù le wǒ yí mìng, bù hǎo yì si bǎ dì bǎn nòng shī le.",
         "Bạn cứu mình một mạng, xin lỗi vì làm ướt sàn."
        ],
        "r": [
         "地板擦一擦就好，你感冒就麻煩了！",
         "Dì bǎn cā yì cā jiù hǎo, nǐ gǎn mào jiù má fan le!",
         "Sàn lau cái là xong, bạn ốm mới phiền!"
        ]
       },
       {
        "l": [
         "不必麻煩，給我菜單就好。",
         "Bú bì má fan, gěi wǒ cài dān jiù hǎo.",
         "Khỏi phiền, đưa tôi thực đơn là được."
        ],
        "r": [
         "喔……好喔，那我先不吵你了。",
         "O… hǎo o, nà wǒ xiān bù chǎo nǐ le.",
         "Ồ… được, vậy mình không làm phiền nữa."
        ],
        "why": "Câu lịch sự nhưng lạnh, gạt mất ý tốt. Nói 謝謝，不好意思麻煩你了 sẽ ấm hơn."
       },
       {
        "l": [
         "我不是從河裡來的，我是坐飛機來的。",
         "Wǒ bú shì cóng hé lǐ lái de, wǒ shì zuò fēi jī lái de.",
         "Mình không tới từ dưới sông, mình đi máy bay tới."
        ],
        "r": [
         "哈哈哈，我是說你濕得很誇張啦！",
         "Hā hā hā, wǒ shì shuō nǐ shī de hěn kuā zhāng la!",
         "Ha ha ha, ý mình là bạn ướt khủng khiếp ấy!"
        ],
        "why": "從河裡爬出來 là nói quá để tả ướt sũng. Người Đài Loan trẻ hay đùa kiểu này."
       }
      ]
     }
    }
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
    },
    "lv": {
     "A2": {
      "l": [
       "今天很冷，要不要喝熱薑茶？",
       "Jīn tiān hěn lěng, yào bú yào hē rè jiāng chá?",
       "Hôm nay lạnh, uống trà gừng nóng không?"
      ],
      "alt": [
       "林阿姨打電話來，說你還沒吃飯。這碗熱湯給你！你要喝什麼？",
       "Lín ā yí dǎ diàn huà lái, shuō nǐ hái méi chī fàn. Zhè wǎn rè tāng gěi nǐ! Nǐ yào hē shén me?",
       "Cô Lâm gọi điện tới, bảo bạn chưa ăn cơm. Bát súp nóng này cho bạn! Bạn uống gì?"
      ],
      "o": [
       {
        "l": [
         "好，我要一杯熱薑茶。",
         "Hǎo, wǒ yào yì bēi rè jiāng chá.",
         "Được, cho mình một ly trà gừng nóng."
        ],
        "r": [
         "好，請等一下！",
         "Hǎo, qǐng děng yí xià!",
         "Được, chờ chút nhé!"
        ]
       },
       {
        "l": [
         "薑茶可以不要糖嗎？",
         "Jiāng chá kě yǐ bú yào táng ma?",
         "Trà gừng không đường được không?"
        ],
        "r": [
         "可以啊！",
         "Kě yǐ a!",
         "Được chứ!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "這種鬼天氣，不喝熱薑茶對不起自己耶！還是你想來點別的？",
       "Zhè zhǒng guǐ tiān qì, bù hē rè jiāng chá duì bù qǐ zì jǐ ye! Hái shì nǐ xiǎng lái diǎn bié de?",
       "Thời tiết quỷ quái này mà không uống trà gừng nóng là có lỗi với bản thân đấy! Hay bạn muốn món khác?"
      ],
      "alt": [
       "欸欸，林阿姨特地打來，叮嚀我一定要盯著你把湯喝完！喝的呢，想來點什麼？",
       "Èi èi, Lín ā yí tè dì dǎ lái, dīng níng wǒ yí dìng yào dīng zhe nǐ bǎ tāng hē wán! Hē de ne, xiǎng lái diǎn shén me?",
       "Ê ê, cô Lâm gọi riêng tới, dặn mình nhất định phải canh bạn uống hết súp! Còn đồ uống, bạn muốn gì?"
      ],
      "o": [
       {
        "l": [
         "被你說服了，就來一杯熱薑茶吧。",
         "Bèi nǐ shuō fú le, jiù lái yì bēi rè jiāng chá ba.",
         "Bị bạn thuyết phục rồi, cho mình một ly trà gừng nóng."
        ],
        "r": [
         "眼光真好！薑給你多放一點！",
         "Yǎn guāng zhēn hǎo! Jiāng gěi nǐ duō fàng yì diǎn!",
         "Có mắt nhìn đấy! Mình cho thêm gừng nhé!"
        ]
       },
       {
        "l": [
         "聽起來不錯，不過我怕太甜，可以少糖嗎？",
         "Tīng qǐ lái bú cuò, bú guò wǒ pà tài tián, kě yǐ shǎo táng ma?",
         "Nghe hay đấy, nhưng mình sợ ngọt quá, ít đường được không?"
        ],
        "r": [
         "沒問題，甜度你說了算！",
         "Méi wèn tí, tián dù nǐ shuō le suàn!",
         "Không vấn đề, độ ngọt do bạn quyết!"
        ]
       },
       {
        "l": [
         "對不起，我不知道我對不起誰。",
         "Duì bù qǐ, wǒ bù zhī dào wǒ duì bù qǐ shuí.",
         "Xin lỗi, tôi không biết mình có lỗi với ai."
        ],
        "r": [
         "哈哈，我是說不喝太可惜了啦！",
         "Hā hā, wǒ shì shuō bù hē tài kě xī le la!",
         "Ha ha, ý mình là không uống thì tiếc quá!"
        ],
        "why": "對不起自己 là \"có lỗi với bản thân\", cách nói vui khi rủ người khác tự thưởng cho mình."
       }
      ]
     }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "……這本筆記本，在哪裡找到的？",
       "… zhè běn bǐ jì běn, zài nǎ lǐ zhǎo dào de?",
       "…Cuốn sổ này, cháu tìm thấy ở đâu?"
      ],
      "o": [
       {
        "l": [
         "在我的房間。我今天來的。",
         "Zài wǒ de fáng jiān. Wǒ jīn tiān lái de.",
         "Ở phòng cháu. Hôm nay cháu mới tới."
        ],
        "r": [
         "……坐。",
         "… zuò.",
         "…Ngồi đi."
        ]
       },
       {
        "l": [
         "這是我的。",
         "Zhè shì wǒ de.",
         "Cái này của cháu."
        ],
        "r": [
         "是嗎？這不是你的名字。",
         "Shì ma? Zhè bú shì nǐ de míng zì.",
         "Thế à? Đây đâu phải tên cháu."
        ],
        "why": "Ông hỏi tìm thấy ở đâu. Nói dối ở đây làm ông mất lòng tin."
       },
       {
        "l": [
         "我在越南。",
         "Wǒ zài Yuè Nán.",
         "Cháu ở Việt Nam."
        ],
        "r": [
         "我問的是筆記本。",
         "Wǒ wèn de shì bǐ jì běn.",
         "Chú hỏi cuốn sổ."
        ],
        "why": "在哪裡找到的 hỏi nơi tìm thấy cuốn sổ. Đáp 在我的房間."
       }
      ]
     },
     "B2": {
      "l": [
       "……等等。這本筆記本，怎麼會在你手上？",
       "… děng děng. Zhè běn bǐ jì běn, zěn me huì zài nǐ shǒu shàng?",
       "…Khoan. Cuốn sổ này, sao lại ở trong tay cháu?"
      ],
      "o": [
       {
        "l": [
         "是在房間抽屜旁邊的桌上發現的，我今天才剛搬進去。",
         "Shì zài fáng jiān chōu tì páng biān de zhuō shàng fā xiàn de, wǒ jīn tiān cái gāng bān jìn qù.",
         "Cháu thấy trên bàn cạnh ngăn kéo trong phòng, hôm nay cháu mới dọn vào."
        ],
        "r": [
         "……那間房。難怪。",
         "… nà jiān fáng. Nán guài.",
         "…Căn phòng đó. Thảo nào."
        ]
       },
       {
        "l": [
         "這是我的私人物品，不方便回答。",
         "Zhè shì wǒ de sī rén wù pǐn, bù fāng biàn huí dá.",
         "Đây là đồ riêng của cháu, không tiện trả lời."
        ],
        "r": [
         "是嗎。那上面的字，你唸給我聽。",
         "Shì ma. Nà shàng miàn de zì, nǐ niàn gěi wǒ tīng.",
         "Thế à. Vậy chữ trên đó, cháu đọc cho chú nghe."
        ],
        "why": "Ông nhận ra nét chữ rồi. Nói dối làm ông mất lòng tin, nên kể thật mình tìm thấy ở đâu."
       },
       {
        "l": [
         "因為我的手比較大，拿得住。",
         "Yīn wèi wǒ de shǒu bǐ jiào dà, ná de zhù.",
         "Vì tay cháu to hơn nên cầm được."
        ],
        "r": [
         "……我問的是，你從哪裡得到的。",
         "… wǒ wèn de shì, nǐ cóng nǎ lǐ dé dào de.",
         "…Chú hỏi là, cháu có được nó từ đâu."
        ],
        "why": "怎麼會在你手上 là \"sao lại tới tay cháu\", hỏi nguồn gốc chứ không hỏi bàn tay."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "這是小蓮寫的。每個星期五，有一位老先生在這裡等她。",
       "Zhè shì Xiǎo Lián xiě de. Měi ge xīng qí wǔ, yǒu yí wèi lǎo xiān shēng zài zhè lǐ děng tā.",
       "Cái này Tiểu Liên viết. Thứ Sáu nào cũng có một ông cụ ở đây chờ cô ấy."
      ],
      "o": [
       {
        "l": [
         "她姓何嗎？阿姨說她五年前走了。",
         "Tā xìng Hé ma? Ā yí shuō tā wǔ nián qián zǒu le.",
         "Cô ấy họ Hà phải không ạ? Cô Lâm nói cô ấy đi năm năm trước rồi."
        ],
        "r": [
         "對。那位老先生，也姓何。",
         "Duì. Nà wèi lǎo xiān shēng, yě xìng Hé.",
         "Đúng. Ông cụ ấy cũng họ Hà."
        ]
       },
       {
        "l": [
         "他今天來了嗎？",
         "Tā jīn tiān lái le ma?",
         "Hôm nay ông ấy có tới không ạ?"
        ],
        "r": [
         "來了。在窗邊。",
         "Lái le. Zài chuāng biān.",
         "Tới rồi. Cạnh cửa sổ."
        ]
       },
       {
        "l": [
         "他幾歲？",
         "Tā jǐ suì?",
         "Ông ấy bao nhiêu tuổi?"
        ],
        "r": [
         "……他在等人。這很重要。",
         "… tā zài děng rén. Zhè hěn zhòng yào.",
         "…Ông ấy đang chờ người. Điều đó mới quan trọng."
        ],
        "why": "Câu này lạc khỏi chuyện chính: ai chờ ai, chờ vì sao."
       }
      ]
     },
     "B2": {
      "l": [
       "小蓮的字，我不會認錯。五年來，每個星期五，都有位老先生坐在窗邊，點兩個杯子，一個人喝。",
       "Xiǎo Lián de zì, wǒ bú huì rèn cuò. Wǔ nián lái, měi ge xīng qí wǔ, dōu yǒu wèi lǎo xiān shēng zuò zài chuāng biān, diǎn liǎng ge bēi zi, yí ge rén hē.",
       "Chữ của Tiểu Liên, chú không nhầm được. Năm năm nay, thứ Sáu nào cũng có một ông cụ ngồi bên cửa sổ, gọi hai cái tách, uống một mình."
      ],
      "o": [
       {
        "l": [
         "她是不是姓何？房東說她五年前走得很突然。",
         "Tā shì bú shì xìng Hé? Fáng dōng shuō tā wǔ nián qián zǒu de hěn tū rán.",
         "Cô ấy họ Hà phải không ạ? Chủ nhà nói năm năm trước cô ấy đi rất đột ngột."
        ],
        "r": [
         "沒錯。……那位老先生，也姓何。你懂了吧。",
         "Méi cuò.… nà wèi lǎo xiān shēng, yě xìng Hé. Nǐ dǒng le ba.",
         "Đúng. …Ông cụ ấy cũng họ Hà. Cháu hiểu rồi chứ."
        ]
       },
       {
        "l": [
         "兩個杯子……難道另一個是留給小蓮的？",
         "Liǎng ge bēi zi… nán dào lìng yí ge shì liú gěi Xiǎo Lián de?",
         "Hai cái tách… lẽ nào cái kia để dành cho Tiểu Liên?"
        ],
        "r": [
         "他從來沒說。但是，大家都知道。",
         "Tā cóng lái méi shuō. Dàn shì, dà jiā dōu zhī dào.",
         "Ông ấy chưa từng nói. Nhưng ai cũng biết."
        ]
       },
       {
        "l": [
         "一個人用兩個杯子，不是很浪費嗎？",
         "Yí ge rén yòng liǎng ge bēi zi, bú shì hěn làng fèi ma?",
         "Một người dùng hai cái tách, chẳng phải phí sao ạ?"
        ],
        "r": [
         "……那個杯子，不是用來喝的。",
         "… nà ge bēi zi, bú shì yòng lái hē de.",
         "…Cái tách đó không phải để uống."
        ],
        "why": "Chiếc tách thừa là để dành cho người vắng mặt. Hỏi về phí phạm là bỏ lỡ ý ông muốn nói."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "年輕人啊……你說的是小蓮嗎？",
       "Nián qīng rén a… nǐ shuō de shì Xiǎo Lián ma?",
       "Cháu trẻ à… cháu nói Tiểu Liên phải không?"
      ],
      "o": [
       {
        "l": [
         "爺爺，這是小蓮的筆記本，給您看。",
         "Yé ye, zhè shì Xiǎo Lián de bǐ jì běn, gěi nín kàn.",
         "Ông ơi, đây là sổ của Tiểu Liên, cháu đưa ông xem."
        ],
        "r": [
         "小蓮的……讓爺爺看看。",
         "Xiǎo Lián de… ràng yé ye kàn kan.",
         "Của Tiểu Liên… cho ông xem nào."
        ]
       },
       {
        "l": [
         "對不起，我還不知道。我想再問問。",
         "Duì bù qǐ, wǒ hái bù zhī dào. Wǒ xiǎng zài wèn wen.",
         "Xin lỗi ông, cháu chưa biết. Cháu muốn hỏi thêm."
        ],
        "r": [
         "好……好，慢慢來。",
         "Hǎo… hǎo, màn màn lái.",
         "Được… được, cứ từ từ."
        ]
       },
       {
        "l": [
         "不是，您聽錯了。",
         "Bú shì, nín tīng cuò le.",
         "Không phải, ông nghe nhầm rồi."
        ],
        "r": [
         "是嗎……可是，爺爺聽得很清楚啊。",
         "Shì ma… kě shì, yé ye tīng de hěn qīng chu a.",
         "Thế à… nhưng ông nghe rõ lắm mà."
        ],
        "why": "聽錯 là nghe nhầm. Ông không nhầm, ông đã nghe thấy cái tên đó."
       }
      ]
     },
     "B2": {
      "l": [
       "年輕人啊……爺爺耳朵不中用了，可是剛才那個名字，我不會聽錯……你認識小蓮？",
       "Nián qīng rén a… yé ye ěr duǒ bù zhōng yòng le, kě shì gāng cái nà ge míng zì, wǒ bú huì tīng cuò… nǐ rèn shì Xiǎo Lián?",
       "Cháu trẻ à… tai ông không còn dùng được mấy, nhưng cái tên vừa rồi, ông không nghe nhầm được… cháu quen Tiểu Liên?"
      ],
      "o": [
       {
        "l": [
         "不算認識，可是我找到了這本筆記本，我想，她是寫給您的。",
         "Bú suàn rèn shì, kě shì wǒ zhǎo dào le zhè běn bǐ jì běn, wǒ xiǎng, tā shì xiě gěi nín de.",
         "Không hẳn là quen, nhưng cháu tìm thấy cuốn sổ này, cháu nghĩ cô ấy viết cho ông."
        ],
        "r": [
         "寫給……我的？這孩子……",
         "Xiě gěi… wǒ de? Zhè hái zi…",
         "Viết cho… ông? Con bé này…"
        ]
       },
       {
        "l": [
         "爺爺，我怕弄錯了讓您失望，等我確認了，一定第一個告訴您。",
         "Yé ye, wǒ pà nòng cuò le ràng nín shī wàng, děng wǒ què rèn le, yí dìng dì yī ge gào sù nín.",
         "Ông ơi, cháu sợ nhầm làm ông thất vọng, khi nào chắc chắn cháu nhất định báo ông đầu tiên."
        ],
        "r": [
         "好孩子……五年都等了，不差這幾天。",
         "Hǎo hái zi… wǔ nián dōu děng le, bú chà zhè jǐ tiān.",
         "Đứa trẻ ngoan… năm năm còn chờ được, thiếu gì mấy ngày."
        ]
       },
       {
        "l": [
         "您耳朵不好，應該去看醫生。",
         "Nín ěr duǒ bù hǎo, yīng gāi qù kàn yī shēng.",
         "Tai ông kém, ông nên đi khám."
        ],
        "r": [
         "呵呵……爺爺的耳朵，聽得見想聽的事啊。",
         "Hē hē… yé ye de ěr duǒ, tīng de jiàn xiǎng tīng de shì a.",
         "Hà hà… tai ông vẫn nghe được điều muốn nghe chứ."
        ],
        "why": "不中用了 là lời ông tự than. Đừng bám vào đôi tai, hãy trả lời điều ông thật sự hỏi: Tiểu Liên."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "五年了……謝謝你，孩子。下星期五，你還會來嗎？",
       "Wǔ nián le… xiè xie nǐ, hái zi. Xià xīng qí wǔ, nǐ hái huì lái ma?",
       "Năm năm rồi… cảm ơn cháu. Thứ Sáu tuần sau, cháu còn tới chứ?"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "五年了啊……我以為，這輩子再也看不到她的字了。孩子，下星期五，還願意來陪老人家坐一會兒嗎？",
       "Wǔ nián le a… wǒ yǐ wéi, zhè bèi zi zài yě kàn bú dào tā de zì le. Hái zi, xià xīng qí wǔ, hái yuàn yì lái péi lǎo rén jiā zuò yí huì ér ma?",
       "Năm năm rồi… ông tưởng đời này không còn thấy nét chữ của nó nữa. Cháu à, thứ Sáu tuần sau, còn chịu tới ngồi với ông già này một lúc chứ?"
      ],
      "o": []
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "不急，慢慢來。每個星期五，爺爺都在這裡。",
       "Bù jí, màn màn lái. Měi ge xīng qí wǔ, yé ye dōu zài zhè lǐ.",
       "Không vội, cứ từ từ. Thứ Sáu nào ông cũng ở đây."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "不急，不急。等了這麼多年，爺爺別的沒有，就是有耐心。每個星期五，我都在。",
       "Bù jí, bù jí. Děng le zhè me duō nián, yé ye bié de méi yǒu, jiù shì yǒu nài xīn. Měi ge xīng qí wǔ, wǒ dōu zài.",
       "Không vội, không vội. Chờ ngần ấy năm, ông chẳng có gì, chỉ có kiên nhẫn. Thứ Sáu nào ông cũng ở đây."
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
    ],
    "wx": "mua",
    "lv": {
     "A2": {
      "l": [
       "六點零五分。你晚了五分鐘。",
       "Liù diǎn líng wǔ fēn. Nǐ wǎn le wǔ fēn zhōng.",
       "Sáu giờ năm phút. Cậu trễ năm phút."
      ],
      "o": [
       {
        "l": [
         "對不起，今天車很多。",
         "Duì bù qǐ, jīn tiān chē hěn duō.",
         "Cháu xin lỗi, hôm nay nhiều xe quá."
        ],
        "r": [
         "下次早一點。",
         "Xià cì zǎo yì diǎn.",
         "Lần sau sớm hơn."
        ]
       },
       {
        "l": [
         "五分鐘不多。",
         "Wǔ fēn zhōng bù duō.",
         "Năm phút có nhiều đâu."
        ],
        "r": [
         "五分鐘，也是晚了。",
         "Wǔ fēn zhōng, yě shì wǎn le.",
         "Năm phút cũng là trễ."
        ],
        "why": "不多 (không nhiều) làm lỗi nghe nhỏ đi. Đến trễ thì nói 對不起 trước."
       },
       {
        "l": [
         "沒關係。",
         "Méi guān xi.",
         "Không sao đâu."
        ],
        "r": [
         "……這是我說的，不是你說的。",
         "… zhè shì wǒ shuō de, bú shì nǐ shuō de.",
         "…Câu đó tôi nói, không phải cậu nói."
        ],
        "why": "沒關係 là lời của người tha lỗi. Người có lỗi nói 對不起."
       }
      ]
     },
     "B2": {
      "l": [
       "現在是六點零五分。第一天上班就遲到，你有什麼要說的？",
       "Xiàn zài shì liù diǎn líng wǔ fēn. Dì yī tiān shàng bān jiù chí dào, nǐ yǒu shén me yào shuō de?",
       "Bây giờ là sáu giờ năm phút. Ngày đầu đi làm đã trễ, cậu có gì để nói?"
      ],
      "o": [
       {
        "l": [
         "非常抱歉，我沒把塞車的時間算進去，以後一定提早出門。",
         "Fēi cháng bào qiàn, wǒ méi bǎ sāi chē de shí jiān suàn jìn qù, yǐ hòu yí dìng tí zǎo chū mén.",
         "Cháu thành thật xin lỗi, cháu không tính thời gian kẹt xe, sau này nhất định ra khỏi nhà sớm."
        ],
        "r": [
         "好。記住就行。",
         "Hǎo. Jì zhù jiù xíng.",
         "Được. Nhớ là được."
        ]
       },
       {
        "l": [
         "下這麼大的雨，遲到五分鐘也情有可原吧。",
         "Xià zhè me dà de yǔ, chí dào wǔ fēn zhōng yě qíng yǒu kě yuán ba.",
         "Mưa to thế này, trễ năm phút cũng thông cảm được chứ ạ."
        ],
        "r": [
         "雨，不是只下在你家。",
         "Yǔ, bú shì zhǐ xià zài nǐ jiā.",
         "Mưa đâu chỉ rơi ở nhà cậu."
        ],
        "why": "情有可原 (có thể thông cảm) là lời người khác nói giúp mình. Tự nói thì thành bao biện."
       },
       {
        "l": [
         "沒什麼要說的，開始上班吧。",
         "Méi shén me yào shuō de, kāi shǐ shàng bān ba.",
         "Không có gì để nói, bắt đầu làm thôi."
        ],
        "r": [
         "……你倒是很乾脆。",
         "… nǐ dào shì hěn gān cuì.",
         "…Cậu cũng thẳng thắn đấy."
        ],
        "why": "Câu hỏi 你有什麼要說的 là chờ một lời xin lỗi, không phải hỏi chuyện."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "好。客人來了，你要說什麼？",
       "Hǎo. Kè rén lái le, nǐ yào shuō shén me?",
       "Được. Khách đến, cậu phải nói gì?"
      ],
      "o": [
       {
        "l": [
         "歡迎光臨！",
         "Huān yíng guāng lín!",
         "Chào mừng quý khách!"
        ],
        "r": [
         "嗯。大聲一點。",
         "Ēn. Dà shēng yì diǎn.",
         "Ừ. To hơn chút."
        ]
       },
       {
        "l": [
         "你是誰？",
         "Nǐ shì shuí?",
         "Bạn là ai?"
        ],
        "r": [
         "你是店員，不是警察。",
         "Nǐ shì diàn yuán, bú shì jǐng chá.",
         "Cậu là nhân viên, không phải cảnh sát."
        ],
        "why": "你是誰 nghe như tra hỏi. Nhân viên chào khách bằng 歡迎光臨."
       },
       {
        "l": [
         "再見！",
         "Zài jiàn!",
         "Tạm biệt!"
        ],
        "r": [
         "客人來了，你說再見？",
         "Kè rén lái le, nǐ shuō zài jiàn?",
         "Khách vừa đến mà cậu nói tạm biệt?"
        ],
        "why": "再見 nói lúc chia tay. Khách vào thì nói 歡迎光臨."
       }
      ]
     },
     "B2": {
      "l": [
       "好。招呼客人，靠的是第一句話。門一開，你該怎麼開口？",
       "Hǎo. Zhāo hū kè rén, kào de shì dì yī jù huà. Mén yì kāi, nǐ gāi zěn me kāi kǒu?",
       "Được. Tiếp khách là nhờ câu đầu tiên. Cửa vừa mở, cậu nên mở lời thế nào?"
      ],
      "o": [
       {
        "l": [
         "歡迎光臨！外面雨大，裡面請坐，需要毛巾嗎？",
         "Huān yíng guāng lín! Wài miàn yǔ dà, lǐ miàn qǐng zuò, xū yào máo jīn ma?",
         "Chào mừng quý khách! Ngoài trời mưa to, mời vào trong ngồi, quý khách có cần khăn không ạ?"
        ],
        "r": [
         "……不錯。有用心。",
         "… bú cuò. Yǒu yòng xīn.",
         "…Được đấy. Có để tâm."
        ]
       },
       {
        "l": [
         "請問您有什麼事嗎？",
         "Qǐng wèn nín yǒu shén me shì ma?",
         "Xin hỏi quý khách có việc gì ạ?"
        ],
        "r": [
         "有事，才能來喝咖啡？",
         "Yǒu shì, cái néng lái hē kā fēi?",
         "Phải có việc mới được đến uống cà phê?"
        ],
        "why": "有什麼事嗎 lịch sự nhưng xa cách, như hỏi người lạ gõ cửa. Ở quán thì nói 歡迎光臨."
       },
       {
        "l": [
         "謝謝光臨，慢走不送！",
         "Xiè xie guāng lín, màn zǒu bú sòng!",
         "Cảm ơn đã ghé, đi thong thả, không tiễn nhé!"
        ],
        "r": [
         "人還沒坐下，你就趕人走？",
         "Rén hái méi zuò xià, nǐ jiù gǎn rén zǒu?",
         "Người ta chưa ngồi mà cậu đã đuổi à?"
        ],
        "why": "謝謝光臨, 慢走 nói khi khách ra về. 不送 còn hơi sỗ sàng."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "嗨，我是小晴！杯子在上面，牛奶在冰箱。請你給我兩個杯子，好嗎？",
       "Hāi, wǒ shì Xiǎo Qíng! Bēi zi zài shàng miàn, niú nǎi zài bīng xiāng. Qǐng nǐ gěi wǒ liǎng ge bēi zi, hǎo ma?",
       "Hi, mình là Tiểu Tình! Tách ở trên, sữa trong tủ lạnh. Bạn đưa mình hai cái tách nhé?"
      ],
      "o": [
       {
        "l": [
         "好，兩個杯子，在上面！",
         "Hǎo, liǎng ge bēi zi, zài shàng miàn!",
         "Được, hai cái tách, ở trên!"
        ],
        "r": [
         "對對對！你好棒喔！",
         "Duì duì duì! Nǐ hǎo bàng o!",
         "Đúng đúng đúng! Bạn giỏi ghê!"
        ]
       },
       {
        "l": [
         "不好意思，請再說一次。",
         "Bù hǎo yì si, qǐng zài shuō yí cì.",
         "Xin lỗi, bạn nói lại một lần nữa nhé."
        ],
        "r": [
         "沒問題！兩個杯子，在上面喔！",
         "Méi wèn tí! Liǎng ge bēi zi, zài shàng miàn o!",
         "Không vấn đề gì! Hai cái tách, ở trên nhé!"
        ]
       },
       {
        "l": [
         "好，牛奶在這裡。",
         "Hǎo, niú nǎi zài zhè lǐ.",
         "Được, sữa đây."
        ],
        "r": [
         "啊，不是牛奶啦，是杯子喔！",
         "A, bú shì niú nǎi la, shì bēi zi o!",
         "A, không phải sữa, là tách cơ!"
        ],
        "why": "Cô ấy có nhắc tới sữa, nhưng việc nhờ nằm sau 請你給我: 兩個杯子."
       }
      ]
     },
     "B2": {
      "l": [
       "嗨嗨，我是小晴！杯子收在最上面那一層，牛奶冰在冰箱裡，用完記得放回原位喔。那就先麻煩你拿兩個杯子，順便擦乾，好嗎？",
       "Hāi hāi, wǒ shì Xiǎo Qíng! Bēi zi shōu zài zuì shàng miàn nà yì céng, niú nǎi bīng zài bīng xiāng lǐ, yòng wán jì de fàng huí yuán wèi o. Nà jiù xiān má fan nǐ ná liǎng ge bēi zi, shùn biàn cā gān, hǎo ma?",
       "Hi hi, mình là Tiểu Tình! Tách cất ở ngăn trên cùng, sữa để lạnh trong tủ, dùng xong nhớ để lại chỗ cũ nhé. Vậy trước hết phiền bạn lấy hai cái tách, tiện lau khô luôn được không?"
      ],
      "o": [
       {
        "l": [
         "沒問題，最上面那一層，兩個，擦乾以後拿給妳。",
         "Méi wèn tí, zuì shàng miàn nà yì céng, liǎng ge, cā gān yǐ hòu ná gěi nǐ.",
         "Không vấn đề gì, ngăn trên cùng, hai cái, lau khô rồi đưa bạn."
        ],
        "r": [
         "哇，一字不差！你根本是天才嘛！",
         "Wā, yí zì bú chà! Nǐ gēn běn shì tiān cái ma!",
         "Oa, không sai một chữ! Bạn đúng là thiên tài!"
        ]
       },
       {
        "l": [
         "妳說得有點快，可以再講一遍拿什麼、放哪裡嗎？",
         "Nǐ shuō de yǒu diǎn kuài, kě yǐ zài jiǎng yí biàn ná shén me, fàng nǎ lǐ ma?",
         "Bạn nói hơi nhanh, có thể nói lại lấy gì, để đâu không?"
        ],
        "r": [
         "哎呀抱歉，我一興奮就講超快！兩個杯子，最上面那一層，擦乾喔！",
         "Āi yā bào qiàn, wǒ yì xīng fèn jiù jiǎng chāo kuài! Liǎng ge bēi zi, zuì shàng miàn nà yì céng, cā gān o!",
         "Ôi xin lỗi, mình cứ hào hứng là nói siêu nhanh! Hai cái tách, ngăn trên cùng, lau khô nhé!"
        ]
       },
       {
        "l": [
         "好，牛奶用完了，我放回原位。",
         "Hǎo, niú nǎi yòng wán le, wǒ fàng huí yuán wèi.",
         "Được, sữa dùng xong rồi, mình để lại chỗ cũ."
        ],
        "r": [
         "咦？還沒開始用耶！先拿杯子啦！",
         "Yí? Hái méi kāi shǐ yòng ye! Xiān ná bēi zi la!",
         "Ủa? Đã dùng đâu! Lấy tách trước cơ!"
        ],
        "why": "Việc cần làm ngay nằm sau 先麻煩你. 用完記得…… là lời dặn cho lúc sau."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "六點半了……年輕人啊，和平常一樣，謝謝你。",
       "Liù diǎn bàn le… nián qīng rén a, hé píng cháng yí yàng, xiè xie nǐ.",
       "Sáu giờ rưỡi rồi… cậu trẻ à, như mọi khi nhé, cảm ơn cậu."
      ],
      "o": [
       {
        "l": [
         "不好意思，我是新來的。您平常喝什麼？",
         "Bù hǎo yì si, wǒ shì xīn lái de. Nín píng cháng hē shén me?",
         "Cháu xin lỗi, cháu mới tới. Bình thường ông uống gì ạ?"
        ],
        "r": [
         "新來的啊……好，好。",
         "Xīn lái de a… hǎo, hǎo.",
         "Mới tới à… tốt, tốt."
        ]
       },
       {
        "l": [
         "好的，請等一下。",
         "Hǎo de, qǐng děng yí xià.",
         "Vâng, ông chờ một chút ạ."
        ],
        "r": [
         "不急，不急。",
         "Bù jí, bù jí.",
         "Không vội, không vội."
        ]
       },
       {
        "l": [
         "我們沒有「平常」。",
         "Wǒ mén méi yǒu “píng cháng”.",
         "Quán cháu không có món \"bình thường\"."
        ],
        "r": [
         "呵呵……就是我每天喝的那個啊。",
         "Hē hē… jiù shì wǒ měi tiān hē de nà ge a.",
         "Hà hà… là cái ông vẫn hay uống đó."
        ],
        "why": "和平常一樣 = giống mọi khi, không phải tên món. Hãy hỏi 您平常喝什麼？"
       }
      ]
     },
     "B2": {
      "l": [
       "六點半，一分不差……咦，新面孔啊。年輕人，照舊就好，麻煩你了。",
       "Liù diǎn bàn, yì fēn bú chà… yí, xīn miàn kǒng a. Nián qīng rén, zhào jiù jiù hǎo, má fan nǐ le.",
       "Sáu giờ rưỡi, không sai một phút… ơ, gương mặt mới à. Cậu trẻ, cứ như cũ là được, phiền cậu nhé."
      ],
      "o": [
       {
        "l": [
         "不好意思，我今天第一天上班，能不能請您告訴我「照舊」是哪些東西？",
         "Bù hǎo yì si, wǒ jīn tiān dì yī tiān shàng bān, néng bù néng qǐng nín gào sù wǒ “zhào jiù” shì nǎ xiē dōng xi?",
         "Cháu xin lỗi, hôm nay cháu đi làm ngày đầu, ông cho cháu biết \"như cũ\" gồm những gì được không ạ?"
        ],
        "r": [
         "好孩子，不懂就問，這樣很好。",
         "Hǎo hái zi, bù dǒng jiù wèn, zhè yàng hěn hǎo.",
         "Cậu bé ngoan, không biết thì hỏi, thế là tốt."
        ]
       },
       {
        "l": [
         "好的，您先坐，我去跟同事確認一下，馬上就來。",
         "Hǎo de, nín xiān zuò, wǒ qù gēn tóng shì què rèn yí xià, mǎ shàng jiù lái.",
         "Vâng, ông ngồi trước ạ, cháu đi hỏi lại đồng nghiệp rồi tới ngay."
        ],
        "r": [
         "去吧，去吧。爺爺不趕時間。",
         "Qù ba, qù ba. Yé ye bù gǎn shí jiān.",
         "Đi đi, đi đi. Ông không vội."
        ]
       },
       {
        "l": [
         "照舊？我們的杯子都是新的。",
         "Zhào jiù? Wǒ mén de bēi zi dōu shì xīn de.",
         "Như cũ? Tách của quán đều mới cả ạ."
        ],
        "r": [
         "呵呵……不是杯子舊，是跟從前一樣的意思。",
         "Hē hē… bú shì bēi zi jiù, shì gēn cóng qián yí yàng de yì si.",
         "Hà hà… không phải tách cũ, ý là giống như trước."
        ],
        "why": "照舊 = theo như trước. Khách quen nói để gọi đúng món vẫn uống."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "一杯熱咖啡……還有，請給爺爺一個空杯子。",
       "Yì bēi rè kā fēi… hái yǒu, qǐng gěi yé ye yí ge kōng bēi zi.",
       "Một ly cà phê nóng… và cho ông thêm một cái tách trống."
      ],
      "o": [
       {
        "l": [
         "好，一杯熱咖啡，一個空杯子。",
         "Hǎo, yì bēi rè kā fēi, yí ge kōng bēi zi.",
         "Vâng, một ly cà phê nóng, một cái tách trống."
        ],
        "r": [
         "對，對。謝謝你。",
         "Duì, duì. Xiè xie nǐ.",
         "Đúng, đúng. Cảm ơn cậu."
        ]
       },
       {
        "l": [
         "好的。空杯子是給誰的？",
         "Hǎo de. Kōng bēi zi shì gěi shuí de?",
         "Vâng. Tách trống là cho ai ạ?"
        ],
        "r": [
         "我在等一個人……等了五年了。",
         "Wǒ zài děng yí ge rén… děng le wǔ nián le.",
         "Ông đang đợi một người… đợi năm năm rồi."
        ]
       },
       {
        "l": [
         "好，兩杯咖啡。",
         "Hǎo, liǎng bēi kā fēi.",
         "Vâng, hai ly cà phê."
        ],
        "r": [
         "不是兩杯喔。是一杯，和一個空杯子。",
         "Bú shì liǎng bēi o. Shì yì bēi, hé yí ge kōng bēi zi.",
         "Không phải hai ly. Là một ly, và một cái tách trống."
        ],
        "why": "空杯子 là tách không có gì bên trong. 一杯咖啡 là một ly cà phê đầy."
       }
      ]
     },
     "B2": {
      "l": [
       "一杯熱美式，不加糖……另外，再幫爺爺擺一個空杯子，放在對面那個位子上，好嗎？",
       "Yì bēi rè měi shì, bù jiā táng… lìng wài, zài bāng yé ye bǎi yí ge kōng bēi zi, fàng zài duì miàn nà ge wèi zi shàng, hǎo ma?",
       "Một ly Americano nóng, không đường… ngoài ra, bày giúp ông một cái tách trống ở chỗ đối diện nhé?"
      ],
      "o": [
       {
        "l": [
         "好的，熱美式不加糖，空杯子我會擺在對面。",
         "Hǎo de, rè měi shì bù jiā táng, kōng bēi zi wǒ huì bǎi zài duì miàn.",
         "Vâng, Americano nóng không đường, tách trống cháu sẽ bày ở đối diện."
        ],
        "r": [
         "你很細心……謝謝。",
         "Nǐ hěn xì xīn… xiè xie.",
         "Cậu chu đáo lắm… cảm ơn cậu."
        ]
       },
       {
        "l": [
         "沒問題。冒昧請問，對面的位子是留給誰的呢？",
         "Méi wèn tí. Mào mèi qǐng wèn, duì miàn de wèi zi shì liú gěi shuí de ne?",
         "Vâng ạ. Cho cháu mạo muội hỏi, chỗ đối diện để dành cho ai ạ?"
        ],
        "r": [
         "留給一個……五年沒回來的人。",
         "Liú gěi yí ge… wǔ nián méi huí lái de rén.",
         "Để cho một người… năm năm rồi chưa về."
        ]
       },
       {
        "l": [
         "空的杯子也要算錢喔。",
         "Kōng de bēi zi yě yào suàn qián o.",
         "Tách trống cũng tính tiền đấy ạ."
        ],
        "r": [
         "……好，好。該付的，爺爺會付。",
         "… hǎo, hǎo. Gāi fù de, yé ye huì fù.",
         "…Được, được. Cần trả thì ông trả."
        ],
        "why": "Khách quen xin một cái tách trống mà nhắc tiền thì nghe rất lạnh. Chỉ cần nhắc lại món: 好的，熱美式不加糖."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "何爺爺每次都喝一杯熱咖啡，還要一個空杯子喔！",
       "Hé yé ye měi cì dōu hē yì bēi rè kā fēi, hái yào yí ge kōng bēi zi o!",
       "Ông Hà lần nào cũng uống một ly cà phê nóng, và xin một cái tách trống nữa đó!"
      ],
      "o": [
       {
        "l": [
         "空杯子是給誰的？",
         "Kōng bēi zi shì gěi shuí de?",
         "Tách trống cho ai vậy?"
        ],
        "r": [
         "他在等一個人，等了五年了耶……",
         "Tā zài děng yí ge rén, děng le wǔ nián le ye…",
         "Ông đang đợi một người, đợi năm năm rồi đó…"
        ]
       },
       {
        "l": [
         "好，我拿給他。",
         "Hǎo, wǒ ná gěi tā.",
         "Được, mình mang cho ông."
        ],
        "r": [
         "謝謝你！小心，很燙喔！",
         "Xiè xie nǐ! Xiǎo xīn, hěn tàng o!",
         "Cảm ơn bạn! Cẩn thận, nóng lắm nhé!"
        ]
       },
       {
        "l": [
         "熱咖啡是冰的嗎？",
         "Rè kā fēi shì bīng de ma?",
         "Cà phê nóng là đồ đá à?"
        ],
        "r": [
         "哈哈，熱咖啡當然是熱的啊！",
         "Hā hā, rè kā fēi dāng rán shì rè de a!",
         "Ha ha, cà phê nóng thì tất nhiên là nóng rồi!"
        ],
        "why": "熱 đứng trước tên món là bản nóng, 冰 là bản lạnh: 冰咖啡."
       }
      ]
     },
     "B2": {
      "l": [
       "噓，我偷偷跟你說喔，何爺爺的「照舊」就是一杯熱美式，外加一個空杯子，五年來從來沒變過耶！",
       "Xū, wǒ tōu tōu gēn nǐ shuō o, Hé yé ye de “zhào jiù” jiù shì yì bēi rè měi shì, wài jiā yí ge kōng bēi zi, wǔ nián lái cóng lái méi biàn guò ye!",
       "Suỵt, mình nói nhỏ bạn nghe, \"như cũ\" của ông Hà là một ly Americano nóng, thêm một cái tách trống, năm năm nay chưa từng đổi đó!"
      ],
      "o": [
       {
        "l": [
         "五年都沒變？那個空杯子，背後一定有故事吧。",
         "Wǔ nián dōu méi biàn? Nà ge kōng bēi zi, bèi hòu yí dìng yǒu gù shì ba.",
         "Năm năm không đổi? Cái tách trống đó chắc hẳn có câu chuyện phía sau."
        ],
        "r": [
         "嗯……他在等一個人。每個星期五都來，從來沒有等到……",
         "Ēn… tā zài děng yí ge rén. Měi ge xīng qí wǔ dōu lái, cóng lái méi yǒu děng dào…",
         "Ừ… ông đang đợi một người. Thứ Sáu nào cũng tới, chưa lần nào đợi được…"
        ]
       },
       {
        "l": [
         "謝謝妳提醒我，我這就端過去。",
         "Xiè xie nǐ tí xǐng wǒ, wǒ zhè jiù duān guò qù.",
         "Cảm ơn bạn đã nhắc, mình bưng ra ngay."
        ],
        "r": [
         "好喔，杯子記得放在對面！",
         "Hǎo o, bēi zi jì de fàng zài duì miàn!",
         "Ok, nhớ để tách ở phía đối diện nhé!"
        ]
       },
       {
        "l": [
         "偷偷？妳偷了什麼東西？",
         "Tōu tōu? Nǐ tōu le shén me dōng xi?",
         "Lén? Bạn lấy trộm cái gì à?"
        ],
        "r": [
         "沒有啦！「偷偷」是小聲說，不是偷東西！",
         "Méi yǒu la! “tōu tōu” shì xiǎo shēng shuō, bú shì tōu dōng xi!",
         "Không có! \"偷偷\" là nói nhỏ, không phải trộm đồ!"
        ],
        "why": "偷偷 + động từ = làm lén, làm khẽ. 偷 đứng một mình mới là ăn trộm."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "不好意思，雨很大，我可以進來嗎？",
       "Bù hǎo yì si, yǔ hěn dà, wǒ kě yǐ jìn lái ma?",
       "Xin lỗi, mưa to quá, mình vào được không ạ?"
      ],
      "o": [
       {
        "l": [
         "可以！請坐，我去拿毛巾。",
         "Kě yǐ! Qǐng zuò, wǒ qù ná máo jīn.",
         "Được chứ! Mời ngồi, mình đi lấy khăn."
        ],
        "r": [
         "謝謝你，你真好。",
         "Xiè xie nǐ, nǐ zhēn hǎo.",
         "Cảm ơn bạn, bạn tốt quá."
        ]
       },
       {
        "l": [
         "可以，你要買什麼？",
         "Kě yǐ, nǐ yào mǎi shén me?",
         "Được, bạn mua gì?"
        ],
        "r": [
         "啊，好……我要一杯熱茶。",
         "A, hǎo… wǒ yào yì bēi rè chá.",
         "A, vâng… cho mình một ly trà nóng."
        ],
        "why": "Không sai, nhưng người ta đang ướt và lạnh. Mời ngồi trước: 請坐."
       },
       {
        "l": [
         "你不可以下雨。",
         "Nǐ bù kě yǐ xià yǔ.",
         "Bạn không được mưa."
        ],
        "r": [
         "那個……下雨的不是我……",
         "Nà ge… xià yǔ de bú shì wǒ…",
         "Ờm… người mưa đâu phải mình…"
        ],
        "why": "下雨 là trời mưa, người không làm chủ ngữ được."
       }
      ]
     },
     "B2": {
      "l": [
       "那個……真不好意思，外面雨實在太大了，我可以在這裡躲一下，等雨小一點再走嗎？",
       "Nà ge… zhēn bù hǎo yì si, wài miàn yǔ shí zài tài dà le, wǒ kě yǐ zài zhè lǐ duǒ yí xià, děng yǔ xiǎo yì diǎn zài zǒu ma?",
       "Ờm… thật ngại quá, ngoài kia mưa to quá, mình trú ở đây một lát, chờ mưa ngớt rồi đi được không ạ?"
      ],
      "o": [
       {
        "l": [
         "當然可以，快進來！你都濕透了，我先拿毛巾給你擦一擦。",
         "Dāng rán kě yǐ, kuài jìn lái! Nǐ dōu shī tòu le, wǒ xiān ná máo jīn gěi nǐ cā yì cā.",
         "Tất nhiên rồi, vào nhanh đi! Bạn ướt sũng rồi, để mình lấy khăn cho bạn lau."
        ],
        "r": [
         "那個……謝謝，我怕把地板弄濕。",
         "Nà ge… xiè xie, wǒ pà bǎ dì bǎn nòng shī.",
         "Ờm… cảm ơn, mình sợ làm ướt sàn."
        ]
       },
       {
        "l": [
         "可以是可以，不過我們有低消，至少要點一杯飲料。",
         "Kě yǐ shì kě yǐ, bú guò wǒ mén yǒu dī xiāo, zhì shǎo yào diǎn yì bēi yǐn liào.",
         "Được thì được, nhưng quán có mức gọi tối thiểu, ít nhất phải gọi một ly."
        ],
        "r": [
         "啊，應該的……那我點一杯熱薑茶。",
         "A, yīng gāi de… nà wǒ diǎn yì bēi rè jiāng chá.",
         "A, phải rồi… vậy cho mình một trà gừng nóng."
        ],
        "why": "低消 (mức tiêu dùng tối thiểu) là có thật, nhưng nói ngay lúc người ta ướt mưa thì lạnh lùng."
       },
       {
        "l": [
         "雨小一點？要多小？我去跟天空說。",
         "Yǔ xiǎo yì diǎn? Yào duō xiǎo? Wǒ qù gēn tiān kōng shuō.",
         "Mưa nhỏ hơn? Nhỏ cỡ nào? Để mình nói với ông trời."
        ],
        "r": [
         "呃……你，是在開玩笑嗎？",
         "È… nǐ, shì zài kāi wán xiào ma?",
         "Ờ… bạn đang đùa à?"
        ],
        "why": "等雨小一點 chỉ là chờ mưa ngớt. Đùa với người đang lạnh cóng thì chưa đúng lúc."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "謝謝，我叫明安。這本筆記本在我的房間裡。你認識「小蓮」嗎？",
       "Xiè xie, wǒ jiào Míng Ān. Zhè běn bǐ jì běn zài wǒ de fáng jiān lǐ. Nǐ rèn shì “Xiǎo Lián” ma?",
       "Cảm ơn, mình tên Minh An. Cuốn sổ này ở trong phòng mình. Bạn có biết \"Tiểu Liên\" không?"
      ],
      "o": [
       {
        "l": [
         "不認識，可是那位爺爺每個星期五都在等人。",
         "Bú rèn shì, kě shì nà wèi yé ye měi ge xīng qí wǔ dōu zài děng rén.",
         "Không biết, nhưng ông cụ kia thứ Sáu nào cũng đợi người."
        ],
        "r": [
         "真的嗎？他等的人是小蓮嗎？",
         "Zhēn de ma? Tā děng de rén shì Xiǎo Lián ma?",
         "Thật sao? Người ông đợi là Tiểu Liên à?"
        ]
       },
       {
        "l": [
         "我不認識，我去問老闆。",
         "Wǒ bú rèn shì, wǒ qù wèn lǎo bǎn.",
         "Mình không biết, để mình đi hỏi ông chủ."
        ],
        "r": [
         "好，謝謝你。",
         "Hǎo, xiè xie nǐ.",
         "Được, cảm ơn bạn."
        ]
       },
       {
        "l": [
         "你好，我很好。",
         "Nǐ hǎo, wǒ hěn hǎo.",
         "Chào bạn, mình khỏe."
        ],
        "r": [
         "啊……我是問你，認不認識小蓮？",
         "A… wǒ shì wèn nǐ, rèn bú rèn shì Xiǎo Lián?",
         "A… mình hỏi là bạn có biết Tiểu Liên không?"
        ],
        "why": "Câu hỏi 你認識……嗎 thì đáp 認識 hoặc 不認識."
       }
      ]
     },
     "B2": {
      "l": [
       "謝謝你，我叫明安。其實……我剛搬進來，就在抽屜裡發現這本筆記本。裡面提到這家咖啡館，也提到一個叫「小蓮」的人，你有沒有聽過？",
       "Xiè xie nǐ, wǒ jiào Míng Ān. Qí shí… wǒ gāng bān jìn lái, jiù zài chōu tì lǐ fā xiàn zhè běn bǐ jì běn. Lǐ miàn tí dào zhè jiā kā fēi guǎn, yě tí dào yí ge jiào “Xiǎo Lián” de rén, nǐ yǒu méi yǒu tīng guò?",
       "Cảm ơn bạn, mình tên Minh An. Thật ra… mình vừa dọn tới thì thấy cuốn sổ này trong ngăn kéo. Trong đó nhắc tới quán này, và một người tên \"Tiểu Liên\", bạn từng nghe chưa?"
      ],
      "o": [
       {
        "l": [
         "沒聽過，但是窗邊那位爺爺，五年來每個星期五都在等一個人。",
         "Méi tīng guò, dàn shì chuāng biān nà wèi yé ye, wǔ nián lái měi ge xīng qí wǔ dōu zài děng yí ge rén.",
         "Chưa nghe, nhưng ông cụ bên cửa sổ kia, năm năm nay thứ Sáu nào cũng đợi một người."
        ],
        "r": [
         "五年？！這本筆記本……也是五年前留下來的。",
         "Wǔ nián?! Zhè běn bǐ jì běn… yě shì wǔ nián qián liú xià lái de.",
         "Năm năm?! Cuốn sổ này… cũng bị bỏ lại từ năm năm trước."
        ]
       },
       {
        "l": [
         "我第一天上班，不太清楚。老闆在這裡很久了，我請他來看看。",
         "Wǒ dì yī tiān shàng bān, bú tài qīng chu. Lǎo bǎn zài zhè lǐ hěn jiǔ le, wǒ qǐng tā lái kàn kan.",
         "Mình đi làm ngày đầu nên không rõ. Ông chủ ở đây lâu rồi, để mình mời ông ra xem."
        ],
        "r": [
         "太好了，麻煩你了。",
         "Tài hǎo le, má fan nǐ le.",
         "Tốt quá, phiền bạn nhé."
        ]
       },
       {
        "l": [
         "聽過，我的耳朵很好。",
         "Tīng guò, wǒ de ěr duǒ hěn hǎo.",
         "Nghe được, tai mình tốt lắm."
        ],
        "r": [
         "啊，不是……我是問，你聽過這個名字嗎？",
         "A, bú shì… wǒ shì wèn, nǐ tīng guò zhè ge míng zì ma?",
         "A, không phải… mình hỏi bạn từng nghe cái tên này chưa?"
        ],
        "why": "聽過 + tên = đã từng nghe nói tới, không phải hỏi về thính lực."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "小聲。何爺爺等了五年。他年紀大了，我怕他太緊張。",
       "Xiǎo shēng. Hé yé ye děng le wǔ nián. Tā nián jì dà le, wǒ pà tā tài jǐn zhāng.",
       "Nhỏ tiếng. Ông Hà đợi năm năm rồi. Ông lớn tuổi rồi, tôi sợ ông hồi hộp quá."
      ],
      "o": [
       {
        "l": [
         "我懂了。我們要怎麼跟他說？",
         "Wǒ dǒng le. Wǒ mén yào zěn me gēn tā shuō?",
         "Cháu hiểu rồi. Mình nên nói với ông thế nào ạ?"
        ],
        "r": [
         "慢慢說。",
         "Màn màn shuō.",
         "Nói từ từ."
        ]
       },
       {
        "l": [
         "為什麼不跟他說？",
         "Wèi shén me bù gēn tā shuō?",
         "Sao không nói với ông ạ?"
        ],
        "r": [
         "不是不說。是要好好說。",
         "Bú shì bù shuō. Shì yào hǎo hǎo shuō.",
         "Không phải không nói. Là phải nói cho khéo."
        ],
        "why": "我怕…… (tôi lo rằng…) là lo cho ông cụ, không phải bảo giấu."
       },
       {
        "l": [
         "好，我大聲說！",
         "Hǎo, wǒ dà shēng shuō!",
         "Vâng, cháu nói to!"
        ],
        "r": [
         "小聲！",
         "Xiǎo shēng!",
         "Nhỏ tiếng!"
        ],
        "why": "小聲 là nhỏ tiếng, 大聲 là to tiếng."
       }
      ]
     },
     "B2": {
      "l": [
       "小聲點。這幾個字，何爺爺等了整整五年。他年紀大了，突然聽到，我怕他受不了。",
       "Xiǎo shēng diǎn. Zhè jǐ ge zì, Hé yé ye děng le zhěng zhěng wǔ nián. Tā nián jì dà le, tū rán tīng dào, wǒ pà tā shòu bù liǎo.",
       "Nhỏ tiếng thôi. Mấy chữ này, ông Hà đợi tròn năm năm. Ông lớn tuổi rồi, nghe đột ngột, tôi sợ ông chịu không nổi."
      ],
      "o": [
       {
        "l": [
         "我明白您的顧慮。那要不要先鋪陳一下，再慢慢提到筆記本？",
         "Wǒ míng bái nín de gù lǜ. Nà yào bú yào xiān pū chén yí xià, zài màn màn tí dào bǐ jì běn?",
         "Cháu hiểu điều ông chủ lo. Hay mình dẫn dắt trước, rồi từ từ nhắc tới cuốn sổ?"
        ],
        "r": [
         "嗯。想得周到。",
         "Ēn. Xiǎng de zhōu dào.",
         "Ừ. Nghĩ chu đáo."
        ]
       },
       {
        "l": [
         "可是瞞著他，對他不是更不公平嗎？",
         "Kě shì mán zhe tā, duì tā bú shì gèng bù gōng píng ma?",
         "Nhưng giấu ông thì chẳng phải càng bất công với ông sao?"
        ],
        "r": [
         "沒有要瞞。只是，不能急。",
         "Méi yǒu yào mán. Zhǐ shì, bù néng jí.",
         "Không định giấu. Chỉ là không được vội."
        ],
        "why": "Ông chủ không định giấu (瞞), ông lo cho sức khỏe ông cụ. Tỏ ý đã hiểu trước rồi hãy góp ý."
       },
       {
        "l": [
         "受不了就叫他別聽。",
         "Shòu bù liǎo jiù jiào tā bié tīng.",
         "Chịu không nổi thì bảo ông đừng nghe."
        ],
        "r": [
         "……你這話，太沒良心了。",
         "… nǐ zhè huà, tài méi liáng xīn le.",
         "…Cậu nói vậy, thiếu lương tâm quá."
        ],
        "why": "受不了 ở đây là cơ thể chịu không nổi, không phải \"chán ngấy\"."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "快九點了。你今天做得不錯。你覺得呢？怎麼跟爺爺說？",
       "Kuài jiǔ diǎn le. Nǐ jīn tiān zuò de bú cuò. Nǐ jué de ne? Zěn me gēn yé ye shuō?",
       "Sắp chín giờ rồi. Hôm nay cậu làm khá lắm. Cậu thấy sao? Nói với ông thế nào?"
      ],
      "o": [
       {
        "l": [
         "我和明安一起去，慢慢跟爺爺說。",
         "Wǒ hé Míng Ān yì qǐ qù, màn màn gēn yé ye shuō.",
         "Cháu đi cùng Minh An, từ từ nói với ông."
        ],
        "r": [
         "好。去吧。",
         "Hǎo. Qù ba.",
         "Được. Đi đi."
        ]
       },
       {
        "l": [
         "今天先不要說，下星期五再說。",
         "Jīn tiān xiān bú yào shuō, xià xīng qí wǔ zài shuō.",
         "Hôm nay khoan nói, thứ Sáu tuần sau hãy nói."
        ],
        "r": [
         "也好。不急。",
         "Yě hǎo. Bù jí.",
         "Cũng được. Không vội."
        ]
       },
       {
        "l": [
         "我覺得我要下班了。",
         "Wǒ jué de wǒ yào xià bān le.",
         "Cháu thấy cháu nên tan làm rồi."
        ],
        "r": [
         "十點才下班。",
         "Shí diǎn cái xià bān.",
         "Mười giờ mới tan làm."
        ],
        "why": "下班 là tan làm. Ông đang hỏi nên nói với ông Hà thế nào."
       }
      ]
     },
     "B2": {
      "l": [
       "快九點了。你今天的表現，比我想的好。這件事，你跟明安看著辦，我相信你的判斷。",
       "Kuài jiǔ diǎn le. Nǐ jīn tiān de biǎo xiàn, bǐ wǒ xiǎng de hǎo. Zhè jiàn shì, nǐ gēn Míng Ān kàn zhe bàn, wǒ xiāng xìn nǐ de pàn duàn.",
       "Sắp chín giờ rồi. Hôm nay cậu làm tốt hơn tôi nghĩ. Chuyện này, cậu với Minh An liệu mà làm, tôi tin phán đoán của cậu."
      ],
      "o": [
       {
        "l": [
         "那我陪明安過去坐下，讓爺爺自己翻開筆記本。",
         "Nà wǒ péi Míng Ān guò qù zuò xià, ràng yé ye zì jǐ fān kāi bǐ jì běn.",
         "Vậy cháu đưa Minh An qua ngồi, để ông tự mở cuốn sổ."
        ],
        "r": [
         "嗯。讓他自己看，最好。",
         "Ēn. Ràng tā zì jǐ kàn, zuì hǎo.",
         "Ừ. Để ông tự xem là tốt nhất."
        ]
       },
       {
        "l": [
         "今晚先別驚動他，等下星期五準備好了，再好好說。",
         "Jīn wǎn xiān bié jīng dòng tā, děng xià xīng qí wǔ zhǔn bèi hǎo le, zài hǎo hǎo shuō.",
         "Tối nay khoan làm ông xáo động, đợi thứ Sáu tuần sau chuẩn bị xong rồi nói cho tử tế."
        ],
        "r": [
         "五年都等了，不差一個星期。",
         "Wǔ nián dōu děng le, bú chà yí ge xīng qí.",
         "Năm năm còn đợi được, thêm một tuần cũng không sao."
        ]
       },
       {
        "l": [
         "看著辦？好，我站在這裡看。",
         "Kàn zhe bàn? Hǎo, wǒ zhàn zài zhè lǐ kàn.",
         "\"Nhìn mà làm\"? Được, cháu đứng đây nhìn."
        ],
        "r": [
         "……不是叫你看。是叫你決定。",
         "… bú shì jiào nǐ kàn. Shì jiào nǐ jué dìng.",
         "…Không phải bảo cậu nhìn. Là bảo cậu quyết."
        ],
        "why": "看著辦 = tùy tình hình mà tự quyết, không phải đứng nhìn."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "這是小蓮寫的字啊……來，孩子，你們坐。這個杯子，給你們。",
       "Zhè shì Xiǎo Lián xiě de zì a… lái, hái zi, nǐ mén zuò. Zhè ge bēi zi, gěi nǐ mén.",
       "Đây là chữ Tiểu Liên viết… lại đây, các cháu, ngồi đi. Cái tách này, cho các cháu."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "這一撇一捺，是小蓮的字沒錯……來，孩子，都坐下來。這個杯子空了五年，今天，總算有人用了。",
       "Zhè yì piě yí nà, shì Xiǎo Lián de zì méi cuò… lái, hái zi, dōu zuò xià lái. Zhè ge bēi zi kōng le wǔ nián, jīn tiān, zǒng suàn yǒu rén yòng le.",
       "Từng nét phẩy nét mác, đúng là chữ Tiểu Liên rồi… lại đây, các cháu, ngồi cả xuống. Cái tách này trống năm năm, hôm nay cuối cùng cũng có người dùng."
      ],
      "o": []
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "年輕人啊，下星期五見。這個位子，我還要坐喔。",
       "Nián qīng rén a, xià xīng qí wǔ jiàn. Zhè ge wèi zi, wǒ hái yào zuò o.",
       "Cậu trẻ à, thứ Sáu tuần sau gặp. Chỗ này, ông còn ngồi nhé."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "時候不早了……年輕人啊，下星期五，老時間。那個位子，千萬幫爺爺留著。",
       "Shí hòu bù zǎo le… nián qīng rén a, xià xīng qí wǔ, lǎo shí jiān. Nà ge wèi zi, qiān wàn bāng yé ye liú zhe.",
       "Không còn sớm nữa… cậu trẻ à, thứ Sáu tuần sau, giờ cũ. Chỗ đó, nhất định giữ giúp ông nhé."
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你好！你是新同學嗎？這裡沒有人坐。",
       "Nǐ hǎo! Nǐ shì xīn tóng xué ma? Zhè lǐ méi yǒu rén zuò.",
       "Chào bạn! Bạn là học viên mới à? Chỗ này chưa có ai ngồi."
      ],
      "o": [
       {
        "l": [
         "對，我叫明安。我可以坐這裡嗎？",
         "Duì, wǒ jiào Míng Ān. Wǒ kě yǐ zuò zhè lǐ ma?",
         "Ừ, mình tên Minh An. Mình ngồi đây được không?"
        ],
        "r": [
         "可以啊！我叫宇翔！",
         "Kě yǐ a! Wǒ jiào Yǔ Xiáng!",
         "Được chứ! Mình tên Vũ Tường!"
        ]
       },
       {
        "l": [
         "為什麼沒有人？",
         "Wèi shén me méi yǒu rén?",
         "Sao lại không có ai?"
        ],
        "r": [
         "呃，因為大家還沒來。",
         "È, yīn wèi dà jiā hái méi lái.",
         "Ờ, vì mọi người chưa tới."
        ],
        "why": "Bạn ấy đang mời bạn ngồi. Đáp 我可以坐這裡嗎？ là đúng ý."
       },
       {
        "l": [
         "我不是椅子。",
         "Wǒ bú shì yǐ zi.",
         "Mình không phải cái ghế."
        ],
        "r": [
         "哈哈，你很好笑！我是問你要不要坐！",
         "Hā hā, nǐ hěn hǎo xiào! Wǒ shì wèn nǐ yào bú yào zuò!",
         "Ha ha, bạn buồn cười thật! Mình hỏi bạn có muốn ngồi không!"
        ],
        "why": "沒有人坐 là chưa có ai ngồi. Đáp 對，我是新同學."
       }
      ]
     },
     "B2": {
      "l": [
       "欸，生面孔耶！你是新來的吧？這個位子風水超好，老師看不太到，要不要坐？",
       "Èi, shēng miàn kǒng ye! Nǐ shì xīn lái de ba? Zhè ge wèi zi fēng shuǐ chāo hǎo, lǎo shī kàn bú tài dào, yào bú yào zuò?",
       "Ê, mặt lạ nè! Bạn mới tới phải không? Chỗ này phong thủy siêu tốt, cô ít nhìn thấy, ngồi không?"
      ],
      "o": [
       {
        "l": [
         "哈哈，那我就不客氣了。我叫明安，請多關照。",
         "Hā hā, nà wǒ jiù bú kè qì le. Wǒ jiào Míng Ān, qǐng duō guān zhào.",
         "Ha ha, vậy mình không khách sáo nhé. Mình tên Minh An, mong bạn giúp đỡ."
        ],
        "r": [
         "客氣什麼！我叫宇翔，其實我是助教，剛剛那句當我沒說！",
         "Kè qì shén me! Wǒ jiào Yǔ Xiáng, qí shí wǒ shì zhù jiào, gāng gāng nà jù dāng wǒ méi shuō!",
         "Khách sáo gì! Mình là Vũ Tường, thật ra mình là trợ giảng, câu vừa rồi coi như chưa nói!"
        ]
       },
       {
        "l": [
         "我不相信風水。",
         "Wǒ bù xiāng xìn fēng shuǐ.",
         "Mình không tin phong thủy."
        ],
        "r": [
         "呃，我只是開玩笑啦，坐嘛坐嘛。",
         "È, wǒ zhǐ shì kāi wán xiào la, zuò ma zuò ma.",
         "Ờ, mình đùa thôi mà, ngồi đi ngồi đi."
        ],
        "why": "風水超好 ở đây là lời đùa rủ bạn ngồi. Hùa theo một câu sẽ dễ làm quen hơn."
       },
       {
        "l": [
         "我的面孔不是生的，是熟的。",
         "Wǒ de miàn kǒng bú shì shēng de, shì shú de.",
         "Mặt mình không sống, chín rồi."
        ],
        "r": [
         "哈哈哈！「生面孔」是沒見過的人啦！",
         "Hā hā hā! “shēng miàn kǒng” shì méi jiàn guò de rén la!",
         "Ha ha ha! \"Sinh diện khổng\" là người chưa gặp bao giờ!"
        ],
        "why": "生面孔 là gương mặt lạ. 生 ở đây là lạ, không phải sống (chưa chín)."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "明安同學，請告訴大家你叫什麼名字，從哪裡來。",
       "Míng Ān tóng xué, qǐng gào sù dà jiā nǐ jiào shén me míng zì, cóng nǎ lǐ lái.",
       "Em Minh An, em cho mọi người biết em tên gì, từ đâu tới nhé."
      ],
      "pre": [
       [
        "大家早安！九點了，我們上課。",
        "Dà jiā zǎo ān! Jiǔ diǎn le, wǒ mén shàng kè.",
        "Chào buổi sáng mọi người! Chín giờ rồi, mình vào học."
       ],
       [
        "今天有一位新同學。",
        "Jīn tiān yǒu yí wèi xīn tóng xué.",
        "Hôm nay có một bạn mới."
       ]
      ],
      "o": [
       {
        "l": [
         "大家好，我叫明安，我是越南人。",
         "Dà jiā hǎo, wǒ jiào Míng Ān, wǒ shì Yuè Nán rén.",
         "Chào mọi người, mình tên Minh An, mình là người Việt Nam."
        ],
        "r": [
         "很好！歡迎你！",
         "Hěn hǎo! Huān yíng nǐ!",
         "Tốt lắm! Chào mừng em!"
        ]
       },
       {
        "l": [
         "我叫明安。我完了。",
         "Wǒ jiào Míng Ān. Wǒ wán le.",
         "Mình tên Minh An. Mình tiêu rồi."
        ],
        "r": [
         "注意喔，「我完了」是「不好了」的意思。說「謝謝大家」就好。",
         "Zhù yì o, “wǒ wán le” shì “bù hǎo le” de yì si. Shuō “xiè xie dà jiā” jiù hǎo.",
         "Chú ý nhé, \"wǒ wán le\" nghĩa là \"nguy rồi\". Nói \"xièxie dàjiā\" là được."
        ]
       },
       {
        "l": [
         "老師叫什麼名字？",
         "Lǎo shī jiào shén me míng zì?",
         "Cô tên gì ạ?"
        ],
        "r": [
         "再聽一次：老師問的是你的名字。",
         "Zài tīng yí cì: lǎo shī wèn de shì nǐ de míng zì.",
         "Nghe lại nhé: cô hỏi tên của em."
        ],
        "why": "Cô bảo bạn nói tên và nơi mình tới. Đáp 我叫……，我是越南人."
       }
      ]
     },
     "B2": {
      "l": [
       "明安同學，請你用幾句話，讓大家認識你。除了名字，也說說你的興趣。",
       "Míng Ān tóng xué, qǐng nǐ yòng jǐ jù huà, ràng dà jiā rèn shì nǐ. Chú le míng zì, yě shuō shuō nǐ de xìng qù.",
       "Em Minh An, em nói vài câu để mọi người biết về em. Ngoài tên, em kể cả sở thích nhé."
      ],
      "pre": [
       [
        "各位同學，早安！九點整，我們準時開始。",
        "Gè wèi tóng xué, zǎo ān! Jiǔ diǎn zhěng, wǒ mén zhǔn shí kāi shǐ.",
        "Chào buổi sáng các em! Đúng chín giờ, ta bắt đầu đúng giờ."
       ],
       [
        "今天班上多了一位新成員，請大家用掌聲歡迎。",
        "Jīn tiān bān shàng duō le yí wèi xīn chéng yuán, qǐng dà jiā yòng zhǎng shēng huān yíng.",
        "Hôm nay lớp có thêm thành viên mới, mời các em vỗ tay chào đón."
       ]
      ],
      "o": [
       {
        "l": [
         "大家好，我叫明安，來自越南。平常喜歡逛舊書店，希望能跟大家成為朋友。",
         "Dà jiā hǎo, wǒ jiào Míng Ān, lái zì Yuè Nán. Píng cháng xǐ huān guàng jiù shū diàn, xī wàng néng gēn dà jiā chéng wèi péng you.",
         "Chào mọi người, mình tên Minh An, đến từ Việt Nam. Bình thường mình thích dạo hiệu sách cũ, mong được làm bạn với mọi người."
        ],
        "r": [
         "說得很自然！下課以後，請大家主動跟明安聊聊。",
         "Shuō de hěn zì rán! Xià kè yǐ hòu, qǐng dà jiā zhǔ dòng gēn Míng Ān liáo liao.",
         "Nói rất tự nhiên! Tan học, mọi người chủ động trò chuyện với Minh An nhé."
        ]
       },
       {
        "l": [
         "我叫明安，對什麼都沒有興趣，報告完畢。",
         "Wǒ jiào Míng Ān, duì shén me dōu méi yǒu xìng qù, bào gào wán bì.",
         "Mình tên Minh An, chẳng hứng thú với gì cả, báo cáo hết."
        ],
        "r": [
         "呵呵，一定有的。想想看，你放假的時候做什麼？",
         "Hē hē, yí dìng yǒu de. Xiǎng xiǎng kàn, nǐ fàng jià de shí hòu zuò shén me?",
         "Hì hì, nhất định có mà. Thử nghĩ xem, ngày nghỉ em làm gì?"
        ],
        "why": "Ngữ pháp đúng nhưng tự đóng cửa làm quen. Nêu một sở thích nhỏ để người khác có chuyện hỏi."
       },
       {
        "l": [
         "大家好，我對大家都很有意思。",
         "Dà jiā hǎo, wǒ duì dà jiā dōu hěn yǒu yì si.",
         "Chào mọi người, em phải lòng tất cả mọi người."
        ],
        "r": [
         "注意喔！「對人有意思」是喜歡他的意思，應該說「很高興認識大家」。",
         "Zhù yì o! “duì rén yǒu yì si” shì xǐ huān tā de yì si, yīng gāi shuō “hěn gāo xìng rèn shì dà jiā”.",
         "Chú ý nhé! \"Duì rén yǒu yìsi\" là thích người ta, phải nói \"rất vui được quen mọi người\"."
        ],
        "why": "對 + người + 有意思 là có tình ý. Làm quen thì nói 很高興認識大家."
       }
      ]
     }
    }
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
    "pl": "Lớp tiếng Hoa",
    "lv": {
     "A2": {
      "l": [
       "很好。你為什麼學中文？",
       "Hěn hǎo. Nǐ wèi shén me xué zhōng wén?",
       "Tốt lắm. Vì sao em học tiếng Trung?"
      ],
      "o": [
       {
        "l": [
         "因為我想在台灣工作。",
         "Yīn wèi wǒ xiǎng zài Tái Wān gōng zuò.",
         "Vì em muốn làm việc ở Đài Loan."
        ],
        "r": [
         "很好！那我們要多練習說話。",
         "Hěn hǎo! Nà wǒ mén yào duō liàn xí shuō huà.",
         "Tốt lắm! Vậy mình phải luyện nói nhiều."
        ]
       },
       {
        "l": [
         "因為我很喜歡台灣。",
         "Yīn wèi wǒ hěn xǐ huān Tái Wān.",
         "Vì em rất thích Đài Loan."
        ],
        "r": [
         "太好了！下個月我們一起去看廟會。",
         "Tài hǎo le! Xià ge yuè wǒ mén yì qǐ qù kàn miào huì.",
         "Tuyệt quá! Tháng sau mình cùng đi xem hội chùa."
        ]
       },
       {
        "l": [
         "我在學校學中文。",
         "Wǒ zài xué xiào xué zhōng wén.",
         "Em học tiếng Trung ở trường."
        ],
        "r": [
         "注意喔，老師問的是「為什麼」，不是「在哪裡」。",
         "Zhù yì o, lǎo shī wèn de shì “wèi shén me”, bú shì “zài nǎ lǐ”.",
         "Chú ý nhé, cô hỏi \"vì sao\", không phải \"ở đâu\"."
        ],
        "why": "為什麼 hỏi lý do, đáp bằng 因為……. 在哪裡 mới hỏi nơi chốn."
       }
      ]
     },
     "B2": {
      "l": [
       "學語言的路很長，中間一定會有想放棄的時候。是什麼讓你決定學中文的？",
       "Xué yǔ yán de lù hěn cháng, zhōng jiān yí dìng huì yǒu xiǎng fàng qì de shí hòu. Shì shén me ràng nǐ jué dìng xué zhōng wén de?",
       "Đường học ngôn ngữ dài lắm, chắc chắn có lúc muốn bỏ cuộc. Điều gì khiến em quyết định học tiếng Trung?"
      ],
      "o": [
       {
        "l": [
         "我希望將來能在台灣發展，語言是我給自己的第一個挑戰。",
         "Wǒ xī wàng jiāng lái néng zài Tái Wān fā zhǎn, yǔ yán shì wǒ gěi zì jǐ de dì yī ge tiāo zhàn.",
         "Em mong sau này phát triển ở Đài Loan, ngôn ngữ là thử thách đầu tiên em đặt cho mình."
        ],
        "r": [
         "很務實，也很有志氣！那我們從面試的對話開始練習。",
         "Hěn wù shí, yě hěn yǒu zhì qì! Nà wǒ mén cóng miàn shì de duì huà kāi shǐ liàn xí.",
         "Rất thực tế, lại có chí! Vậy ta bắt đầu luyện từ hội thoại phỏng vấn."
        ]
       },
       {
        "l": [
         "小時候聽不懂台灣歌的歌詞，我就想，總有一天要聽懂。",
         "Xiǎo shí hòu tīng bù dǒng Tái Wān gē de gē cí, wǒ jiù xiǎng, zǒng yǒu yì tiān yào tīng dǒng.",
         "Hồi nhỏ nghe nhạc Đài Loan không hiểu lời, em nghĩ, sẽ có ngày phải nghe hiểu."
        ],
        "r": [
         "這個理由很動人！下次上課，我們就來聽一首歌。",
         "Zhè ge lǐ yóu hěn dòng rén! Xià cì shàng kè, wǒ mén jiù lái tīng yì shǒu gē.",
         "Lý do này cảm động quá! Buổi tới, ta sẽ cùng nghe một bài hát."
        ]
       },
       {
        "l": [
         "因為中文的路比較短，很快就到了。",
         "Yīn wèi zhōng wén de lù bǐ jiào duǎn, hěn kuài jiù dào le.",
         "Vì đường tiếng Trung ngắn hơn, đi chút là tới."
        ],
        "r": [
         "呵呵，老師說的「路」，是學習的過程喔。",
         "Hē hē, lǎo shī shuō de “lù”, shì xué xí de guò chéng o.",
         "Hì hì, \"con đường\" cô nói là quá trình học cơ."
        ],
        "why": "學語言的路很長 là nói bóng: quá trình học dài. Hãy trả lời điều gì khiến bạn quyết định học."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "十二點了，我好餓！你的中文很好！我們一起吃飯，好不好？",
       "Shí èr diǎn le, wǒ hǎo è! Nǐ de zhōng wén hěn hǎo! Wǒ mén yì qǐ chī fàn, hǎo bù hǎo?",
       "Mười hai giờ rồi, đói quá! Tiếng Trung của bạn tốt lắm! Mình cùng đi ăn nhé?"
      ],
      "o": [
       {
        "l": [
         "沒有沒有，還不好。好，一起去！",
         "Méi yǒu méi yǒu, hái bù hǎo. Hǎo, yì qǐ qù!",
         "Đâu có đâu có, chưa tốt đâu. Được, cùng đi!"
        ],
        "r": [
         "走！學校旁邊的店很便宜，很好吃！",
         "Zǒu! Xué xiào páng biān de diàn hěn pián yi, hěn hǎo chī!",
         "Đi! Quán cạnh trường rẻ lắm, ngon lắm!"
        ]
       },
       {
        "l": [
         "謝謝！可是我今天有事，下次好嗎？",
         "Xiè xie! Kě shì wǒ jīn tiān yǒu shì, xià cì hǎo ma?",
         "Cảm ơn! Nhưng hôm nay mình có việc, lần sau nhé?"
        ],
        "r": [
         "好啊，下次一起吃！",
         "Hǎo a, xià cì yì qǐ chī!",
         "Được thôi, lần sau cùng ăn!"
        ]
       },
       {
        "l": [
         "對，我的中文很好。",
         "Duì, wǒ de zhōng wén hěn hǎo.",
         "Đúng, tiếng Trung của mình tốt lắm."
        ],
        "r": [
         "呃……哈哈，好喔。",
         "È… hā hā, hǎo o.",
         "Ờ… ha ha, được thôi."
        ],
        "why": "Được khen, người Đài Loan thường đáp khiêm tốn: 沒有沒有, hoặc 謝謝."
       }
      ]
     },
     "B2": {
      "l": [
       "欸，我的肚子已經在抗議了！你剛剛自我介紹也太流利了吧，偷偷練多久？走，邊吃邊聊！",
       "Èi, wǒ de dǔ zi yǐ jīng zài kàng yì le! Nǐ gāng gāng zì wǒ jiè shào yě tài liú lì le ba, tōu tōu liàn duō jiǔ? Zǒu, biān chī biān liáo!",
       "Ê, bụng mình biểu tình rồi! Lúc nãy bạn giới thiệu trôi chảy quá, lén luyện bao lâu thế? Đi, vừa ăn vừa nói!"
      ],
      "o": [
       {
        "l": [
         "過獎了，我在飛機上背了一整路。走吧，我也餓壞了！",
         "Guò jiǎng le, wǒ zài fēi jī shàng bèi le yì zhěng lù. Zǒu ba, wǒ yě è huài le!",
         "Bạn quá khen, mình học thuộc suốt chuyến bay đấy. Đi thôi, mình cũng đói lả rồi!"
        ],
        "r": [
         "哈哈，誠實給過！自助餐走起，一百塊吃到撐！",
         "Hā hā, chéng shí gěi guò! Zì zhù cān zǒu qǐ, yì bǎi kuài chī dào chēng!",
         "Ha ha, thật thà, cho qua! Đi ăn cơm tự chọn, một trăm tệ ăn no căng!"
        ]
       },
       {
        "l": [
         "謝謝誇獎，不過我中午得去銀行一趟，改天讓我請你。",
         "Xiè xie kuā jiǎng, bú guò wǒ zhōng wǔ děi qù yín háng yí tàng, gǎi tiān ràng wǒ qǐng nǐ.",
         "Cảm ơn bạn khen, nhưng trưa nay mình phải ra ngân hàng, hôm khác để mình mời."
        ],
        "r": [
         "OK啊，這頓我記住了喔！",
         "OK a, zhè dùn wǒ jì zhù le o!",
         "OK, bữa này mình ghi nhớ nhé!"
        ]
       },
       {
        "l": [
         "流利是應該的，你們都沒練習嗎？",
         "Liú lì shì yīng gāi de, nǐ mén dōu méi liàn xí ma?",
         "Trôi chảy là đương nhiên, các bạn không luyện à?"
        ],
        "r": [
         "呃……你這樣很容易沒朋友耶。",
         "È… nǐ zhè yàng hěn róng yì méi péng you ye.",
         "Ờ… bạn thế này dễ không có bạn lắm đấy."
        ],
        "why": "Đáp lời khen bằng câu dạy đời rất dễ mất lòng. Nói 過獎了 hoặc 哪裡哪裡."
       }
      ]
     }
    }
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
    "pl": "Cổng trường",
    "lv": {
     "A2": {
      "l": [
       "這本筆記本很舊！是你的嗎？",
       "Zhè běn bǐ jì běn hěn jiù! Shì nǐ de ma?",
       "Cuốn sổ này cũ quá! Của bạn à?"
      ],
      "alt": [
       "這張照片是誰的筆記本？",
       "Zhè zhāng zhào piān shì shuí de bǐ jì běn?",
       "Tấm ảnh này là sổ của ai thế?"
      ],
      "o": [
       {
        "l": [
         "不是，是以前住那裡的人的。我想找她。",
         "Bú shì, shì yǐ qián zhù nà lǐ de rén de. Wǒ xiǎng zhǎo tā.",
         "Không, của người từng ở đó. Mình muốn tìm cô ấy."
        ],
        "r": [
         "真的嗎？我幫你！",
         "Zhēn de ma? Wǒ bāng nǐ!",
         "Thật à? Mình giúp bạn!"
        ]
       },
       {
        "l": [
         "不要問！",
         "Bú yào wèn!",
         "Đừng hỏi!"
        ],
        "r": [
         "喔……好。",
         "O… hǎo.",
         "Ồ… được."
        ],
        "why": "不要問 rất gắt. Chưa muốn kể thì nói 對不起，現在不方便說."
       },
       {
        "l": [
         "對，我很舊。",
         "Duì, wǒ hěn jiù.",
         "Đúng, mình cũ lắm."
        ],
        "r": [
         "哈哈，我是說筆記本很舊！",
         "Hā hā, wǒ shì shuō bǐ jì běn hěn jiù!",
         "Ha ha, mình nói cuốn sổ cũ mà!"
        ],
        "why": "舊 là cũ, dùng cho đồ vật. Câu hỏi là cuốn sổ có phải của bạn không."
       }
      ]
     },
     "B2": {
      "l": [
       "欸，這本筆記本很有年代感耶，該不會是什麼藏寶圖吧？",
       "Èi, zhè běn bǐ jì běn hěn yǒu nián dài gǎn ye, gāi bú huì shì shén me cáng bǎo tú ba?",
       "Ê, cuốn sổ này đậm mùi thời gian ghê, không lẽ là bản đồ kho báu gì đó?"
      ],
      "alt": [
       "欸，你手機桌布這本筆記本很有故事喔，誰的啊？",
       "Èi, nǐ shǒu jī zhuō bù zhè běn bǐ jì běn hěn yǒu gù shì o, shuí de a?",
       "Ê, cuốn sổ trong ảnh nền điện thoại của bạn có vẻ nhiều chuyện lắm, của ai vậy?"
      ],
      "o": [
       {
        "l": [
         "比藏寶圖還珍貴。是之前的房客留下的，我想物歸原主。",
         "Bǐ cáng bǎo tú hái zhēn guì. Shì zhī qián de fáng kè liú xià de, wǒ xiǎng wù guī yuán zhǔ.",
         "Quý hơn bản đồ kho báu. Là khách trọ trước để lại, mình muốn trả về cho chủ cũ."
        ],
        "r": [
         "哇塞，這劇情我可以！算我一份！",
         "Wā sāi, zhè jù qíng wǒ kě yǐ! Suàn wǒ yí fèn!",
         "Uầy, cốt truyện này mình duyệt! Cho mình một chân!"
        ]
       },
       {
        "l": [
         "這是別人的隱私，你少管閒事。",
         "Zhè shì bié rén de yǐn sī, nǐ shǎo guǎn xián shì.",
         "Đây là chuyện riêng của người khác, bạn bớt lo chuyện bao đồng đi."
        ],
        "r": [
         "喔，OK……我只是好奇而已啦。",
         "O, OK… wǒ zhǐ shì hào qí ér yǐ la.",
         "Ồ, OK… mình chỉ tò mò thôi."
        ],
        "why": "少管閒事 rất nặng lời. Muốn giữ kín thì nói 這是別人的東西，我不太方便說."
       },
       {
        "l": [
         "對，裡面有地圖，可是沒有寶。",
         "Duì, lǐ miàn yǒu dì tú, kě shì méi yǒu bǎo.",
         "Đúng, bên trong có bản đồ, nhưng không có báu."
        ],
        "r": [
         "真的假的？我看看……沒有啊，都是字耶！",
         "Zhēn de jiǎ de? Wǒ kàn kan… méi yǒu a, dōu shì zì ye!",
         "Thật hay đùa? Cho mình xem… đâu có, toàn chữ mà!"
        ],
        "why": "藏寶圖 chỉ là lời đùa vì cuốn sổ trông cũ. Hãy nói cuốn sổ là của ai."
       }
      ]
     }
    }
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
    "pl": "Cổng trường",
    "lv": {
     "A2": {
      "l": [
       "你看！這裡寫「台南的書店」！",
       "Nǐ kàn! Zhè lǐ xiě “Tái Nán de shū diàn”!",
       "Nhìn này! Ở đây viết \"hiệu sách ở Đài Nam\"!"
      ],
      "o": [
       {
        "l": [
         "你可以幫我找書店的電話嗎？",
         "Nǐ kě yǐ bāng wǒ zhǎo shū diàn de diàn huà ma?",
         "Bạn tìm giúp mình số điện thoại hiệu sách được không?"
        ],
        "r": [
         "好，等一下……有了！你打吧！",
         "Hǎo, děng yí xià… yǒu le! Nǐ dǎ ba!",
         "Được, chờ chút… có rồi! Bạn gọi đi!"
        ]
       },
       {
        "l": [
         "我要怎麼做？",
         "Wǒ yào zěn me zuò?",
         "Mình phải làm sao?"
        ],
        "r": [
         "先打電話問問看！",
         "Xiān dǎ diàn huà wèn wen kàn!",
         "Gọi điện hỏi thử trước đã!"
        ]
       },
       {
        "l": [
         "台南在哪一國？",
         "Tái Nán zài nǎ yì guó?",
         "Đài Nam ở nước nào?"
        ],
        "r": [
         "蛤？台南在台灣啊！在南部！",
         "Há? Tái Nán zài Tái Wān a! Zài nán bù!",
         "Hả? Đài Nam ở Đài Loan mà! Ở miền Nam!"
        ],
        "why": "台南 là thành phố ở miền Nam Đài Loan. Việc cần làm là tìm cách liên lạc với hiệu sách."
       }
      ]
     },
     "B2": {
      "l": [
       "等等，你看最後一頁！「台南，孔廟旁邊，南門書店」。這根本就是線索啊！",
       "Děng děng, nǐ kàn zuì hòu yí yè! “Tái Nán, Kǒng Miào páng biān, Nán Mén shū diàn”. Zhè gēn běn jiù shì xiàn suǒ a!",
       "Khoan, nhìn trang cuối kìa! \"Đài Nam, cạnh Khổng Miếu, hiệu sách Nam Môn\". Đây đúng là manh mối rồi!"
      ],
      "o": [
       {
        "l": [
         "能不能麻煩你幫我查一下，這家書店還在不在營業？",
         "Néng bù néng má fan nǐ bāng wǒ chá yí xià, zhè jiā shū diàn hái zài bú zài yíng yè?",
         "Phiền bạn tra giúp mình xem hiệu sách này còn mở cửa không?"
        ],
        "r": [
         "查到了！還在，評價四點八顆星！電話給你，你自己打比較有誠意。",
         "Chá dào le! Hái zài, píng jià sì diǎn bā kē xīng! Diàn huà gěi nǐ, nǐ zì jǐ dǎ bǐ jiào yǒu chéng yì.",
         "Tra được rồi! Còn, đánh giá 4,8 sao! Số đây, bạn tự gọi mới thành ý."
        ]
       },
       {
        "l": [
         "換作是你，你會直接去找她，還是先打電話？",
         "Huàn zuò shì nǐ, nǐ huì zhí jiē qù zhǎo tā, hái shì xiān dǎ diàn huà?",
         "Nếu là bạn, bạn tới tìm cô ấy luôn hay gọi điện trước?"
        ],
        "r": [
         "當然先打啊！突然出現，人家會嚇到啦。",
         "Dāng rán xiān dǎ a! Tū rán chū xiàn, rén jiā huì xià dào la.",
         "Đương nhiên gọi trước! Đột ngột xuất hiện, người ta giật mình đấy."
        ]
       },
       {
        "l": [
         "線索？我沒有帶線，也沒有帶繩子。",
         "Xiàn suǒ? Wǒ méi yǒu dài xiàn, yě méi yǒu dài shéng zi.",
         "Manh mối? Mình không mang chỉ, cũng không mang dây."
        ],
        "r": [
         "哈哈哈，「線索」是破案用的那種啦！",
         "Hā hā hā, “xiàn suǒ” shì pò àn yòng de nà zhǒng la!",
         "Ha ha ha, \"tuyến sách\" là thứ để phá án ấy!"
        ],
        "why": "線索 là manh mối, không phải sợi dây."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，這裡是南門書店。",
       "Nín hǎo, zhè lǐ shì Nán Mén shū diàn.",
       "Xin chào, đây là hiệu sách Nam Môn."
      ],
      "o": [
       {
        "l": [
         "您好，我想找何小蓮小姐。",
         "Nín hǎo, wǒ xiǎng zhǎo Hé Xiǎo Lián xiǎo jiě.",
         "Xin chào, tôi muốn gặp chị Hà Tiểu Liên."
        ],
        "r": [
         "好的，請等一下。",
         "Hǎo de, qǐng děng yí xià.",
         "Vâng, xin chờ một chút."
        ]
       },
       {
        "l": [
         "你是誰？",
         "Nǐ shì shuí?",
         "Chị là ai?"
        ],
        "r": [
         "您好，這裡是書店。您要找誰呢？",
         "Nín hǎo, zhè lǐ shì shū diàn. Nín yào zhǎo shuí ne?",
         "Xin chào, đây là hiệu sách ạ. Quý khách cần gặp ai?"
        ]
       },
       {
        "l": [
         "我要買何小蓮。",
         "Wǒ yào mǎi Hé Xiǎo Lián.",
         "Tôi muốn mua Hà Tiểu Liên."
        ],
        "r": [
         "不好意思，我們只賣書喔。",
         "Bù hǎo yì si, wǒ mén zhǐ mài shū o.",
         "Xin lỗi, chúng tôi chỉ bán sách ạ."
        ],
        "why": "買 là mua. Muốn gặp ai thì nói 我想找……."
       }
      ]
     },
     "B2": {
      "l": [
       "南門書店您好，敝姓許，很高興為您服務，請問有什麼需要協助的嗎？",
       "Nán Mén shū diàn nín hǎo, bì xìng xǔ, hěn gāo xìng wèi nín fú wù, qǐng wèn yǒu shén me xū yào xié zhù de ma?",
       "Hiệu sách Nam Môn xin chào, tôi họ Hứa, rất vui được phục vụ quý khách, quý khách cần hỗ trợ gì ạ?"
      ],
      "o": [
       {
        "l": [
         "許小姐您好，冒昧打擾，請問有一位何小蓮小姐在貴店工作嗎？",
         "Xǔ xiǎo jiě nín hǎo, mào mèi dǎ rǎo, qǐng wèn yǒu yí wèi Hé Xiǎo Lián xiǎo jiě zài guì diàn gōng zuò ma?",
         "Chào chị Hứa, xin phép làm phiền, cho hỏi có chị Hà Tiểu Liên làm việc ở hiệu sách không ạ?"
        ],
        "r": [
         "有的，請問您跟她是……？",
         "Yǒu de, qǐng wèn nín gēn tā shì…?",
         "Có ạ, cho hỏi quý khách với chị ấy là…?"
        ]
       },
       {
        "l": [
         "不用服務，叫何小蓮來聽。",
         "Bú yòng fú wù, jiào Hé Xiǎo Lián lái tīng.",
         "Khỏi phục vụ, gọi Hà Tiểu Liên ra nghe."
        ],
        "r": [
         "……好的，請問怎麼稱呼您呢？",
         "… hǎo de, qǐng wèn zěn me chēng hū nín ne?",
         "…Vâng, xin hỏi xưng hô với quý khách thế nào ạ?"
        ],
        "why": "Câu này như ra lệnh. Gọi tới nơi lạ thì mở bằng 冒昧打擾 hoặc 不好意思，請問……."
       },
       {
        "l": [
         "您好，您的姓很壞嗎？",
         "Nín hǎo, nín de xìng hěn huài ma?",
         "Xin chào, họ của chị xấu lắm à?"
        ],
        "r": [
         "呵呵，「敝姓」是比較客氣的說法，就是「我姓」喔。",
         "Hē hē, “bì xìng” shì bǐ jiào kè qì de shuō fǎ, jiù shì “wǒ xìng” o.",
         "Hì hì, \"tệ tính\" là cách nói khiêm nhường, nghĩa là \"tôi họ\" ạ."
        ],
        "why": "敝姓 là cách xưng họ khiêm tốn. Hỏi người khác thì dùng 您貴姓."
       }
      ]
     }
    }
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
    "pl": "Gọi điện tới Đài Nam",
    "lv": {
     "A2": {
      "l": [
       "不好意思，她今天沒有上班，明天早上十點會來。您是哪一位呢？",
       "Bù hǎo yì si, tā jīn tiān méi yǒu shàng bān, míng tiān zǎo shàng shí diǎn huì lái. Nín shì nǎ yí wèi ne?",
       "Xin lỗi, hôm nay chị ấy không đi làm, mười giờ sáng mai sẽ tới. Quý khách là ai ạ?"
      ],
      "o": [
       {
        "l": [
         "我叫明安，我在台北。請她打電話給我，好嗎？",
         "Wǒ jiào Míng Ān, wǒ zài Tái Běi. Qǐng tā dǎ diàn huà gěi wǒ, hǎo ma?",
         "Tôi tên Minh An, tôi ở Đài Bắc. Nhờ chị ấy gọi cho tôi được không?"
        ],
        "r": [
         "好的，請給我您的電話。",
         "Hǎo de, qǐng gěi wǒ nín de diàn huà.",
         "Vâng, cho tôi xin số điện thoại của quý khách."
        ]
       },
       {
        "l": [
         "我是一位。",
         "Wǒ shì yí wèi.",
         "Tôi là một vị."
        ],
        "r": [
         "呵呵，請問您叫什麼名字呢？",
         "Hē hē, qǐng wèn nín jiào shén me míng zì ne?",
         "Hì hì, xin hỏi quý khách tên gì ạ?"
        ],
        "why": "哪一位 là câu hỏi lịch sự \"ai đấy ạ\". Đáp bằng tên: 我叫明安."
       },
       {
        "l": [
         "她去哪裡玩？",
         "Tā qù nǎ lǐ wán?",
         "Chị ấy đi chơi ở đâu?"
        ],
        "r": [
         "不好意思，這個不能說喔。",
         "Bù hǎo yì si, zhè ge bù néng shuō o.",
         "Xin lỗi, cái này không nói được ạ."
        ],
        "why": "Hỏi chuyện riêng của người lạ là bất lịch sự. Hãy nói tên và nhờ gọi lại."
       }
      ]
     },
     "B2": {
      "l": [
       "真不巧，她今天休假，最快要明天早上十點才會進來。方便請教您哪裡找嗎？",
       "Zhēn bù qiǎo, tā jīn tiān xiū jià, zuì kuài yào míng tiān zǎo shàng shí diǎn cái huì jìn lái. Fāng biàn qǐng jiào nín nǎ lǐ zhǎo ma?",
       "Thật không may, hôm nay chị ấy nghỉ, sớm nhất mười giờ sáng mai mới tới. Tiện cho hỏi ai gọi đấy ạ?"
      ],
      "o": [
       {
        "l": [
         "我叫明安，從台北打來的，有一樣東西想親自交還給她。方便請她回電嗎？",
         "Wǒ jiào Míng Ān, cóng Tái Běi dǎ lái de, yǒu yí yàng dōng xi xiǎng qīn zì jiāo huán gěi tā. Fāng biàn qǐng tā huí diàn ma?",
         "Tôi tên Minh An, gọi từ Đài Bắc, có một món đồ muốn đích thân trả lại chị ấy. Có tiện nhờ chị ấy gọi lại không?"
        ],
        "r": [
         "好的，我先記下您的電話，一定幫您轉達。",
         "Hǎo de, wǒ xiān jì xià nín de diàn huà, yí dìng bāng nín zhuǎn dá.",
         "Vâng, tôi ghi số của quý khách trước, nhất định chuyển lời giúp."
        ]
       },
       {
        "l": [
         "哪裡都找過了，就是找不到她。",
         "Nǎ lǐ dōu zhǎo guò le, jiù shì zhǎo bú dào tā.",
         "Chỗ nào cũng tìm rồi, mà không thấy chị ấy."
        ],
        "r": [
         "呵呵，不好意思，我是想請問您的大名。",
         "Hē hē, bù hǎo yì si, wǒ shì xiǎng qǐng wèn nín de dà míng.",
         "Hì hì, xin lỗi, ý tôi là xin hỏi quý danh."
        ],
        "why": "Trên điện thoại, 您哪裡找 nghĩa là \"ai / nơi nào gọi đấy ạ\"."
       },
       {
        "l": [
         "那給我她的手機跟地址就好。",
         "Nà gěi wǒ tā de shǒu jī gēn dì zhǐ jiù hǎo.",
         "Vậy cho tôi số di động với địa chỉ của chị ấy là được."
        ],
        "r": [
         "非常抱歉，同事的個人資料，我們不能提供喔。",
         "Fēi cháng bào qiàn, tóng shì de ge rén zī liào, wǒ mén bù néng tí gōng o.",
         "Vô cùng xin lỗi, thông tin cá nhân của đồng nghiệp chúng tôi không cung cấp được ạ."
        ],
        "why": "Xin thông tin riêng của người khác là quá giới hạn. Nên để lại số của mình: 方便請她回電嗎？"
       }
      ]
     }
    }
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
    "pl": "Gọi điện tới Đài Nam",
    "lv": {
     "A2": {
      "l": [
       "好的。您要告訴她什麼嗎？",
       "Hǎo de. Nín yào gào sù tā shén me ma?",
       "Vâng. Quý khách có muốn nhắn gì cho chị ấy không?"
      ],
      "o": [
       {
        "l": [
         "請告訴她，她的筆記本在我這裡。",
         "Qǐng gào sù tā, tā de bǐ jì běn zài wǒ zhè lǐ.",
         "Nhờ chị báo chị ấy, cuốn sổ của chị ấy đang ở chỗ tôi."
        ],
        "r": [
         "筆記本，好的，我會告訴她。",
         "Bǐ jì běn, hǎo de, wǒ huì gào sù tā.",
         "Cuốn sổ, vâng, tôi sẽ báo chị ấy."
        ]
       },
       {
        "l": [
         "不用，謝謝。我明天再打。",
         "Bú yòng, xiè xie. Wǒ míng tiān zài dǎ.",
         "Không cần đâu, cảm ơn. Mai tôi gọi lại."
        ],
        "r": [
         "好的，謝謝您的電話。",
         "Hǎo de, xiè xie nín de diàn huà.",
         "Vâng, cảm ơn quý khách đã gọi."
        ]
       },
       {
        "l": [
         "我要告訴你，我很餓。",
         "Wǒ yào gào sù nǐ, wǒ hěn è.",
         "Tôi muốn nói với chị là tôi đói lắm."
        ],
        "r": [
         "呃……我是問，您要告訴何小姐什麼呢？",
         "È… wǒ shì wèn, nín yào gào sù hé xiǎo jiě shén me ne?",
         "Ờ… tôi hỏi là quý khách muốn nhắn gì cho chị Hà ạ?"
        ],
        "why": "Câu hỏi là nhắn gì cho 她 (chị ấy). Đáp 請告訴她……."
       }
      ]
     },
     "B2": {
      "l": [
       "沒問題，我都記下來了。除了回電以外，需要先幫您轉達什麼嗎？",
       "Méi wèn tí, wǒ dōu jì xià lái le. Chú le huí diàn yǐ wài, xū yào xiān bāng nín zhuǎn dá shén me ma?",
       "Không vấn đề, tôi ghi lại hết rồi. Ngoài việc gọi lại, có cần tôi chuyển lời gì trước không ạ?"
      ],
      "o": [
       {
        "l": [
         "麻煩跟她說，她當年留在月河街的筆記本，有人一直好好收著。",
         "Má fan gēn tā shuō, tā dāng nián liú zài Yuè Hé jiē de bǐ jì běn, yǒu rén yì zhí hǎo hǎo shōu zhe.",
         "Phiền chị nói với chị ấy, cuốn sổ ngày ấy chị ấy để lại ở phố Nguyệt Hà vẫn có người giữ gìn cẩn thận."
        ],
        "r": [
         "月河街的筆記本……好的，我一字不漏地幫您轉達。",
         "Yuè Hé jiē de bǐ jì běn… hǎo de, wǒ yí zì bú lòu de bāng nín zhuǎn dá.",
         "Cuốn sổ ở phố Nguyệt Hà… vâng, tôi sẽ chuyển lời không sót chữ nào."
        ]
       },
       {
        "l": [
         "先不用，有些話，我想還是當面跟她說比較好。",
         "Xiān bú yòng, yǒu xiē huà, wǒ xiǎng hái shì dāng miàn gēn tā shuō bǐ jiào hǎo.",
         "Tạm thời chưa cần, có những lời tôi nghĩ nói trực tiếp với chị ấy thì hơn."
        ],
        "r": [
         "我明白了，那我請她盡快與您聯絡。",
         "Wǒ míng bái le, nà wǒ qǐng tā jǐn kuài yǔ nín lián luò.",
         "Tôi hiểu rồi, vậy tôi nhờ chị ấy liên lạc sớm với quý khách."
        ]
       },
       {
        "l": [
         "好，請幫我轉達到台北車站。",
         "Hǎo, qǐng bāng wǒ zhuǎn dá dào Tái Běi chē zhàn.",
         "Vâng, nhờ chị \"chuyển tới\" ga Đài Bắc giúp tôi."
        ],
        "r": [
         "不好意思，「轉達」是幫您傳話，不是轉車喔。",
         "Bù hǎo yì si, “zhuǎn dá” shì bāng nín chuán huà, bú shì zhuǎn chē o.",
         "Xin lỗi, \"chuyển đạt\" là nhắn lời giúp, không phải chuyển tàu ạ."
        ],
        "why": "轉達 là chuyển lời. Chuyển tàu xe là 轉車, 轉乘."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "明安，七點二十五分了！垃圾車要來了！你的垃圾呢？",
       "Míng Ān, qī diǎn èr shí wǔ fēn le! Lè sè chē yào lái le! Nǐ de lè sè ne?",
       "Minh An, bảy giờ hai mươi lăm rồi! Xe rác sắp tới! Rác của cháu đâu?"
      ],
      "o": [
       {
        "l": [
         "我忘了！車子幾點來？",
         "Wǒ wàng le! Chē zi jǐ diǎn lái?",
         "Cháu quên mất! Xe mấy giờ tới ạ?"
        ],
        "r": [
         "七點半！快一點！",
         "Qī diǎn bàn! Kuài yì diǎn!",
         "Bảy rưỡi! Nhanh lên!"
        ]
       },
       {
        "l": [
         "明天再丟，可以嗎？",
         "Míng tiān zài diū, kě yǐ ma?",
         "Mai vứt được không ạ?"
        ],
        "r": [
         "哎唷，明天星期三，沒有垃圾車！",
         "Āi yō, míng tiān xīng qí sān, méi yǒu lè sè chē!",
         "Ối dào, mai thứ Tư, không có xe rác!"
        ],
        "why": "Câu đúng, nhưng ở Đài Bắc thứ Tư và Chủ nhật không thu rác."
       },
       {
        "l": [
         "我不坐車，謝謝。",
         "Wǒ bú zuò chē, xiè xie.",
         "Cháu không đi xe, cảm ơn cô."
        ],
        "r": [
         "哎唷，是垃圾車，不是公車啦！",
         "Āi yō, shì lè sè chē, bú shì gōng chē la!",
         "Ối dào, xe rác chứ có phải xe buýt đâu!"
        ],
        "why": "垃圾車 là xe thu rác. Cô hỏi rác của bạn đâu."
       }
      ]
     },
     "B2": {
      "l": [
       "明安啊，你有沒有聽到音樂？再五分鐘垃圾車就到巷口了，錯過今天，你就得跟垃圾一起過夜囉！",
       "Míng Ān a, nǐ yǒu méi yǒu tīng dào yīn lè? Zài wǔ fēn zhōng lè sè chē jiù dào xiàng kǒu le, cuò guò jīn tiān, nǐ jiù děi gēn lè sè yì qǐ guò yè luo!",
       "Minh An à, cháu có nghe tiếng nhạc không? Năm phút nữa xe rác tới đầu hẻm, lỡ hôm nay là cháu phải ngủ chung với rác đấy!"
      ],
      "o": [
       {
        "l": [
         "糟了，我還沒分類！來得及嗎？",
         "Zāo le, wǒ hái méi fēn lèi! Lái de jí ma?",
         "Chết rồi, cháu chưa phân loại! Có kịp không ạ?"
        ],
        "r": [
         "來得及來得及，阿姨幫你一起弄，快！",
         "Lái de jí lái de jí, ā yí bāng nǐ yì qǐ nòng, kuài!",
         "Kịp kịp, cô làm giúp, nhanh!"
        ]
       },
       {
        "l": [
         "沒關係，我的房間很大，放得下。",
         "Méi guān xi, wǒ de fáng jiān hěn dà, fàng de xià.",
         "Không sao, phòng cháu rộng, để vừa."
        ],
        "r": [
         "哎唷，不是放不放得下，明天會臭的啦！",
         "Āi yō, bú shì fàng bú fàng de xià, míng tiān huì chòu de la!",
         "Ối dào, không phải chuyện để vừa hay không, mai nó hôi đấy!"
        ],
        "why": "Cô dọa đùa để giục bạn. Ở Đài Bắc thứ Tư không thu rác, để lại sẽ hôi."
       },
       {
        "l": [
         "音樂很好聽，請問是誰唱的？",
         "Yīn lè hěn hǎo tīng, qǐng wèn shì shuí chàng de?",
         "Nhạc hay quá, ai hát thế ạ?"
        ],
        "r": [
         "哎唷，那是垃圾車的音樂，再聽下去車就走了啦！",
         "Āi yō, nà shì lè sè chē de yīn lè, zài tīng xià qù chē jiù zǒu le la!",
         "Ối dào, nhạc của xe rác đấy, nghe nữa là xe đi mất!"
        ],
        "why": "Xe rác Đài Loan mở nhạc để báo người dân mang rác xuống. Nghe nhạc là phải chạy."
       }
      ]
     }
    }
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
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "在台北，要買垃圾袋。瓶子和紙要分開，知道嗎？",
       "Zài Tái Běi, yào mǎi lè sè dài. Píng zi hé zhǐ yào fēn kāi, zhī dào ma?",
       "Ở Đài Bắc phải mua túi rác. Chai lọ và giấy phải để riêng, biết chưa?"
      ],
      "o": [
       {
        "l": [
         "垃圾袋在哪裡買？",
         "Lè sè dài zài nǎ lǐ mǎi?",
         "Túi rác mua ở đâu ạ?"
        ],
        "r": [
         "便利商店就有！今天阿姨給你一個。",
         "Biàn lì shāng diàn jiù yǒu! Jīn tiān ā yí gěi nǐ yí ge.",
         "Cửa hàng tiện lợi là có! Hôm nay cô cho cháu một cái."
        ]
       },
       {
        "l": [
         "好，瓶子和紙，我會分開。",
         "Hǎo, píng zi hé zhǐ, wǒ huì fēn kāi.",
         "Vâng, chai lọ và giấy cháu sẽ để riêng."
        ],
        "r": [
         "很好很好！你很認真！",
         "Hěn hǎo hěn hǎo! Nǐ hěn rèn zhēn!",
         "Tốt lắm tốt lắm! Cháu chăm chỉ thật!"
        ]
       },
       {
        "l": [
         "都放在一起，可以嗎？",
         "Dōu fàng zài yì qǐ, kě yǐ ma?",
         "Để chung hết được không ạ?"
        ],
        "r": [
         "不可以！會被罰錢！",
         "Bù kě yǐ! Huì bèi fá qián!",
         "Không được! Sẽ bị phạt tiền!"
        ],
        "why": "要分開 là phải để riêng, không để chung."
       }
      ]
     },
     "B2": {
      "l": [
       "台北是垃圾費隨袋徵收，一定要用專用垃圾袋；回收和廚餘另外倒，分錯了可是會被清潔隊退回來的喔。",
       "Tái Běi shì lè sè fèi suí dài zhēng shōu, yí dìng yào yòng zhuān yòng lè sè dài; huí shōu hé chú yú lìng wài dào, fēn cuò le kě shì huì bèi qīng jié duì tuì huí lái de o.",
       "Đài Bắc thu phí rác theo túi, nhất định phải dùng túi chuyên dụng; đồ tái chế và rác bếp đổ riêng, phân sai là đội vệ sinh trả lại đấy."
      ],
      "o": [
       {
        "l": [
         "那油膩的便當盒要算回收，還是算一般垃圾？",
         "Nà yóu nì de biàn dāng hé yào suàn huí shōu, hái shì suàn yì bān lè sè?",
         "Vậy hộp cơm dính mỡ tính là đồ tái chế hay rác thường ạ?"
        ],
        "r": [
         "問得好！洗乾淨就能回收，懶得洗才算一般垃圾。",
         "Wèn de hǎo! Xǐ gān jìng jiù néng huí shōu, lǎn de xǐ cái suàn yì bān lè sè.",
         "Hỏi hay lắm! Rửa sạch thì tái chế được, lười rửa mới tính là rác thường."
        ]
       },
       {
        "l": [
         "了解，用多少袋就付多少錢，這個制度滿公平的。",
         "Liǎo jiě, yòng duō shǎo dài jiù fù duō shǎo qián, zhè ge zhì dù mǎn gōng píng de.",
         "Cháu hiểu rồi, dùng bao nhiêu túi trả bấy nhiêu tiền, chế độ này khá công bằng."
        ],
        "r": [
         "對嘛！你比以前的房客還有概念！",
         "Duì ma! Nǐ bǐ yǐ qián de fáng kè hái yǒu gài niàn!",
         "Đúng thế! Cháu còn hiểu chuyện hơn mấy khách trọ trước!"
        ]
       },
       {
        "l": [
         "廚餘就是廚房裡多餘的人嗎？",
         "Chú yú jiù shì chú fáng lǐ duō yú de rén ma?",
         "Rác bếp là người thừa trong bếp ạ?"
        ],
        "r": [
         "哎唷，是吃剩的東西啦！",
         "Āi yō, shì chī shèng de dōng xi la!",
         "Ối dào, là đồ ăn thừa ấy!"
        ],
        "why": "廚餘 là thức ăn thừa, rác bếp."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "喂？對不起，這麼晚打電話。我是何小蓮。你找我嗎？",
       "Wéi? Duì bù qǐ, zhè me wǎn dǎ diàn huà. Wǒ shì Hé Xiǎo Lián. Nǐ zhǎo wǒ ma?",
       "A lô? Xin lỗi, gọi muộn thế này. Chị là Hà Tiểu Liên. Em tìm chị à?"
      ],
      "alt": [
       "喂？對不起，這麼晚打電話。你找到我的筆記本了嗎？",
       "Wéi? Duì bù qǐ, zhè me wǎn dǎ diàn huà. Nǐ zhǎo dào wǒ de bǐ jì běn le ma?",
       "A lô? Xin lỗi, gọi muộn thế này. Em tìm thấy cuốn sổ của chị à?"
      ],
      "o": [
       {
        "l": [
         "您好！有一位老先生，每個星期五都在等您。",
         "Nín hǎo! Yǒu yí wèi lǎo xiān shēng, měi ge xīng qí wǔ dōu zài děng nín.",
         "Chào chị! Có một ông cụ, thứ Sáu nào cũng chờ chị."
        ],
        "r": [
         "……每個星期五？",
         "… měi ge xīng qí wǔ?",
         "…Thứ Sáu nào cũng vậy?"
        ]
       },
       {
        "l": [
         "您好！我可以去台南找您嗎？",
         "Nín hǎo! Wǒ kě yǐ qù Tái Nán zhǎo nín ma?",
         "Chào chị! Em tới Đài Nam gặp chị được không?"
        ],
        "r": [
         "來台南？……好。",
         "Lái Tái Nán?… hǎo.",
         "Tới Đài Nam? …Được."
        ]
       },
       {
        "l": [
         "您為什麼不回家？",
         "Nín wèi shén me bù huí jiā?",
         "Sao chị không về nhà?"
        ],
        "r": [
         "……對不起。我現在不想說。",
         "… duì bù qǐ. Wǒ xiàn zài bù xiǎng shuō.",
         "…Xin lỗi. Giờ chị không muốn nói."
        ],
        "why": "Hỏi thẳng như vậy nghe giống trách móc. Hãy kể điều bạn biết trước."
       }
      ]
     },
     "B2": {
      "l": [
       "喂？……抱歉，這個時間打擾你。我是何小蓮。同事說，你打過電話來……我猶豫了很久，才敢撥這個號碼。",
       "Wéi?… bào qiàn, zhè ge shí jiān dǎ rǎo nǐ. Wǒ shì Hé Xiǎo Lián. Tóng shì shuō, nǐ dǎ guò diàn huà lái… wǒ yóu yù le hěn jiǔ, cái gǎn bō zhè ge hào mǎ.",
       "A lô? …Xin lỗi vì làm phiền giờ này. Chị là Hà Tiểu Liên. Đồng nghiệp nói em đã gọi tới… chị do dự rất lâu mới dám bấm số này."
      ],
      "alt": [
       "喂？……抱歉，這個時間打擾你。同事一字不漏地告訴我了……我的筆記本，真的還在嗎？",
       "Wéi?… bào qiàn, zhè ge shí jiān dǎ rǎo nǐ. Tóng shì yí zì bú lòu de gào sù wǒ le… wǒ de bǐ jì běn, zhēn de hái zài ma?",
       "A lô? …Xin lỗi vì làm phiền giờ này. Đồng nghiệp đã nhắn lại không sót chữ nào… cuốn sổ của chị, thật sự vẫn còn sao?"
      ],
      "o": [
       {
        "l": [
         "謝謝您願意打來。這五年，有位老先生每個星期五都替您留著一個空杯子。",
         "Xiè xie nín yuàn yì dǎ lái. Zhè wǔ nián, yǒu wèi lǎo xiān shēng měi ge xīng qí wǔ dōu tì nín liú zhe yí ge kōng bēi zi.",
         "Cảm ơn chị đã chịu gọi. Năm năm nay, thứ Sáu nào cũng có một ông cụ để dành cho chị một chiếc tách trống."
        ],
        "r": [
         "……空杯子。他還記得……",
         "… kōng bēi zi. Tā hái jì de…",
         "…Chiếc tách trống. Ông ấy vẫn nhớ…"
        ]
       },
       {
        "l": [
         "有些話在電話裡說不清楚，如果您不介意，我想到台南當面交給您。",
         "Yǒu xiē huà zài diàn huà lǐ shuō bù qīng chu, rú guǒ nín bú jiè yì, wǒ xiǎng dào Tái Nán dāng miàn jiāo gěi nín.",
         "Có những lời nói qua điện thoại không rõ được, nếu chị không ngại, em muốn tới Đài Nam trao tận tay chị."
        ],
        "r": [
         "……你願意，為了一本筆記本，跑這麼遠？",
         "… nǐ yuàn yì, wèi le yì běn bǐ jì běn, pǎo zhè me yuǎn?",
         "…Em chịu đi xa thế, chỉ vì một cuốn sổ sao?"
        ]
       },
       {
        "l": [
         "您知不知道，您這樣做有多不孝？",
         "Nín zhī bù zhī dào, nín zhè yàng zuò yǒu duō bú xiào?",
         "Chị có biết chị làm vậy bất hiếu thế nào không?"
        ],
        "r": [
         "……我知道。這句話，我對自己說過很多次。",
         "… wǒ zhī dào. Zhè jù huà, wǒ duì zì jǐ shuō guò hěn duō cì.",
         "…Chị biết. Câu đó chị đã tự nói với mình nhiều lần."
        ],
        "why": "不孝 (bất hiếu) là lời rất nặng. Bạn chưa biết hết chuyện, hãy kể điều mình thấy và để chị ấy quyết định."
       }
      ]
     }
    }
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
    "pl": "Điện thoại",
    "lv": {
     "A2": {
      "l": [
       "他還在等？……我以為，爸爸不想見我了。",
       "Tā hái zài děng?… wǒ yǐ wéi, bà ba bù xiǎng jiàn wǒ le.",
       "Ông ấy vẫn chờ? …Chị cứ tưởng bố không muốn gặp chị nữa."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "……他還在等？這五年，我連經過台北都不敢下車。我以為……爸爸早就當作沒有我這個女兒了。",
       "… tā hái zài děng? Zhè wǔ nián, wǒ lián jīng guò Tái Běi dōu bù gǎn xià chē. Wǒ yǐ wéi… bà ba zǎo jiù dāng zuò méi yǒu wǒ zhè ge nǚ ér le.",
       "…Ông ấy vẫn chờ? Năm năm nay, đi ngang Đài Bắc chị còn không dám xuống tàu. Chị cứ tưởng… bố đã coi như không có đứa con gái này từ lâu."
      ],
      "o": []
     }
    }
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
    "pl": "Điện thoại",
    "lv": {
     "A2": {
      "l": [
       "好。星期六下午三點，我在書店等你。",
       "Hǎo. Xīng qí liù xià wǔ sān diǎn, wǒ zài shū diàn děng nǐ.",
       "Được. Ba giờ chiều thứ Bảy, chị đợi em ở hiệu sách."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "……好。星期六下午三點，我在書店等你。這一次……我不會再逃走了。",
       "… hǎo. Xīng qí liù xià wǔ sān diǎn, wǒ zài shū diàn děng nǐ. Zhè yí cì… wǒ bú huì zài táo zǒu le.",
       "…Được. Ba giờ chiều thứ Bảy, chị đợi em ở hiệu sách. Lần này… chị sẽ không trốn đi nữa."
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
     "Jiǔ diǎn bàn. Shí diǎn kāi mén. Xiǎo Qíng qǐng jià, nǐ yí ge rén, kě yǐ ma?",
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
       "Bù kě yǐ, wǒ yě yào qǐng jià.",
       "Không được, cháu cũng xin nghỉ."
      ],
      "rel": -1,
      "r": [
       "來一個星期就要請假？",
       "Lái yí ge xīng qí jiù yào qǐng jià?",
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
    ],
    "lv": {
     "A2": {
      "l": [
       "九點半了。十點開門。小晴今天不來，你一個人，可以嗎？",
       "Jiǔ diǎn bàn le. Shí diǎn kāi mén. Xiǎo Qíng jīn tiān bù lái, nǐ yí ge rén, kě yǐ ma?",
       "Chín rưỡi rồi. Mười giờ mở cửa. Tiểu Tình hôm nay không tới, một mình cậu, được không?"
      ],
      "o": [
       {
        "l": [
         "可以，很忙的時候我再叫您。",
         "Kě yǐ, hěn máng de shí hòu wǒ zài jiào nín.",
         "Được ạ, lúc nào bận quá cháu gọi chú."
        ],
        "r": [
         "好。有問題就說。",
         "Hǎo. Yǒu wèn tí jiù shuō.",
         "Được. Có vấn đề thì nói."
        ]
       },
       {
        "l": [
         "我有一點緊張。",
         "Wǒ yǒu yì diǎn jǐn zhāng.",
         "Cháu hơi hồi hộp."
        ],
        "r": [
         "沒關係。我在後面。",
         "Méi guān xi. Wǒ zài hòu miàn.",
         "Không sao. Tôi ở phía sau."
        ]
       },
       {
        "l": [
         "不可以，我今天也不來。",
         "Bù kě yǐ, wǒ jīn tiān yě bù lái.",
         "Không được, hôm nay cháu cũng không tới."
        ],
        "r": [
         "……你已經來了。",
         "… nǐ yǐ jīng lái le.",
         "…Cậu tới rồi còn gì."
        ],
        "why": "不來 là không tới. Bạn đang đứng ở quán rồi."
       }
      ]
     },
     "B2": {
      "l": [
       "九點半了，再半個小時就開門。小晴臨時請假，前面只剩你一個人，撐得住嗎？",
       "Jiǔ diǎn bàn le, zài bàn ge xiǎo shí jiù kāi mén. Xiǎo Qíng lín shí qǐng jià, qián miàn zhǐ shèng nǐ yí ge rén, chēng de zhù ma?",
       "Chín rưỡi rồi, nửa tiếng nữa mở cửa. Tiểu Tình xin nghỉ đột xuất, phía trước chỉ còn mình cậu, trụ nổi không?"
      ],
      "o": [
       {
        "l": [
         "應該沒問題，真的應付不來，我會馬上跟您說。",
         "Yīng gāi méi wèn tí, zhēn de yìng fù bù lái, wǒ huì mǎ shàng gēn nín shuō.",
         "Chắc không sao ạ, nếu thật sự lo không xuể cháu sẽ báo chú ngay."
        ],
        "r": [
         "嗯。別硬撐。",
         "Ēn. Bié yìng chēng.",
         "Ừ. Đừng cố quá."
        ]
       },
       {
        "l": [
         "說不緊張是騙人的，但我想試試看。",
         "Shuō bù jǐn zhāng shì piàn rén de, dàn wǒ xiǎng shì shì kàn.",
         "Nói không hồi hộp là nói dối, nhưng cháu muốn thử."
        ],
        "r": [
         "有這句話，就夠了。",
         "Yǒu zhè jù huà, jiù gòu le.",
         "Có câu này là đủ rồi."
        ]
       },
       {
        "l": [
         "撐不住的話，我可以臨時請假嗎？",
         "Chēng bú zhù de huà, wǒ kě yǐ lín shí qǐng jià ma?",
         "Trụ không nổi thì cháu xin nghỉ đột xuất được không ạ?"
        ],
        "r": [
         "……你也請假，誰來開門？",
         "… nǐ yě qǐng jià, shuí lái kāi mén?",
         "…Cậu cũng nghỉ thì ai mở cửa?"
        ],
        "why": "臨時請假 là xin nghỉ đột xuất. Ông chủ đang thiếu người mà hỏi vậy sẽ mất lòng tin."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "我要一杯冰拿鐵，糖少一點，帶走。快一點，我十二點要開會！",
       "Wǒ yào yì bēi bīng ná tiě, táng shǎo yì diǎn, dài zǒu. Kuài yì diǎn, wǒ shí èr diǎn yào kāi huì!",
       "Cho một latte đá, ít đường, mang đi. Nhanh lên, mười hai giờ tôi họp!"
      ],
      "o": [
       {
        "l": [
         "一杯冰拿鐵，糖少一點，帶走，對嗎？",
         "Yì bēi bīng ná tiě, táng shǎo yì diǎn, dài zǒu, duì ma?",
         "Một latte đá, ít đường, mang đi, đúng không ạ?"
        ],
        "r": [
         "對對對，快一點。",
         "Duì duì duì, kuài yì diǎn.",
         "Đúng đúng đúng, nhanh lên."
        ]
       },
       {
        "l": [
         "好，一杯熱拿鐵，在這裡喝。",
         "Hǎo, yì bēi rè ná tiě, zài zhè lǐ hē.",
         "Vâng, một latte nóng, uống tại đây."
        ],
        "r": [
         "不是！冰的！帶走！",
         "Bú shì! Bīng de! Dài zǒu!",
         "Không! Đá! Mang đi!"
        ],
        "why": "冰 là lạnh, 帶走 là mang đi. Nhắc lại từng ý để khỏi nhầm."
       },
       {
        "l": [
         "您十二點要喝嗎？",
         "Nín shí èr diǎn yào hē ma?",
         "Mười hai giờ quý khách uống ạ?"
        ],
        "r": [
         "我現在就要！十二點我要開會！",
         "Wǒ xiàn zài jiù yào! Shí èr diǎn wǒ yào kāi huì!",
         "Tôi cần ngay bây giờ! Mười hai giờ tôi họp!"
        ],
        "why": "十二點 là giờ họp. Món thì cần ngay bây giờ: 快一點."
       }
      ]
     },
     "B2": {
      "l": [
       "一杯冰拿鐵，微糖去冰，換燕麥奶，外帶。麻煩快一點，我十二點要跟客戶開會！",
       "Yì bēi bīng ná tiě, wēi táng qù bīng, huàn yàn mài nǎi, wài dài. Má fan kuài yì diǎn, wǒ shí èr diǎn yào gēn kè hù kāi huì!",
       "Một latte lạnh, ít ngọt không đá, đổi sữa yến mạch, mang đi. Phiền nhanh lên, mười hai giờ tôi họp với khách hàng!"
      ],
      "o": [
       {
        "l": [
         "跟您確認一下：冰拿鐵、微糖去冰、換燕麥奶，外帶一杯。",
         "Gēn nín què rèn yí xià: bīng ná tiě, wēi táng qù bīng, huàn yàn mài nǎi, wài dài yì bēi.",
         "Cho cháu xác nhận: latte lạnh, ít ngọt không đá, đổi sữa yến mạch, một ly mang đi."
        ],
        "r": [
         "沒錯，就是這樣，快！",
         "Méi cuò, jiù shì zhè yàng, kuài!",
         "Đúng, vậy đó, nhanh!"
        ]
       },
       {
        "l": [
         "燕麥奶賣完了，我直接幫您換成牛奶喔。",
         "Yàn mài nǎi mài wán le, wǒ zhí jiē bāng nín huàn chéng niú nǎi o.",
         "Sữa yến mạch hết rồi, cháu đổi luôn thành sữa bò cho quý khách nhé."
        ],
        "r": [
         "等等，我喝牛奶會肚子痛！先問我啊！",
         "Děng děng, wǒ hē niú nǎi huì dù zi tòng! Xiān wèn wǒ a!",
         "Khoan, tôi uống sữa bò là đau bụng! Phải hỏi tôi trước chứ!"
        ],
        "why": "Đổi nguyên liệu phải hỏi khách trước (có người dị ứng): 可以換成……嗎？"
       },
       {
        "l": [
         "去冰？您要去哪裡拿冰？",
         "Qù bīng? Nín yào qù nǎ lǐ ná bīng?",
         "\"Đi đá\"? Quý khách đi đâu lấy đá ạ?"
        ],
        "r": [
         "去冰就是不要冰塊！你是新來的吧？",
         "Qù bīng jiù shì bú yào bīng kuài! Nǐ shì xīn lái de ba?",
         "\"去冰\" là không lấy đá viên! Cậu mới tới à?"
        ],
        "why": "去冰 = bỏ đá. 去 ở đây là \"loại bỏ\", không phải \"đi\"."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "多少錢？我沒有帶錢，可以用卡嗎？",
       "Duō shǎo qián? Wǒ méi yǒu dài qián, kě yǐ yòng kǎ ma?",
       "Bao nhiêu tiền? Tôi không mang tiền mặt, dùng thẻ được không?"
      ],
      "o": [
       {
        "l": [
         "不好意思，不能用卡，可以用手機嗎？",
         "Bù hǎo yì si, bù néng yòng kǎ, kě yǐ yòng shǒu jī ma?",
         "Xin lỗi quý khách, không dùng thẻ được, dùng điện thoại được không ạ?"
        ],
        "r": [
         "好，用手機。快。",
         "Hǎo, yòng shǒu jī. Kuài.",
         "Được, dùng điện thoại. Nhanh."
        ]
       },
       {
        "l": [
         "不可以。",
         "Bù kě yǐ.",
         "Không được."
        ],
        "r": [
         "那要怎麼辦？快說啊。",
         "Nà yào zěn me bàn? Kuài shuō a.",
         "Vậy làm sao? Nói nhanh đi."
        ],
        "why": "Từ chối cụt lủn làm khách khó xử. Nói 不好意思 rồi đưa ra cách khác."
       },
       {
        "l": [
         "您的卡很漂亮。",
         "Nín de kǎ hěn piào liàng.",
         "Thẻ của quý khách đẹp quá."
        ],
        "r": [
         "謝謝，可是，可以用嗎？",
         "Xiè xie, kě shì, kě yǐ yòng ma?",
         "Cảm ơn, nhưng dùng được không?"
        ],
        "why": "Khách hỏi 可以用卡嗎 (trả bằng thẻ được không), không hỏi thẻ đẹp hay không."
       }
      ]
     },
     "B2": {
      "l": [
       "一共多少？我只帶了信用卡，順便開統編，公司要報帳。",
       "Yí gòng duō shǎo? Wǒ zhǐ dài le xìn yòng kǎ, shùn biàn kāi tǒng biān, gōng sī yào bào zhàng.",
       "Tổng cộng bao nhiêu? Tôi chỉ mang thẻ tín dụng, tiện ghi mã số thuế giúp, để công ty thanh toán."
      ],
      "o": [
       {
        "l": [
         "不好意思，本店不收信用卡，不過可以用手機支付。請問統編幾號？",
         "Bù hǎo yì si, běn diàn bù shōu xìn yòng kǎ, bú guò kě yǐ yòng shǒu jī zhī fù. Qǐng wèn tǒng biān jǐ hào?",
         "Xin lỗi, quán không nhận thẻ tín dụng, nhưng trả bằng điện thoại được ạ. Xin hỏi mã số thuế số mấy?"
        ],
        "r": [
         "好，手機付。統編我唸給你聽。",
         "Hǎo, shǒu jī fù. Tǒng biān wǒ niàn gěi nǐ tīng.",
         "Được, trả bằng điện thoại. Mã số để tôi đọc cho."
        ]
       },
       {
        "l": [
         "我們規定不能刷卡，您去別的地方領錢吧。",
         "Wǒ mén guī dìng bù néng shuā kǎ, nín qù bié de dì fāng lǐng qián ba.",
         "Quy định quán không quẹt thẻ, quý khách đi chỗ khác rút tiền đi."
        ],
        "r": [
         "我都快遲到了，你還叫我去領錢？",
         "Wǒ dōu kuài chí dào le, nǐ hái jiào wǒ qù lǐng qián?",
         "Tôi sắp trễ rồi mà cậu còn bảo đi rút tiền?"
        ],
        "why": "Câu này đúng quy định nhưng đẩy việc cho khách. Nên đưa ra cách tiện hơn: 可以用手機支付."
       },
       {
        "l": [
         "報帳？您要報警嗎？",
         "Bào zhàng? Nín yào bào jǐng ma?",
         "\"Báo sổ\"? Quý khách muốn báo cảnh sát ạ?"
        ],
        "r": [
         "報帳！公司還我錢的那種！",
         "Bào zhàng! Gōng sī hái wǒ qián de nà zhǒng!",
         "Là thanh toán! Kiểu công ty trả lại tiền cho tôi!"
        ],
        "why": "報帳 là nộp hóa đơn để công ty hoàn tiền. 報警 là báo cảnh sát. 統編 là mã số thuế công ty."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "十二點多了！我等了二十分鐘！我的拿鐵呢？",
       "Shí èr diǎn duō le! Wǒ děng le èr shí fēn zhōng! Wǒ de ná tiě ne?",
       "Hơn mười hai giờ rồi! Tôi đợi hai mươi phút! Latte của tôi đâu?"
      ],
      "o": [
       {
        "l": [
         "對不起，讓您等很久，我現在就做。",
         "Duì bù qǐ, ràng nín děng hěn jiǔ, wǒ xiàn zài jiù zuò.",
         "Cháu xin lỗi để quý khách đợi lâu, cháu làm ngay đây."
        ],
        "r": [
         "快一點！",
         "Kuài yì diǎn!",
         "Nhanh lên!"
        ]
       },
       {
        "l": [
         "今天人很多。",
         "Jīn tiān rén hěn duō.",
         "Hôm nay đông người."
        ],
        "r": [
         "人很多，我就要一直等嗎？",
         "Rén hěn duō, wǒ jiù yào yì zhí děng ma?",
         "Đông thì tôi cứ phải đợi mãi à?"
        ],
        "why": "Chỉ nói lý do nghe như đổ lỗi. Xin lỗi trước, rồi nói bạn sẽ làm gì."
       },
       {
        "l": [
         "沒關係，您慢慢等。",
         "Méi guān xi, nín màn màn děng.",
         "Không sao, quý khách cứ từ từ đợi."
        ],
        "r": [
         "慢慢等？！",
         "Màn màn děng?!",
         "Từ từ đợi?!"
        ],
        "why": "沒關係 là lời của người bị phiền. 慢慢等 với người đang vội thì như trêu tức."
       }
      ]
     },
     "B2": {
      "l": [
       "搞什麼啊，都十二點多了！我足足等了二十分鐘，後面的人都拿到了，我的拿鐵到底做了沒？",
       "Gǎo shén me a, dōu shí èr diǎn duō le! Wǒ zú zú děng le èr shí fēn zhōng, hòu miàn de rén dōu ná dào le, wǒ de ná tiě dào dǐ zuò le méi?",
       "Làm cái gì vậy, hơn mười hai giờ rồi! Tôi đợi đúng hai mươi phút, người phía sau còn lấy được rồi, latte của tôi rốt cuộc làm chưa?"
      ],
      "o": [
       {
        "l": [
         "非常抱歉，是我漏了您的單，我現在第一個幫您做。",
         "Fēi cháng bào qiàn, shì wǒ lòu le nín de dān, wǒ xiàn zài dì yī ge bāng nín zuò.",
         "Cháu thành thật xin lỗi, là cháu sót đơn của quý khách, cháu làm cho quý khách đầu tiên ngay đây."
        ],
        "r": [
         "……快點，我真的來不及了。",
         "… kuài diǎn, wǒ zhēn de lái bù jí le.",
         "…Nhanh lên, tôi trễ thật rồi."
        ]
       },
       {
        "l": [
         "今天只有我一個人，您也體諒一下嘛。",
         "Jīn tiān zhǐ yǒu wǒ yí ge rén, nín yě tǐ liàng yí xià ma.",
         "Hôm nay có mình cháu thôi, quý khách cũng thông cảm chút chứ."
        ],
        "r": [
         "你們人手不夠，關我什麼事？",
         "Nǐ mén rén shǒu bú gòu, guān wǒ shén me shì?",
         "Các cậu thiếu người thì liên quan gì tới tôi?"
        ],
        "why": "體諒 là điều để khách tự nói. Đang có lỗi mà đòi khách thông cảm thì càng làm họ giận."
       },
       {
        "l": [
         "您足足等了二十分鐘，腳會痠嗎？",
         "Nín zú zú děng le èr shí fēn zhōng, jiǎo huì suān ma?",
         "Quý khách đợi \"đủ chân\" hai mươi phút, chân có mỏi không ạ?"
        ],
        "r": [
         "我的腳不重要！我的拿鐵呢？！",
         "Wǒ de jiǎo bú zhòng yào! Wǒ de ná tiě ne?!",
         "Chân tôi không quan trọng! Latte của tôi đâu?!"
        ],
        "why": "足足 = tròn, đủ (nhấn mạnh lâu, nhiều), không liên quan tới chân."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "不要了！我開會已經晚了！可以把錢還我嗎？",
       "Bú yào le! Wǒ kāi huì yǐ jīng wǎn le! Kě yǐ bǎ qián hái wǒ ma?",
       "Thôi khỏi! Tôi họp trễ rồi! Trả lại tiền cho tôi được không?"
      ],
      "o": [
       {
        "l": [
         "可以，錢還您。咖啡也好了，請您喝。",
         "Kě yǐ, qián hái nín. Kā fēi yě hǎo le, qǐng nín hē.",
         "Được ạ, cháu trả lại tiền. Cà phê cũng xong rồi, mời quý khách uống."
        ],
        "r": [
         "……好啦，謝謝。我下次再來。",
         "… hǎo la, xiè xie. Wǒ xià cì zài lái.",
         "…Thôi được, cảm ơn. Lần sau tôi lại tới."
        ]
       },
       {
        "l": [
         "可以，請等一下，我拿錢給您。",
         "Kě yǐ, qǐng děng yí xià, wǒ ná qián gěi nín.",
         "Được ạ, chờ cháu một chút, cháu lấy tiền cho quý khách."
        ],
        "r": [
         "好，謝了。",
         "Hǎo, xiè le.",
         "Được, cảm ơn."
        ]
       },
       {
        "l": [
         "不行，錢是我的了。",
         "Bù xíng, qián shì wǒ de le.",
         "Không được, tiền là của cháu rồi."
        ],
        "r": [
         "什麼？叫你們老闆來！",
         "Shén me? Jiào nǐ mén lǎo bǎn lái!",
         "Cái gì? Gọi ông chủ các cậu ra đây!"
        ],
        "why": "Lỗi do quán làm chậm mà từ chối thẳng thì khách càng giận."
       }
      ]
     },
     "B2": {
      "l": [
       "算了算了，會都開始了，我現在喝也沒意義！直接退錢，我不要了！",
       "Suàn le suàn le, huì dōu kāi shǐ le, wǒ xiàn zài hē yě méi yì yì! Zhí jiē tuì qián, wǒ bú yào le!",
       "Thôi thôi, cuộc họp bắt đầu rồi, giờ uống cũng chẳng để làm gì! Trả tiền luôn đi, tôi không lấy nữa!"
      ],
      "o": [
       {
        "l": [
         "全額退給您，另外這杯剛做好，就當作我們的一點心意。",
         "Quán é tuì gěi nín, lìng wài zhè bēi gāng zuò hǎo, jiù dāng zuò wǒ mén de yì diǎn xīn yì.",
         "Cháu hoàn lại toàn bộ, còn ly này vừa làm xong, xem như chút lòng thành của quán."
        ],
        "r": [
         "……算你會做人。下次別再漏單了。",
         "… suàn nǐ huì zuò rén. Xià cì bié zài lòu dān le.",
         "…Coi như cậu biết cư xử. Lần sau đừng sót đơn nữa."
        ]
       },
       {
        "l": [
         "好的，馬上幫您退。耽誤您的時間，真的很抱歉。",
         "Hǎo de, mǎ shàng bāng nín tuì. Dān wù nín de shí jiān, zhēn de hěn bào qiàn.",
         "Vâng, cháu hoàn tiền ngay. Làm mất thời gian của quý khách, cháu rất xin lỗi."
        ],
        "r": [
         "好，我也趕時間，就這樣吧。",
         "Hǎo, wǒ yě gǎn shí jiān, jiù zhè yàng ba.",
         "Được, tôi cũng đang vội, vậy đi."
        ]
       },
       {
        "l": [
         "飲料已經做好了，照規定不能退。",
         "Yǐn liào yǐ jīng zuò hǎo le, zhào guī dìng bù néng tuì.",
         "Đồ uống làm xong rồi, theo quy định không hoàn được."
        ],
        "r": [
         "照規定？那照規定要等二十分鐘嗎？叫你們老闆出來！",
         "Zhào guī dìng? Nà zhào guī dìng yào děng èr shí fēn zhōng ma? Jiào nǐ mén lǎo bǎn chū lái!",
         "Theo quy định? Thế quy định phải đợi hai mươi phút à? Gọi ông chủ ra đây!"
        ],
        "why": "照規定 nghe rất cứng khi lỗi thuộc về quán. Giữ khách quan trọng hơn giữ tiền một ly."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，我姓陳。請問老闆在嗎？",
       "Nín hǎo, wǒ xìng Chén. Qǐng wèn lǎo bǎn zài ma?",
       "Xin chào, tôi họ Trần. Xin hỏi ông chủ có đây không?"
      ],
      "o": [
       {
        "l": [
         "您好，您和老闆約好了嗎？",
         "Nín hǎo, nín hé lǎo bǎn yuē hǎo le ma?",
         "Xin chào, ông có hẹn với ông chủ chưa ạ?"
        ],
        "r": [
         "沒有。不過，他認識我。",
         "Méi yǒu. Bú guò, tā rèn shì wǒ.",
         "Chưa. Nhưng ông ấy biết tôi."
        ]
       },
       {
        "l": [
         "請坐，我去叫老闆。",
         "Qǐng zuò, wǒ qù jiào lǎo bǎn.",
         "Mời ông ngồi, cháu đi gọi ông chủ."
        ],
        "r": [
         "謝謝，我在這裡等。",
         "Xiè xie, wǒ zài zhè lǐ děng.",
         "Cảm ơn, tôi chờ ở đây."
        ]
       },
       {
        "l": [
         "我不姓陳。",
         "Wǒ bú xìng Chén.",
         "Cháu không họ Trần."
        ],
        "r": [
         "姓陳的是我。請問老闆在嗎？",
         "Xìng Chén de shì wǒ. Qǐng wèn lǎo bǎn zài ma?",
         "Người họ Trần là tôi. Xin hỏi ông chủ có đây không?"
        ],
        "why": "我姓陳 là ông ấy tự giới thiệu. Đáp lại: 陳先生，您好."
       }
      ]
     },
     "B2": {
      "l": [
       "您好，敝姓陳，是神光公司的經理，這是我的名片。冒昧打擾，請問周老闆方便見個面嗎？",
       "Nín hǎo, bì xìng Chén, shì shén guāng gōng sī de jīng lǐ, zhè shì wǒ de míng piàn. Mào mèi dǎ rǎo, qǐng wèn Zhōu lǎo bǎn fāng biàn jiàn ge miàn ma?",
       "Xin chào, tôi họ Trần, quản lý công ty Thần Quang, đây là danh thiếp của tôi. Mạo muội làm phiền, xin hỏi ông chủ Chu có tiện gặp không?"
      ],
      "o": [
       {
        "l": [
         "陳經理您好，請問您事先約過嗎？我好跟老闆說明。",
         "Chén jīng lǐ nín hǎo, qǐng wèn nín shì xiān yuē guò ma? Wǒ hǎo gēn lǎo bǎn shuō míng.",
         "Chào quản lý Trần, xin hỏi ông có hẹn trước không ạ? Để cháu tiện trình bày với ông chủ."
        ],
        "r": [
         "沒有預約。您提我的名字，他就知道了。",
         "Méi yǒu yù yuē. Nín tí wǒ de míng zì, tā jiù zhī dào le.",
         "Không hẹn trước. Cậu nhắc tên tôi là ông ấy biết."
        ]
       },
       {
        "l": [
         "您先請坐，我去請示一下老闆。要不要來杯咖啡？",
         "Nín xiān qǐng zuò, wǒ qù qǐng shì yí xià lǎo bǎn. Yào bú yào lái bēi kā fēi?",
         "Mời ông ngồi trước, cháu đi xin ý kiến ông chủ. Ông dùng cà phê không ạ?"
        ],
        "r": [
         "不必客氣，我在這裡等他就好。",
         "Bú bì kè qì, wǒ zài zhè lǐ děng tā jiù hǎo.",
         "Không cần khách sáo, tôi chờ ông ấy ở đây là được."
        ]
       },
       {
        "l": [
         "敝姓陳？好特別的姓喔，姓「敝」。",
         "Bì xìng Chén? Hǎo tè bié de xìng o, xìng “bì”.",
         "Họ \"Tệ\" ạ? Họ lạ ghê."
        ],
        "r": [
         "……我姓陳。「敝」是客氣話。",
         "… wǒ xìng Chén. “bì” shì kè qì huà.",
         "…Tôi họ Trần. \"敝\" là lời khiêm tốn."
        ],
        "why": "敝姓陳 = tôi họ Trần (khiêm nhường, hay dùng trong công việc). Hỏi họ người khác: 您貴姓？"
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "他想買這棟房子。跟他說，我不在。",
       "Tā xiǎng mǎi zhè dòng fáng zi. Gēn tā shuō, wǒ bú zài.",
       "Ông ta muốn mua căn nhà này. Nói với ông ta, tôi không có đây."
      ],
      "o": [
       {
        "l": [
         "老闆，您自己跟他說比較好。",
         "Lǎo bǎn, nín zì jǐ gēn tā shuō bǐ jiào hǎo.",
         "Ông chủ, chú tự nói với ông ấy thì tốt hơn."
        ],
        "r": [
         "……你說得對。",
         "… nǐ shuō de duì.",
         "…Cậu nói đúng."
        ]
       },
       {
        "l": [
         "我說您現在很忙，好嗎？",
         "Wǒ shuō nín xiàn zài hěn máng, hǎo ma?",
         "Cháu nói chú đang bận, được không ạ?"
        ],
        "r": [
         "嗯。這樣說比較好。",
         "Ēn. Zhè yàng shuō bǐ jiào hǎo.",
         "Ừ. Nói vậy tốt hơn."
        ]
       },
       {
        "l": [
         "陳先生，老闆說他不在！",
         "Chén xiān shēng, lǎo bǎn shuō tā bú zài!",
         "Ông Trần ơi, ông chủ nói ông ấy không có đây!"
        ],
        "r": [
         "……他現在知道我在了。",
         "… tā xiàn zài zhī dào wǒ zài le.",
         "…Giờ thì ông ta biết tôi ở đây rồi."
        ],
        "why": "\"Ông chủ nói ông ấy không có đây\" là tự lộ. Cách khéo: 老闆現在很忙."
       }
      ]
     },
     "B2": {
      "l": [
       "又是他。他們公司看上這棟房子，三天兩頭來勸我搬。你去打發他，就說我不在。",
       "Yòu shì tā. Tā mén gōng sī kàn shàng zhè dòng fáng zi, sān tiān liǎng tóu lái quàn wǒ bān. Nǐ qù dǎ fā tā, jiù shuō wǒ bú zài.",
       "Lại là ông ta. Công ty họ nhắm căn nhà này, cứ vài ba hôm lại tới khuyên tôi dọn đi. Cậu ra tiễn khéo ông ta, cứ nói tôi không có đây."
      ],
      "o": [
       {
        "l": [
         "老闆，躲得過今天，躲不過下次，不如當面說清楚。",
         "Lǎo bǎn, duǒ de guò jīn tiān, duǒ bú guò xià cì, bù rú dāng miàn shuō qīng chu.",
         "Ông chủ, tránh được hôm nay không tránh được lần sau, chi bằng nói rõ trước mặt."
        ],
        "r": [
         "……你說得對。躲，不是辦法。",
         "… nǐ shuō de duì. Duǒ, bú shì bàn fǎ.",
         "…Cậu nói đúng. Trốn không phải là cách."
        ]
       },
       {
        "l": [
         "說謊不太好，我說您不方便見客，請他留話，可以嗎？",
         "Shuō huǎng bú tài hǎo, wǒ shuō nín bù fāng biàn jiàn kè, qǐng tā liú huà, kě yǐ ma?",
         "Nói dối không hay lắm, cháu nói chú không tiện tiếp khách, mời ông ấy để lại lời nhắn, được không ạ?"
        ],
        "r": [
         "嗯。這樣，不失禮。",
         "Ēn. Zhè yàng, bù shī lǐ.",
         "Ừ. Như vậy không thất lễ."
        ]
       },
       {
        "l": [
         "陳經理，老闆叫我打發你走！",
         "Chén jīng lǐ, lǎo bǎn jiào wǒ dǎ fā nǐ zǒu!",
         "Quản lý Trần, ông chủ bảo cháu đuổi ông đi!"
        ],
        "r": [
         "……這種話，不能照實說。",
         "… zhè zhǒng huà, bù néng zhào shí shuō.",
         "…Lời kiểu đó không được nói y nguyên."
        ],
        "why": "打發 là tiễn cho xong chuyện, nói thẳng trước mặt thì rất mất lòng. Cách khéo: 老闆現在不方便見客."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "請跟老闆說，這個月要決定。沒有決定的話，下個月房租會貴一點。",
       "Qǐng gēn lǎo bǎn shuō, zhè ge yuè yào jué dìng. Méi yǒu jué dìng de huà, xià ge yuè fáng zū huì guì yì diǎn.",
       "Nhờ cậu nói với ông chủ, trong tháng này phải quyết định. Nếu không quyết, tháng sau tiền nhà sẽ đắt hơn một chút."
      ],
      "o": [
       {
        "l": [
         "好，這個月要決定，沒決定的話，房租會貴一點，對嗎？",
         "Hǎo, zhè ge yuè yào jué dìng, méi jué dìng de huà, fáng zū huì guì yì diǎn, duì ma?",
         "Vâng, tháng này phải quyết, không quyết thì tiền nhà đắt hơn, đúng không ạ?"
        ],
        "r": [
         "對。謝謝你。",
         "Duì. Xiè xie nǐ.",
         "Đúng. Cảm ơn cậu."
        ]
       },
       {
        "l": [
         "好，下個月房租會貴一點。",
         "Hǎo, xià ge yuè fáng zū huì guì yì diǎn.",
         "Vâng, tháng sau tiền nhà sẽ đắt hơn."
        ],
        "r": [
         "不一定。沒有決定，才會貴。",
         "Bù yí dìng. Méi yǒu jué dìng, cái huì guì.",
         "Chưa chắc. Không quyết định thì mới đắt."
        ],
        "why": "……的話 = nếu. Bỏ mất điều kiện là đổi hẳn nghĩa lời nhắn."
       },
       {
        "l": [
         "好，我決定買。",
         "Hǎo, wǒ jué dìng mǎi.",
         "Vâng, cháu quyết định mua."
        ],
        "r": [
         "不是你決定。請跟老闆說。",
         "Bú shì nǐ jué dìng. Qǐng gēn lǎo bǎn shuō.",
         "Không phải cậu quyết. Xin nói với ông chủ."
        ],
        "why": "請跟老闆說 = nhờ nói lại với ông chủ. Bạn chỉ chuyển lời."
       }
      ]
     },
     "B2": {
      "l": [
       "那就請您代為轉達：月底以前若是沒有答覆，我們就當作他放棄續約，屆時房租也會比照市價調整。",
       "Nà jiù qǐng nín dài wéi zhuǎn dá: yuè dǐ yǐ qián ruò shì méi yǒu dá fù, wǒ mén jiù dāng zuò tā fàng qì xù yuē, jiè shí fáng zū yě huì bǐ zhào shì jià tiáo zhěng.",
       "Vậy nhờ cậu chuyển lời: nếu trước cuối tháng không có câu trả lời, chúng tôi xem như ông ấy bỏ quyền gia hạn, khi đó tiền thuê cũng sẽ chỉnh theo giá thị trường."
      ],
      "o": [
       {
        "l": [
         "我重複一次：月底前沒答覆，就視同放棄續約，房租也會照市價調整。",
         "Wǒ zhòng fù yí cì: yuè dǐ qián méi dá fù, jiù shì tóng fàng qì xù yuē, fáng zū yě huì zhào shì jià tiáo zhěng.",
         "Cháu nhắc lại: trước cuối tháng không trả lời thì xem như bỏ gia hạn, tiền thuê cũng chỉnh theo giá thị trường."
        ],
        "r": [
         "完全正確。那就有勞您了。",
         "Wán quán zhèng què. Nà jiù yǒu láo nín le.",
         "Hoàn toàn chính xác. Vậy phiền cậu nhé."
        ]
       },
       {
        "l": [
         "好，我會告訴老闆，月底一定要搬走。",
         "Hǎo, wǒ huì gào sù lǎo bǎn, yuè dǐ yí dìng yào bān zǒu.",
         "Vâng, cháu sẽ nói ông chủ cuối tháng nhất định phải dọn đi."
        ],
        "r": [
         "不。我說的是「沒有答覆」的話。請務必轉達清楚。",
         "Bù. Wǒ shuō de shì “méi yǒu dá fù” de huà. Qǐng wù bì zhuǎn dá qīng chu.",
         "Không. Ý tôi là \"nếu không trả lời\". Xin nhất định chuyển lời cho rõ."
        ],
        "why": "若是……就…… = nếu… thì…. Chuyển lời mà bỏ điều kiện thì thành tin khác hẳn."
       },
       {
        "l": [
         "市價是哪一家超市的價錢？",
         "Shì jià shì nǎ yì jiā chāo shì de jià qián?",
         "\"Thị giá\" là giá của siêu thị nào ạ?"
        ],
        "r": [
         "……是一般市場的行情，不是超市。",
         "… shì yì bān shì chǎng de háng qíng, bú shì chāo shì.",
         "…Là mặt bằng giá trên thị trường, không phải siêu thị."
        ],
        "why": "市價 = giá thị trường, 比照 = tính theo. Không phải giá siêu thị (超市)."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "這家店十五年了。店沒有了，何爺爺星期五要去哪裡？",
       "Zhè jiā diàn shí wǔ nián le. Diàn méi yǒu le, Hé yé ye xīng qí wǔ yào qù nǎ lǐ?",
       "Quán này mười lăm năm rồi. Quán không còn, thứ Sáu ông Hà biết đi đâu?"
      ],
      "o": [
       {
        "l": [
         "很多客人喜歡這裡，我們請他們幫忙吧。",
         "Hěn duō kè rén xǐ huān zhè lǐ, wǒ mén qǐng tā mén bāng máng ba.",
         "Nhiều khách thích chỗ này, mình nhờ họ giúp đi ạ."
        ],
        "r": [
         "客人？……我沒想過。",
         "Kè rén?… wǒ méi xiǎng guò.",
         "Khách? …Tôi chưa nghĩ tới."
        ]
       },
       {
        "l": [
         "不要擔心，我們一起想。",
         "Bú yào dān xīn, wǒ mén yì qǐ xiǎng.",
         "Chú đừng lo, mình cùng nghĩ cách."
        ],
        "r": [
         "……好。",
         "… hǎo.",
         "…Được."
        ]
       },
       {
        "l": [
         "您可以去別的地方開店。",
         "Nín kě yǐ qù bié de dì fāng kāi diàn.",
         "Chú mở quán ở chỗ khác cũng được mà."
        ],
        "r": [
         "……那，就不是這家店了。",
         "… nà, jiù bú shì zhè jiā diàn le.",
         "…Thế thì không còn là quán này nữa."
        ],
        "why": "Khi ai đang buồn, đưa giải pháp nhanh quá nghe thiếu đồng cảm. Nói 不要擔心 trước."
       }
      ]
     },
     "B2": {
      "l": [
       "十五年了，每一張桌子都是我親手釘的。店要是收了，何爺爺星期五，還有哪裡可以去？",
       "Shí wǔ nián le, měi yì zhāng zhuō zi dōu shì wǒ qīn shǒu dīng de. Diàn yào shì shōu le, Hé yé ye xīng qí wǔ, hái yǒu nǎ lǐ kě yǐ qù?",
       "Mười lăm năm rồi, từng cái bàn đều do tay tôi đóng. Quán mà dẹp, thứ Sáu ông Hà còn chỗ nào để đi?"
      ],
      "o": [
       {
        "l": [
         "捨不得這裡的不只您一個，何不讓客人也一起出點力？",
         "Shě bù dé zhè lǐ de bù zhǐ nín yí ge, hé bú ràng kè rén yě yì qǐ chū diǎn lì?",
         "Người không nỡ xa nơi này đâu chỉ có chú, sao không để khách cùng góp sức?"
        ],
        "r": [
         "一起出力……我一直以為，這是我一個人的事。",
         "Yì qǐ chū lì… wǒ yì zhí yǐ wéi, zhè shì wǒ yí ge rén de shì.",
         "Cùng góp sức… tôi cứ tưởng đây là chuyện của riêng mình."
        ]
       },
       {
        "l": [
         "我聽了也很難過。離月底還有時間，我們一定想得出辦法。",
         "Wǒ tīng le yě hěn nán guò. Lí yuè dǐ hái yǒu shí jiān, wǒ mén yí dìng xiǎng de chū bàn fǎ.",
         "Cháu nghe cũng buồn lắm. Còn thời gian mới tới cuối tháng, mình nhất định nghĩ ra cách."
        ],
        "r": [
         "……嗯。謝謝你這麼說。",
         "… ēn. Xiè xie nǐ zhè me shuō.",
         "…Ừ. Cảm ơn cậu nói vậy."
        ]
       },
       {
        "l": [
         "往好處想，您終於可以退休了。",
         "Wǎng hǎo chù xiǎng, nín zhōng yú kě yǐ tuì xiū le.",
         "Nghĩ tích cực thì cuối cùng chú cũng được nghỉ hưu."
        ],
        "r": [
         "……我還沒想退休。",
         "… wǒ hái méi xiǎng tuì xiū.",
         "…Tôi chưa muốn nghỉ hưu."
        ],
        "why": "往好處想 dùng để an ủi, nhưng ở đây như coi nhẹ điều ông quý nhất. Đồng cảm trước đã."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "欸，陳先生又來了喔？我的朋友阿寶在他的公司上班耶！",
       "Èi, Chén xiān shēng yòu lái le o? Wǒ de péng you Ā Bǎo zài tā de gōng sī shàng bān ye!",
       "Ê, ông Trần lại tới hả? Bạn mình A Bảo làm ở công ty ông ấy đó!"
      ],
      "o": [
       {
        "l": [
         "真的？我們可以跟他見面嗎？",
         "Zhēn de? Wǒ mén kě yǐ gēn tā jiàn miàn ma?",
         "Thật á? Mình gặp anh ấy được không?"
        ],
        "r": [
         "可以啊！他人很好！",
         "Kě yǐ a! Tā rén hěn hǎo!",
         "Được chứ! Anh ấy tốt lắm!"
        ]
       },
       {
        "l": [
         "他知道我們的店嗎？",
         "Tā zhī dào wǒ mén de diàn ma?",
         "Anh ấy biết quán mình không?"
        ],
        "r": [
         "知道啊！他來喝過咖啡耶。",
         "Zhī dào a! Tā lái hē guò kā fēi ye.",
         "Biết chứ! Anh ấy từng tới uống cà phê mà."
        ]
       },
       {
        "l": [
         "阿寶多少錢？",
         "Ā Bǎo duō shǎo qián?",
         "A Bảo bao nhiêu tiền?"
        ],
        "r": [
         "哈哈哈，他是人，不是東西啦！",
         "Hā hā hā, tā shì rén, bú shì dōng xi la!",
         "Ha ha ha, anh ấy là người, không phải đồ vật!"
        ],
        "why": "阿 + tên là cách gọi thân mật tên người: 阿寶, 阿海."
       }
      ]
     },
     "B2": {
      "l": [
       "欸欸，聽說那個陳經理又來施壓了？超巧的，我朋友阿寶剛好在他底下做事，而且他自己也很掙扎耶！",
       "Èi èi, tīng shuō nà ge Chén jīng lǐ yòu lái shī yā le? Chāo qiǎo de, wǒ péng you Ā Bǎo gāng hǎo zài tā dǐ xià zuò shì, ér qiě tā zì jǐ yě hěn zhēng zhá ye!",
       "Ê ê, nghe nói ông quản lý Trần đó lại tới gây sức ép hả? Trùng hợp ghê, bạn mình A Bảo làm dưới quyền ông ấy, mà chính anh ấy cũng đang giằng xé đó!"
      ],
      "o": [
       {
        "l": [
         "那能不能請妳牽個線，約他出來坐坐，聽聽他的想法？",
         "Nà néng bù néng qǐng nǐ qiān ge xiàn, yuē tā chū lái zuò zuò, tīng ting tā de xiǎng fǎ?",
         "Vậy nhờ bạn làm cầu nối, hẹn anh ấy ra ngồi chút, nghe anh ấy nghĩ gì được không?"
        ],
        "r": [
         "包在我身上！我現在就傳訊息給他！",
         "Bāo zài wǒ shēn shàng! Wǒ xiàn zài jiù chuán xùn xī gěi tā!",
         "Cứ để mình lo! Mình nhắn anh ấy ngay!"
        ]
       },
       {
        "l": [
         "他掙扎什麼？難道他也不贊成收掉這家店？",
         "Tā zhēng zhá shén me? Nán dào tā yě bú zàn chéng shōu diào zhè jiā diàn?",
         "Anh ấy giằng xé chuyện gì? Lẽ nào anh ấy cũng không tán thành dẹp quán?"
        ],
        "r": [
         "對啊！他說每次寫報告，都想到何爺爺的空杯子……",
         "Duì a! Tā shuō měi cì xiě bào gào, dōu xiǎng dào Hé yé ye de kōng bēi zi…",
         "Đúng rồi! Anh ấy bảo mỗi lần viết báo cáo lại nhớ tới cái tách trống của ông Hà…"
        ]
       },
       {
        "l": [
         "他在陳經理底下？底下是地下室嗎？",
         "Tā zài Chén jīng lǐ dǐ xià? Dǐ xià shì dì xià shì ma?",
         "Anh ấy ở \"bên dưới\" quản lý Trần? Dưới tầng hầm à?"
        ],
        "r": [
         "哈哈哈，是當他的部下啦！",
         "Hā hā hā, shì dāng tā de bù xià la!",
         "Ha ha ha, là làm cấp dưới của ông ấy đó!"
        ],
        "why": "在……底下做事 = làm việc dưới quyền ai, không phải ở tầng dưới."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "快十點了。今天，謝謝你。明天，我們先做什麼？",
       "Kuài shí diǎn le. Jīn tiān, xiè xie nǐ. Míng tiān, wǒ mén xiān zuò shén me?",
       "Sắp mười giờ rồi. Hôm nay, cảm ơn cậu. Ngày mai, mình làm gì trước?"
      ],
      "o": [
       {
        "l": [
         "我寫一封信給客人看。",
         "Wǒ xiě yì fēng xìn gěi kè rén kàn.",
         "Cháu viết một lá thư cho khách xem."
        ],
        "r": [
         "寫信……好。你寫。",
         "Xiě xìn… hǎo. Nǐ xiě.",
         "Viết thư… được. Cậu viết đi."
        ]
       },
       {
        "l": [
         "先打電話給房東吧。",
         "Xiān dǎ diàn huà gěi fáng dōng ba.",
         "Gọi điện cho chủ nhà trước đi ạ."
        ],
        "r": [
         "房東……嗯。也該打了。",
         "Fáng dōng… ēn. Yě gāi dǎ le.",
         "Chủ nhà… ừ. Cũng nên gọi rồi."
        ]
       },
       {
        "l": [
         "先睡覺。",
         "Xiān shuì jué.",
         "Ngủ trước."
        ],
        "r": [
         "……也對。睡覺以前，再想一想。",
         "… yě duì. Shuì jué yǐ qián, zài xiǎng yì xiǎng.",
         "…Cũng phải. Trước khi ngủ, nghĩ thêm chút."
        ],
        "why": "Đùa thì được, nhưng ông chủ đang hỏi thật. Trả lời bằng 先…… và một việc cụ thể."
       }
      ]
     },
     "B2": {
      "l": [
       "快打烊了，今天多虧有你。既然決定要撐下去，你認為，該從哪裡著手？",
       "Kuài dǎ yàng le, jīn tiān duō kuī yǒu nǐ. Jì rán jué dìng yào chēng xià qù, nǐ rèn wèi, gāi cóng nǎ lǐ zhuó shǒu?",
       "Sắp đóng cửa rồi, hôm nay may có cậu. Đã quyết trụ lại, theo cậu nên bắt tay từ đâu?"
      ],
      "o": [
       {
        "l": [
         "先寫一封公開信貼在門口，讓街坊知道我們的處境。",
         "Xiān xiě yì fēng gōng kāi xìn tiē zài mén kǒu, ràng jiē fāng zhī dào wǒ mén de chǔ jìng.",
         "Trước hết viết một bức thư ngỏ dán trước cửa, để hàng xóm biết hoàn cảnh của mình."
        ],
        "r": [
         "公開信……你文筆好，你來。",
         "Gōng kāi xìn… nǐ wén bǐ hǎo, nǐ lái.",
         "Thư ngỏ… cậu viết hay, cậu làm đi."
        ]
       },
       {
        "l": [
         "先找房東談，畢竟房子賣不賣，最後還是他說了算。",
         "Xiān zhǎo fáng dōng tán, bì jìng fáng zi mài bú mài, zuì hòu hái shì tā shuō le suàn.",
         "Tìm chủ nhà nói chuyện trước, dù sao nhà bán hay không cuối cùng vẫn do ông ấy quyết."
        ],
        "r": [
         "有道理。跟他，也好久沒坐下來聊了。",
         "Yǒu dào lǐ. Gēn tā, yě hǎo jiǔ méi zuò xià lái liáo le.",
         "Có lý. Với ông ấy, cũng lâu rồi chưa ngồi nói chuyện."
        ]
       },
       {
        "l": [
         "從左手開始好了，我是左撇子。",
         "Cóng zuǒ shǒu kāi shǐ hǎo le, wǒ shì zuǒ piě zi.",
         "Bắt đầu từ tay trái đi, cháu thuận tay trái."
        ],
        "r": [
         "……著手，不是這個意思。",
         "… zhuó shǒu, bú shì zhè ge yì si.",
         "…\"著手\" không phải nghĩa đó."
        ],
        "why": "著手 = bắt tay vào làm. 從哪裡著手 hỏi việc nào làm trước."
       }
      ]
     }
    }
   },
   "eG": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "「請留下我們的咖啡館」……嗯。寫得好。",
     "“Qǐng liú xià wǒ mén de kā fēi guǎn”… ēn. Xiě de hǎo.",
     "\"Xin hãy giữ lại quán cà phê của chúng tôi\"… Ừ. Viết hay."
    ],
    "end": [
     "Lá thư trước cửa",
     "Sáng hôm sau, dưới lá thư đã có mười hai chữ ký. Chữ ký đầu tiên viết run run: 何."
    ],
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "「請幫幫我們的咖啡館」……嗯。你寫得很好。",
       "“Qǐng bāng bāng wǒ mén de kā fēi guǎn”… ēn. Nǐ xiě de hěn hǎo.",
       "\"Xin hãy giúp quán cà phê của chúng tôi\"… ừ. Cậu viết hay lắm."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "「一家店能留多久，要看有多少人記得它」……嗯。就貼在門口，最顯眼的地方。",
       "“Yì jiā diàn néng liú duō jiǔ, yào kàn yǒu duō shǎo rén jì de tā”… ēn. Jiù tiē zài mén kǒu, zuì xiǎn yǎn de dì fāng.",
       "\"Một quán ở lại được bao lâu, tùy có bao nhiêu người nhớ tới nó\"… ừ. Dán ngay cửa, chỗ dễ thấy nhất."
      ],
      "o": []
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "好。明天我打電話給房東。你和我一起去。",
       "Hǎo. Míng tiān wǒ dǎ diàn huà gěi fáng dōng. Nǐ hé wǒ yì qǐ qù.",
       "Được. Mai tôi gọi cho chủ nhà. Cậu đi cùng tôi."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "好。明天一早，我就打電話約房東。到時候，你陪我走一趟。",
       "Hǎo. Míng tiān yì zǎo, wǒ jiù dǎ diàn huà yuē fáng dōng. Dào shí hòu, nǐ péi wǒ zǒu yí tàng.",
       "Được. Sáng sớm mai tôi gọi hẹn chủ nhà. Lúc đó, cậu đi với tôi một chuyến."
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
    "請假",
    "qǐng jià",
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
    ],
    "lv": {
     "A2": {
      "l": [
       "嘿，你是新來的阿寶吧？我是小傑，我坐在你旁邊！",
       "Hēi, nǐ shì xīn lái de Ā Bǎo ba? Wǒ shì Xiǎo Jié, wǒ zuò zài nǐ páng biān!",
       "Ê, cậu là A Bảo mới tới phải không? Mình là Tiểu Kiệt, ngồi cạnh cậu!"
      ],
      "o": [
       {
        "l": [
         "你好，我是阿寶，很高興認識你！",
         "Nǐ hǎo, wǒ shì Ā Bǎo, hěn gāo xìng rèn shì nǐ!",
         "Chào cậu, mình là A Bảo, rất vui được quen cậu!"
        ],
        "r": [
         "安啦，有問題就問我！",
         "Ān la, yǒu wèn tí jiù wèn wǒ!",
         "Yên tâm, có gì cứ hỏi mình!"
        ]
       },
       {
        "l": [
         "對，你要教我。",
         "Duì, nǐ yào jiāo wǒ.",
         "Đúng, cậu phải dạy mình."
        ],
        "r": [
         "哈哈，好啊，讓我先喝咖啡！",
         "Hā hā, hǎo a, ràng wǒ xiān hē kā fēi!",
         "Ha ha, được, để mình uống cà phê đã!"
        ],
        "why": "你要教我 nghe như ra lệnh. Câu lịch sự khi mới vào làm: 請多多指教."
       },
       {
        "l": [
         "旁邊是誰？",
         "Páng biān shì shuí?",
         "Bên cạnh là ai?"
        ],
        "r": [
         "拜託，旁邊就是我啊！",
         "Bài tuō, páng biān jiù shì wǒ a!",
         "Trời ơi, bên cạnh là mình đây!"
        ],
        "why": "坐在你旁邊 = ngồi cạnh cậu. Người đó chính là 小傑."
       }
      ]
     },
     "B2": {
      "l": [
       "嘿，你就是人事說的那個阿寶吧？我是小傑，坐你隔壁，影印機卡紙、咖啡機鬧脾氣，找我就對了啦！",
       "Hēi, nǐ jiù shì rén shì shuō de nà ge Ā Bǎo ba? Wǒ shì Xiǎo Jié, zuò nǐ gé bì, yǐng yìn jī kǎ zhǐ, kā fēi jī nào pí qì, zhǎo wǒ jiù duì le la!",
       "Ê, cậu là A Bảo mà phòng nhân sự nói phải không? Mình là Tiểu Kiệt, ngồi sát bên, máy photo kẹt giấy, máy cà phê dở chứng, cứ tìm mình!"
      ],
      "o": [
       {
        "l": [
         "久仰久仰！我初來乍到，還請你多多關照。",
         "Jiǔ yǎng jiǔ yǎng! Wǒ chū lái zhà dào, hái qǐng nǐ duō duō guān zhào.",
         "Nghe danh đã lâu! Mình mới chân ướt chân ráo, mong cậu giúp đỡ nhiều."
        ],
        "r": [
         "哇，你講話好正式喔！放輕鬆，安啦！",
         "Wā, nǐ jiǎng huà hǎo zhèng shì o! Fàng qīng sōng, ān la!",
         "Oa, cậu nói chuyện trang trọng ghê! Thoải mái đi, yên tâm!"
        ]
       },
       {
        "l": [
         "我不喝咖啡，也不影印，應該不用找你。",
         "Wǒ bù hē kā fēi, yě bù yǐng yìn, yīng gāi bú yòng zhǎo nǐ.",
         "Mình không uống cà phê, cũng không photo, chắc không cần tìm cậu."
        ],
        "r": [
         "拜託，給點面子嘛！",
         "Bài tuō, gěi diǎn miàn zi ma!",
         "Trời ơi, nể mặt mình chút đi chứ!"
        ],
        "why": "Đồng nghiệp ngỏ ý giúp mà từ chối thẳng thì dễ mất lòng. Đáp: 還請你多多關照."
       },
       {
        "l": [
         "咖啡機為什麼生氣？你罵它了嗎？",
         "Kā fēi jī wèi shén me shēng qì? Nǐ mà tā le ma?",
         "Sao máy cà phê giận? Cậu mắng nó à?"
        ],
        "r": [
         "哈哈，「鬧脾氣」是說它常常壞掉啦！",
         "Hā hā, “nào pí qì” shì shuō tā cháng cháng huài diào la!",
         "Ha ha, \"dở chứng\" là nói nó hay hỏng đó!"
        ],
        "why": "鬧脾氣 vốn là giận dỗi. Nói với máy móc thì là hay trục trặc."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "跟你說，九點半要開會，還有十分鐘。陳經理不喜歡別人晚到！",
       "Gēn nǐ shuō, jiǔ diǎn bàn yào kāi huì, hái yǒu shí fēn zhōng. Chén jīng lǐ bù xǐ huān bié rén wǎn dào!",
       "Nói cậu nghe, chín rưỡi họp, còn mười phút. Quản lý Trần không thích người khác tới muộn!"
      ],
      "o": [
       {
        "l": [
         "謝謝你告訴我！在幾樓？",
         "Xiè xie nǐ gào sù wǒ! Zài jǐ lóu?",
         "Cảm ơn cậu cho mình biết! Ở tầng mấy?"
        ],
        "r": [
         "五樓！跟我走！",
         "Wǔ lóu! Gēn wǒ zǒu!",
         "Tầng năm! Đi theo mình!"
        ]
       },
       {
        "l": [
         "我要帶什麼嗎？",
         "Wǒ yào dài shén me ma?",
         "Mình cần mang gì không?"
        ],
        "r": [
         "帶電腦就好。你先聽就可以了。",
         "Dài diàn nǎo jiù hǎo. Nǐ xiān tīng jiù kě yǐ le.",
         "Mang máy tính là được. Cậu cứ nghe trước đã."
        ]
       },
       {
        "l": [
         "我也不喜歡陳經理。",
         "Wǒ yě bù xǐ huān Chén jīng lǐ.",
         "Mình cũng không thích quản lý Trần."
        ],
        "r": [
         "噓！他在你後面！",
         "Xū! Tā zài nǐ hòu miàn!",
         "Suỵt! Ông ấy sau lưng cậu kìa!"
        ],
        "why": "Câu gốc: ông Trần không thích người đến muộn, không phải mọi người không thích ông Trần."
       }
      ]
     },
     "B2": {
      "l": [
       "偷偷告訴你，九點半的會，提早五分鐘到才叫準時。陳經理最受不了人家姍姍來遲，上次有人晚了一分鐘，被唸了半小時！",
       "Tōu tōu gào sù nǐ, jiǔ diǎn bàn de huì, tí zǎo wǔ fēn zhōng dào cái jiào zhǔn shí. Chén jīng lǐ zuì shòu bù liǎo rén jiā shān shān lái chí, shàng cì yǒu rén wǎn le yì fēn zhōng, bèi niàn le bàn xiǎo shí!",
       "Nói nhỏ cậu nghe, họp chín rưỡi thì tới sớm năm phút mới gọi là đúng giờ. Quản lý Trần không chịu nổi ai tới trễ, lần trước có người trễ một phút mà bị cằn nhằn nửa tiếng!"
      ],
      "o": [
       {
        "l": [
         "幸好有你提醒！那我們現在就上去，會議室在幾樓？",
         "Xìng hǎo yǒu nǐ tí xǐng! Nà wǒ mén xiàn zài jiù shàng qù, huì yì shì zài jǐ lóu?",
         "May mà có cậu nhắc! Vậy mình lên luôn đi, phòng họp tầng mấy?"
        ],
        "r": [
         "五樓！電梯超慢的，我們走樓梯！",
         "Wǔ lóu! Diàn tī chāo màn de, wǒ mén zǒu lóu tī!",
         "Tầng năm! Thang máy chậm lắm, mình đi thang bộ!"
        ]
       },
       {
        "l": [
         "謝了。除了準時，他還有什麼忌諱嗎？",
         "Xiè le. Chú le zhǔn shí, tā hái yǒu shén me jì huì ma?",
         "Cảm ơn. Ngoài đúng giờ, ông ấy còn kiêng kỵ gì không?"
        ],
        "r": [
         "講話繞圈子！記住，先講結論，保你平安。",
         "Jiǎng huà rào quān zi! Jì zhù, xiān jiǎng jié lùn, bǎo nǐ píng ān.",
         "Nói vòng vo! Nhớ nhé, nói kết luận trước là cậu bình an."
        ]
       },
       {
        "l": [
         "他唸什麼？唸課文嗎？",
         "Tā niàn shén me? Niàn kè wén ma?",
         "Ông ấy đọc gì? Đọc bài khóa à?"
        ],
        "r": [
         "拜託，「被唸」是被罵啦！",
         "Bài tuō, “bèi niàn” shì bèi mà la!",
         "Trời ơi, \"bị đọc\" là bị mắng đó!"
        ],
        "why": "唸 còn có nghĩa cằn nhằn, la rầy: 被媽媽唸, 被老闆唸."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "阿寶，你覺得呢？請說。",
       "Ā Bǎo, nǐ jué de ne? Qǐng shuō.",
       "A Bảo, cậu thấy sao? Mời nói."
      ],
      "pre": [
       [
        "大家早。九點半了，現在開會。今天要說月河街。",
        "Dà jiā zǎo. Jiǔ diǎn bàn le, xiàn zài kāi huì. Jīn tiān yào shuō Yuè Hé jiē.",
        "Chào mọi người. Chín rưỡi rồi, bắt đầu họp. Hôm nay nói về phố Nguyệt Hà."
       ],
       [
        "公司想買那裡的舊房子，蓋一棟新大樓。",
        "Gōng sī xiǎng mǎi nà lǐ de jiù fáng zi, gài yí dòng xīn dà lóu.",
        "Công ty muốn mua nhà cũ ở đó, xây một tòa nhà mới."
       ]
      ],
      "o": [
       {
        "l": [
         "我想先去那條街看看，問問那裡的人。",
         "Wǒ xiǎng xiān qù nà tiáo jiē kàn kan, wèn wen nà lǐ de rén.",
         "Tôi muốn tới con phố đó xem trước, hỏi người ở đó ạ."
        ],
        "r": [
         "很好。那麼，請你去。",
         "Hěn hǎo. Nà me, qǐng nǐ qù.",
         "Rất tốt. Vậy mời cậu đi."
        ]
       },
       {
        "l": [
         "我是新來的，還不太懂，可以先看資料嗎？",
         "Wǒ shì xīn lái de, hái bú tài dǒng, kě yǐ xiān kàn zī liào ma?",
         "Tôi mới tới, chưa hiểu lắm, xem tài liệu trước được không ạ?"
        ],
        "r": [
         "可以，請找小傑。看完以後，請去那裡看一看。",
         "Kě yǐ, qǐng zhǎo Xiǎo Jié. Kàn wán yǐ hòu, qǐng qù nà lǐ kàn yí kàn.",
         "Được, hãy tìm Tiểu Kiệt. Xem xong thì tới đó xem một chuyến."
        ]
       },
       {
        "l": [
         "我沒有想。",
         "Wǒ méi yǒu xiǎng.",
         "Tôi không nghĩ gì cả."
        ],
        "r": [
         "下次開會以前，請先想好。",
         "Xià cì kāi huì yǐ qián, qǐng xiān xiǎng hǎo.",
         "Trước buổi họp sau, hãy nghĩ sẵn."
        ],
        "why": "Nghe như không quan tâm. Mới vào thì nói 我還不太懂，想先看看資料."
       }
      ]
     },
     "B2": {
      "l": [
       "阿寶，你以新人的眼光來看，這個計畫有沒有我們忽略的地方？請直接說結論。",
       "Ā Bǎo, nǐ yǐ xīn rén de yǎn guāng lái kàn, zhè ge jì huà yǒu méi yǒu wǒ mén hū lüè de dì fāng? Qǐng zhí jiē shuō jié lùn.",
       "A Bảo, với con mắt người mới, kế hoạch này có chỗ nào chúng tôi bỏ sót không? Xin nói thẳng kết luận."
      ],
      "pre": [
       [
        "各位早。九點半整，我們開始。今天只有一個議題：月河街的都市更新計畫。",
        "Gè wèi zǎo. Jiǔ diǎn bàn zhěng, wǒ mén kāi shǐ. Jīn tiān zhǐ yǒu yí ge yì tí: Yuè Hé jiē de dū shì gēng xīn jì huà.",
        "Chào các vị. Đúng chín rưỡi, ta bắt đầu. Hôm nay chỉ có một chủ đề: kế hoạch cải tạo đô thị phố Nguyệt Hà."
       ],
       [
        "公司的目標很明確：在年底以前取得土地，拆除老舊房屋，興建一棟複合式大樓。",
        "Gōng sī de mù biāo hěn míng què: zài nián dǐ yǐ qián qǔ de tǔ dì, chāi chú lǎo jiù fáng wū, xīng jiàn yí dòng fù hé shì dà lóu.",
        "Mục tiêu của công ty rất rõ: lấy được đất trước cuối năm, dỡ nhà cũ, xây một tòa nhà phức hợp."
       ]
      ],
      "o": [
       {
        "l": [
         "結論是，我們還缺少居民的聲音。我願意到現場做一次訪談。",
         "Jié lùn shì, wǒ mén hái quē shǎo jū mín de shēng yīn. Wǒ yuàn yì dào xiàn chǎng zuò yí cì fǎng tán.",
         "Kết luận là ta còn thiếu tiếng nói của cư dân. Tôi sẵn sàng tới tận nơi phỏng vấn một lượt."
        ],
        "r": [
         "很好。一針見血。那麼，這件事由你負責。",
         "Hěn hǎo. Yì zhēn jiàn xuè. Nà me, zhè jiàn shì yóu nǐ fù zé.",
         "Rất tốt. Nói trúng điểm. Vậy việc này do cậu phụ trách."
        ]
       },
       {
        "l": [
         "在下結論以前，我想先把資料看完，明天早上再向您報告，可以嗎？",
         "Zài xià jié lùn yǐ qián, wǒ xiǎng xiān bǎ zī liào kàn wán, míng tiān zǎo shàng zài xiàng nín bào gào, kě yǐ ma?",
         "Trước khi kết luận, tôi muốn đọc hết tài liệu, sáng mai báo cáo với ông được không ạ?"
        ],
        "r": [
         "可以，謹慎是好事。看完以後，請親自到現場走一趟。",
         "Kě yǐ, jǐn shèn shì hǎo shì. Kàn wán yǐ hòu, qǐng qīn zì dào xiàn chǎng zǒu yí tàng.",
         "Được, thận trọng là tốt. Xem xong hãy đích thân tới hiện trường."
        ]
       },
       {
        "l": [
         "計畫很完美，沒有什麼好說的。",
         "Jì huà hěn wán měi, méi yǒu shén me hǎo shuō de.",
         "Kế hoạch rất hoàn hảo, không có gì để nói."
        ],
        "r": [
         "沒有完美的計畫。下次開會以前，請先做功課。",
         "Méi yǒu wán měi de jì huà. Xià cì kāi huì yǐ qián, qǐng xiān zuò gōng kè.",
         "Không có kế hoạch hoàn hảo. Trước lần họp sau, hãy chuẩn bị bài."
        ],
        "why": "Sếp hỏi chỗ bỏ sót mà chỉ khen thì nghe như chưa đọc. 做功課 = chuẩn bị, tìm hiểu trước."
       }
      ]
     }
    }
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
       "“Jǐn liàng” shì shén me shí hòu? Qǐng gěi wǒ què dìng de shí jiān.",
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
    ],
    "lv": {
     "A2": {
      "l": [
       "請你寫一份報告，星期五以前給我。",
       "Qǐng nǐ xiě yí fèn bào gào, xīng qí wǔ yǐ qián gěi wǒ.",
       "Cậu viết một bản báo cáo, trước thứ Sáu đưa tôi."
      ],
      "o": [
       {
        "l": [
         "好的，我星期四下午給您。",
         "Hǎo de, wǒ xīng qí sì xià wǔ gěi nín.",
         "Vâng, chiều thứ Năm tôi đưa ông."
        ],
        "r": [
         "很好。請準時。",
         "Hěn hǎo. Qǐng zhǔn shí.",
         "Rất tốt. Hãy đúng giờ."
        ]
       },
       {
        "l": [
         "也許可以。",
         "Yě xǔ kě yǐ.",
         "Có lẽ được."
        ],
        "r": [
         "「也許」是什麼時候？請告訴我時間。",
         "“Yě xǔ” shì shén me shí hòu? Qǐng gào sù wǒ shí jiān.",
         "\"Có lẽ\" là khi nào? Hãy cho tôi biết thời gian."
        ],
        "why": "也許 nghe không chắc chắn. Với cấp trên nên nói rõ ngày: 星期四下午."
       },
       {
        "l": [
         "好，我星期五開始寫。",
         "Hǎo, wǒ xīng qí wǔ kāi shǐ xiě.",
         "Vâng, thứ Sáu tôi bắt đầu viết."
        ],
        "r": [
         "我說的是，星期五以前要給我。",
         "Wǒ shuō de shì, xīng qí wǔ yǐ qián yào gěi wǒ.",
         "Ý tôi là trước thứ Sáu phải đưa tôi."
        ],
        "why": "星期五以前 = trước thứ Sáu, là hạn chót chứ không phải ngày bắt đầu."
       }
      ]
     },
     "B2": {
      "l": [
       "那就麻煩你彙整成一份書面報告，篇幅不必長，但立場要清楚。最晚星期五上班以前，寄到我的信箱。",
       "Nà jiù má fan nǐ huì zhěng chéng yí fèn shū miàn bào gào, piān fú bú bì zhǎng, dàn lì chǎng yào qīng chu. Zuì wǎn xīng qí wǔ shàng bān yǐ qián, jì dào wǒ de xìn xiāng.",
       "Vậy nhờ cậu tổng hợp thành một báo cáo bằng văn bản, không cần dài nhưng lập trường phải rõ. Muộn nhất trước giờ làm thứ Sáu, gửi vào hộp thư của tôi."
      ],
      "o": [
       {
        "l": [
         "沒問題，我預計星期四傍晚完成，也留一點時間讓您過目。",
         "Méi wèn tí, wǒ yù jì xīng qí sì bàng wǎn wán chéng, yě liú yì diǎn shí jiān ràng nín guò mù.",
         "Không vấn đề gì, tôi dự kiến xong chiều tối thứ Năm, cũng chừa thời gian cho ông xem qua."
        ],
        "r": [
         "很好。懂得預留時間，這一點難得。",
         "Hěn hǎo. Dǒng de yù liú shí jiān, zhè yì diǎn nán de.",
         "Rất tốt. Biết chừa thời gian, điểm này hiếm có."
        ]
       },
       {
        "l": [
         "這禮拜事情很多，我看看有沒有空。",
         "Zhè lǐ bài shì qíng hěn duō, wǒ kàn kan yǒu méi yǒu kòng.",
         "Tuần này nhiều việc, để tôi xem có rảnh không."
        ],
        "r": [
         "我需要的是確定的時間，不是「看看」。",
         "Wǒ xū yào de shì què dìng de shí jiān, bú shì “kàn kan”.",
         "Tôi cần thời gian chắc chắn, không phải \"xem đã\"."
        ],
        "why": "Với cấp trên, 我看看有沒有空 nghe như từ chối. Nêu mốc cụ thể: 我預計星期四完成."
       },
       {
        "l": [
         "信箱在一樓，那我印出來投進去。",
         "Xìn xiāng zài yì lóu, nà wǒ yìn chū lái tóu jìn qù.",
         "Hòm thư ở tầng một, vậy tôi in ra bỏ vào."
        ],
        "r": [
         "……我指的是，電子信箱。",
         "… wǒ zhǐ de shì, diàn zi xìn xiāng.",
         "…Ý tôi là hộp thư điện tử."
        ],
        "why": "信箱 vừa là hòm thư vừa là email. Trong công ty, 寄到我的信箱 là gửi email."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "救命，還有二十分鐘才中午，我好餓！你要吃什麼便當？排骨還是雞腿？",
       "Jiù mìng, hái yǒu èr shí fēn zhōng cái zhōng wǔ, wǒ hǎo è! Nǐ yào chī shén me biàn dāng? Pái gǔ hái shì jī tuǐ?",
       "Cứu với, còn hai mươi phút nữa mới tới trưa, mình đói quá! Cậu ăn cơm hộp gì? Sườn hay đùi gà?"
      ],
      "o": [
       {
        "l": [
         "我要雞腿的，多少錢？",
         "Wǒ yào jī tuǐ de, duō shǎo qián?",
         "Mình lấy đùi gà, bao nhiêu tiền?"
        ],
        "r": [
         "一百二，等一下再給我！",
         "Yì bǎi èr, děng yí xià zài gěi wǒ!",
         "Một trăm hai, lát đưa mình cũng được!"
        ]
       },
       {
        "l": [
         "我不吃肉，有青菜的嗎？",
         "Wǒ bù chī ròu, yǒu qīng cài de ma?",
         "Mình không ăn thịt, có loại rau không?"
        ],
        "r": [
         "安啦，有，我幫你買！",
         "Ān la, yǒu, wǒ bāng nǐ mǎi!",
         "Yên tâm, có, mình mua giúp!"
        ]
       },
       {
        "l": [
         "我要還是。",
         "Wǒ yào hái shì.",
         "Mình lấy \"hay là\"."
        ],
        "r": [
         "拜託，「還是」不能吃啦！",
         "Bài tuō, “hái shì” bù néng chī la!",
         "Trời ơi, \"hay là\" không ăn được đâu!"
        ],
        "why": "A 還是 B: phải chọn A hoặc B."
       }
      ]
     },
     "B2": {
      "l": [
       "救命，離中午還有二十分鐘，我的胃已經開始抗議了！我要揪團訂便當，招牌排骨還是滷雞腿？滿十個就送飲料喔！",
       "Jiù mìng, lí zhōng wǔ hái yǒu èr shí fēn zhōng, wǒ de wèi yǐ jīng kāi shǐ kàng yì le! Wǒ yào jiū tuán dìng biàn dāng, zhāo pái pái gǔ hái shì lǔ jī tuǐ? Mǎn shí ge jiù sòng yǐn liào o!",
       "Cứu với, còn hai mươi phút nữa mới tới trưa mà dạ dày mình biểu tình rồi! Mình gom đơn đặt cơm hộp, sườn đặc biệt hay đùi gà kho? Đủ mười phần tặng nước nhé!"
      ],
      "o": [
       {
        "l": [
         "算我一份，滷雞腿，飯少一點，錢我先轉給你。",
         "Suàn wǒ yí fèn, lǔ jī tuǐ, fàn shǎo yì diǎn, qián wǒ xiān zhuǎn gěi nǐ.",
         "Tính mình một phần, đùi gà kho, ít cơm, tiền mình chuyển trước cho cậu."
        ],
        "r": [
         "爽快！我就喜歡跟這種人當同事！",
         "Shuǎng kuài! Wǒ jiù xǐ huān gēn zhè zhǒng rén dāng tóng shì!",
         "Sảng khoái! Mình thích làm đồng nghiệp với người như vậy!"
        ]
       },
       {
        "l": [
         "我吃素，不知道這家有沒有不加蔥蒜的？",
         "Wǒ chī sù, bù zhī dào zhè jiā yǒu méi yǒu bù jiā cōng suàn de?",
         "Mình ăn chay, không biết quán này có loại không hành tỏi không?"
        ],
        "r": [
         "安啦，我幫你問，有全素的！",
         "Ān la, wǒ bāng nǐ wèn, yǒu quán sù de!",
         "Yên tâm, mình hỏi giúp, có loại chay hoàn toàn!"
        ]
       },
       {
        "l": [
         "抗議？你的胃要去總統府嗎？",
         "Kàng yì? Nǐ de wèi yào qù zǒng tǒng fǔ ma?",
         "Biểu tình? Dạ dày cậu định ra phủ tổng thống à?"
        ],
        "r": [
         "哈哈哈，它只想去便當店啦！",
         "Hā hā hā, tā zhǐ xiǎng qù biàn dāng diàn la!",
         "Ha ha ha, nó chỉ muốn ra quán cơm hộp thôi!"
        ],
        "why": "胃在抗議 là cách nói vui: bụng đói kêu réo."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "歡迎光臨～！咦，阿寶？好久不見耶！你怎麼來了？",
       "Huān yíng guāng lín! Yí, Ā Bǎo? Hǎo jiǔ bú jiàn ye! Nǐ zěn me lái le?",
       "Chào mừng~! Ơ, A Bảo? Lâu quá không gặp! Sao cậu tới đây?"
      ],
      "o": [
       {
        "l": [
         "好久不見！其實，我是來工作的。",
         "Hǎo jiǔ bú jiàn! Qí shí, wǒ shì lái gōng zuò de.",
         "Lâu quá không gặp! Thật ra, mình tới vì công việc."
        ],
        "r": [
         "喔……是那個大樓的事嗎？……謝謝你告訴我。",
         "O… shì nà ge dà lóu de shì ma?… xiè xie nǐ gào sù wǒ.",
         "Ồ… là chuyện tòa nhà đó à? …Cảm ơn cậu cho mình biết."
        ]
       },
       {
        "l": [
         "沒什麼，我只是走一走。",
         "Méi shén me, wǒ zhǐ shì zǒu yì zǒu.",
         "Không có gì, mình chỉ đi dạo thôi."
        ],
        "r": [
         "真的嗎？可是你拿著這條街的地圖耶。",
         "Zhēn de ma? Kě shì nǐ ná zhe zhè tiáo jiē de dì tú ye.",
         "Thật không? Nhưng cậu đang cầm bản đồ con phố này mà."
        ],
        "why": "Câu đúng, nhưng lời nói dối bị lộ ngay, và Tiểu Tình bớt tin bạn."
       },
       {
        "l": [
         "我不見了。",
         "Wǒ bú jiàn le.",
         "Mình biến mất rồi."
        ],
        "r": [
         "蛤？你在這裡啊！",
         "Há? Nǐ zài zhè lǐ a!",
         "Hả? Cậu ở đây mà!"
        ],
        "why": "好久不見 là \"lâu rồi không gặp\". Còn 我不見了 là \"tôi biến mất rồi\"."
       }
      ]
     },
     "B2": {
      "l": [
       "歡迎光臨～！等等，阿寶？！哇，畢業以後就沒你的消息了耶！穿得這麼正式，今天是哪陣風把你吹來的？",
       "Huān yíng guāng lín! Děng děng, Ā Bǎo?! Wā, bì yè yǐ hòu jiù méi nǐ de xiāo xī le ye! Chuān de zhè me zhèng shì, jīn tiān shì nǎ zhèn fēng bǎ nǐ chuī lái de?",
       "Chào mừng~! Khoan, A Bảo?! Oa, tốt nghiệp xong là bặt tin cậu luôn! Ăn mặc trang trọng thế, hôm nay gió nào thổi cậu tới vậy?"
      ],
      "o": [
       {
        "l": [
         "真的好久不見。老實說，我是代表公司來的，這件事我不想瞞妳。",
         "Zhēn de hǎo jiǔ bú jiàn. Lǎo shí shuō, wǒ shì dài biǎo gōng sī lái de, zhè jiàn shì wǒ bù xiǎng mán nǐ.",
         "Lâu thật rồi. Nói thật, mình đại diện công ty tới, chuyện này mình không muốn giấu cậu."
        ],
        "r": [
         "……是要拆這條街的那家公司喔？……好，至少你沒有騙我。",
         "… shì yào chāi zhè tiáo jiē de nà jiā gōng sī o?… hǎo, zhì shǎo nǐ méi yǒu piàn wǒ.",
         "…Là công ty định phá con phố này hả? …Được, ít nhất cậu không lừa mình."
        ]
       },
       {
        "l": [
         "沒有啦，剛好在附近辦事，順路進來坐坐。",
         "Méi yǒu la, gāng hǎo zài fù jìn bàn shì, shùn lù jìn lái zuò zuò.",
         "Không có gì, tiện làm việc gần đây, ghé vào ngồi chút."
        ],
        "r": [
         "順路？那你手上那張畫滿紅圈的地圖是什麼？",
         "Shùn lù? Nà nǐ shǒu shàng nà zhāng huà mǎn hóng quān de dì tú shì shén me?",
         "Tiện đường? Vậy tấm bản đồ khoanh đỏ đầy trên tay cậu là gì?"
        ],
        "why": "Nói dối người quen cũ rồi bị lộ ngay thì mất lòng tin. Nói thật nhưng nhẹ nhàng: 老實說，……."
       },
       {
        "l": [
         "今天沒什麼風，天氣預報說的。",
         "Jīn tiān méi shén me fēng, tiān qì yù bào shuō de.",
         "Hôm nay không có gió mấy, dự báo thời tiết nói vậy."
        ],
        "r": [
         "哈哈，你還是一樣呆耶！",
         "Hā hā, nǐ hái shì yí yàng dāi ye!",
         "Ha ha, cậu vẫn ngố y như xưa!"
        ],
        "why": "哪陣風把你吹來的 là câu đón người lâu ngày mới gặp, không hỏi về gió."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你是那家公司的人？不要說了。我不賣。",
       "Nǐ shì nà jiā gōng sī de rén? Bú yào shuō le. Wǒ bú mài.",
       "Cậu là người của công ty đó? Đừng nói nữa. Tôi không bán."
      ],
      "o": [
       {
        "l": [
         "我不是來買的，我想聽您說。",
         "Wǒ bú shì lái mǎi de, wǒ xiǎng tīng nín shuō.",
         "Cháu không tới để mua, cháu muốn nghe chú nói."
        ],
        "r": [
         "……坐。喝什麼？",
         "… zuò. Hē shén me?",
         "…Ngồi đi. Uống gì?"
        ]
       },
       {
        "l": [
         "可是，我們可以給很多錢。",
         "Kě shì, wǒ mén kě yǐ gěi hěn duō qián.",
         "Nhưng bên cháu trả được nhiều tiền lắm."
        ],
        "r": [
         "你覺得，什麼都可以買？",
         "Nǐ jué de, shén me dōu kě yǐ mǎi?",
         "Cậu nghĩ cái gì cũng mua được à?"
        ],
        "why": "Người ta vừa từ chối mà nói ngay chuyện tiền sẽ làm căng thêm. Lắng nghe trước: 我想聽您說."
       },
       {
        "l": [
         "我也不賣。",
         "Wǒ yě bú mài.",
         "Cháu cũng không bán."
        ],
        "r": [
         "你要賣什麼？",
         "Nǐ yào mài shén me?",
         "Cậu bán cái gì?"
        ],
        "why": "賣 (mài, bán) và 買 (mǎi, mua) rất dễ nhầm. Bạn là bên muốn mua."
       }
      ]
     },
     "B2": {
      "l": [
       "那家公司派來的？回去告訴你們經理，不必再浪費脣舌了。這家店，多少錢都不賣。",
       "Nà jiā gōng sī pài lái de? Huí qù gào sù nǐ mén jīng lǐ, bú bì zài làng fèi chún shé le. Zhè jiā diàn, duō shǎo qián dōu bú mài.",
       "Công ty đó phái tới à? Về nói với quản lý các cậu, không cần phí lời nữa. Quán này, bao nhiêu cũng không bán."
      ],
      "o": [
       {
        "l": [
         "您誤會了，我今天不談價錢，只想聽聽您為什麼這麼堅持。",
         "Nín wù huì le, wǒ jīn tiān bù tán jià qián, zhǐ xiǎng tīng ting nín wèi shén me zhè me jiān chí.",
         "Chú hiểu lầm rồi, hôm nay cháu không bàn giá, chỉ muốn nghe vì sao chú kiên quyết như vậy."
        ],
        "r": [
         "……頭一次有人這樣問。坐吧。喝什麼？",
         "… tóu yí cì yǒu rén zhè yàng wèn. Zuò ba. Hē shén me?",
         "…Lần đầu có người hỏi thế. Ngồi đi. Uống gì?"
        ]
       },
       {
        "l": [
         "請您再考慮一下，這個價錢已經高於行情了。",
         "Qǐng nín zài kǎo lǜ yí xià, zhè ge jià qián yǐ jīng gāo yú háng qíng le.",
         "Xin chú cân nhắc thêm, giá này đã cao hơn thị trường rồi."
        ],
        "r": [
         "你以為，人情也有行情？",
         "Nǐ yǐ wéi, rén qíng yě yǒu háng qíng?",
         "Cậu tưởng tình người cũng có giá thị trường à?"
        ],
        "why": "Vừa bị từ chối mà lại nói về 行情 (giá thị trường) sẽ làm căng thêm. Hãy hỏi lý do trước."
       },
       {
        "l": [
         "多少錢都不賣？那免費可以嗎？",
         "Duō shǎo qián dōu bú mài? Nà miǎn fèi kě yǐ ma?",
         "Bao nhiêu cũng không bán? Vậy miễn phí được không ạ?"
        ],
        "r": [
         "……門在那邊。",
         "… mén zài nà biān.",
         "…Cửa ở đằng kia."
        ],
        "why": "多少錢都不賣 = trả bao nhiêu cũng không bán. Đùa lúc này là thiếu tôn trọng."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "有一位老先生，每個星期五都在這裡等女兒，等了五年。店沒有了，他女兒去哪裡找他？",
       "Yǒu yí wèi lǎo xiān shēng, měi ge xīng qí wǔ dōu zài zhè lǐ děng nǚ ér, děng le wǔ nián. Diàn méi yǒu le, tā nǚ ér qù nǎ lǐ zhǎo tā?",
       "Có một ông cụ, thứ Sáu nào cũng ở đây đợi con gái, đợi năm năm rồi. Quán không còn, con gái ông tìm ông ở đâu?"
      ],
      "o": [
       {
        "l": [
         "我可以把這件事寫在報告裡嗎？",
         "Wǒ kě yǐ bǎ zhè jiàn shì xiě zài bào gào lǐ ma?",
         "Cháu viết chuyện này vào báo cáo được không ạ?"
        ],
        "r": [
         "可以。不要寫他的名字。",
         "Kě yǐ. Bú yào xiě tā de míng zì.",
         "Được. Đừng viết tên ông ấy."
        ]
       },
       {
        "l": [
         "謝謝您告訴我，我們都不知道。",
         "Xiè xie nín gào sù wǒ, wǒ mén dōu bù zhī dào.",
         "Cảm ơn chú cho cháu biết, bên cháu không ai biết cả."
        ],
        "r": [
         "現在，你知道了。",
         "Xiàn zài, nǐ zhī dào le.",
         "Giờ thì cậu biết rồi."
        ]
       },
       {
        "l": [
         "他可以去別的咖啡館等。",
         "Tā kě yǐ qù bié de kā fēi guǎn děng.",
         "Ông ấy đợi ở quán khác cũng được mà."
        ],
        "r": [
         "他女兒只知道這一家。",
         "Tā nǚ ér zhǐ zhī dào zhè yì jiā.",
         "Con gái ông ấy chỉ biết quán này."
        ],
        "why": "Câu đúng nhưng vô tâm, và bỏ lỡ ý chính của câu chuyện."
       }
      ]
     },
     "B2": {
      "l": [
       "窗邊那個位子，五年來每個星期五都坐著同一位老先生，等他離家的女兒。你們把店拆了，將來她要是回頭，該往哪裡找？",
       "Chuāng biān nà ge wèi zi, wǔ nián lái měi ge xīng qí wǔ dōu zuò zhe tóng yí wèi lǎo xiān shēng, děng tā lí jiā de nǚ ér. Nǐ mén bǎ diàn chāi le, jiāng lái tā yào shì huí tóu, gāi wǎng nǎ lǐ zhǎo?",
       "Chỗ cạnh cửa sổ kia, năm năm nay thứ Sáu nào cũng là cùng một ông cụ ngồi, đợi cô con gái bỏ nhà đi. Các cậu phá quán rồi, mai này nếu cô ấy quay về thì biết tìm ở đâu?"
      ],
      "o": [
       {
        "l": [
         "這樣的事，數字是看不出來的。您願意讓我寫進報告裡嗎？",
         "Zhè yàng de shì, shù zì shì kàn bù chū lái de. Nín yuàn yì ràng wǒ xiě jìn bào gào lǐ ma?",
         "Những chuyện thế này, con số không cho thấy được. Chú có bằng lòng để cháu viết vào báo cáo không ạ?"
        ],
        "r": [
         "寫吧。名字就別提了，給他留點面子。",
         "Xiě ba. Míng zì jiù bié tí le, gěi tā liú diǎn miàn zi.",
         "Viết đi. Tên thì đừng nhắc, giữ thể diện cho ông ấy."
        ]
       },
       {
        "l": [
         "我們在辦公室裡畫圖的時候，從來沒有人想過這一點。",
         "Wǒ mén zài bàn gōng shì lǐ huà tú de shí hòu, cóng lái méi yǒu rén xiǎng guò zhè yì diǎn.",
         "Lúc vẽ bản thiết kế trong văn phòng, chưa ai từng nghĩ tới điều này."
        ],
        "r": [
         "現在，有一個人想過了。",
         "Xiàn zài, yǒu yí ge rén xiǎng guò le.",
         "Giờ thì có một người nghĩ tới rồi."
        ]
       },
       {
        "l": [
         "五年都沒回來，應該是不會回來了吧。",
         "Wǔ nián dōu méi huí lái, yīng gāi shì bú huì huí lái le ba.",
         "Năm năm không về, chắc là không về nữa đâu."
        ],
        "r": [
         "……這句話，你別在他面前說。",
         "… zhè jù huà, nǐ bié zài tā miàn qián shuō.",
         "…Câu đó, cậu đừng nói trước mặt ông ấy."
        ],
        "why": "Phán đoán lạnh lùng về nỗi đau của người khác. Hãy ghi nhận câu chuyện trước."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "嘿，五點了，怎麼樣？老闆說好了嗎？經理一直問我！",
       "Hēi, wǔ diǎn le, zěn me yàng? Lǎo bǎn shuō hǎo le ma? Jīng lǐ yì zhí wèn wǒ!",
       "Ê, năm giờ rồi, sao rồi? Ông chủ đồng ý chưa? Quản lý cứ hỏi mình!"
      ],
      "o": [
       {
        "l": [
         "還沒，這件事不簡單。",
         "Hái méi, zhè jiàn shì bù jiǎn dān.",
         "Chưa, chuyện này không đơn giản."
        ],
        "r": [
         "這樣喔……好啦，你先回來。",
         "Zhè yàng o… hǎo la, nǐ xiān huí lái.",
         "Vậy à… thôi, cậu về trước đi."
        ]
       },
       {
        "l": [
         "他應該會說好吧。",
         "Tā yīng gāi huì shuō hǎo ba.",
         "Chắc ông ấy sẽ đồng ý."
        ],
        "r": [
         "拜託，「應該」？我要跟經理說耶！",
         "Bài tuō, “yīng gāi”? Wǒ yào gēn jīng lǐ shuō ye!",
         "Trời ơi, \"chắc\"? Mình phải báo quản lý đó!"
        ],
        "why": "Chuyện công việc mà đoán mò dễ gây rắc rối. Nói đúng tình trạng: 還沒."
       },
       {
        "l": [
         "他說咖啡很好喝。",
         "Tā shuō kā fēi hěn hǎo hē.",
         "Ông ấy nói cà phê ngon."
        ],
        "r": [
         "拜託，我是問房子的事啦！",
         "Bài tuō, wǒ shì wèn fáng zi de shì la!",
         "Trời ơi, mình hỏi chuyện căn nhà cơ!"
        ],
        "why": "說好了嗎 ở đây = đã đồng ý chưa. Tiểu Kiệt hỏi về việc bán quán."
       }
      ]
     },
     "B2": {
      "l": [
       "嘿，都五點了，戰況如何？老闆有沒有鬆口？經理一個小時內問了我四次，我快招架不住了！",
       "Hēi, dōu wǔ diǎn le, zhàn kuàng rú hé? Lǎo bǎn yǒu méi yǒu sōng kǒu? Jīng lǐ yí ge xiǎo shí nèi wèn le wǒ sì cì, wǒ kuài zhāo jià bú zhù le!",
       "Ê, năm giờ rồi, chiến sự sao rồi? Ông chủ có xuôi chút nào không? Trong một tiếng quản lý hỏi mình bốn lần, mình sắp đỡ không nổi rồi!"
      ],
      "o": [
       {
        "l": [
         "還沒鬆口，而且我發現，事情遠比計畫書上寫的複雜。",
         "Hái méi sōng kǒu, ér qiě wǒ fā xiàn, shì qíng yuǎn bǐ jì huà shū shàng xiě de fù zá.",
         "Chưa xuôi, với lại mình phát hiện chuyện phức tạp hơn nhiều so với trong bản kế hoạch."
        ],
        "r": [
         "這樣喔……我先幫你擋一下，回來再從長計議。",
         "Zhè yàng o… wǒ xiān bāng nǐ dǎng yí xià, huí lái zài cóng zhǎng jì yì.",
         "Vậy à… mình đỡ giúp cậu trước, về rồi tính kỹ sau."
        ]
       },
       {
        "l": [
         "差不多了啦，你就跟經理說沒問題。",
         "Chà bù duō le la, nǐ jiù gēn jīng lǐ shuō méi wèn tí.",
         "Gần xong rồi, cậu cứ nói với quản lý là ổn."
        ],
        "r": [
         "拜託，到時候沒簽成，倒楣的是我耶！",
         "Bài tuō, dào shí hòu méi qiān chéng, dǎo méi de shì wǒ ye!",
         "Trời ơi, tới lúc không ký được thì mình lãnh đủ đó!"
        ],
        "why": "Báo tin tốt khi chưa có gì chắc chắn sẽ làm hại đồng nghiệp. Nói thật: 還沒鬆口."
       },
       {
        "l": [
         "他的嘴巴很緊，都沒張開。",
         "Tā de zuǐ bā hěn jǐn, dōu méi zhāng kāi.",
         "Miệng ông ấy mím chặt, chẳng mở ra."
        ],
        "r": [
         "哈哈，不是嘴巴，我是問他答不答應啦！",
         "Hā hā, bú shì zuǐ bā, wǒ shì wèn tā dá bù dā yìng la!",
         "Ha ha, không phải cái miệng, mình hỏi ông ấy có đồng ý không cơ!"
        ],
        "why": "鬆口 = chịu nhượng bộ, bớt cứng rắn; không phải mở miệng."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "四點了，你很準時。我看完你的報告了。你為什麼不想拆咖啡館？",
       "Sì diǎn le, nǐ hěn zhǔn shí. Wǒ kàn wán nǐ de bào gào le. Nǐ wèi shén me bù xiǎng chāi kā fēi guǎn?",
       "Bốn giờ rồi, cậu rất đúng giờ. Tôi đọc xong báo cáo của cậu rồi. Vì sao cậu không muốn phá quán cà phê?"
      ],
      "o": [
       {
        "l": [
         "我們可以把咖啡館放在新大樓裡。",
         "Wǒ mén kě yǐ bǎ kā fēi guǎn fàng zài xīn dà lóu lǐ.",
         "Ta có thể đặt quán cà phê trong tòa nhà mới ạ."
        ],
        "r": [
         "……這個想法很新。請再說。",
         "… zhè ge xiǎng fǎ hěn xīn. Qǐng zài shuō.",
         "…Ý này rất mới. Mời nói tiếp."
        ]
       },
       {
        "l": [
         "因為這家店對那裡的人很重要。",
         "Yīn wèi zhè jiā diàn duì nà lǐ de rén hěn zhòng yào.",
         "Vì quán này rất quan trọng với người ở đó."
        ],
        "r": [
         "嗯，這一點很重要。",
         "Ēn, zhè yì diǎn hěn zhòng yào.",
         "Ừm, điểm này quan trọng."
        ]
       },
       {
        "l": [
         "因為咖啡很好喝。",
         "Yīn wèi kā fēi hěn hǎo hē.",
         "Vì cà phê ngon."
        ],
        "r": [
         "只有這樣，不夠。請說重點。",
         "Zhǐ yǒu zhè yàng, bú gòu. Qǐng shuō zhòng diǎn.",
         "Chỉ có thế thì chưa đủ. Hãy nói trọng điểm."
        ],
        "why": "Ý kiến cá nhân chưa đủ thuyết phục cấp trên. Nêu ảnh hưởng: 對……很重要."
       }
      ]
     },
     "B2": {
      "l": [
       "四點整，分秒不差。報告我從頭到尾看了兩遍。你明知公司的立場，為什麼還主張保留咖啡館？請說服我。",
       "Sì diǎn zhěng, fēn miǎo bú chà. Bào gào wǒ cóng tóu dào wěi kàn le liǎng biàn. Nǐ míng zhī gōng sī de lì chǎng, wèi shén me hái zhǔ zhāng bǎo liú kā fēi guǎn? Qǐng shuō fú wǒ.",
       "Đúng bốn giờ, không sai một giây. Báo cáo tôi đọc từ đầu tới cuối hai lượt. Biết rõ lập trường công ty, vì sao cậu vẫn chủ trương giữ quán? Hãy thuyết phục tôi."
      ],
      "o": [
       {
        "l": [
         "拆除與保留並不衝突：讓咖啡館進駐新大樓，反而能成為賣點。",
         "Chāi chú yǔ bǎo liú bìng bù chōng tū: ràng kā fēi guǎn jìn zhù xīn dà lóu, fǎn ér néng chéng wèi mài diǎn.",
         "Phá dỡ và gìn giữ không mâu thuẫn: cho quán vào tòa nhà mới, trái lại còn thành điểm hút khách."
        ],
        "r": [
         "……反而成為賣點。這個角度，我沒想過。請繼續。",
         "… fǎn ér chéng wèi mài diǎn. Zhè ge jiǎo dù, wǒ méi xiǎng guò. Qǐng jì xù.",
         "…Trái lại thành điểm hút khách. Góc nhìn này tôi chưa nghĩ tới. Mời tiếp tục."
        ]
       },
       {
        "l": [
         "一旦引起居民反彈，公司多年累積的形象會毀於一旦。",
         "Yí dàn yǐn qǐ jū mín fǎn tán, gōng sī duō nián lěi jī de xíng xiàng huì huǐ yú yí dàn.",
         "Một khi cư dân phản ứng, hình ảnh công ty gây dựng bao năm sẽ tiêu tan trong chốc lát."
        ],
        "r": [
         "嗯。形象的代價，確實不能不算進去。",
         "Ēn. Xíng xiàng de dài jià, què shí bù néng bú suàn jìn qù.",
         "Ừm. Cái giá về hình ảnh, đúng là không thể không tính vào."
        ]
       },
       {
        "l": [
         "因為我自己很喜歡那裡的氣氛。",
         "Yīn wèi wǒ zì jǐ hěn xǐ huān nà lǐ de qì fēn.",
         "Vì bản thân tôi rất thích không khí ở đó."
        ],
        "r": [
         "個人喜好，說服不了董事會。請說重點。",
         "Ge rén xǐ hào, shuō fú bù liǎo dǒng shì huì. Qǐng shuō zhòng diǎn.",
         "Sở thích cá nhân không thuyết phục được hội đồng quản trị. Hãy nói trọng điểm."
        ],
        "why": "Lý do cần gắn với lợi ích công ty: 賣點 (điểm hút khách), 形象 (hình ảnh)."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "總經理看了，可能會不高興。",
       "Zǒng jīng lǐ kàn le, kě néng huì bù gāo xìng.",
       "Tổng giám đốc xem xong có thể sẽ không vui."
      ],
      "o": [
       {
        "l": [
         "我知道，可是我覺得我是對的。",
         "Wǒ zhī dào, kě shì wǒ jué de wǒ shì duì de.",
         "Tôi biết, nhưng tôi thấy mình đúng."
        ],
        "r": [
         "……好。",
         "… hǎo.",
         "…Được."
        ]
       },
       {
        "l": [
         "那我再寫一個，讓他選。",
         "Nà wǒ zài xiě yí ge, ràng tā xuǎn.",
         "Vậy tôi viết thêm một phương án, để ông ấy chọn."
        ],
        "r": [
         "……聰明。",
         "… cōng míng.",
         "…Thông minh."
        ]
       },
       {
        "l": [
         "他高興不高興，跟我沒關係。",
         "Tā gāo xìng bù gāo xìng, gēn wǒ méi guān xi.",
         "Ông ấy vui hay không chẳng liên quan tới tôi."
        ],
        "r": [
         "有關係。他是總經理。",
         "Yǒu guān xì. Tā shì zǒng jīng lǐ.",
         "Có liên quan đấy. Ông ấy là tổng giám đốc."
        ],
        "why": "跟我沒關係 nghe rất vô trách nhiệm. Nói 我知道 rồi nêu cách làm của mình."
       }
      ]
     },
     "B2": {
      "l": [
       "我得提醒你，這份報告一旦往上送，等於是跟總經理唱反調。後果，你想清楚了嗎？",
       "Wǒ de tí xǐng nǐ, zhè fèn bào gào yí dàn wǎng shàng sòng, děng yú shì gēn zǒng jīng lǐ chàng fǎn diào. Hòu guǒ, nǐ xiǎng qīng chu le ma?",
       "Tôi phải nhắc cậu, báo cáo này một khi trình lên thì chẳng khác nào hát ngược giọng với tổng giám đốc. Hậu quả, cậu nghĩ kỹ chưa?"
      ],
      "o": [
       {
        "l": [
         "想清楚了。既然是我提出來的，我就會承擔到底。",
         "Xiǎng qīng chu le. Jì rán shì wǒ tí chū lái de, wǒ jiù huì chéng dān dào dǐ.",
         "Tôi nghĩ kỹ rồi. Đã là tôi nêu ra thì tôi sẽ chịu trách nhiệm tới cùng."
        ],
        "r": [
         "……年輕，真好。",
         "… nián qīng, zhēn hǎo.",
         "…Tuổi trẻ thật tốt."
        ]
       },
       {
        "l": [
         "與其唱反調，不如提供選擇：我準備兩個方案，由他決定。",
         "Yǔ qí chàng fǎn diào, bù rú tí gōng xuǎn zé: wǒ zhǔn bèi liǎng ge fāng àn, yóu tā jué dìng.",
         "Thay vì hát ngược giọng, chi bằng đưa ra lựa chọn: tôi chuẩn bị hai phương án, để ông ấy quyết."
        ],
        "r": [
         "……進可攻，退可守。不錯。",
         "… jìn kě gōng, tuì kě shǒu. Bú cuò.",
         "…Tiến có thể đánh, lui có thể giữ. Khá lắm."
        ]
       },
       {
        "l": [
         "我不會唱歌，唱反調更不會。",
         "Wǒ bú huì chàng gē, chàng fǎn diào gèng bú huì.",
         "Tôi không biết hát, hát ngược giọng lại càng không."
        ],
        "r": [
         "……我指的是，跟他意見相反。",
         "… wǒ zhǐ de shì, gēn tā yì jiàn xiāng fǎn.",
         "…Ý tôi là trái ý ông ấy."
        ],
        "why": "唱反調 = cố tình nói ngược, trái ý. Không liên quan tới ca hát."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "很好。下個月開會，請你上台說。",
       "Hěn hǎo. Xià ge yuè kāi huì, qǐng nǐ shàng tái shuō.",
       "Rất tốt. Tháng sau họp, mời cậu lên trình bày."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "很好。下個月向總經理簡報，就由你主講。準備得充分一點，我會坐在第一排。",
       "Hěn hǎo. Xià ge yuè xiàng zǒng jīng lǐ jiǎn bào, jiù yóu nǐ zhǔ jiǎng. Zhǔn bèi de chōng fèn yì diǎn, wǒ huì zuò zài dì yī pái.",
       "Rất tốt. Tháng sau thuyết trình với tổng giám đốc, cậu là người nói chính. Chuẩn bị cho kỹ, tôi sẽ ngồi hàng đầu."
      ],
      "o": []
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "兩個……可以。星期一以前給我。",
       "Liǎng ge… kě yǐ. Xīng qí yī yǐ qián gěi wǒ.",
       "Hai phương án… được. Trước thứ Hai đưa tôi."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "兩個方案並陳……可以。星期一上班以前，我要看到完整的版本。",
       "Liǎng ge fāng àn bìng chén… kě yǐ. Xīng qí yī shàng bān yǐ qián, wǒ yào kàn dào wán zhěng de bǎn běn.",
       "Trình cả hai phương án… được. Trước giờ làm thứ Hai, tôi muốn thấy bản hoàn chỉnh."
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你要去台南嗎？你有票嗎？",
       "Nǐ yào qù Tái Nán ma? Nǐ yǒu piào ma?",
       "Bạn đi Đài Nam à? Có vé chưa?"
      ],
      "o": [
       {
        "l": [
         "還沒有，要在哪裡買？",
         "Hái méi yǒu, yào zài nǎ lǐ mǎi?",
         "Chưa có, mua ở đâu?"
        ],
        "r": [
         "在車站買，或是用手機買！",
         "Zài chē zhàn mǎi, huò shì yòng shǒu jī mǎi!",
         "Mua ở ga, hoặc mua bằng điện thoại!"
        ]
       },
       {
        "l": [
         "沒有，我現在去買。",
         "Méi yǒu, wǒ xiàn zài qù mǎi.",
         "Chưa, giờ mình đi mua."
        ],
        "r": [
         "好！快一點，高鐵不等人！",
         "Hǎo! Kuài yì diǎn, gāo tiě bù děng rén!",
         "Được! Nhanh lên, tàu cao tốc không đợi ai đâu!"
        ]
       },
       {
        "l": [
         "我有五十張票。",
         "Wǒ yǒu wǔ shí zhāng piào.",
         "Mình có năm mươi vé."
        ],
        "r": [
         "哈哈哈，你一個人要坐五十個位子嗎？",
         "Hā hā hā, nǐ yí ge rén yào zuò wǔ shí ge wèi zi ma?",
         "Ha ha ha, một mình bạn ngồi năm mươi chỗ à?"
        ],
        "why": "票 đếm bằng 張, đi một mình chỉ cần 一張票."
       }
      ]
     },
     "B2": {
      "l": [
       "欸，你還真的要殺去台南喔？週末的高鐵超難買，票搶到了沒？",
       "Èi, nǐ hái zhēn de yào shā qù Tái Nán o? Zhōu mò de gāo tiě chāo nán mǎi, piào qiǎng dào le méi?",
       "Ê, bạn định phi xuống Đài Nam thật hả? Vé tàu cao tốc cuối tuần siêu khó mua, giành được chưa?"
      ],
      "o": [
       {
        "l": [
         "對號座都賣完了，不知道自由座來不來得及。",
         "Duì hào zuò dōu mài wán le, bù zhī dào zì yóu zuò lái bù lái de jí.",
         "Vé có số ghế hết sạch rồi, không biết ghế tự do có kịp không."
        ],
        "r": [
         "一定可以啦！早點去排隊，頂多站一下！",
         "Yí dìng kě yǐ la! Zǎo diǎn qù pái duì, dǐng duō zhàn yí xià!",
         "Chắc chắn được! Đi xếp hàng sớm, cùng lắm đứng một lát!"
        ]
       },
       {
        "l": [
         "正要去車站碰碰運氣，聽說偶爾會有人退票。",
         "Zhèng yào qù chē zhàn pèng pèng yùn qì, tīng shuō ǒu ěr huì yǒu rén tuì piào.",
         "Mình đang định ra ga thử vận may, nghe nói thỉnh thoảng có người trả vé."
        ],
        "r": [
         "讚！祝你好運，有消息要第一個跟我說喔！",
         "Zàn! Zhù nǐ hǎo yùn, yǒu xiāo xī yào dì yī ge gēn wǒ shuō o!",
         "Tuyệt! Chúc may mắn, có tin gì phải báo mình đầu tiên nhé!"
        ]
       },
       {
        "l": [
         "我不會殺人，你別亂說！",
         "Wǒ bú huì shā rén, nǐ bié luàn shuō!",
         "Mình không giết người, đừng nói bậy!"
        ],
        "r": [
         "哈哈哈，「殺去」就是衝過去的意思啦！",
         "Hā hā hā, “shā qù” jiù shì chōng guò qù de yì si la!",
         "Ha ha ha, \"sát tới\" nghĩa là phi tới đó thôi!"
        ],
        "why": "殺去 + nơi chốn là cách nói vui của giới trẻ: lao tới, phi tới ngay."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，您要去哪裡？",
       "Nín hǎo, nín yào qù nǎ lǐ?",
       "Xin chào, quý khách đi đâu ạ?"
      ],
      "o": [
       {
        "l": [
         "我要去台南，一張票，謝謝。",
         "Wǒ yào qù Tái Nán, yì zhāng piào, xiè xie.",
         "Tôi đi Đài Nam, một vé, cảm ơn."
        ],
        "r": [
         "好的，台南，一張。",
         "Hǎo de, Tái Nán, yì zhāng.",
         "Vâng, Đài Nam, một vé."
        ]
       },
       {
        "l": [
         "去台南，再回台北，兩張票。",
         "Qù Tái Nán, zài huí Tái Běi, liǎng zhāng piào.",
         "Đi Đài Nam, rồi về Đài Bắc, hai vé."
        ],
        "r": [
         "好的，去一張，回來一張。",
         "Hǎo de, qù yì zhāng, huí lái yì zhāng.",
         "Vâng, một vé đi, một vé về."
        ]
       },
       {
        "l": [
         "我要去廁所。",
         "Wǒ yào qù cè suǒ.",
         "Tôi muốn đi nhà vệ sinh."
        ],
        "r": [
         "廁所在那邊。請問您要坐車到哪裡呢？",
         "Cè suǒ zài nà biān. Qǐng wèn nín yào zuò chē dào nǎ lǐ ne?",
         "Nhà vệ sinh ở đằng kia. Xin hỏi quý khách đi tàu tới đâu ạ?"
        ],
        "why": "Ở quầy vé, 您要去哪裡 hỏi ga đến. Đáp 我要去台南."
       }
      ]
     },
     "B2": {
      "l": [
       "您好，請問要到哪一站？需要對號座，還是自由座？",
       "Nín hǎo, qǐng wèn yào dào nǎ yí zhàn? Xū yào duì hào zuò, hái shì zì yóu zuò?",
       "Xin chào, quý khách tới ga nào ạ? Cần ghế có số hay ghế tự do ạ?"
      ],
      "o": [
       {
        "l": [
         "到台南，單程，有對號座的話優先，謝謝。",
         "Dào Tái Nán, dān chéng, yǒu duì hào zuò de huà yōu xiān, xiè xie.",
         "Tới Đài Nam, một chiều, ưu tiên ghế có số nếu còn, cảm ơn."
        ],
        "r": [
         "您運氣真好，剛好有人退了一張。",
         "Nín yùn qì zhēn hǎo, gāng hǎo yǒu rén tuì le yì zhāng.",
         "Quý khách may thật, vừa có người trả một vé."
        ]
       },
       {
        "l": [
         "台南來回，回程的時間還沒確定，可以之後再劃位嗎？",
         "Tái Nán lái huí, huí chéng de shí jiān hái méi què dìng, kě yǐ zhī hòu zài huà wèi ma?",
         "Đài Nam khứ hồi, giờ về chưa chắc, có thể chọn chỗ sau được không ạ?"
        ],
        "r": [
         "可以的，回程請在發車前到櫃檯或機器辦理。",
         "Kě yǐ de, huí chéng qǐng zài fā chē qián dào guì tái huò jī qì bàn lǐ.",
         "Được ạ, chiều về xin làm ở quầy hoặc máy trước giờ tàu chạy."
        ]
       },
       {
        "l": [
         "我要自由，不要對號。",
         "Wǒ yào zì yóu, bú yào duì hào.",
         "Tôi cần tự do, không cần số."
        ],
        "r": [
         "呵呵，好的，自由座。那請問是到哪一站呢？",
         "Hē hē, hǎo de, zì yóu zuò. Nà qǐng wèn shì dào nǎ yí zhàn ne?",
         "Hì hì, vâng, ghế tự do. Vậy quý khách tới ga nào ạ?"
        ],
        "why": "Phải nói đủ 自由座 (ghế tự do) và ga đến: 到台南，自由座."
       }
      ]
     }
    }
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
    "pl": "Ga Đài Bắc",
    "lv": {
     "A2": {
      "l": [
       "十點四十六分開車。您想坐窗邊嗎？",
       "Shí diǎn sì shí liù fēn kāi chē. Nín xiǎng zuò chuāng biān ma?",
       "Tàu chạy lúc mười giờ bốn mươi sáu. Quý khách muốn ngồi cạnh cửa sổ không?"
      ],
      "o": [
       {
        "l": [
         "好，我想看外面。",
         "Hǎo, wǒ xiǎng kàn wài miàn.",
         "Vâng, tôi muốn nhìn ra ngoài."
        ],
        "r": [
         "好的，請早一點上車。",
         "Hǎo de, qǐng zǎo yì diǎn shàng chē.",
         "Vâng, xin lên tàu sớm một chút."
        ]
       },
       {
        "l": [
         "哪裡都可以。",
         "Nǎ lǐ dōu kě yǐ.",
         "Chỗ nào cũng được."
        ],
        "r": [
         "好的，這是您的票。",
         "Hǎo de, zhè shì nín de piào.",
         "Vâng, đây là vé của quý khách."
        ]
       },
       {
        "l": [
         "不好，窗戶很冷。",
         "Bù hǎo, chuāng hù hěn lěng.",
         "Không, cửa sổ lạnh lắm."
        ],
        "r": [
         "好的，那要坐哪裡呢？走道可以嗎？",
         "Hǎo de, nà yào zuò nǎ lǐ ne? Zǒu dào kě yǐ ma?",
         "Vâng, vậy quý khách ngồi đâu ạ? Cạnh lối đi được không?"
        ],
        "why": "Không sai, nhưng nên nói chỗ mình muốn: 我想坐走道."
       }
      ]
     },
     "B2": {
      "l": [
       "最近一班是十點四十六分發車，目前只剩靠窗的單人座，以及靠走道的雙人座，您偏好哪一種？",
       "Zuì jìn yì bān shì shí diǎn sì shí liù fēn fā chē, mù qián zhǐ shèng kào chuāng de dān rén zuò, yǐ jí kào zǒu dào de shuāng rén zuò, nín piān hǎo nǎ yì zhǒng?",
       "Chuyến gần nhất chạy lúc mười giờ bốn mươi sáu, hiện chỉ còn một ghế đơn cạnh cửa sổ và ghế đôi cạnh lối đi, quý khách thích loại nào ạ?"
      ],
      "o": [
       {
        "l": [
         "靠窗好了，難得南下，想沿路看看風景。",
         "Kào chuāng hǎo le, nán de nán xià, xiǎng yán lù kàn kan fēng jǐng.",
         "Cạnh cửa sổ vậy, hiếm khi xuống miền Nam, tôi muốn ngắm cảnh dọc đường."
        ],
        "r": [
         "好的，過了苗栗以後，景色特別好。",
         "Hǎo de, guò le miáo lì yǐ hòu, jǐng sè tè bié hǎo.",
         "Vâng, qua Miêu Lật rồi cảnh đặc biệt đẹp."
        ]
       },
       {
        "l": [
         "靠走道吧，進出比較方便。",
         "Kào zǒu dào ba, jìn chū bǐ jiào fāng biàn.",
         "Cạnh lối đi đi, ra vào tiện hơn."
        ],
        "r": [
         "好的，請於發車前十分鐘到月台候車。",
         "Hǎo de, qǐng yú fā chē qián shí fēn zhōng dào yuè tái hòu chē.",
         "Vâng, xin ra sân ga chờ trước giờ tàu chạy mười phút."
        ]
       },
       {
        "l": [
         "我是單身，所以要坐單人座嗎？",
         "Wǒ shì dān shēn, suǒ yǐ yào zuò dān rén zuò ma?",
         "Tôi độc thân nên phải ngồi ghế đơn à?"
        ],
        "r": [
         "呵呵，單身或結婚，坐哪裡都可以喔。",
         "Hē hē, dān shēn huò jié hūn, zuò nǎ lǐ dōu kě yǐ o.",
         "Hì hì, độc thân hay kết hôn đều ngồi đâu cũng được ạ."
        ],
        "why": "單人座 là ghế đơn cho một người, 單身 là độc thân."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "台南到了！您要去哪裡？",
       "Tái Nán dào le! Nín yào qù nǎ lǐ?",
       "Tới Đài Nam rồi! Quý khách đi đâu ạ?"
      ],
      "o": [
       {
        "l": [
         "請問，孔廟怎麼去？",
         "Qǐng wèn, Kǒng Miào zěn me qù?",
         "Cho hỏi, tới Khổng Miếu đi thế nào ạ?"
        ],
        "r": [
         "先坐火車到台南車站，再走二十分鐘。",
         "Xiān zuò huǒ chē dào Tái Nán chē zhàn, zài zǒu èr shí fēn zhōng.",
         "Trước hết đi tàu thường tới ga Đài Nam, rồi đi bộ hai mươi phút."
        ]
       },
       {
        "l": [
         "孔廟很遠嗎？",
         "Kǒng Miào hěn yuǎn ma?",
         "Khổng Miếu có xa không ạ?"
        ],
        "r": [
         "有一點遠，請坐火車去。",
         "Yǒu yì diǎn yuǎn, qǐng zuò huǒ chē qù.",
         "Hơi xa, quý khách nên đi tàu."
        ]
       },
       {
        "l": [
         "我到了，再見！",
         "Wǒ dào le, zài jiàn!",
         "Tôi tới rồi, tạm biệt!"
        ],
        "r": [
         "您要去孔廟嗎？那不是這個門喔。",
         "Nín yào qù Kǒng Miào ma? Nà bú shì zhè ge mén o.",
         "Quý khách đi Khổng Miếu ạ? Không phải cửa này đâu ạ."
        ],
        "why": "Ga cao tốc cách trung tâm khá xa, bạn cần hỏi đường: 請問，孔廟怎麼去？"
       }
      ]
     },
     "B2": {
      "l": [
       "台南站到了。看您在這裡站了一會兒，是不是找不到轉乘的地方？",
       "Tái Nán zhàn dào le. Kàn nín zài zhè lǐ zhàn le yí huì ér, shì bú shì zhǎo bú dào zhuǎn chéng de dì fāng?",
       "Đã tới ga Đài Nam. Thấy quý khách đứng đây một lúc, có phải không tìm thấy chỗ chuyển tàu không ạ?"
      ],
      "o": [
       {
        "l": [
         "對，我要去孔廟附近，搭火車還是坐計程車比較划算？",
         "Duì, wǒ yào qù Kǒng Miào fù jìn, dā huǒ chē hái shì zuò jì chéng chē bǐ jiào huá suàn?",
         "Vâng, tôi tới gần Khổng Miếu, đi tàu hay taxi lợi hơn ạ?"
        ],
        "r": [
         "火車便宜很多，跟著「轉乘台鐵」的指標走就對了。",
         "Huǒ chē pián yi hěn duō, gēn zhe “zhuǎn chéng tái tiě” de zhǐ biāo zǒu jiù duì le.",
         "Đi tàu rẻ hơn nhiều, cứ theo biển \"chuyển tàu Đài Thiết\" là đúng."
        ]
       },
       {
        "l": [
         "是啊，我三點以前要到孔廟旁邊，不曉得來不來得及？",
         "Shì a, wǒ sān diǎn yǐ qián yào dào Kǒng Miào páng biān, bù xiǎo de lái bù lái de jí?",
         "Vâng, trước ba giờ tôi phải tới cạnh Khổng Miếu, không biết có kịp không ạ?"
        ],
        "r": [
         "放心，火車大約半小時一班，綽綽有餘。",
         "Fàng xīn, huǒ chē dà yuē bàn xiǎo shí yì bān, chuò chuò yǒu yú.",
         "Yên tâm, tàu khoảng nửa tiếng một chuyến, dư sức kịp."
        ]
       },
       {
        "l": [
         "我沒有站一會兒，我站很久了。",
         "Wǒ méi yǒu zhàn yí huì ér, wǒ zhàn hěn jiǔ le.",
         "Tôi không đứng một lúc, tôi đứng lâu lắm rồi."
        ],
        "r": [
         "不好意思，讓您久等了。請問您要去哪裡呢？",
         "Bù hǎo yì si, ràng nín jiǔ děng le. Qǐng wèn nín yào qù nǎ lǐ ne?",
         "Xin lỗi để quý khách chờ lâu. Quý khách muốn đi đâu ạ?"
        ],
        "why": "Nhân viên đang ngỏ ý giúp. Nói luôn nơi cần tới: 我要去孔廟附近."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，歡迎光臨！您要找什麼書？",
       "Nín hǎo, huān yíng guāng lín! Nín yào zhǎo shén me shū?",
       "Xin chào, chào mừng quý khách! Quý khách tìm sách gì ạ?"
      ],
      "o": [
       {
        "l": [
         "您好，我找何小蓮小姐。我們三點見面。",
         "Nín hǎo, wǒ zhǎo Hé Xiǎo Lián xiǎo jiě. Wǒ mén sān diǎn jiàn miàn.",
         "Xin chào, tôi tìm chị Hà Tiểu Liên. Chúng tôi gặp lúc ba giờ."
        ],
        "r": [
         "好的，我去叫她。",
         "Hǎo de, wǒ qù jiào tā.",
         "Vâng, tôi đi gọi chị ấy."
        ]
       },
       {
        "l": [
         "您好，我是明安，我打過電話。",
         "Nín hǎo, wǒ shì Míng Ān, wǒ dǎ guò diàn huà.",
         "Xin chào, tôi là Minh An, tôi từng gọi điện tới."
        ],
        "r": [
         "啊，是您！她在等您！",
         "A, shì nín! Tā zài děng nín!",
         "A, là quý khách! Chị ấy đang đợi ạ!"
        ]
       },
       {
        "l": [
         "我不要書。",
         "Wǒ bú yào shū.",
         "Tôi không cần sách."
        ],
        "r": [
         "……好的，那您需要什麼呢？",
         "… hǎo de, nà nín xū yào shén me ne?",
         "…Vâng, vậy quý khách cần gì ạ?"
        ],
        "why": "Nói cộc như vậy nghe khó chịu. Hãy nói mình tìm ai: 我找何小蓮小姐."
       }
      ]
     },
     "B2": {
      "l": [
       "歡迎光臨南門書店。需要幫您介紹本店的二手書專區嗎？",
       "Huān yíng guāng lín Nán Mén shū diàn. Xū yào bāng nín jiè shào běn diàn de èr shǒu shū zhuān qū ma?",
       "Chào mừng quý khách tới hiệu sách Nam Môn. Có cần tôi giới thiệu khu sách cũ của tiệm không ạ?"
      ],
      "o": [
       {
        "l": [
         "謝謝，待會兒一定看。不過我先跟何小蓮小姐有約，三點。",
         "Xiè xie, dài huì ér yí dìng kàn. Bú guò wǒ xiān gēn Hé Xiǎo Lián xiǎo jiě yǒu yuē, sān diǎn.",
         "Cảm ơn, lát nữa tôi nhất định xem. Nhưng tôi có hẹn chị Hà Tiểu Liên trước, lúc ba giờ."
        ],
        "r": [
         "原來您就是那位客人！請稍候，我馬上通知她。",
         "Yuán lái nín jiù shì nà wèi kè rén! Qǐng shāo hòu, wǒ mǎ shàng tōng zhī tā.",
         "Hóa ra quý khách là vị khách ấy! Xin chờ chút, tôi báo chị ấy ngay."
        ]
       },
       {
        "l": [
         "您的聲音很耳熟，上次接電話的就是您吧？我是明安。",
         "Nín de shēng yīn hěn ěr shú, shàng cì jiē diàn huà de jiù shì nín ba? Wǒ shì Míng Ān.",
         "Giọng chị nghe quen quá, lần trước nghe máy là chị phải không? Tôi là Minh An."
        ],
        "r": [
         "您記性真好！她今天一早就來了，坐立難安呢。",
         "Nín jì xìng zhēn hǎo! Tā jīn tiān yì zǎo jiù lái le, zuò lì nán ān ne.",
         "Quý khách nhớ giỏi thật! Hôm nay chị ấy tới từ sớm, đứng ngồi không yên."
        ]
       },
       {
        "l": [
         "二手書？我只有兩隻手，拿不了那麼多。",
         "Èr shǒu shū? Wǒ zhǐ yǒu liǎng zhī shǒu, ná bù liǎo nà me duō.",
         "Sách \"nhị thủ\"? Tôi chỉ có hai tay, không cầm được nhiều thế."
        ],
        "r": [
         "呵呵，二手書是別人看過的舊書喔。",
         "Hē hē, èr shǒu shū shì bié rén kàn guò de jiù shū o.",
         "Hì hì, sách \"nhị thủ\" là sách cũ người khác đọc rồi ạ."
        ],
        "why": "二手 là đồ cũ, đã qua tay người khác, không phải \"hai bàn tay\"."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你是……明安？謝謝你來。很遠吧？",
       "Nǐ shì… Míng Ān? Xiè xie nǐ lái. Hěn yuǎn ba?",
       "Em là… Minh An? Cảm ơn em đã tới. Xa lắm phải không?"
      ],
      "o": [
       {
        "l": [
         "您好！這是您的筆記本。",
         "Nín hǎo! Zhè shì nín de bǐ jì běn.",
         "Chào chị! Đây là cuốn sổ của chị."
        ],
        "r": [
         "……謝謝。真的是我的。",
         "… xiè xie. Zhēn de shì wǒ de.",
         "…Cảm ơn em. Đúng là của chị rồi."
        ]
       },
       {
        "l": [
         "不遠！看到您，我很高興。",
         "Bù yuǎn! Kàn dào nín, wǒ hěn gāo xìng.",
         "Không xa ạ! Gặp chị em vui lắm."
        ],
        "r": [
         "……我也很高興。",
         "… wǒ yě hěn gāo xìng.",
         "…Chị cũng vui lắm."
        ]
       },
       {
        "l": [
         "很遠，我不喜歡坐車。",
         "Hěn yuǎn, wǒ bù xǐ huān zuò chē.",
         "Xa lắm, em không thích đi tàu xe."
        ],
        "r": [
         "……對不起。",
         "… duì bù qǐ.",
         "…Xin lỗi em."
        ],
        "why": "Được cảm ơn mà than thở thì người ta áy náy. Đáp nhẹ: 不遠, 沒關係."
       }
      ]
     },
     "B2": {
      "l": [
       "你就是……明安？比我想像中年輕。真不好意思，為了我的事，讓你專程跑一趟。",
       "Nǐ jiù shì… Míng Ān? Bǐ wǒ xiǎng xiàng zhōng nián qīng. Zhēn bù hǎo yì si, wèi le wǒ de shì, ràng nǐ zhuān chéng pǎo yí tàng.",
       "Em là… Minh An? Trẻ hơn chị tưởng. Thật ngại quá, vì chuyện của chị mà để em phải đi riêng một chuyến."
      ],
      "o": [
       {
        "l": [
         "千萬別這麼說。筆記本終於回到主人手上了，請收下。",
         "Qiān wàn bié zhè me shuō. Bǐ jì běn zhōng yú huí dào zhǔ rén shǒu shàng le, qǐng shōu xià.",
         "Chị đừng nói vậy. Cuốn sổ cuối cùng cũng về tay chủ, chị nhận đi ạ."
        ],
        "r": [
         "……連封面的咖啡漬都還在。謝謝你。",
         "… lián fēng miàn de kā fēi zì dōu hái zài. Xiè xie nǐ.",
         "…Đến vết cà phê trên bìa cũng còn nguyên. Cảm ơn em."
        ]
       },
       {
        "l": [
         "別放在心上，我也想聽聽這本筆記本的故事。",
         "Bié fàng zài xīn shàng, wǒ yě xiǎng tīng ting zhè běn bǐ jì běn de gù shì.",
         "Chị đừng bận lòng, em cũng muốn nghe chuyện của cuốn sổ này."
        ],
        "r": [
         "故事……說來，有一點長。",
         "Gù shì… shuō lái, yǒu yì diǎn zhǎng.",
         "Chuyện… kể ra thì hơi dài."
        ]
       },
       {
        "l": [
         "是啊，您確實欠我一個人情。",
         "Shì a, nín què shí qiàn wǒ yí ge rén qíng.",
         "Vâng, đúng là chị nợ em một ân tình."
        ],
        "r": [
         "……嗯。我會記得的。",
         "… ēn. Wǒ huì jì de de.",
         "…Ừ. Chị sẽ nhớ."
        ],
        "why": "欠人情 là mắc nợ ân tình. Người ta đang áy náy mà nói vậy thì như đòi nợ. Nói 別放在心上."
       }
      ]
     }
    }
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
    "pl": "Hiệu sách Nam Môn, Đài Nam",
    "lv": {
     "A2": {
      "l": [
       "我寫的都是咖啡。以前，我想開咖啡館。",
       "Wǒ xiě de dōu shì kā fēi. Yǐ qián, wǒ xiǎng kāi kā fēi guǎn.",
       "Chị viết toàn về cà phê. Trước đây, chị muốn mở quán cà phê."
      ],
      "o": [
       {
        "l": [
         "後來呢？為什麼沒有開？",
         "Hòu lái ne? Wèi shén me méi yǒu kāi?",
         "Rồi sao ạ? Vì sao chị không mở?"
        ],
        "r": [
         "爸爸說開店很累，他要我當老師。",
         "Bà ba shuō kāi diàn hěn lèi, tā yào wǒ dāng lǎo shī.",
         "Bố nói mở quán mệt lắm, ông muốn chị làm cô giáo."
        ]
       },
       {
        "l": [
         "您喜歡月河咖啡館嗎？",
         "Nín xǐ huān Yuè Hé kā fēi guǎn ma?",
         "Chị thích quán Nguyệt Hà không ạ?"
        ],
        "r": [
         "……很喜歡。那是我最喜歡的店。",
         "… hěn xǐ huān. Nà shì wǒ zuì xǐ huān de diàn.",
         "…Thích lắm. Đó là quán chị thích nhất."
        ]
       },
       {
        "l": [
         "您爸爸不好。",
         "Nín bà ba bù hǎo.",
         "Bố chị không tốt."
        ],
        "r": [
         "……不要這樣說他。",
         "… bú yào zhè yàng shuō tā.",
         "…Đừng nói ông ấy như vậy."
        ],
        "why": "Đừng chê người nhà của người khác. Hỏi 後來呢？ là đủ."
       }
      ]
     },
     "B2": {
      "l": [
       "這些年，我一頁都不敢翻。裡面記的，全是咖啡的味道……那時候，我一心想開一家自己的咖啡館。",
       "Zhè xiē nián, wǒ yí yè dōu bù gǎn fān. Lǐ miàn jì de, quán shì kā fēi de wèi dào… nà shí hòu, wǒ yì xīn xiǎng kāi yì jiā zì jǐ de kā fēi guǎn.",
       "Bao năm nay, chị không dám giở một trang nào. Trong đó ghi toàn mùi vị cà phê… hồi đó, chị một lòng muốn mở quán của riêng mình."
      ],
      "o": [
       {
        "l": [
         "是什麼讓您放棄了這個夢想？",
         "Shì shén me ràng nín fàng qì le zhè ge mèng xiǎng?",
         "Điều gì khiến chị từ bỏ giấc mơ ấy ạ?"
        ],
        "r": [
         "爸爸說，開店太不穩定，女孩子當老師最好。我們誰都不肯讓步。",
         "Bà ba shuō, kāi diàn tài bù wěn dìng, nǚ hái zi dāng lǎo shī zuì hǎo. Wǒ mén shuí dōu bù kěn ràng bù.",
         "Bố nói mở quán bấp bênh lắm, con gái làm cô giáo là tốt nhất. Hai bố con chẳng ai chịu nhường."
        ]
       },
       {
        "l": [
         "從字裡行間看得出來，您真的很懂咖啡。",
         "Cóng zì lǐ xíng jiān kàn de chū lái, nín zhēn de hěn dǒng kā fēi.",
         "Đọc từng dòng là thấy chị thật sự hiểu cà phê."
        ],
        "r": [
         "……已經很久，沒有人這樣跟我說了。",
         "… yǐ jīng hěn jiǔ, méi yǒu rén zhè yàng gēn wǒ shuō le.",
         "…Lâu lắm rồi, không ai nói với chị như vậy."
        ]
       },
       {
        "l": [
         "父母總是這樣，毀了孩子的夢想。",
         "Fù mǔ zǒng shì zhè yàng, huǐ le hái zi de mèng xiǎng.",
         "Cha mẹ lúc nào cũng vậy, phá nát giấc mơ của con."
        ],
        "r": [
         "……他不是壞人。他只是，怕我吃苦。",
         "… tā bú shì huài rén. Tā zhǐ shì, pà wǒ chī kǔ.",
         "…Ông không phải người xấu. Ông chỉ sợ chị khổ."
        ],
        "why": "Kết tội cha mẹ người khác khiến họ phải bênh vực. Hỏi mở: 是什麼讓您……？"
       }
      ]
     }
    }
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
    "pl": "Hiệu sách Nam Môn, Đài Nam",
    "lv": {
     "A2": {
      "l": [
       "那天晚上，我和爸爸吵架。我說，我不回來了。",
       "Nà tiān wǎn shàng, wǒ hé bà ba chǎo jià. Wǒ shuō, wǒ bù huí lái le.",
       "Tối hôm đó, chị cãi nhau với bố. Chị nói, chị không về nữa."
      ],
      "o": [
       {
        "l": [
         "我懂，您一定很難過。",
         "Wǒ dǒng, nín yí dìng hěn nán guò.",
         "Em hiểu, chắc chị buồn lắm."
        ],
        "r": [
         "……對。真的很難過。",
         "… duì. Zhēn de hěn nán guò.",
         "…Ừ. Buồn lắm."
        ]
       },
       {
        "l": [
         "可是，他每個星期五都在等您。",
         "Kě shì, tā měi ge xīng qí wǔ dōu zài děng nín.",
         "Nhưng thứ Sáu nào bác ấy cũng chờ chị."
        ],
        "r": [
         "……五年，都在等？",
         "… wǔ nián, dōu zài děng?",
         "…Năm năm, vẫn chờ?"
        ]
       },
       {
        "l": [
         "你們吵得很大聲嗎？",
         "Nǐ mén chǎo de hěn dà shēng ma?",
         "Hai người cãi to lắm ạ?"
        ],
        "r": [
         "……嗯。很大聲。",
         "… ēn. Hěn dà shēng.",
         "…Ừ. To lắm."
        ],
        "why": "Câu đúng nhưng tò mò không đúng lúc. Người ta đang buồn thì nói 我懂, 您一定很難過."
       }
      ]
     },
     "B2": {
      "l": [
       "最後一次見面，我們吵得不可開交。我丟下一句「我再也不回來了」，門一關，就是五年。",
       "Zuì hòu yí cì jiàn miàn, wǒ mén chǎo de bù kě kāi jiāo. Wǒ diū xià yí jù “wǒ zài yě bù huí lái le”, mén yì guān, jiù shì wǔ nián.",
       "Lần cuối gặp nhau, hai bố con cãi nhau không dứt. Chị ném lại một câu \"con không bao giờ về nữa\", cánh cửa đóng lại, thế là năm năm."
      ],
      "o": [
       {
        "l": [
         "人在氣頭上，說的往往不是真心話。",
         "Rén zài qì tóu shàng, shuō de wǎng wǎng bú shì zhēn xīn huà.",
         "Lúc đang giận, điều người ta nói thường không phải lời thật lòng."
        ],
        "r": [
         "……是啊。可是，說出口的話，收不回來。",
         "… shì a. Kě shì, shuō chū kǒu de huà, shōu bù huí lái.",
         "…Ừ. Nhưng lời đã nói ra thì không rút lại được."
        ]
       },
       {
        "l": [
         "說不定他也一樣，五年來都在後悔那個晚上。",
         "Shuō bú dìng tā yě yí yàng, wǔ nián lái dōu zài hòu huǐ nà ge wǎn shàng.",
         "Biết đâu bác ấy cũng vậy, năm năm nay vẫn hối hận về buổi tối đó."
        ],
        "r": [
         "……他也會後悔嗎？他那麼固執的人……",
         "… tā yě huì hòu huǐ ma? Tā nà me gù zhí de rén…",
         "…Ông ấy cũng biết hối hận sao? Người cố chấp như thế…"
        ]
       },
       {
        "l": [
         "門關了，再打開就好了，為什麼要等五年？",
         "Mén guān le, zài dǎ kāi jiù hǎo le, wèi shén me yào děng wǔ nián?",
         "Cửa đóng thì mở lại là được, sao phải chờ năm năm?"
        ],
        "r": [
         "……如果，真的有那麼簡單就好了。",
         "… rú guǒ, zhēn de yǒu nà me jiǎn dān jiù hǎo le.",
         "…Giá mà thật sự đơn giản như thế."
        ],
        "why": "門一關，就是五年 là nói bóng: đi rồi thì xa nhau năm năm. Đừng hiểu theo nghĩa cánh cửa."
       }
      ]
     }
    }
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
    "pl": "Hiệu sách Nam Môn, Đài Nam",
    "lv": {
     "A2": {
      "l": [
       "他……身體好嗎？",
       "Tā… shēn tǐ hǎo ma?",
       "Ông ấy… có khỏe không?"
      ],
      "o": [
       {
        "l": [
         "很好。他每次都喝熱咖啡，還要一個空杯子。",
         "Hěn hǎo. Tā měi cì dōu hē rè kā fēi, hái yào yí ge kōng bēi zi.",
         "Bác ấy khỏe. Lần nào bác cũng uống cà phê nóng, còn xin thêm một cái tách trống."
        ],
        "r": [
         "……空杯子？是給我的嗎？",
         "… kōng bēi zi? Shì gěi wǒ de ma?",
         "…Tách trống? Cho chị sao?"
        ]
       },
       {
        "l": [
         "他走路很慢，可是他很好。",
         "Tā zǒu lù hěn màn, kě shì tā hěn hǎo.",
         "Bác ấy đi chậm lắm, nhưng vẫn khỏe."
        ],
        "r": [
         "……以前，他走得很快。",
         "… yǐ qián, tā zǒu de hěn kuài.",
         "…Trước đây ông đi nhanh lắm."
        ]
       },
       {
        "l": [
         "我不知道，您去問他。",
         "Wǒ bù zhī dào, nín qù wèn tā.",
         "Em không biết, chị đi mà hỏi bác."
        ],
        "r": [
         "……也對。是我不好。",
         "… yě duì. Shì wǒ bù hǎo.",
         "…Cũng phải. Là lỗi của chị."
        ],
        "why": "Câu này nghe như trách. Biết gì kể nấy: 他很好, 他走路很慢."
       }
      ]
     },
     "B2": {
      "l": [
       "他……這幾年過得好嗎？冬天的時候，膝蓋還會不會痛？",
       "Tā… zhè jǐ nián guò de hǎo ma? Dōng tiān de shí hòu, xī gài hái huì bú huì tòng?",
       "Ông ấy… mấy năm nay sống có tốt không? Mùa đông đầu gối còn đau không?"
      ],
      "o": [
       {
        "l": [
         "走路是慢了些，但每個星期五風雨無阻，總會多要一個空杯子。",
         "Zǒu lù shì màn le xiē, dàn měi ge xīng qí wǔ fēng yǔ wú zǔ, zǒng huì duō yào yí ge kōng bēi zi.",
         "Đi có chậm hơn, nhưng thứ Sáu nào mưa gió cũng tới, và luôn xin thêm một chiếc tách trống."
        ],
        "r": [
         "……他從來不浪費的人，竟然……",
         "… tā cóng lái bú làng fèi de rén, jìng rán…",
         "…Người chưa từng phí thứ gì như ông, vậy mà…"
        ]
       },
       {
        "l": [
         "精神不錯，只是一提到您的名字，他就說不出話來。",
         "Jīng shén bú cuò, zhǐ shì yì tí dào nín de míng zì, tā jiù shuō bù chū huà lái.",
         "Tinh thần vẫn tốt, chỉ là hễ nhắc tới tên chị, bác lại không nói nên lời."
        ],
        "r": [
         "……我也是。",
         "… wǒ yě shì.",
         "…Chị cũng vậy."
        ]
       },
       {
        "l": [
         "五年都不聞不問，現在才關心，不會太晚嗎？",
         "Wǔ nián dōu bù wén bú wèn, xiàn zài cái guān xīn, bú huì tài wǎn ma?",
         "Năm năm không hỏi han gì, giờ mới quan tâm, chẳng phải quá muộn sao?"
        ],
        "r": [
         "……你說得對。我沒有資格問。",
         "… nǐ shuō de duì. Wǒ méi yǒu zī gé wèn.",
         "…Em nói đúng. Chị không có tư cách hỏi."
        ],
        "why": "不聞不問 là không hỏi han gì. Lời trách khiến chị ấy khép lại, trong khi chị vừa mở lòng."
       }
      ]
     }
    }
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
    "pl": "Hiệu sách Nam Môn, Đài Nam",
    "lv": {
     "A2": {
      "l": [
       "我回去的話……他會生氣嗎？",
       "Wǒ huí qù de huà… tā huì shēng qì ma?",
       "Nếu chị về… ông ấy có giận không?"
      ],
      "o": [
       {
        "l": [
         "不會。他想見您。我們一起回去吧。",
         "Bú huì. Tā xiǎng jiàn nín. Wǒ mén yì qǐ huí qù ba.",
         "Không đâu. Bác ấy muốn gặp chị. Mình cùng về nhé."
        ],
        "r": [
         "一起……回去。",
         "Yì qǐ… huí qù.",
         "Cùng nhau… về."
        ]
       },
       {
        "l": [
         "您可以寫信，我幫您拿給他。",
         "Nín kě yǐ xiě xìn, wǒ bāng nín ná gěi tā.",
         "Chị viết thư cũng được, em đưa bác giúp chị."
        ],
        "r": [
         "寫信……好。",
         "Xiě xìn… hǎo.",
         "Viết thư… được."
        ]
       },
       {
        "l": [
         "會，他很生氣。",
         "Huì, tā hěn shēng qì.",
         "Có, bác ấy giận lắm."
        ],
        "r": [
         "……那，我不要回去了。",
         "… nà, wǒ bú yào huí qù le.",
         "…Vậy, chị không về nữa."
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "萬一我真的站在他面前……他會不會連看都不想看我一眼？",
       "Wàn yì wǒ zhēn de zhàn zài tā miàn qián… tā huì bú huì lián kàn dōu bù xiǎng kàn wǒ yì yǎn?",
       "Lỡ chị thật sự đứng trước mặt ông… ông có đến nhìn cũng không muốn nhìn chị không?"
      ],
      "o": [
       {
        "l": [
         "一個每週替您留位子的人，怎麼可能不想見您？我陪您回去。",
         "Yí ge měi zhōu tì nín liú wèi zi de rén, zěn me kě néng bù xiǎng jiàn nín? Wǒ péi nín huí qù.",
         "Một người tuần nào cũng để dành chỗ cho chị, sao có thể không muốn gặp chị? Em đi cùng chị về."
        ],
        "r": [
         "……有你陪著，我好像，比較不怕了。",
         "… yǒu nǐ péi zhe, wǒ hǎo xiàng, bǐ jiào bú pà le.",
         "…Có em đi cùng, hình như chị bớt sợ rồi."
        ]
       },
       {
        "l": [
         "如果還沒準備好，不妨先把想說的話寫下來，我替您轉交。",
         "Rú guǒ hái méi zhǔn bèi hǎo, bù fáng xiān bǎ xiǎng shuō de huà xiě xià lái, wǒ tì nín zhuǎn jiāo.",
         "Nếu chưa sẵn sàng, chị cứ viết ra điều muốn nói trước, em chuyển giúp chị."
        ],
        "r": [
         "寫下來……也許，我做得到。",
         "Xiě xià lái… yě xǔ, wǒ zuò de dào.",
         "Viết ra… có lẽ, chị làm được."
        ]
       },
       {
        "l": [
         "有可能，畢竟是您先離開的。",
         "Yǒu kě néng, bì jìng shì nín xiān lí kāi de.",
         "Có thể lắm, dù sao chị là người bỏ đi trước."
        ],
        "r": [
         "……果然。那，還是算了吧。",
         "… guǒ rán. Nà, hái shì suàn le ba.",
         "…Quả nhiên. Vậy, thôi bỏ đi."
        ],
        "why": "畢竟…… nêu lý do nghe rất nặng. Không chắc thì đừng gieo điều xấu, hãy kể điều bạn đã thấy."
       }
      ]
     }
    }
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
    "pl": "Hiệu sách Nam Môn, Đài Nam",
    "lv": {
     "A2": {
      "l": [
       "……好。下星期五，你可以來車站接我嗎？",
       "… hǎo. Xià xīng qí wǔ, nǐ kě yǐ lái chē zhàn jiē wǒ ma?",
       "…Được. Thứ Sáu tuần sau, em tới ga đón chị được không?"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "……好，我回去。下星期五，你能不能到車站接我？我怕一個人，又會轉身逃走。",
       "… hǎo, wǒ huí qù. Xià xīng qí wǔ, nǐ néng bù néng dào chē zhàn jiē wǒ? Wǒ pà yí ge rén, yòu huì zhuǎn shēn táo zǒu.",
       "…Được, chị về. Thứ Sáu tuần sau, em tới ga đón chị được không? Chị sợ nếu đi một mình, chị lại quay lưng bỏ chạy."
      ],
      "o": []
     }
    }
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
    "pl": "Hiệu sách Nam Môn, Đài Nam",
    "lv": {
     "A2": {
      "l": [
       "……這是給爸爸的信。請你拿給他。",
       "… zhè shì gěi bà ba de xìn. Qǐng nǐ ná gěi tā.",
       "…Đây là thư cho bố. Em đưa ông giúp chị nhé."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "……這封信，我寫了又撕，撕了又寫。麻煩你，親手交到他手上。",
       "… zhè fēng xìn, wǒ xiě le yòu sī, sī le yòu xiě. Má fan nǐ, qīn shǒu jiāo dào tā shǒu shàng.",
       "…Lá thư này, chị viết rồi xé, xé rồi viết. Phiền em, trao tận tay ông."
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
    ],
    "lv": {
     "A2": {
      "l": [
       "明安，我到台北了。人很多，我有一點怕。",
       "Míng Ān, wǒ dào Tái Běi le. Rén hěn duō, wǒ yǒu yì diǎn pà.",
       "Minh An, chị tới Đài Bắc rồi. Đông người quá, chị hơi sợ."
      ],
      "alt": [
       "明安，是我。你給他信了，可是……我想自己來。",
       "Míng Ān, shì wǒ. Nǐ gěi tā xìn le, kě shì… wǒ xiǎng zì jǐ lái.",
       "Minh An, là chị. Em đã đưa thư cho ông, nhưng… chị muốn tự mình tới."
      ],
      "o": [
       {
        "l": [
         "不要怕，我在門口等您。",
         "Bú yào pà, wǒ zài mén kǒu děng nín.",
         "Chị đừng sợ, em đợi chị ở cửa."
        ],
        "r": [
         "好……啊，我看到你了。",
         "Hǎo… a, wǒ kàn dào nǐ le.",
         "Được… a, chị thấy em rồi."
        ]
       },
       {
        "l": [
         "您在哪裡？我去找您。",
         "Nín zài nǎ lǐ? Wǒ qù zhǎo nín.",
         "Chị đang ở đâu? Em tới tìm chị."
        ],
        "r": [
         "我在三號出口。謝謝你。",
         "Wǒ zài sān hào chū kǒu. Xiè xie nǐ.",
         "Chị ở cửa số ba. Cảm ơn em."
        ]
       },
       {
        "l": [
         "您自己走，我在吃飯。",
         "Nín zì jǐ zǒu, wǒ zài chī fàn.",
         "Chị tự đi nhé, em đang ăn cơm."
        ],
        "r": [
         "……好。可是，我不知道怎麼走。",
         "… hǎo. Kě shì, wǒ bù zhī dào zěn me zǒu.",
         "…Được. Nhưng chị không biết đi thế nào."
        ],
        "why": "Người ta đang sợ mà bảo tự đi thì hơi lạnh. Nói 我去找您 là ấm nhất."
       }
      ]
     },
     "B2": {
      "l": [
       "明安……我出站了。五年沒回來，連出口都改了，我站在這裡，兩隻腳像生了根一樣。",
       "Míng Ān… wǒ chū zhàn le. Wǔ nián méi huí lái, lián chū kǒu dōu gǎi le, wǒ zhàn zài zhè lǐ, liǎng zhī jiǎo xiàng shēng le gēn yí yàng.",
       "Minh An… chị ra khỏi ga rồi. Năm năm không về, đến cửa ra cũng đổi, chị đứng đây, hai chân như mọc rễ."
      ],
      "alt": [
       "明安……是我。信雖然交給你了，可是我想了一夜，有些話，還是得自己說。",
       "Míng Ān… shì wǒ. Xìn suī rán jiāo gěi nǐ le, kě shì wǒ xiǎng le yí yè, yǒu xiē huà, hái shì de zì jǐ shuō.",
       "Minh An… là chị. Tuy đã đưa thư cho em, nhưng chị nghĩ cả đêm, có những lời vẫn phải tự mình nói."
      ],
      "o": [
       {
        "l": [
         "不急，您慢慢來。我就在大門口的鐘下面，哪裡都不去。",
         "Bù jí, nín màn màn lái. Wǒ jiù zài dà mén kǒu de zhōng xià miàn, nǎ lǐ dōu bú qù.",
         "Không vội, chị cứ từ từ. Em ở ngay dưới đồng hồ cửa chính, không đi đâu cả."
        ],
        "r": [
         "鐘下面……啊，我看見你了。",
         "Zhōng xià miàn… a, wǒ kàn jiàn nǐ le.",
         "Dưới đồng hồ… a, chị thấy em rồi."
        ]
       },
       {
        "l": [
         "您旁邊有什麼明顯的標誌嗎？站著別動，我去接您。",
         "Nín páng biān yǒu shén me míng xiǎn de biāo zhì ma? Zhàn zhe bié dòng, wǒ qù jiē nín.",
         "Cạnh chị có biển hiệu gì dễ thấy không? Chị đứng yên nhé, em tới đón."
        ],
        "r": [
         "有一個……很大的「3」。謝謝你，明安。",
         "Yǒu yí ge… hěn dà de “3”. Xiè xie nǐ, Míng Ān.",
         "Có một… chữ \"3\" rất to. Cảm ơn em, Minh An."
        ]
       },
       {
        "l": [
         "生了根？您的腳要不要看醫生？",
         "Shēng le gēn? Nín de jiǎo yào bú yào kàn yī shēng?",
         "Mọc rễ? Chân chị có cần đi khám không?"
        ],
        "r": [
         "呵……不是的。我只是，不敢往前走。",
         "Hē… bú shì de. Wǒ zhǐ shì, bù gǎn wǎng qián zǒu.",
         "Hì… không phải. Chỉ là, chị không dám bước tới."
        ],
        "why": "像生了根一樣 là ví von: chân không nhấc nổi vì hồi hộp."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "這條街和以前一樣。那家麵店還在。",
       "Zhè tiáo jiē hé yǐ qián yí yàng. Nà jiā miàn diàn hái zài.",
       "Con phố này vẫn như xưa. Quán mì đó vẫn còn."
      ],
      "o": [
       {
        "l": [
         "您以前常來嗎？",
         "Nín yǐ qián cháng lái ma?",
         "Trước đây chị hay tới không?"
        ],
        "r": [
         "小時候，爸爸每個星期五帶我來吃麵。",
         "Xiǎo shí hòu, bà ba měi ge xīng qí wǔ dài wǒ lái chī miàn.",
         "Hồi nhỏ, thứ Sáu nào bố cũng dẫn chị tới ăn mì."
        ]
       },
       {
        "l": [
         "您餓不餓？要吃麵嗎？",
         "Nín è bú è? Yào chī miàn ma?",
         "Chị có đói không? Ăn mì nhé?"
        ],
        "r": [
         "我現在吃不下。等一下吧。",
         "Wǒ xiàn zài chī bú xià. Děng yí xià ba.",
         "Giờ chị ăn không nổi. Lát nữa nhé."
        ]
       },
       {
        "l": [
         "您老了。",
         "Nín lǎo le.",
         "Chị già rồi."
        ],
        "r": [
         "……呵，你很誠實。",
         "… hē, nǐ hěn chéng shí.",
         "…Hì, em thật thà ghê."
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "我以為這條街早就變得認不出來了……結果，連麵店招牌缺的那一角，都還是老樣子。",
       "Wǒ yǐ wéi zhè tiáo jiē zǎo jiù biàn de rèn bù chū lái le… jié guǒ, lián miàn diàn zhāo pái quē de nà yì jiǎo, dōu hái shì lǎo yàng zi.",
       "Chị cứ tưởng con phố này đã đổi tới không nhận ra… ai ngờ, đến góc sứt của biển quán mì vẫn y như cũ."
      ],
      "o": [
       {
        "l": [
         "看來您對這家店，有很深的感情。",
         "Kàn lái nín duì zhè jiā diàn, yǒu hěn shēn de gǎn qíng.",
         "Xem ra chị có tình cảm rất sâu với quán này."
        ],
        "r": [
         "小時候考不好，爸爸不罵我，只帶我來這裡吃麵。",
         "Xiǎo shí hòu kǎo bù hǎo, bà ba bú mà wǒ, zhǐ dài wǒ lái zhè lǐ chī miàn.",
         "Hồi nhỏ thi không tốt, bố không mắng, chỉ dẫn chị tới đây ăn mì."
        ]
       },
       {
        "l": [
         "時間還早，要不要先進去坐一下，緩一緩？",
         "Shí jiān hái zǎo, yào bú yào xiān jìn qù zuò yí xià, huǎn yì huǎn?",
         "Còn sớm, mình vào ngồi một lát cho bình tâm nhé?"
        ],
        "r": [
         "還是不要……我怕一坐下來，就沒有勇氣了。",
         "Hái shì bú yào… wǒ pà yí zuò xià lái, jiù méi yǒu yǒng qì le.",
         "Thôi… chị sợ ngồi xuống rồi là hết can đảm."
        ]
       },
       {
        "l": [
         "缺一角？那應該請老闆賠您一塊錢。",
         "Quē yì jiǎo? Nà yīng gāi qǐng lǎo bǎn péi nín yí kuài qián.",
         "Sứt một góc? Vậy phải bảo ông chủ đền chị một tệ."
        ],
        "r": [
         "呵……不是錢的「一角」啦。",
         "Hē… bú shì qián de “yì jiǎo” la.",
         "Hì… không phải \"một hào\" tiền đâu."
        ],
        "why": "一角 ở đây là một góc. 角 cũng là đơn vị tiền (một hào), dễ nhầm."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你是小蓮嗎？！真的是你嗎？",
       "Nǐ shì Xiǎo Lián ma?! Zhēn de shì nǐ ma?",
       "Cháu là Tiểu Liên à?! Thật là cháu đấy à?"
      ],
      "o": [
       {
        "l": [
         "對，阿姨，小蓮姐回來了！",
         "Duì, ā yí, Xiǎo Lián jiě huí lái le!",
         "Vâng cô, chị Tiểu Liên về rồi!"
        ],
        "r": [
         "哎唷，你瘦了！吃飯了沒？晚上來喝湯！",
         "Āi yō, nǐ shòu le! Chī fàn le méi? Wǎn shàng lái hē tāng!",
         "Ối dào, cháu gầy đi rồi! Ăn cơm chưa? Tối tới uống canh!"
        ]
       },
       {
        "l": [
         "阿姨，請先不要告訴何爺爺。",
         "Ā yí, qǐng xiān bú yào gào sù Hé yé ye.",
         "Cô ơi, cô khoan nói với ông Hà nhé."
        ],
        "r": [
         "好好好，阿姨不說！",
         "Hǎo hǎo hǎo, ā yí bù shuō!",
         "Được được được, cô không nói!"
        ]
       },
       {
        "l": [
         "不是，她是我媽媽。",
         "Bú shì, tā shì wǒ mā mā.",
         "Không, đây là mẹ cháu."
        ],
        "r": [
         "哎唷，不要騙阿姨！我認識小蓮！",
         "Āi yō, bú yào piàn ā yí! Wǒ rèn shì Xiǎo Lián!",
         "Ối dào, đừng lừa cô! Cô biết Tiểu Liên mà!"
        ],
        "why": "Cô Lâm nhận ra chị ấy rồi. Hãy xác nhận: 對，小蓮姐回來了."
       }
      ]
     },
     "B2": {
      "l": [
       "哎唷！我是不是老花眼了？站在那裡的……該不會是小蓮吧？！",
       "Āi yō! Wǒ shì bú shì lǎo huā yǎn le? Zhàn zài nà lǐ de… gāi bú huì shì Xiǎo Lián ba?!",
       "Ối dào! Hay là mắt cô lão rồi? Người đứng kia… không lẽ là Tiểu Liên?!"
      ],
      "o": [
       {
        "l": [
         "您的眼睛好得很，真的是小蓮姐，她回來了。",
         "Nín de yǎn jīng hǎo de hěn, zhēn de shì Xiǎo Lián jiě, tā huí lái le.",
         "Mắt cô còn tốt lắm, đúng là chị Tiểu Liên, chị ấy về rồi."
        ],
        "r": [
         "哎唷，瘦成這樣，在外面都沒好好吃飯吧！晚上那鍋湯，給我喝到見底！",
         "Āi yō, shòu chéng zhè yàng, zài wài miàn dōu méi hǎo hǎo chī fàn ba! Wǎn shàng nà guō tāng, gěi wǒ hē dào jiàn dǐ!",
         "Ối dào, gầy thế này, ở ngoài chẳng ăn uống tử tế gì! Nồi canh tối nay phải uống tới cạn đáy cho cô!"
        ]
       },
       {
        "l": [
         "阿姨，拜託先替我們保密，想給何爺爺一個驚喜。",
         "Ā yí, bài tuō xiān tì wǒ mén bǎo mì, xiǎng gěi Hé yé ye yí ge jīng xǐ.",
         "Cô ơi, xin cô giữ kín giúp bọn cháu, muốn cho ông Hà một bất ngờ."
        ],
        "r": [
         "放心，阿姨的嘴巴最緊了！……哎唷，我眼淚怎麼一直流啦。",
         "Fàng xīn, ā yí de zuǐ bā zuì jǐn le!… āi yō, wǒ yǎn lèi zěn me yì zhí liú la.",
         "Yên tâm, miệng cô kín lắm!… Ối dào, sao nước mắt cô cứ chảy thế này."
        ]
       },
       {
        "l": [
         "阿姨，您真的老了，連人都認不出來。",
         "Ā yí, nín zhēn de lǎo le, lián rén dōu rèn bù chū lái.",
         "Cô ơi, cô già thật rồi, đến người cũng không nhận ra."
        ],
        "r": [
         "哎唷，沒大沒小！阿姨明明一眼就認出來了！",
         "Āi yō, méi dà méi xiǎo! Ā yí míng míng yì yǎn jiù rèn chū lái le!",
         "Ối dào, hỗn nào! Cô rõ ràng nhận ra ngay từ cái nhìn đầu!"
        ],
        "why": "老花眼 là lời cô tự đùa vì quá bất ngờ. Chê người lớn tuổi già là 沒大沒小 (hỗn)."
       }
      ]
     }
    }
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
       "“Bà… wǒ huí lái le.”… hǎo, wǒ shì shì kàn.",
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
    ],
    "lv": {
     "A2": {
      "l": [
       "等一下……我很緊張。我要說什麼？",
       "Děng yí xià… wǒ hěn jǐn zhāng. Wǒ yào shuō shén me?",
       "Khoan… chị hồi hộp quá. Chị phải nói gì?"
      ],
      "o": [
       {
        "l": [
         "說「爸，我回來了」。",
         "Shuō “bà, wǒ huí lái le”.",
         "Chị nói \"Bố, con về rồi\"."
        ],
        "r": [
         "「爸，我回來了。」……好。",
         "“Bà, wǒ huí lái le.”… hǎo.",
         "\"Bố, con về rồi.\" …Được."
        ]
       },
       {
        "l": [
         "您坐下來就好。",
         "Nín zuò xià lái jiù hǎo.",
         "Chị chỉ cần ngồi xuống là được."
        ],
        "r": [
         "……坐下來就好。嗯。",
         "… zuò xià lái jiù hǎo. Ēn.",
         "…Ngồi xuống là được. Ừ."
        ]
       },
       {
        "l": [
         "說「你好，我姓何」。",
         "Shuō “nǐ hǎo, wǒ xìng Hé”.",
         "Chị nói \"Xin chào, tôi họ Hà\"."
        ],
        "r": [
         "……呵呵，他知道我姓什麼。",
         "… hē hē, tā zhī dào wǒ xìng shén me.",
         "…Hì hì, ông ấy biết chị họ gì mà."
        ],
        "why": "Đó là lời chào người lạ. Với bố, một câu 我回來了 là đủ."
       }
      ]
     },
     "B2": {
      "l": [
       "等等……我一路上想好的話，現在腦袋一片空白。五年了，第一句到底該說什麼？",
       "Děng děng… wǒ yí lù shàng xiǎng hǎo de huà, xiàn zài nǎo dài yí piàn kòng bái. Wǔ nián le, dì yī jù dào dǐ gāi shuō shén me?",
       "Khoan… những lời chị nghĩ sẵn dọc đường, giờ đầu óc trống rỗng. Năm năm rồi, câu đầu tiên rốt cuộc nên nói gì?"
      ],
      "o": [
       {
        "l": [
         "不用解釋，也不用道歉，一句「我回來了」，他就懂了。",
         "Bú yòng jiě shì, yě bú yòng dào qiàn, yí jù “wǒ huí lái le”, tā jiù dǒng le.",
         "Không cần giải thích, cũng không cần xin lỗi, một câu \"con về rồi\" là bác ấy hiểu."
        ],
        "r": [
         "「爸……我回來了。」……好。我試試看。",
         "“Bà… wǒ huí lái le.”… hǎo. Wǒ shì shì kàn.",
         "\"Bố… con về rồi.\" …Được. Chị thử xem."
        ]
       },
       {
        "l": [
         "不說話也沒關係，那個位子本來就是留給您的。",
         "Bù shuō huà yě méi guān xi, nà ge wèi zi běn lái jiù shì liú gěi nín de.",
         "Không nói gì cũng không sao, chỗ ngồi đó vốn để dành cho chị."
        ],
        "r": [
         "……本來就是我的。嗯，我只要坐下來。",
         "… běn lái jiù shì wǒ de. Ēn, wǒ zhǐ yào zuò xià lái.",
         "…Vốn là của chị. Ừ, chị chỉ cần ngồi xuống."
        ]
       },
       {
        "l": [
         "問他「這五年你為什麼不來找我」。",
         "Wèn tā “zhè wǔ nián nǐ wèi shén me bù lái zhǎo wǒ”.",
         "Hỏi bác ấy \"năm năm nay sao bố không đi tìm con\"."
        ],
        "r": [
         "……那樣，我們又會吵起來的。",
         "… nà yàng, wǒ mén yòu huì chǎo qǐ lái de.",
         "…Như thế, hai bố con lại cãi nhau mất."
        ],
        "why": "Mở đầu bằng câu trách sẽ thành cãi nhau. Lời hòa giải nên ngắn và ấm: 我回來了."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "歡迎光臨！明安！你們幾位？",
       "Huān yíng guāng lín! Míng Ān! Nǐ mén jǐ wèi?",
       "Chào mừng! Minh An! Mấy người vậy?"
      ],
      "o": [
       {
        "l": [
         "兩位。有人在窗邊等我們。",
         "Liǎng wèi. Yǒu rén zài chuāng biān děng wǒ mén.",
         "Hai người. Có người đang đợi bọn mình bên cửa sổ."
        ],
        "r": [
         "窗邊……啊！我知道了！請跟我來！",
         "Chuāng biān… a! Wǒ zhī dào le! Qǐng gēn wǒ lái!",
         "Bên cửa sổ… a! Mình biết rồi! Mời theo mình!"
        ]
       },
       {
        "l": [
         "兩位，有位子嗎？",
         "Liǎng wèi, yǒu wèi zi ma?",
         "Hai người, còn chỗ không?"
        ],
        "r": [
         "有！窗邊有位子！",
         "Yǒu! Chuāng biān yǒu wèi zi!",
         "Có! Bên cửa sổ có chỗ!"
        ]
       },
       {
        "l": [
         "我們兩歲。",
         "Wǒ mén liǎng suì.",
         "Bọn mình hai tuổi."
        ],
        "r": [
         "咦？兩歲？你們是兩位吧！",
         "Yí? Liǎng suì? Nǐ mén shì liǎng wèi ba!",
         "Ủa? Hai tuổi? Hai người chứ!"
        ],
        "why": "位 đếm người, 歲 là tuổi. Đáp 兩位."
       }
      ]
     },
     "B2": {
      "l": [
       "歡迎光臨！啊，明安！不好意思，今天全滿，連站的地方都快沒了，大概要等四十分鐘耶！",
       "Huān yíng guāng lín! A, Míng Ān! Bù hǎo yì si, jīn tiān quán mǎn, lián zhàn de dì fāng dōu kuài méi le, dà gài yào děng sì shí fēn zhōng ye!",
       "Chào mừng! A, Minh An! Xin lỗi nhé, hôm nay kín hết, đến chỗ đứng cũng sắp không còn, chắc phải chờ bốn mươi phút!"
      ],
      "o": [
       {
        "l": [
         "不用排，我們的位子五年前就訂好了。窗邊那桌。",
         "Bú yòng pái, wǒ mén de wèi zi wǔ nián qián jiù dìng hǎo le. Chuāng biān nà zhuō.",
         "Không cần xếp hàng, chỗ của bọn mình đặt từ năm năm trước rồi. Bàn bên cửa sổ."
        ],
        "r": [
         "五年前？……啊！難道是……請、請跟我來！",
         "Wǔ nián qián?… a! Nán dào shì… qǐng, qǐng gēn wǒ lái!",
         "Năm năm trước? …A! Chẳng lẽ là… mời, mời theo mình!"
        ]
       },
       {
        "l": [
         "能不能通融一下？有位客人，真的不能再等了。",
         "Néng bù néng tōng róng yí xià? Yǒu wèi kè rén, zhēn de bù néng zài děng le.",
         "Linh động chút được không? Có một vị khách thật sự không chờ thêm được nữa."
        ],
        "r": [
         "不能再等……我懂了，窗邊那桌，我來想辦法！",
         "Bù néng zài děng… wǒ dǒng le, chuāng biān nà zhuō, wǒ lái xiǎng bàn fǎ!",
         "Không chờ thêm được… mình hiểu rồi, bàn cửa sổ, để mình lo!"
        ]
       },
       {
        "l": [
         "四十分鐘太久了，你叫別的客人走。",
         "Sì shí fēn zhōng tài jiǔ le, nǐ jiào bié de kè rén zǒu.",
         "Bốn mươi phút lâu quá, bạn bảo khách khác đi đi."
        ],
        "r": [
         "這、這個不行啦！",
         "Zhè, zhè ge bù xíng la!",
         "Cái, cái này không được đâu!"
        ],
        "why": "Nhờ linh động thì nói 能不能通融一下. Đòi đuổi khách khác là vô lý."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "明安，你來了……這位是誰？",
       "Míng Ān, nǐ lái le… zhè wèi shì shuí?",
       "Minh An, cháu tới rồi… vị này là ai?"
      ],
      "alt": [
       "明安，你來了……今天有個年輕人騎車載我來。這位是誰？",
       "Míng Ān, nǐ lái le… jīn tiān yǒu ge nián qīng rén qí chē zài wǒ lái. Zhè wèi shì shuí?",
       "Minh An, cháu tới rồi… hôm nay có một cậu trẻ chở ông tới bằng xe máy. Vị này là ai?"
      ],
      "o": [
       {
        "l": [
         "爺爺，她想見您很久了。",
         "Yé ye, tā xiǎng jiàn nín hěn jiǔ le.",
         "Ông ơi, chị ấy muốn gặp ông lâu lắm rồi."
        ],
        "r": [
         "……這雙眼睛……小蓮？",
         "… zhè shuāng yǎn jīng… Xiǎo Lián?",
         "…Đôi mắt này… Tiểu Liên?"
        ]
       },
       {
        "l": [
         "您說呢？",
         "Nín shuō ne?",
         "Ông nói xem?"
        ],
        "r": [
         "孩子，爺爺老了……看不清楚。",
         "Hái zi, yé ye lǎo le… kàn bù qīng chu.",
         "Cháu à, ông già rồi… nhìn không rõ."
        ],
        "why": "Chuyện hệ trọng thì đừng đố. Nói thẳng nhưng nhẹ: 她想見您."
       },
       {
        "l": [
         "她是我的老師。",
         "Tā shì wǒ de lǎo shī.",
         "Đây là cô giáo của cháu."
        ],
        "r": [
         "老師好……可是，她為什麼哭了？",
         "Lǎo shī hǎo… kě shì, tā wèi shén me kū le?",
         "Chào cô giáo… nhưng sao cô ấy lại khóc?"
        ],
        "why": "Câu này sai sự thật và làm lỡ khoảnh khắc. Bạn đưa chị tới để hai người gặp nhau."
       }
      ]
     },
     "B2": {
      "l": [
       "明安啊，今天來得比較晚喔。爺爺還以為，你也不來了……咦，你身後那位，怎麼不過來坐？",
       "Míng Ān a, jīn tiān lái de bǐ jiào wǎn o. Yé ye hái yǐ wéi, nǐ yě bù lái le… yí, nǐ shēn hòu nà wèi, zěn me bú guò lái zuò?",
       "Minh An à, hôm nay tới muộn đấy. Ông cứ tưởng cháu cũng không tới nữa… ơ, vị đứng sau cháu, sao không lại ngồi?"
      ],
      "alt": [
       "明安啊，你看，今天有個好心的年輕人，特地繞路載我過來……咦，你身後那位，怎麼不過來坐？",
       "Míng Ān a, nǐ kàn, jīn tiān yǒu ge hǎo xīn de nián qīng rén, tè dì rào lù zài wǒ guò lái… yí, nǐ shēn hòu nà wèi, zěn me bú guò lái zuò?",
       "Minh An à, cháu xem, hôm nay có cậu trẻ tốt bụng cố tình đi vòng chở ông tới… ơ, vị đứng sau cháu, sao không lại ngồi?"
      ],
      "o": [
       {
        "l": [
         "爺爺，您等的人，今天來了。",
         "Yé ye, nín děng de rén, jīn tiān lái le.",
         "Ông ơi, người ông chờ, hôm nay tới rồi."
        ],
        "r": [
         "……我等的人？……這個影子……小蓮，是你嗎？",
         "… wǒ děng de rén?… zhè ge yǐng zi… Xiǎo Lián, shì nǐ ma?",
         "…Người ông chờ? …Cái bóng này… Tiểu Liên, là con sao?"
        ]
       },
       {
        "l": [
         "您先答應我，不管看到誰，都不可以太激動。",
         "Nín xiān dā yìng wǒ, bù guǎn kàn dào shuí, dōu bù kě yǐ tài jī dòng.",
         "Ông hứa với cháu trước, dù thấy ai cũng không được xúc động quá."
        ],
        "r": [
         "孩子啊，別繞圈子……爺爺的心，禁不起猜。",
         "Hái zi a, bié rào quān zi… yé ye de xīn, jīn bù qǐ cāi.",
         "Cháu à, đừng vòng vo… trái tim ông không chịu nổi trò đoán đâu."
        ],
        "why": "Ý tốt nhưng làm ông càng lo. Chuyện này nên nói thẳng mà nhẹ: 您等的人，今天來了."
       },
       {
        "l": [
         "她只是路過，馬上就走。",
         "Tā zhǐ shì lù guò, mǎ shàng jiù zǒu.",
         "Chị ấy chỉ đi ngang, sẽ đi ngay."
        ],
        "r": [
         "路過啊……可是，她哭得好傷心呢。",
         "Lù guò a… kě shì, tā kū de hǎo shāng xīn ne.",
         "Đi ngang à… nhưng cô ấy khóc thương tâm quá."
        ],
        "why": "路過 là tiện đường đi qua. Nói vậy là sai sự thật và lỡ mất khoảnh khắc đoàn tụ."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "……爸，我回來了。",
       "… bà, wǒ huí lái le.",
       "…Bố, con về rồi."
      ],
      "o": [
       {
        "l": [
         "你們說話吧，我去那邊。",
         "Nǐ mén shuō huà ba, wǒ qù nà biān.",
         "Hai người nói chuyện đi, em ra đằng kia."
        ],
        "r": [
         "……謝謝你，明安。",
         "… xiè xie nǐ, Míng Ān.",
         "…Cảm ơn em, Minh An."
        ]
       },
       {
        "l": [
         "爺爺，這是小蓮姐的筆記本。",
         "Yé ye, zhè shì Xiǎo Lián jiě de bǐ jì běn.",
         "Ông ơi, đây là cuốn sổ của chị Tiểu Liên."
        ],
        "r": [
         "……爸，我寫的都是你的咖啡。",
         "… bà, wǒ xiě de dōu shì nǐ de kā fēi.",
         "…Bố, con viết toàn về cà phê của bố."
        ]
       },
       {
        "l": [
         "你們為什麼哭？",
         "Nǐ mén wèi shén me kū?",
         "Sao hai người lại khóc?"
        ],
        "r": [
         "……沒事。讓我們，坐一下。",
         "… méi shì. Ràng wǒ mén, zuò yí xià.",
         "…Không sao. Để hai bố con ngồi một chút."
        ],
        "why": "Có lúc nên để họ yên. Nói 你們說話吧 rồi lui ra."
       }
      ]
     },
     "B2": {
      "l": [
       "……爸。對不起，路上，耽擱了五年。",
       "… bà. Duì bù qǐ, lù shàng, dān gē le wǔ nián.",
       "…Bố. Con xin lỗi, dọc đường, con chậm mất năm năm."
      ],
      "o": [
       {
        "l": [
         "我去看看廚房要不要幫忙，兩位慢慢聊。",
         "Wǒ qù kàn kan chú fáng yào bú yào bāng máng, liǎng wèi màn màn liáo.",
         "Cháu xem bếp có cần giúp không, hai người cứ thong thả nói chuyện."
        ],
        "r": [
         "……明安，這份恩情，我一輩子都不會忘。",
         "… Míng Ān, zhè fèn ēn qíng, wǒ yí bèi zi dōu bú huì wàng.",
         "…Minh An, ơn này cả đời chị không quên."
        ]
       },
       {
        "l": [
         "何爺爺，這本筆記本，每一頁都是寫給您的信。",
         "Hé yé ye, zhè běn bǐ jì běn, měi yí yè dōu shì xiě gěi nín de xìn.",
         "Ông Hà ơi, cuốn sổ này, mỗi trang đều là một bức thư viết cho ông."
        ],
        "r": [
         "……爸，我學會泡你喜歡的那種咖啡了。",
         "… bà, wǒ xué huì pào nǐ xǐ huān de nà zhǒng kā fēi le.",
         "…Bố, con học được cách pha loại cà phê bố thích rồi."
        ]
       },
       {
        "l": [
         "五年都塞在路上？交通也太差了吧。",
         "Wǔ nián dōu sāi zài lù shàng? Jiāo tōng yě tài chà le ba.",
         "Kẹt đường tận năm năm? Giao thông tệ quá vậy."
        ],
        "r": [
         "……呵。是啊，塞了好久。",
         "… hē. Shì a, sāi le hǎo jiǔ.",
         "…Hì. Ừ, kẹt lâu lắm."
        ],
        "why": "路上耽擱了五年 là cách nói thay cho năm năm xa nhà. Đùa lúc này dễ phá vỡ khoảnh khắc."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "這個杯子等了你五年。咖啡冷了，可是你回來了。",
       "Zhè ge bēi zi děng le nǐ wǔ nián. Kā fēi lěng le, kě shì nǐ huí lái le.",
       "Cái tách này chờ con năm năm. Cà phê nguội rồi, nhưng con đã về."
      ],
      "o": [
       {
        "l": [
         "我去買兩杯熱的！",
         "Wǒ qù mǎi liǎng bēi rè de!",
         "Cháu đi mua hai ly nóng!"
        ],
        "r": [
         "好，好……要熱的。",
         "Hǎo, hǎo… yào rè de.",
         "Được, được… lấy loại nóng."
        ]
       },
       {
        "l": [
         "爺爺，我幫你們照一張相，好嗎？",
         "Yé ye, wǒ bāng nǐ mén zhào yì zhāng xiàng, hǎo ma?",
         "Ông ơi, cháu chụp cho hai người một tấm nhé?"
        ],
        "r": [
         "照相……好啊，好啊。",
         "Zhào xiàng… hǎo a, hǎo a.",
         "Chụp ảnh… được chứ, được chứ."
        ]
       },
       {
        "l": [
         "冷咖啡也很好喝。",
         "Lěng kā fēi yě hěn hǎo hē.",
         "Cà phê nguội cũng ngon mà."
        ],
        "r": [
         "呵呵……爺爺說的，不是咖啡。",
         "Hē hē… yé ye shuō de, bú shì kā fēi.",
         "Hà hà… điều ông nói không phải là cà phê."
        ],
        "why": "Ông mượn ly cà phê nguội để nói về năm năm chờ đợi."
       }
      ]
     },
     "B2": {
      "l": [
       "你瞧，這個杯子空了五年，灰塵我天天擦。咖啡冷了可以再泡，人回來了……就什麼都好。",
       "Nǐ qiáo, zhè ge bēi zi kōng le wǔ nián, huī chén wǒ tiān tiān cā. Kā fēi lěng le kě yǐ zài pào, rén huí lái le… jiù shén me dōu hǎo.",
       "Con xem, cái tách này trống năm năm, bụi ngày nào bố cũng lau. Cà phê nguội thì pha lại được, người đã về… là gì cũng tốt."
      ],
      "o": [
       {
        "l": [
         "那這一次，換我請老闆泡兩杯，都要熱的。",
         "Nà zhè yí cì, huàn wǒ qǐng lǎo bǎn pào liǎng bēi, dōu yào rè de.",
         "Vậy lần này, để cháu nhờ ông chủ pha hai ly, đều nóng cả."
        ],
        "r": [
         "兩杯……好多年，沒聽過這兩個字了。",
         "Liǎng bēi… hǎo duō nián, méi tīng guò zhè liǎng ge zì le.",
         "Hai ly… nhiều năm rồi, ông chưa nghe lại hai chữ ấy."
        ]
       },
       {
        "l": [
         "這一刻一定要留下來，我幫兩位拍張照，好嗎？",
         "Zhè yí kè yí dìng yào liú xià lái, wǒ bāng liǎng wèi pāi zhāng zhào, hǎo ma?",
         "Khoảnh khắc này nhất định phải giữ lại, cháu chụp cho hai người một tấm nhé?"
        ],
        "r": [
         "拍吧，拍吧……這一次，要笑著拍。",
         "Pāi ba, pāi ba… zhè yí cì, yào xiào zhe pāi.",
         "Chụp đi, chụp đi… lần này, phải cười mà chụp."
        ]
       },
       {
        "l": [
         "既然天天擦，為什麼不把杯子收起來？",
         "Jì rán tiān tiān cā, wèi shén me bù bǎ bēi zi shōu qǐ lái?",
         "Đã phải lau hằng ngày, sao ông không cất tách đi?"
        ],
        "r": [
         "收起來啊……那她回來，要用什麼喝呢？",
         "Shōu qǐ lái a… nà tā huí lái, yào yòng shén me hē ne?",
         "Cất đi à… thế lúc nó về, lấy gì mà uống?"
        ],
        "why": "Lau tách mỗi ngày là cách ông giữ hy vọng. Câu hỏi này bỏ lỡ ý đó."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "兩杯熱咖啡。……不用錢。",
       "Liǎng bēi rè kā fēi.… bú yòng qián.",
       "Hai ly cà phê nóng. …Không lấy tiền."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "兩杯熱美式。……這一桌，永遠不收錢。",
       "Liǎng bēi rè měi shì.… zhè yì zhuō, yǒng yuǎn bù shōu qián.",
       "Hai ly Americano nóng. …Bàn này, mãi mãi không lấy tiền."
      ],
      "o": []
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "好啊，好啊……孩子，你也來一起照。",
       "Hǎo a, hǎo a… hái zi, nǐ yě lái yì qǐ zhào.",
       "Được chứ, được chứ… cháu à, cháu cũng vào chụp cùng."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "好啊，好啊……孩子，你也過來。少了你，這張照片就不完整了。",
       "Hǎo a, hǎo a… hái zi, nǐ yě guò lái. Shǎo le nǐ, zhè zhāng zhào piān jiù bù wán zhěng le.",
       "Được chứ, được chứ… cháu à, cháu cũng lại đây. Thiếu cháu, tấm ảnh này không trọn vẹn."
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
    ],
    "lv": {
     "A2": {
      "l": [
       "我找到了。房東……姓林。",
       "Wǒ zhǎo dào le. Fáng dōng… xìng lín.",
       "Tôi tìm thấy rồi. Chủ nhà… họ Lâm."
      ],
      "o": [
       {
        "l": [
         "姓林？是林阿姨嗎？",
         "Xìng lín? Shì Lín ā yí ma?",
         "Họ Lâm? Là cô Lâm ạ?"
        ],
        "r": [
         "……就是她。",
         "… jiù shì tā.",
         "…Chính là cô ấy."
        ]
       },
       {
        "l": [
         "那我們今天就去找她。",
         "Nà wǒ mén jīn tiān jiù qù zhǎo tā.",
         "Vậy hôm nay mình tới gặp cô ấy luôn ạ."
        ],
        "r": [
         "嗯。帶水果去。",
         "Ēn. Dài shuǐ guǒ qù.",
         "Ừ. Mang trái cây theo."
        ]
       },
       {
        "l": [
         "姓林的人很多，不要找了。",
         "Xìng lín de rén hěn duō, bú yào zhǎo le.",
         "Người họ Lâm nhiều lắm, đừng tìm nữa ạ."
        ],
        "r": [
         "不找？這是我的店。",
         "Bù zhǎo? Zhè shì wǒ de diàn.",
         "Không tìm? Đây là quán của tôi."
        ],
        "why": "不要找了 là buông xuôi. Khi người khác đang lo, hãy đưa ra việc có thể làm."
       }
      ]
     },
     "B2": {
      "l": [
       "翻了一整晚，合約總算找到了。這麼多年，租金都是匯款，我竟然沒留意，房東……姓林。",
       "Fān le yì zhěng wǎn, hé yuē zǒng suàn zhǎo dào le. Zhè me duō nián, zū jīn dōu shì huì kuǎn, wǒ jìng rán méi liú yì, fáng dōng… xìng lín.",
       "Lục cả đêm, cuối cùng cũng thấy hợp đồng. Bao năm nay tiền thuê toàn chuyển khoản, vậy mà tôi không để ý, chủ nhà… họ Lâm."
      ],
      "o": [
       {
        "l": [
         "姓林，又有房子在這條街上……該不會就是林阿姨吧？",
         "Xìng lín, yòu yǒu fáng zi zài zhè tiáo jiē shàng… gāi bú huì jiù shì Lín ā yí ba?",
         "Họ Lâm, lại có nhà trên phố này… không lẽ chính là cô Lâm?"
        ],
        "r": [
         "……就是她。繞了一大圈，原來是熟人。",
         "… jiù shì tā. Rào le yí dà quān, yuán lái shì shú rén.",
         "…Chính là cô ấy. Đi một vòng lớn, hóa ra người quen."
        ]
       },
       {
        "l": [
         "既然知道是誰了，事不宜遲，今天就登門拜訪吧。",
         "Jì rán zhī dào shì shuí le, shì bù yí chí, jīn tiān jiù dēng mén bài fǎng ba.",
         "Đã biết là ai rồi thì không nên chậm trễ, hôm nay tới nhà thăm luôn đi ạ."
        ],
        "r": [
         "嗯。別空手去，帶點水果。",
         "Ēn. Bié kōng shǒu qù, dài diǎn shuǐ guǒ.",
         "Ừ. Đừng đi tay không, mang ít trái cây."
        ]
       },
       {
        "l": [
         "十五年都沒發現，現在知道也太遲了。",
         "Shí wǔ nián dōu méi fā xiàn, xiàn zài zhī dào yě tài chí le.",
         "Mười lăm năm không nhận ra, giờ biết cũng quá muộn."
        ],
        "r": [
         "太遲？店還開著，就不遲。",
         "Tài chí? Diàn hái kāi zhe, jiù bù chí.",
         "Quá muộn? Quán còn mở thì chưa muộn."
        ],
        "why": "太遲了 dập tắt hy vọng. Câu hợp lúc này là 事不宜遲: việc không nên chậm trễ."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "哎唷，周老闆！阿海！你們怎麼來了？快進來坐！",
       "Āi yō, Zhōu lǎo bǎn! Ā Hǎi! Nǐ mén zěn me lái le? Kuài jìn lái zuò!",
       "Ối dào, ông chủ Chu! A Hải! Sao lại tới đây? Vào ngồi mau!"
      ],
      "o": [
       {
        "l": [
         "阿姨好，這是給您的水果。",
         "Ā yí hǎo, zhè shì gěi nín de shuǐ guǒ.",
         "Chào cô, đây là trái cây biếu cô ạ."
        ],
        "r": [
         "哎唷，不用帶東西啦！謝謝喔！",
         "Āi yō, bú yòng dài dōng xi la! Xiè xie o!",
         "Ối dào, không cần mang gì đâu! Cảm ơn nhé!"
        ]
       },
       {
        "l": [
         "阿姨，不要賣房子。",
         "Ā yí, bú yào mài fáng zi.",
         "Cô ơi, đừng bán nhà."
        ],
        "r": [
         "哎唷，先喝茶啦！",
         "Āi yō, xiān hē chá la!",
         "Ối dào, uống trà trước đã!"
        ],
        "why": "Vào thẳng việc lớn thì hơi vội. Người lớn tuổi thường hỏi thăm, uống trà rồi mới bàn việc."
       },
       {
        "l": [
         "我們坐車來的。",
         "Wǒ mén zuò chē lái de.",
         "Bọn cháu đi xe tới."
        ],
        "r": [
         "哎唷，這麼近，你們坐車喔？",
         "Āi yō, zhè me jìn, nǐ mén zuò chē o?",
         "Ối dào, gần thế này mà đi xe à?"
        ],
        "why": "你們怎麼來了 là câu đón khách ngạc nhiên vui vẻ, không hỏi đi bằng gì."
       }
      ]
     },
     "B2": {
      "l": [
       "哎唷喂，周老闆，稀客稀客！阿海也來了！今天是吹什麼風啊？別站在門口，快進來喝杯茶！",
       "Āi yō wéi, Zhōu lǎo bǎn, xī kè xī kè! Ā Hǎi yě lái le! Jīn tiān shì chuī shén me fēng a? Bié zhàn zài mén kǒu, kuài jìn lái hē bēi chá!",
       "Ôi chao, ông chủ Chu, khách quý khách quý! A Hải cũng tới! Hôm nay gió nào thổi vậy? Đừng đứng ở cửa, vào uống chén trà mau!"
      ],
      "o": [
       {
        "l": [
         "一點小意思，不成敬意，請阿姨笑納。",
         "Yì diǎn xiǎo yì si, bù chéng jìng yì, qǐng ā yí xiào nà.",
         "Chút quà mọn, không đáng là bao, mong cô nhận cho."
        ],
        "r": [
         "哎唷，都是老鄰居了，還這麼多禮！",
         "Āi yō, dōu shì lǎo lín jū le, hái zhè me duō lǐ!",
         "Ối dào, hàng xóm lâu năm cả mà còn khách sáo thế!"
        ]
       },
       {
        "l": [
         "不瞞您說，我們是為了房子的事來的。",
         "Bù mán nín shuō, wǒ mén shì wèi le fáng zi de shì lái de.",
         "Không giấu gì cô, bọn cháu tới vì chuyện căn nhà."
        ],
        "r": [
         "哎唷，椅子都還沒坐熱，就要談正事啦？",
         "Āi yō, yǐ zi dōu hái méi zuò rè, jiù yào tán zhèng shì la?",
         "Ối dào, ghế ngồi chưa ấm đã bàn chính sự rồi à?"
        ],
        "why": "Câu này lịch sự nhưng hơi sớm. Nên hỏi thăm, nhận chén trà rồi hãy vào chuyện."
       },
       {
        "l": [
         "稀客？我們不是西方人啊。",
         "Xī kè? Wǒ mén bú shì xī fāng rén a.",
         "\"Hi khách\"? Bọn cháu đâu phải người phương Tây."
        ],
        "r": [
         "哎唷，稀客是「很少來的客人」啦！",
         "Āi yō, xī kè shì “hěn shǎo lái de kè rén” la!",
         "Ối dào, \"稀客\" là khách hiếm khi tới!"
        ],
        "why": "稀客 = khách quý lâu ngày mới tới. 稀 (hiếm) đọc giống 西 (tây) nhưng khác nghĩa."
       }
      ]
     }
    }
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
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "阿姨跟你們說，那棟房子很舊了，下雨的時候，水會進來。修房子很貴啊。",
       "Ā yí gēn nǐ mén shuō, nà dòng fáng zi hěn jiù le, xià yǔ de shí hòu, shuǐ huì jìn lái. Xiū fáng zi hěn guì a.",
       "Cô nói này, căn nhà đó cũ lắm rồi, lúc mưa nước vào nhà. Sửa nhà đắt lắm."
      ],
      "o": [
       {
        "l": [
         "所以您才想賣房子，對嗎？",
         "Suǒ yǐ nín cái xiǎng mài fáng zi, duì ma?",
         "Vì vậy cô mới muốn bán nhà, đúng không ạ?"
        ],
        "r": [
         "對啊！那是我爸爸的房子，我也不想賣啊。",
         "Duì a! Nà shì wǒ bà ba de fáng zi, wǒ yě bù xiǎng mài a.",
         "Đúng rồi! Đó là nhà của bố cô, cô cũng đâu muốn bán."
        ]
       },
       {
        "l": [
         "要多少錢呢？",
         "Yào duō shǎo qián ne?",
         "Cần bao nhiêu tiền ạ?"
        ],
        "r": [
         "三十萬啊！阿姨沒有那麼多錢啦。",
         "Sān shí wàn a! Ā yí méi yǒu nà me duō qián la.",
         "Ba trăm nghìn! Cô đâu có nhiều tiền thế."
        ]
       },
       {
        "l": [
         "水會進來？可以洗澡啊。",
         "Shuǐ huì jìn lái? Kě yǐ xǐ zǎo a.",
         "Nước vào nhà? Tắm được mà."
        ],
        "r": [
         "哎唷，阿姨是說真的啦！",
         "Āi yō, ā yí shì shuō zhēn de la!",
         "Ối dào, cô nói thật đấy!"
        ],
        "why": "Người ta đang kể khó khăn thì đừng đùa. Nói 真辛苦 hoặc 要多少錢呢？"
       }
      ]
     },
     "B2": {
      "l": [
       "不是阿姨狠心啦，那棟房子屋齡四十幾年了，屋頂漏水漏得一塌糊塗，光修理費就把阿姨嚇死了。",
       "Bú shì ā yí hěn xīn la, nà dòng fáng zi wū líng sì shí jǐ nián le, wū dǐng lòu shuǐ lòu de yì tā hú tú, guāng xiū lǐ fèi jiù bǎ ā yí xià sǐ le.",
       "Không phải cô nhẫn tâm đâu, căn nhà đó hơn bốn mươi năm tuổi rồi, mái dột tơi tả, riêng tiền sửa đã làm cô sợ chết khiếp."
      ],
      "o": [
       {
        "l": [
         "原來您不是不念舊，而是修理費實在負擔不起。",
         "Yuán lái nín bú shì bú niàn jiù, ér shì xiū lǐ fèi shí zài fù dān bù qǐ.",
         "Hóa ra không phải cô không trọng tình cũ, mà là tiền sửa thật sự kham không nổi."
        ],
        "r": [
         "你最懂阿姨了！那是我爸爸留下來的，誰捨得賣啊？",
         "Nǐ zuì dǒng ā yí le! Nà shì wǒ bà ba liú xià lái de, shuí shě de mài a?",
         "Cháu hiểu cô nhất! Đó là nhà bố cô để lại, ai nỡ bán chứ?"
        ]
       },
       {
        "l": [
         "方便請教一下，師傅估價大概是多少嗎？",
         "Fāng biàn qǐng jiào yí xià, shī fù gū jià dà gài shì duō shǎo ma?",
         "Cho cháu hỏi, thợ báo giá khoảng bao nhiêu ạ?"
        ],
        "r": [
         "三十萬！還不包括油漆，你說嚇不嚇人？",
         "Sān shí wàn! Hái bù bāo kuò yóu qī, nǐ shuō xià bú xià rén?",
         "Ba trăm nghìn! Còn chưa tính sơn, cháu nói xem có đáng sợ không?"
        ]
       },
       {
        "l": [
         "四十幾年？那房子比我爸還老，該拆了。",
         "Sì shí jǐ nián? Nà fáng zi bǐ wǒ bà hái lǎo, gāi chāi le.",
         "Hơn bốn mươi năm? Nhà đó còn già hơn bố cháu, nên phá rồi."
        ],
        "r": [
         "哎唷，照你這樣說，阿姨也該拆了喔？",
         "Āi yō, zhào nǐ zhè yàng shuō, ā yí yě gāi chāi le o?",
         "Ối dào, nói như cháu thì cô cũng nên bị phá à?"
        ],
        "why": "拆 là phá dỡ. Đó là kỷ vật của bố cô, nói vậy vừa mất lòng vừa ngược với việc bạn tới xin."
       }
      ]
     }
    }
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
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "陳經理說，這個月賣給他，就多給我五十萬。你說，阿姨怎麼辦？",
       "Chén jīng lǐ shuō, zhè ge yuè mài gěi tā, jiù duō gěi wǒ wǔ shí wàn. Nǐ shuō, ā yí zěn me bàn?",
       "Quản lý Trần nói, bán cho ông ấy trong tháng này thì trả thêm năm trăm nghìn. Cháu nói xem, cô làm sao đây?"
      ],
      "o": [
       {
        "l": [
         "我們幫您修房子，您等我們一下，好嗎？",
         "Wǒ mén bāng nín xiū fáng zi, nín děng wǒ mén yí xià, hǎo ma?",
         "Bọn cháu giúp cô sửa nhà, cô chờ bọn cháu một chút nhé?"
        ],
        "r": [
         "你們幫阿姨修？……讓阿姨想一想。",
         "Nǐ mén bāng ā yí xiū?… ràng ā yí xiǎng yì xiǎng.",
         "Các cháu sửa giúp cô? …Để cô nghĩ xem."
        ]
       },
       {
        "l": [
         "請您先不要決定，給我們五天，好嗎？",
         "Qǐng nín xiān bú yào jué dìng, gěi wǒ mén wǔ tiān, hǎo ma?",
         "Cô khoan quyết định, cho bọn cháu năm ngày nhé?"
        ],
        "r": [
         "好啦好啦，五天可以啦。",
         "Hǎo la hǎo la, wǔ tiān kě yǐ la.",
         "Được rồi được rồi, năm ngày thì được."
        ]
       },
       {
        "l": [
         "五十萬很多，您快賣！",
         "Wǔ shí wàn hěn duō, nín kuài mài!",
         "Năm trăm nghìn nhiều lắm, cô bán mau!"
        ],
        "r": [
         "咦？你不是來幫周老闆的嗎？",
         "Yí? Nǐ bú shì lái bāng Zhōu lǎo bǎn de ma?",
         "Ơ? Cháu không phải tới giúp ông chủ Chu à?"
        ],
        "why": "快賣 là giục bán. Bạn tới để xin cô chờ: 先不要決定."
       }
      ]
     },
     "B2": {
      "l": [
       "那個陳經理開口就說，月底以前簽字，再加碼五十萬。阿姨這幾天翻來覆去，睡都睡不好，你說該怎麼辦才好？",
       "Nà ge Chén jīng lǐ kāi kǒu jiù shuō, yuè dǐ yǐ qián qiān zì, zài jiā mǎ wǔ shí wàn. Ā yí zhè jǐ tiān fān lái fù qù, shuì dōu shuì bù hǎo, nǐ shuō gāi zěn me bàn cái hǎo?",
       "Cậu quản lý Trần đó mở miệng là bảo, ký trước cuối tháng thì thêm năm trăm nghìn. Mấy hôm nay cô trằn trọc, ngủ cũng không yên, cháu nói xem phải làm sao?"
      ],
      "o": [
       {
        "l": [
         "如果修屋頂的錢由我們想辦法籌，您願不願意再緩一緩？",
         "Rú guǒ xiū wū dǐng de qián yóu wǒ mén xiǎng bàn fǎ chóu, nín yuàn bú yuàn yì zài huǎn yì huǎn?",
         "Nếu tiền sửa mái để bọn cháu tìm cách gom, cô có chịu hoãn lại chút không ạ?"
        ],
        "r": [
         "你們要幫阿姨籌錢？哎唷……你們這些孩子喔。",
         "Nǐ mén yào bāng ā yí chóu qián? Āi yō… nǐ mén zhè xiē hái zi o.",
         "Các cháu gom tiền giúp cô? Ối dào… mấy đứa này."
        ]
       },
       {
        "l": [
         "字一簽就回不了頭了，請您至少等到這個星期五。",
         "Zì yì qiān jiù huí bù liǎo tóu le, qǐng nín zhì shǎo děng dào zhè ge xīng qí wǔ.",
         "Ký rồi là không quay lại được, xin cô ít nhất đợi tới thứ Sáu này."
        ],
        "r": [
         "說得也是……好啦，阿姨就等到星期五。",
         "Shuō de yě shì… hǎo la, ā yí jiù děng dào xīng qí wǔ.",
         "Nói cũng phải… thôi được, cô đợi tới thứ Sáu."
        ]
       },
       {
        "l": [
         "加碼五十萬？換成是我，早就簽了。",
         "Jiā mǎ wǔ shí wàn? Huàn chéng shì wǒ, zǎo jiù qiān le.",
         "Thêm năm trăm nghìn? Là cháu thì ký từ lâu rồi."
        ],
        "r": [
         "咦？你到底是哪一邊的啊？",
         "Yí? Nǐ dào dǐ shì nǎ yì biān de a?",
         "Ơ? Rốt cuộc cháu ở phe nào vậy?"
        ],
        "why": "換成是我 = nếu là tôi. Câu này xúi cô ký, ngược hẳn với việc bạn tới để xin."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你好，我是阿寶，小晴的朋友。現在可以跟你說話嗎？",
       "Nǐ hǎo, wǒ shì Ā Bǎo, Xiǎo Qíng de péng you. Xiàn zài kě yǐ gēn nǐ shuō huà ma?",
       "Chào bạn, mình là A Bảo, bạn của Tiểu Tình. Giờ nói chuyện với bạn được không?"
      ],
      "o": [
       {
        "l": [
         "可以，謝謝你幫忙。",
         "Kě yǐ, xiè xie nǐ bāng máng.",
         "Được, cảm ơn bạn giúp đỡ."
        ],
        "r": [
         "不會。你們的咖啡很好喝。",
         "Bú huì. Nǐ mén de kā fēi hěn hǎo hē.",
         "Có gì đâu. Cà phê quán bạn ngon lắm."
        ]
       },
       {
        "l": [
         "你們公司不好！",
         "Nǐ mén gōng sī bù hǎo!",
         "Công ty các bạn không tốt!"
        ],
        "r": [
         "對不起。其實，我也想幫你們。",
         "Duì bù qǐ. Qí shí, wǒ yě xiǎng bāng nǐ mén.",
         "Xin lỗi. Thật ra mình cũng muốn giúp các bạn."
        ],
        "why": "Bạn ấy tới để giúp. Trách ngay câu đầu thì khó hợp tác, cảm ơn trước đã."
       },
       {
        "l": [
         "不可以，我不認識你。",
         "Bù kě yǐ, wǒ bú rèn shì nǐ.",
         "Không được, mình không biết bạn."
        ],
        "r": [
         "呃，我是小晴的朋友……她沒有跟你說嗎？",
         "È, wǒ shì Xiǎo Qíng de péng you… tā méi yǒu gēn nǐ shuō ma?",
         "Ờ, mình là bạn của Tiểu Tình… cô ấy chưa nói với bạn à?"
        ],
        "why": "Bạn ấy vừa giới thiệu là 小晴的朋友, và bạn đang cần giúp. Hãy đáp 可以."
       }
      ]
     },
     "B2": {
      "l": [
       "您好，冒昧傳訊息給您。我是阿寶，在神光公司上班，是小晴介紹的。不好意思，請問現在方便聊幾句嗎？",
       "Nín hǎo, mào mèi chuán xùn xī gěi nín. Wǒ shì Ā Bǎo, zài shén guāng gōng sī shàng bān, shì Xiǎo Qíng jiè shào de. Bù hǎo yì si, qǐng wèn xiàn zài fāng biàn liáo jǐ jù ma?",
       "Chào bạn, mạo muội nhắn tin cho bạn. Mình là A Bảo, làm ở công ty Thần Quang, Tiểu Tình giới thiệu. Xin lỗi, giờ có tiện nói vài câu không?"
      ],
      "o": [
       {
        "l": [
         "方便。你在那邊上班，還願意幫我們，真的很感謝。",
         "Fāng biàn. Nǐ zài nà biān shàng bān, hái yuàn yì bāng wǒ mén, zhēn de hěn gǎn xiè.",
         "Tiện. Bạn làm bên đó mà vẫn chịu giúp bọn mình, thật sự cảm ơn."
        ],
        "r": [
         "老實說，我也猶豫過。但那杯咖啡，我忘不了。",
         "Lǎo shí shuō, wǒ yě yóu yù guò. Dàn nà bēi kā fēi, wǒ wàng bù liǎo.",
         "Nói thật, mình cũng từng do dự. Nhưng ly cà phê đó, mình không quên được."
        ]
       },
       {
        "l": [
         "神光公司？你該不會是來打聽消息的吧？",
         "Shén guāng gōng sī? Nǐ gāi bú huì shì lái dǎ tīng xiāo xī de ba?",
         "Công ty Thần Quang? Không phải bạn tới dò tin đấy chứ?"
        ],
        "r": [
         "我能理解您的懷疑。其實，我是想找別的辦法。",
         "Wǒ néng lǐ jiě nín de huái yí. Qí shí, wǒ shì xiǎng zhǎo bié de bàn fǎ.",
         "Mình hiểu bạn nghi ngờ. Thật ra, mình muốn tìm cách khác."
        ],
        "why": "Nghi ngờ cũng dễ hiểu, nhưng hỏi thẳng vậy làm người có ý tốt chùn lại. Cảm ơn trước rồi hãy hỏi."
       },
       {
        "l": [
         "冒昧？我不認識姓冒的人。",
         "Mào mèi? Wǒ bú rèn shì xìng mào de rén.",
         "\"Mạo muội\"? Mình không quen ai họ Mạo."
        ],
        "r": [
         "呃，「冒昧」是我怕打擾您的意思……",
         "È, “mào mèi” shì wǒ pà dǎ rǎo nín de yì si…",
         "Ờ, \"mạo muội\" là ý mình sợ làm phiền bạn…"
        ],
        "why": "冒昧 = mạo muội, lời mở đầu khi bất ngờ liên lạc với người chưa quen."
       }
      ]
     }
    }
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
    "pl": "Tin nhắn",
    "lv": {
     "A2": {
      "l": [
       "我們的老闆還沒決定。如果很多人都喜歡這家店，也許他會聽。",
       "Wǒ mén de lǎo bǎn hái méi jué dìng. Rú guǒ hěn duō rén dōu xǐ huān zhè jiā diàn, yě xǔ tā huì tīng.",
       "Sếp mình vẫn chưa quyết. Nếu rất nhiều người thích quán này, có lẽ ông ấy sẽ nghe."
      ],
      "o": [
       {
        "l": [
         "那我們要怎麼做呢？",
         "Nà wǒ mén yào zěn me zuò ne?",
         "Vậy bọn mình phải làm thế nào?"
        ],
        "r": [
         "可以請大家寫名字，或是一起來店裡。",
         "Kě yǐ qǐng dà jiā xiě míng zì, huò shì yì qǐ lái diàn lǐ.",
         "Có thể nhờ mọi người ghi tên, hoặc cùng tới quán."
        ]
       },
       {
        "l": [
         "我們可以請客人寫他們的故事。",
         "Wǒ mén kě yǐ qǐng kè rén xiě tā mén de gù shì.",
         "Bọn mình có thể nhờ khách viết câu chuyện của họ."
        ],
        "r": [
         "這個很好。大家都喜歡聽故事。",
         "Zhè ge hěn hǎo. Dà jiā dōu xǐ huān tīng gù shì.",
         "Cái này hay. Ai cũng thích nghe chuyện."
        ]
       },
       {
        "l": [
         "你去跟他吵架！",
         "Nǐ qù gēn tā chǎo jià!",
         "Bạn đi cãi nhau với ông ấy đi!"
        ],
        "r": [
         "呃……我會沒有工作。",
         "È… wǒ huì méi yǒu gōng zuò.",
         "Ờ… mình sẽ mất việc."
        ],
        "why": "吵架 là cãi nhau. Muốn nhờ nói giúp thì dùng 跟他說說看."
       }
      ]
     },
     "B2": {
      "l": [
       "老實說，總經理那邊還沒有定案。只要能證明這家店對這一帶的居民不可或缺，說不定還有轉圜的餘地。",
       "Lǎo shí shuō, zǒng jīng lǐ nà biān hái méi yǒu dìng àn. Zhǐ yào néng zhèng míng zhè jiā diàn duì zhè yí dài de jū mín bù kě huò quē, shuō bú dìng hái yǒu zhuǎn huán de yú dì.",
       "Nói thật, bên tổng giám đốc vẫn chưa chốt. Chỉ cần chứng minh quán này không thể thiếu với cư dân quanh đây, biết đâu vẫn còn đường xoay chuyển."
      ],
      "o": [
       {
        "l": [
         "具體來說，他比較看重哪一類的證明？",
         "Jù tǐ lái shuō, tā bǐ jiào kàn zhòng nǎ yí lèi de zhèng míng?",
         "Cụ thể thì ông ấy coi trọng loại bằng chứng nào hơn?"
        ],
        "r": [
         "連署和媒體報導都有用，但最好讓他親自來一趟。",
         "Lián shǔ hé méi tǐ bào dǎo dōu yǒu yòng, dàn zuì hǎo ràng tā qīn zì lái yí tàng.",
         "Chữ ký và báo chí đều có ích, nhưng tốt nhất là để ông ấy tự tới một lần."
        ]
       },
       {
        "l": [
         "與其給他看數字，不如讓他聽聽客人的故事。",
         "Yǔ qí gěi tā kàn shù zì, bù rú ràng tā tīng ting kè rén de gù shì.",
         "Thay vì cho ông ấy xem con số, chi bằng để ông ấy nghe chuyện của khách."
        ],
        "r": [
         "說得好。數字會忘，故事不會。",
         "Shuō de hǎo. Shù zì huì wàng, gù shì bú huì.",
         "Nói hay lắm. Con số thì quên, câu chuyện thì không."
        ]
       },
       {
        "l": [
         "既然還沒定案，那就不用擔心了。",
         "Jì rán hái méi dìng àn, nà jiù bú yòng dān xīn le.",
         "Đã chưa chốt thì không cần lo nữa."
        ],
        "r": [
         "呃，不好意思，月底就要定了，還是得快一點。",
         "È, bù hǎo yì si, yuè dǐ jiù yào dìng le, hái shì děi kuài yì diǎn.",
         "Ờ, xin lỗi, cuối tháng là chốt rồi, vẫn phải nhanh lên."
        ],
        "why": "還沒定案 nghĩa là còn cơ hội, không phải đã an toàn. Nên hỏi tiếp cần làm gì."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "欸，我想到了！星期五晚上，請大家都來店裡，好不好？",
       "Èi, wǒ xiǎng dào le! Xīng qí wǔ wǎn shàng, qǐng dà jiā dōu lái diàn lǐ, hǎo bù hǎo?",
       "Ê, mình nghĩ ra rồi! Tối thứ Sáu, mời mọi người tới quán, được không?"
      ],
      "o": [
       {
        "l": [
         "好！請大家帶舊照片來。",
         "Hǎo! Qǐng dà jiā dài jiù zhào piān lái.",
         "Được! Mời mọi người mang ảnh cũ tới."
        ],
        "r": [
         "哇，舊照片超棒的耶！",
         "Wā, jiù zhào piān chāo bàng de ye!",
         "Oa, ảnh cũ thì tuyệt quá!"
        ]
       },
       {
        "l": [
         "很好，可是只有四天，時間夠嗎？",
         "Hěn hǎo, kě shì zhǐ yǒu sì tiān, shí jiān gòu ma?",
         "Hay đó, nhưng chỉ có bốn ngày, đủ thời gian không?"
        ],
        "r": [
         "夠夠夠！我今天就開始！",
         "Gòu gòu gòu! Wǒ jīn tiān jiù kāi shǐ!",
         "Đủ đủ đủ! Hôm nay mình bắt đầu luôn!"
        ]
       },
       {
        "l": [
         "星期五晚上我想睡覺。",
         "Xīng qí wǔ wǎn shàng wǒ xiǎng shuì jué.",
         "Tối thứ Sáu mình muốn ngủ."
        ],
        "r": [
         "蛤～？不要這樣啦！",
         "Há? Bú yào zhè yàng la!",
         "Hả~? Đừng vậy mà!"
        ],
        "why": "Câu này dập tắt ý tưởng của bạn. Nếu lo thì nêu cái lo cụ thể: 時間夠嗎？"
       }
      ]
     },
     "B2": {
      "l": [
       "欸欸，我靈感來了！乾脆星期五晚上辦一場「月河之夜」，請老客人輪流上台講故事，超有畫面的吧！",
       "Èi èi, wǒ líng gǎn lái le! Gān cuì xīng qí wǔ wǎn shàng bàn yì chǎng “Yuè Hé zhī yè”, qǐng lǎo kè rén lún liú shàng tái jiǎng gù shì, chāo yǒu huà miàn de ba!",
       "Ê ê, mình có cảm hứng rồi! Hay tối thứ Sáu tổ chức luôn \"Đêm Nguyệt Hà\", mời khách quen lần lượt lên kể chuyện, nghĩ thôi đã thấy cảnh rồi!"
      ],
      "o": [
       {
        "l": [
         "這點子太讚了，再布置一面老照片牆，氣氛一定更好。",
         "Zhè diǎn zi tài zàn le, zài bù zhì yí miàn lǎo zhào piān qiáng, qì fēn yí dìng gèng hǎo.",
         "Ý này quá đỉnh, dựng thêm một bức tường ảnh cũ thì không khí còn hay hơn."
        ],
        "r": [
         "老照片牆！我起雞皮疙瘩了！海報交給我！",
         "Lǎo zhào piān qiáng! Wǒ qǐ jī pí gē da le! Hǎi bào jiāo gěi wǒ!",
         "Tường ảnh cũ! Mình nổi da gà rồi! Áp phích để mình!"
        ]
       },
       {
        "l": [
         "構想很好，只是剩下四天，人手跟經費夠嗎？",
         "Gòu xiǎng hěn hǎo, zhǐ shì shèng xià sì tiān, rén shǒu gēn jīng fèi gòu ma?",
         "Ý tưởng hay, chỉ là còn bốn ngày, đủ người và kinh phí không?"
        ],
        "r": [
         "時間是有點趕，可是大家一起拚，一定行！",
         "Shí jiān shì yǒu diǎn gǎn, kě shì dà jiā yì qǐ pàn, yí dìng xíng!",
         "Thời gian hơi gấp, nhưng cùng cố thì nhất định được!"
        ]
       },
       {
        "l": [
         "月河之夜？聽起來會虧錢。",
         "Yuè Hé zhī yè? Tīng qǐ lái huì kuī qián.",
         "Đêm Nguyệt Hà? Nghe như sẽ lỗ vốn."
        ],
        "r": [
         "蛤～？又不是為了賺錢才辦的！",
         "Há? Yòu bú shì wèi le zhuàn qián cái bàn de!",
         "Hả~? Có phải tổ chức để kiếm tiền đâu!"
        ],
        "why": "虧錢 là lỗ vốn. Lo tiền thì hỏi cụ thể 經費夠嗎？, đừng phán luôn kết quả."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "請很多人來？……我不會說話。",
       "Qǐng hěn duō rén lái?… wǒ bú huì shuō huà.",
       "Mời nhiều người tới? …Tôi không biết ăn nói."
      ],
      "o": [
       {
        "l": [
         "您做咖啡就好，我們來說。",
         "Nín zuò kā fēi jiù hǎo, wǒ mén lái shuō.",
         "Chú chỉ cần pha cà phê, để bọn cháu nói."
        ],
        "r": [
         "……這個，我會。",
         "… zhè ge, wǒ huì.",
         "…Cái đó thì tôi biết."
        ]
       },
       {
        "l": [
         "沒關係，大家都喜歡您的咖啡。",
         "Méi guān xi, dà jiā dōu xǐ huān nín de kā fēi.",
         "Không sao đâu, ai cũng thích cà phê của chú."
        ],
        "r": [
         "……少來。",
         "… shǎo lái.",
         "…Thôi đi."
        ]
       },
       {
        "l": [
         "對，您說話不好聽。",
         "Duì, nín shuō huà bù hǎo tīng.",
         "Đúng, chú nói chuyện khó nghe."
        ],
        "r": [
         "……你明天早一點來，洗廁所。",
         "… nǐ míng tiān zǎo yì diǎn lái, xǐ cè suǒ.",
         "…Mai cậu tới sớm, cọ nhà vệ sinh."
        ],
        "why": "我不會說話 là lời khiêm tốn, nên đáp để người ta yên tâm, đừng gật theo."
       }
      ]
     },
     "B2": {
      "l": [
       "辦活動？要我站在一堆人面前講話？……我這個人，嘴巴笨，你們饒了我吧。",
       "Bàn huó dòng? Yào wǒ zhàn zài yì duī rén miàn qián jiǎng huà?… wǒ zhè ge rén, zuǐ bā bèn, nǐ mén ráo le wǒ ba.",
       "Tổ chức sự kiện? Bắt tôi đứng nói trước cả đám người? …Tôi vụng miệng lắm, các cậu tha cho tôi đi."
      ],
      "o": [
       {
        "l": [
         "您負責泡咖啡，主持的事交給我們，各做各的拿手活。",
         "Nín fù zé pào kā fēi, zhǔ chí de shì jiāo gěi wǒ mén, gè zuò gè de ná shǒu huó.",
         "Chú lo pha cà phê, việc dẫn chương trình để bọn cháu, ai làm việc nấy giỏi."
        ],
        "r": [
         "……泡咖啡，倒是難不倒我。",
         "… pào kā fēi, dào shì nán bù dǎo wǒ.",
         "…Pha cà phê thì không làm khó được tôi."
        ]
       },
       {
        "l": [
         "您十五年來泡的每一杯，比什麼話都有說服力。",
         "Nín shí wǔ nián lái pào de měi yì bēi, bǐ shén me huà dōu yǒu shuō fú lì.",
         "Từng ly chú pha suốt mười lăm năm nay thuyết phục hơn mọi lời nói."
        ],
        "r": [
         "……少灌我迷湯。",
         "… shǎo guàn wǒ mí tāng.",
         "…Bớt nịnh tôi đi."
        ]
       },
       {
        "l": [
         "嘴巴笨沒關係，臉不要那麼兇就好。",
         "Zuǐ bā bèn méi guān xi, liǎn bú yào nà me xiōng jiù hǎo.",
         "Vụng miệng không sao, mặt đừng dữ vậy là được."
        ],
        "r": [
         "……我天生就長這樣。",
         "… wǒ tiān shēng jiù zhǎng zhè yàng.",
         "…Trời sinh mặt tôi thế."
        ],
        "why": "嘴巴笨 là lời tự nhận khiêm tốn. Chê thêm vẻ mặt thì chỉ làm ông chủ ngại hơn."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "星期五有很多人來喔？哎唷，好熱鬧。阿姨可以做什麼？",
       "Xīng qí wǔ yǒu hěn duō rén lái o? Āi yō, hǎo rè nào. Ā yí kě yǐ zuò shén me?",
       "Thứ Sáu nhiều người tới hả? Ối dào, vui quá. Cô làm được gì nào?"
      ],
      "o": [
       {
        "l": [
         "請您來坐坐，聽大家說話。",
         "Qǐng nín lái zuò zuò, tīng dà jiā shuō huà.",
         "Mời cô tới ngồi, nghe mọi người nói chuyện ạ."
        ],
        "r": [
         "好啊，阿姨最喜歡聽故事了。",
         "Hǎo a, ā yí zuì xǐ huān tīng gù shì le.",
         "Được chứ, cô thích nghe chuyện nhất."
        ]
       },
       {
        "l": [
         "您的湯很好喝，可以請您做湯嗎？",
         "Nín de tāng hěn hǎo hē, kě yǐ qǐng nín zuò tāng ma?",
         "Canh của cô ngon lắm, nhờ cô nấu canh được không ạ?"
        ],
        "r": [
         "做湯？可以啊！你們要幾碗？",
         "Zuò tāng? Kě yǐ a! Nǐ mén yào jǐ wǎn?",
         "Nấu canh? Được chứ! Các cháu cần mấy bát?"
        ]
       },
       {
        "l": [
         "您在家看電視就好。",
         "Nín zài jiā kàn diàn shì jiù hǎo.",
         "Cô ở nhà xem tivi là được."
        ],
        "r": [
         "哎唷，你覺得阿姨老了喔？",
         "Āi yō, nǐ jué de ā yí lǎo le o?",
         "Ối dào, cháu thấy cô già rồi à?"
        ],
        "why": "……就好 ở đây nghe như gạt cô ra. Muốn mời thì nói 請您來……."
       }
      ]
     },
     "B2": {
      "l": [
       "辦活動喔？哎唷，這條街好久沒這麼熱鬧了。阿姨雖然年紀一大把，手腳還俐落得很，有什麼要阿姨幫忙的？",
       "Bàn huó dòng o? Āi yō, zhè tiáo jiē hǎo jiǔ méi zhè me rè nào le. Ā yí suī rán nián jì yí dà bǎ, shǒu jiǎo hái lì luò de hěn, yǒu shén me yào ā yí bāng máng de?",
       "Tổ chức sự kiện à? Ối dào, phố này lâu lắm chưa vui thế. Cô tuy có tuổi nhưng tay chân còn nhanh nhẹn lắm, cần cô giúp gì nào?"
      ],
      "o": [
       {
        "l": [
         "您什麼都不用做，只要到場聽聽大家的心聲，就是最大的支持。",
         "Nín shén me dōu bú yòng zuò, zhǐ yào dào chǎng tīng ting dà jiā de xīn shēng, jiù shì zuì dà de zhī chí.",
         "Cô không cần làm gì, chỉ cần tới nghe nỗi lòng mọi người là ủng hộ lớn nhất rồi ạ."
        ],
        "r": [
         "心聲喔……聽起來，你是有話要跟阿姨說吧。",
         "Xīn shēng o… tīng qǐ lái, nǐ shì yǒu huà yào gēn ā yí shuō ba.",
         "Nỗi lòng à… nghe như cháu có điều muốn nói với cô nhỉ."
        ]
       },
       {
        "l": [
         "整條街都知道您的湯是一絕，不曉得能不能麻煩您煮一鍋？",
         "Zhěng tiáo jiē dōu zhī dào nín de tāng shì yì jué, bù xiǎo de néng bù néng má fan nín zhǔ yì guō?",
         "Cả phố đều biết canh của cô là nhất, không biết nhờ cô nấu một nồi được không ạ?"
        ],
        "r": [
         "哎唷，嘴巴這麼甜，不煮都不行了！",
         "Āi yō, zuǐ bā zhè me tián, bù zhǔ dōu bù xíng le!",
         "Ối dào, miệng ngọt thế, không nấu không được!"
        ]
       },
       {
        "l": [
         "您年紀大了，還是別添麻煩比較好。",
         "Nín nián jì dà le, hái shì bié tiān má fan bǐ jiào hǎo.",
         "Cô lớn tuổi rồi, tốt nhất đừng gây thêm phiền."
        ],
        "r": [
         "哎唷，嫌阿姨礙手礙腳喔？",
         "Āi yō, xián ā yí ài shǒu ài jiǎo o?",
         "Ối dào, chê cô vướng chân vướng tay à?"
        ],
        "why": "添麻煩 là gây thêm phiền. Cô đang muốn góp sức, nói vậy rất tổn thương."
       }
      ]
     }
    }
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
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "好啦，阿姨去聽聽看。房子的事，星期五以後再說啦。",
       "Hǎo la, ā yí qù tīng ting kàn. Fáng zi de shì, xīng qí wǔ yǐ hòu zài shuō la.",
       "Được rồi, cô đi nghe thử. Chuyện nhà, để sau thứ Sáu hãy nói."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "好啦好啦，阿姨就去捧個場。至於簽約的事嘛……等聽完你們怎麼說，再決定也不遲。",
       "Hǎo la hǎo la, ā yí jiù qù pěng ge chǎng. Zhì yú qiān yuē de shì ma… děng tīng wán nǐ mén zěn me shuō, zài jué dìng yě bù chí.",
       "Được rồi được rồi, cô tới ủng hộ một chuyến. Còn chuyện ký tá… nghe các cháu nói xong rồi quyết cũng chưa muộn."
      ],
      "o": []
     }
    }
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
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "做湯喔？哎唷，阿姨最會了啦！做很多很多，夠不夠？",
       "Zuò tāng o? Āi yō, ā yí zuì huì le la! Zuò hěn duō hěn duō, gòu bú gòu?",
       "Nấu canh à? Ối dào, cô giỏi nhất đấy! Nấu thật nhiều thật nhiều, đủ không?"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "煮湯喔？哎唷，你們算是找對人了！阿姨把壓箱底的那個大鍋子搬出來，保證每個人喝到飽！",
       "Zhǔ tāng o? Āi yō, nǐ mén suàn shì zhǎo duì rén le! Ā yí bǎ yā xiāng dǐ de nà ge dà guō zi bān chū lái, bǎo zhèng měi ge rén hē dào bǎo!",
       "Nấu canh à? Ối dào, các cháu tìm đúng người rồi! Cô lôi cái nồi to cất đáy rương ra, bảo đảm ai cũng uống no!"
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
    ],
    "lv": {
     "A2": {
      "l": [
       "怎麼辦！燈還沒好，杯子也不夠，七點就要開始了耶！",
       "Zěn me bàn! Dēng hái méi hǎo, bēi zi yě bú gòu, qī diǎn jiù yào kāi shǐ le ye!",
       "Làm sao đây! Đèn chưa xong, tách cũng không đủ, bảy giờ là bắt đầu rồi!"
      ],
      "o": [
       {
        "l": [
         "不要怕，我做燈，你去買杯子。",
         "Bú yào pà, wǒ zuò dēng, nǐ qù mǎi bēi zi.",
         "Đừng sợ, mình lo đèn, bạn đi mua tách."
        ],
        "r": [
         "好！哇，你今天超棒的！",
         "Hǎo! Wā, nǐ jīn tiān chāo bàng de!",
         "Được! Oa, hôm nay bạn đỉnh ghê!"
        ]
       },
       {
        "l": [
         "我們一件一件做。",
         "Wǒ mén yí jiàn yí jiàn zuò.",
         "Mình làm từng việc một."
        ],
        "r": [
         "對喔！一件一件……好，先做燈！",
         "Duì o! Yí jiàn yí jiàn… hǎo, xiān zuò dēng!",
         "Phải ha! Từng việc một… được, đèn trước!"
        ]
       },
       {
        "l": [
         "那今天不要做了。",
         "Nà jīn tiān bú yào zuò le.",
         "Vậy hôm nay thôi đừng làm nữa."
        ],
        "r": [
         "蛤？！大家都要來了耶！",
         "Há?! Dà jiā dōu yào lái le ye!",
         "Hả?! Mọi người sắp tới cả rồi mà!"
        ],
        "why": "Bạn ấy cần người chia việc, không phải bỏ cuộc. Nói 不要怕 rồi chia việc."
       }
      ]
     },
     "B2": {
      "l": [
       "完蛋了完蛋了！燈串打結，杯子少了二十個，投影機又沒反應，離開場只剩兩個多小時耶！",
       "Wán dàn le wán dàn le! Dēng chuàn dǎ jié, bēi zi shǎo le èr shí ge, tóu yǐng jī yòu méi fǎn yìng, lí kāi chǎng zhǐ shèng liǎng ge duō xiǎo shí ye!",
       "Xong đời rồi xong đời rồi! Dây đèn rối, tách thiếu hai mươi cái, máy chiếu không chạy, còn hơn hai tiếng nữa là mở màn rồi!"
      ],
      "o": [
       {
        "l": [
         "先深呼吸。燈串我來解，杯子去麵店借，投影機最後再弄。",
         "Xiān shēn hū xī. Dēng chuàn wǒ lái jiě, bēi zi qù miàn diàn jiè, tóu yǐng jī zuì hòu zài nòng.",
         "Hít sâu trước đã. Dây đèn mình gỡ, tách sang quán mì mượn, máy chiếu để sau cùng."
        ],
        "r": [
         "呼……好！你這樣一講，我突然不慌了耶！",
         "Hū… hǎo! Nǐ zhè yàng yì jiǎng, wǒ tū rán bù huāng le ye!",
         "Phù… được! Bạn nói vậy, tự nhiên mình hết hoảng!"
        ]
       },
       {
        "l": [
         "我們排個優先順序，沒做也不會怎樣的，就先放掉。",
         "Wǒ mén pái ge yōu xiān shùn xù, méi zuò yě bú huì zěn yàng de, jiù xiān fàng diào.",
         "Mình xếp thứ tự ưu tiên, việc nào không làm cũng không sao thì bỏ trước."
        ],
        "r": [
         "對喔，投影機沒有也沒差！那就只剩兩件事了嘛！",
         "Duì o, tóu yǐng jī méi yǒu yě méi chà! Nà jiù zhǐ shèng liǎng jiàn shì le ma!",
         "Phải ha, không có máy chiếu cũng chẳng sao! Vậy chỉ còn hai việc thôi!"
        ]
       },
       {
        "l": [
         "早就叫你提前準備，你都不聽。",
         "Zǎo jiù jiào nǐ tí qián zhǔn bèi, nǐ dōu bù tīng.",
         "Đã bảo bạn chuẩn bị sớm rồi mà không nghe."
        ],
        "r": [
         "嗚……現在說這個有什麼用啦！",
         "Wū… xiàn zài shuō zhè ge yǒu shén me yòng la!",
         "Hu… giờ nói cái đó ích gì chứ!"
        ],
        "why": "Trách móc lúc gấp không giúp được gì. Chia việc trước, rút kinh nghiệm sau."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，外送！林阿姨的湯，很燙喔，小心！",
       "Nín hǎo, wài sòng! Lín ā yí de tāng, hěn tàng o, xiǎo xīn!",
       "Xin chào, giao hàng! Canh của cô Lâm, nóng lắm nhé, cẩn thận!"
      ],
      "o": [
       {
        "l": [
         "謝謝！請放在這裡，喝杯水吧。",
         "Xiè xie! Qǐng fàng zài zhè lǐ, hē bēi shuǐ ba.",
         "Cảm ơn! Để đây giúp mình, uống ly nước đi."
        ],
        "r": [
         "謝啦！我還有事，先走囉！",
         "Xiè la! Wǒ hái yǒu shì, xiān zǒu luo!",
         "Cảm ơn nhé! Mình còn việc, đi trước đây!"
        ]
       },
       {
        "l": [
         "很重吧？我幫你拿。",
         "Hěn zhòng ba? Wǒ bāng nǐ ná.",
         "Nặng lắm phải không? Mình cầm giúp."
        ],
        "r": [
         "謝啦！一、二、三！……好！",
         "Xiè la! Yī, èr, sān!… hǎo!",
         "Cảm ơn! Một, hai, ba! …Xong!"
        ]
       },
       {
        "l": [
         "我們沒有買湯。",
         "Wǒ mén méi yǒu mǎi tāng.",
         "Bọn mình có mua canh đâu."
        ],
        "r": [
         "咦？可是，這裡是月河咖啡館吧？",
         "Yí? Kě shì, zhè lǐ shì Yuè Hé kā fēi guǎn ba?",
         "Ủa? Nhưng đây là quán Nguyệt Hà mà?"
        ],
        "why": "Súp này cô Lâm gửi tới, bạn ấy vừa nói 林阿姨的湯. Hãy cảm ơn và nhận."
       }
      ]
     },
     "B2": {
      "l": [
       "您好，外送！林阿姨特製排骨湯，一大鍋，一路上一滴都沒灑出來，小心燙喔！",
       "Nín hǎo, wài sòng! Lín ā yí tè zhì pái gǔ tāng, yí dà guō, yí lù shàng yì dī dōu méi sǎ chū lái, xiǎo xīn tàng o!",
       "Xin chào, giao hàng! Canh sườn đặc biệt của cô Lâm, một nồi to, dọc đường không đổ một giọt, cẩn thận nóng nhé!"
      ],
      "o": [
       {
        "l": [
         "一滴都沒灑？太厲害了！歇一會兒，喝杯涼的再走吧。",
         "Yì dī dōu méi sǎ? Tài lì hài le! Xiē yí huì ér, hē bēi liáng de zài zǒu ba.",
         "Không đổ một giọt? Giỏi quá! Nghỉ một lát, uống ly mát rồi hãy đi."
        ],
        "r": [
         "謝啦！心領了，還有個老人家等著我去載，先走囉！",
         "Xiè la! Xīn lǐng le, hái yǒu ge lǎo rén jiā děng zhe wǒ qù zài, xiān zǒu luo!",
         "Cảm ơn! Xin nhận tấm lòng, còn một cụ già chờ mình tới chở, đi trước đây!"
        ]
       },
       {
        "l": [
         "這麼大一鍋，你一個人怎麼搬啊？來，我抬這邊。",
         "Zhè me dà yì guō, nǐ yí ge rén zěn me bān a? Lái, wǒ tái zhè biān.",
         "Nồi to thế này, một mình bạn khiêng sao nổi? Nào, mình khiêng bên này."
        ],
        "r": [
         "一、二、三，起！……好，安全抵達！",
         "Yī, èr, sān, qǐ!… hǎo, ān quán dǐ dá!",
         "Một, hai, ba, lên! …Xong, tới nơi an toàn!"
        ]
       },
       {
        "l": [
         "特製？裡面加了什麼不能說的東西嗎？",
         "Tè zhì? Lǐ miàn jiā le shén me bù néng shuō de dōng xi ma?",
         "Đặc chế? Bên trong có thêm thứ gì không nói được à?"
        ],
        "r": [
         "哈哈，加了阿姨的愛心啦！",
         "Hā hā, jiā le ā yí de ài xīn la!",
         "Ha ha, thêm tấm lòng của cô đó!"
        ],
        "why": "特製 = làm riêng, đặc biệt. Hỏi vậy nghe như nghi ngờ món cô Lâm tặng."
       }
      ]
     }
    }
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
    ],
    "tie": "q2",
    "lv": {
     "A2": {
      "l": [
       "人好多！我說過我會再來。我要一杯拿鐵！",
       "Rén hǎo duō! Wǒ shuō guò wǒ huì zài lái. Wǒ yào yì bēi ná tiě!",
       "Đông ghê! Tôi nói sẽ quay lại mà. Cho tôi một latte!"
      ],
      "alt": [
       "是我！上次你們請我喝咖啡，今天我帶六個同事來了！我們要七杯拿鐵！",
       "Shì wǒ! Shàng cì nǐ mén qǐng wǒ hē kā fēi, jīn tiān wǒ dài liù ge tóng shì lái le! Wǒ mén yào qī bēi ná tiě!",
       "Tôi đây! Lần trước các cậu mời tôi cà phê, hôm nay tôi dẫn sáu đồng nghiệp tới! Cho bảy latte!"
      ],
      "o": [
       {
        "l": [
         "歡迎！冰的，糖少一點，對嗎？",
         "Huān yíng! Bīng de, táng shǎo yì diǎn, duì ma?",
         "Chào mừng! Đá, ít đường, đúng không ạ?"
        ],
        "r": [
         "……你還記得？好啦，今天不急。",
         "… nǐ hái jì de? Hǎo la, jīn tiān bù jí.",
         "…Cậu còn nhớ à? Được rồi, hôm nay không vội."
        ]
       },
       {
        "l": [
         "謝謝您來！今天要等十分鐘，可以嗎？",
         "Xiè xie nín lái! Jīn tiān yào děng shí fēn zhōng, kě yǐ ma?",
         "Cảm ơn quý khách đã tới! Hôm nay phải đợi mười phút, được không ạ?"
        ],
        "r": [
         "十分鐘？可以可以。",
         "Shí fēn zhōng? Kě yǐ kě yǐ.",
         "Mười phút? Được được."
        ]
       },
       {
        "l": [
         "您今天又很急嗎？",
         "Nín jīn tiān yòu hěn jí ma?",
         "Hôm nay quý khách lại vội à?"
        ],
        "r": [
         "什麼「又」？我今天沒有很急！",
         "Shén me “yòu”? Wǒ jīn tiān méi yǒu hěn jí!",
         "\"Lại\" gì? Hôm nay tôi có vội đâu!"
        ],
        "why": "又 (lại) ở đây nghe như chê trách tính nóng vội của khách. Chào đón trước: 歡迎！"
       }
      ]
     },
     "B2": {
      "l": [
       "哇，這是什麼陣仗，人擠成這樣？我說過會再來，說到做到。老樣子，拿鐵一杯！",
       "Wā, zhè shì shén me zhèn zhàng, rén jǐ chéng zhè yàng? Wǒ shuō guò huì zài lái, shuō dào zuò dào. Lǎo yàng zi, ná tiě yì bēi!",
       "Oa, trận thế gì đây, đông nghẹt thế này? Tôi đã nói sẽ quay lại, nói là làm. Như cũ, một latte!"
      ],
      "alt": [
       "是我啦！上次你們請客，我一直記在心裡，今天特地拉了六個同事來捧場。七杯拿鐵，快……不對，慢慢來沒關係！",
       "Shì wǒ la! Shàng cì nǐ mén qǐng kè, wǒ yì zhí jì zài xīn lǐ, jīn tiān tè dì lā le liù ge tóng shì lái pěng chǎng. Qī bēi ná tiě, kuài… bú duì, màn màn lái méi guān xi!",
       "Tôi đây! Lần trước các cậu mời, tôi vẫn nhớ trong lòng, hôm nay cố tình kéo sáu đồng nghiệp tới ủng hộ. Bảy latte, nhanh… à không, cứ từ từ cũng được!"
      ],
      "o": [
       {
        "l": [
         "冰拿鐵、微糖去冰、換燕麥奶，我沒記錯吧？",
         "Bīng ná tiě, wēi táng qù bīng, huàn yàn mài nǎi, wǒ méi jì cuò ba?",
         "Latte lạnh, ít ngọt không đá, đổi sữa yến mạch, cháu nhớ không nhầm chứ ạ?"
        ],
        "r": [
         "……居然一項都沒漏。好啦，今天我不催你。",
         "… jū rán yí xiàng dōu méi lòu. Hǎo la, jīn tiān wǒ bù cuī nǐ.",
         "…Thế mà không sót món nào. Được rồi, hôm nay tôi không giục cậu."
        ]
       },
       {
        "l": [
         "感謝您特地過來！今天單子多，大約要等十分鐘，先跟您說一聲。",
         "Gǎn xiè nín tè dì guò lái! Jīn tiān dān zi duō, dà yuē yào děng shí fēn zhōng, xiān gēn nín shuō yì shēng.",
         "Cảm ơn quý khách đặc biệt ghé! Hôm nay nhiều đơn, khoảng mười phút, cháu xin báo trước ạ."
        ],
        "r": [
         "行，有先講就好。我最怕的是不知道要等多久。",
         "Xíng, yǒu xiān jiǎng jiù hǎo. Wǒ zuì pà de shì bù zhī dào yào děng duō jiǔ.",
         "Được, báo trước là tốt rồi. Tôi sợ nhất là không biết phải đợi bao lâu."
        ]
       },
       {
        "l": [
         "老樣子？您是說，老樣子一直催我們嗎？",
         "Lǎo yàng zi? Nín shì shuō, lǎo yàng zi yì zhí cuī wǒ mén ma?",
         "Như cũ? Ý quý khách là vẫn giục bọn cháu như cũ ạ?"
        ],
        "r": [
         "……你這是在挖苦我嗎？",
         "… nǐ zhè shì zài wā kǔ wǒ ma?",
         "…Cậu đang mỉa tôi đấy à?"
        ],
        "why": "挖苦 là mỉa mai. Khách đã quay lại ủng hộ thì đừng nhắc chuyện cũ theo kiểu châm chọc."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "七點了。阿海，你先說。",
       "Qī diǎn le. Ā Hǎi, nǐ xiān shuō.",
       "Bảy giờ rồi. A Hải, cậu nói trước."
      ],
      "o": [
       {
        "l": [
         "大家好，謝謝你們今天來。",
         "Dà jiā hǎo, xiè xie nǐ mén jīn tiān lái.",
         "Chào mọi người, cảm ơn mọi người hôm nay đã tới."
        ],
        "r": [
         "……不錯。",
         "… bú cuò.",
         "…Khá lắm."
        ]
       },
       {
        "l": [
         "大家好，今天請你們說故事，咖啡不用錢！",
         "Dà jiā hǎo, jīn tiān qǐng nǐ mén shuō gù shì, kā fēi bú yòng qián!",
         "Chào mọi người, hôm nay mời mọi người kể chuyện, cà phê không lấy tiền!"
        ],
        "r": [
         "不用錢？……好。今天，我請客。",
         "Bú yòng qián?… hǎo. Jīn tiān, wǒ qǐng kè.",
         "Không lấy tiền? …Được. Hôm nay tôi mời."
        ]
       },
       {
        "l": [
         "大家好，再見！",
         "Dà jiā hǎo, zài jiàn!",
         "Chào mọi người, tạm biệt!"
        ],
        "r": [
         "……才剛開始。",
         "… cái gāng kāi shǐ.",
         "…Mới bắt đầu thôi."
        ],
        "why": "再見 là lời kết thúc. Mở màn thì nói 謝謝大家今天來."
       }
      ]
     },
     "B2": {
      "l": [
       "七點整。人都到齊了。阿海，你去說幾句，把氣氛帶起來。",
       "Qī diǎn zhěng. Rén dōu dào qí le. Ā Hǎi, nǐ qù shuō jǐ jù, bǎ qì fēn dài qǐ lái.",
       "Đúng bảy giờ. Mọi người đến đủ rồi. A Hải, cậu ra nói vài câu, khuấy động không khí lên."
      ],
      "o": [
       {
        "l": [
         "各位街坊鄰居晚安，歡迎來到月河之夜，今晚的主角就是你們。",
         "Gè wèi jiē fāng lín jū wǎn ān, huān yíng lái dào Yuè Hé zhī yè, jīn wǎn de zhǔ jué jiù shì nǐ mén.",
         "Chào buổi tối bà con hàng xóm, chào mừng tới Đêm Nguyệt Hà, nhân vật chính tối nay là mọi người."
        ],
        "r": [
         "……有模有樣。",
         "… yǒu mó yǒu yàng.",
         "…Ra dáng lắm."
        ]
       },
       {
        "l": [
         "今晚不收錢，只收故事。誰願意第一個上來？",
         "Jīn wǎn bù shōu qián, zhǐ shōu gù shì. Shuí yuàn yì dì yī ge shàng lái?",
         "Tối nay không thu tiền, chỉ thu câu chuyện. Ai muốn lên đầu tiên?"
        ],
        "r": [
         "不收錢？……算了，今天，我請。",
         "Bù shōu qián?… suàn le, jīn tiān, wǒ qǐng.",
         "Không thu tiền? …Thôi, hôm nay tôi mời."
        ]
       },
       {
        "l": [
         "各位，這家店快倒了，請大家捐錢。",
         "Gè wèi, zhè jiā diàn kuài dǎo le, qǐng dà jiā juān qián.",
         "Thưa các vị, quán sắp sập tiệm rồi, xin mọi người quyên tiền."
        ],
        "r": [
         "……你這樣講，氣氛都沒了。",
         "… nǐ zhè yàng jiǎng, qì fēn dōu méi le.",
         "…Cậu nói thế thì mất hết không khí."
        ],
        "why": "倒 là sập tiệm. Mở màn bằng lời xin tiền làm mọi người ngại. Hãy chào đón và mời kể chuyện trước."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "我先說！我每天都很忙。只有在這裡，有人問我「今天累不累」。",
       "Wǒ xiān shuō! Wǒ měi tiān dōu hěn máng. Zhǐ yǒu zài zhè lǐ, yǒu rén wèn wǒ “jīn tiān lèi bú lèi”.",
       "Tôi nói trước! Ngày nào tôi cũng bận. Chỉ ở đây mới có người hỏi tôi \"hôm nay mệt không\"."
      ],
      "o": [
       {
        "l": [
         "那今天呢？您累不累？",
         "Nà jīn tiān ne? Nín lèi bú lèi?",
         "Vậy hôm nay thì sao? Quý khách có mệt không ạ?"
        ],
        "r": [
         "……累。可是，很高興。",
         "… lèi. Kě shì, hěn gāo xìng.",
         "…Mệt. Nhưng vui."
        ]
       },
       {
        "l": [
         "謝謝您跟我們說。",
         "Xiè xie nín gēn wǒ mén shuō.",
         "Cảm ơn quý khách đã kể với bọn cháu."
        ],
        "r": [
         "不客氣！下一個，快快快！",
         "Bú kè qì! Xià yí ge, kuài kuài kuài!",
         "Không có gì! Người tiếp theo, nhanh nhanh nhanh!"
        ]
       },
       {
        "l": [
         "您可以找別的工作。",
         "Nín kě yǐ zhǎo bié de gōng zuò.",
         "Quý khách tìm việc khác cũng được mà."
        ],
        "r": [
         "……我不是來找工作的。",
         "… wǒ bú shì lái zhǎo gōng zuò de.",
         "…Tôi đâu tới để tìm việc."
        ],
        "why": "Người ta tâm sự thì cần được nghe, chưa cần lời khuyên."
       }
      ]
     },
     "B2": {
      "l": [
       "那我先拋磚引玉！我整天被時間追著跑，連家人都懶得理我。只有在這裡，還有人會問我一句「今天累不累」。",
       "Nà wǒ xiān pāo zhuān yǐn yù! Wǒ zhěng tiān bèi shí jiān zhuī zhe pǎo, lián jiā rén dōu lǎn de lǐ wǒ. Zhǐ yǒu zài zhè lǐ, hái yǒu rén huì wèn wǒ yí jù “jīn tiān lèi bú lèi”.",
       "Vậy tôi mở hàng trước! Tôi cả ngày bị thời gian rượt đuổi, đến người nhà cũng chẳng buồn để ý. Chỉ ở đây còn có người hỏi tôi một câu \"hôm nay mệt không\"."
      ],
      "o": [
       {
        "l": [
         "那我再問一次，您今天累不累？",
         "Nà wǒ zài wèn yí cì, nín jīn tiān lèi bú lèi?",
         "Vậy cháu hỏi lại lần nữa, hôm nay quý khách có mệt không ạ?"
        ],
        "r": [
         "……累壞了。不過，值得。",
         "… lèi huài le. Bú guò, zhí dé.",
         "…Mệt rã rời. Nhưng đáng."
        ]
       },
       {
        "l": [
         "原來一句簡單的問候，對您這麼重要，我會記在心上。",
         "Yuán lái yí jù jiǎn dān de wèn hòu, duì nín zhè me zhòng yào, wǒ huì jì zài xīn shàng.",
         "Hóa ra một câu hỏi thăm đơn giản lại quan trọng với quý khách như vậy, cháu sẽ ghi nhớ."
        ],
        "r": [
         "好了好了，別害我哭！下一個，快上來！",
         "Hǎo le hǎo le, bié hài wǒ kū! Xià yí ge, kuài shàng lái!",
         "Thôi thôi, đừng làm tôi khóc! Người tiếp theo, lên mau!"
        ]
       },
       {
        "l": [
         "您應該檢討一下，為什麼家人不理您。",
         "Nín yīng gāi jiǎn tǎo yí xià, wèi shén me jiā rén bù lǐ nín.",
         "Quý khách nên tự xem lại vì sao người nhà không để ý mình."
        ],
        "r": [
         "……我是來說故事的，不是來聽訓的。",
         "… wǒ shì lái shuō gù shì de, bú shì lái tīng xùn de.",
         "…Tôi tới kể chuyện, không phải tới nghe mắng."
        ],
        "why": "檢討 là kiểm điểm, rất nặng lời. Người ta mở lòng thì hãy đáp bằng sự lắng nghe."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你好。我是來……看一看的。",
       "Nǐ hǎo. Wǒ shì lái… kàn yí kàn de.",
       "Chào cậu. Tôi tới… xem một chút."
      ],
      "o": [
       {
        "l": [
         "陳經理，歡迎。您要喝什麼？",
         "Chén jīng lǐ, huān yíng. Nín yào hē shén me?",
         "Quản lý Trần, chào mừng ông. Ông uống gì ạ?"
        ],
        "r": [
         "……熱咖啡。和十五年前一樣。",
         "… rè kā fēi. Hé shí wǔ nián qián yí yàng.",
         "…Cà phê nóng. Như mười lăm năm trước."
        ]
       },
       {
        "l": [
         "請坐，一起聽故事吧。",
         "Qǐng zuò, yì qǐ tīng gù shì ba.",
         "Mời ông ngồi, cùng nghe chuyện nhé."
        ],
        "r": [
         "謝謝。我會好好聽。",
         "Xiè xie. Wǒ huì hǎo hǎo tīng.",
         "Cảm ơn. Tôi sẽ nghe kỹ."
        ]
       },
       {
        "l": [
         "你來做什麼？快走！",
         "Nǐ lái zuò shén me? Kuài zǒu!",
         "Ông tới làm gì? Đi mau!"
        ],
        "r": [
         "……我懂。可是，請讓我說完。",
         "… wǒ dǒng. Kě shì, qǐng ràng wǒ shuō wán.",
         "…Tôi hiểu. Nhưng xin để tôi nói hết."
        ],
        "why": "Đuổi đi thì mất cơ hội thuyết phục. Đón tiếp lịch sự lại là cách mạnh nhất."
       }
      ]
     },
     "B2": {
      "l": [
       "晚安。不必招呼我，我只是……代表公司，過來了解一下現場的狀況。",
       "Wǎn ān. Bú bì zhāo hū wǒ, wǒ zhǐ shì… dài biǎo gōng sī, guò lái liǎo jiě yí xià xiàn chǎng de zhuàng kuàng.",
       "Chào buổi tối. Không cần tiếp tôi, tôi chỉ… đại diện công ty, tới tìm hiểu tình hình ở đây."
      ],
      "o": [
       {
        "l": [
         "來者是客，陳經理。喝點什麼？今晚老闆請客。",
         "Lái zhě shì kè, Chén jīng lǐ. Hē diǎn shén me? Jīn wǎn lǎo bǎn qǐng kè.",
         "Đã tới là khách, quản lý Trần. Ông uống gì? Tối nay ông chủ mời."
        ],
        "r": [
         "……那就，熱美式。跟十五年前一樣。",
         "… nà jiù, rè měi shì. Gēn shí wǔ nián qián yí yàng.",
         "…Vậy thì, Americano nóng. Như mười lăm năm trước."
        ]
       },
       {
        "l": [
         "與其看報告，不如坐下來聽。這裡的每個人，都有話想說。",
         "Yǔ qí kàn bào gào, bù rú zuò xià lái tīng. Zhè lǐ de měi ge rén, dōu yǒu huà xiǎng shuō.",
         "Thay vì xem báo cáo, chi bằng ngồi xuống nghe. Ai ở đây cũng có điều muốn nói."
        ],
        "r": [
         "您說得是。那麼，我就洗耳恭聽。",
         "Nín shuō de shì. Nà me, wǒ jiù xǐ ěr gōng tīng.",
         "Cậu nói phải. Vậy tôi xin lắng tai nghe."
        ]
       },
       {
        "l": [
         "代表公司？那這裡沒有您的位子。",
         "Dài biǎo gōng sī? Nà zhè lǐ méi yǒu nín de wèi zi.",
         "Đại diện công ty? Vậy ở đây không có chỗ cho ông."
        ],
        "r": [
         "……我了解您的心情。請容我把話說完。",
         "… wǒ liǎo jiě nín de xīn qíng. Qǐng róng wǒ bǎ huà shuō wán.",
         "…Tôi hiểu tâm trạng của cậu. Xin cho tôi nói hết lời."
        ],
        "why": "Từ chối người có quyền quyết định thì mất cơ hội. 來者是客 = ai tới cũng là khách."
       }
      ]
     }
    }
   },
   "v7": {
    "bg": "quan",
    "who": "zhou",
    "mood": "calm",
    "l": [
     "小陳。十五年前，你在這裡準備考試。還欠我三杯咖啡。",
     "Xiǎo Chén. Shí wǔ nián qián, nǐ zài zhè lǐ zhǔn bèi kǎo shì. Hái qiàn wǒ sān bēi kā fēi.",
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "小陳。十五年前，你每天在這裡看書。你還有三杯咖啡，沒給錢。",
       "Xiǎo Chén. Shí wǔ nián qián, nǐ měi tiān zài zhè lǐ kàn shū. Nǐ hái yǒu sān bēi kā fēi, méi gěi qián.",
       "Tiểu Trần. Mười lăm năm trước, ngày nào cậu cũng ngồi đây đọc sách. Cậu còn ba ly cà phê chưa trả tiền."
      ],
      "o": [
       {
        "l": [
         "原來陳經理以前也是客人啊！",
         "Yuán lái Chén jīng lǐ yǐ qián yě shì kè rén a!",
         "Hóa ra trước đây quản lý Trần cũng là khách ạ!"
        ],
        "r": [
         "哼。最老的客人。",
         "Hēng. Zuì lǎo de kè rén.",
         "Hừ. Khách lâu năm nhất."
        ]
       },
       {
        "l": [
         "那今天可以給了！",
         "Nà jīn tiān kě yǐ gěi le!",
         "Vậy hôm nay trả được rồi!"
        ],
        "r": [
         "……不用給。人來就好。",
         "… bú yòng gěi. Rén lái jiù hǎo.",
         "…Không cần trả. Người tới là được."
        ]
       },
       {
        "l": [
         "沒給錢？我要叫警察！",
         "Méi gěi qián? Wǒ yào jiào jǐng chá!",
         "Chưa trả tiền? Cháu gọi cảnh sát!"
        ],
        "r": [
         "三杯咖啡，你叫警察？",
         "Sān bēi kā fēi, nǐ jiào jǐng chá?",
         "Ba ly cà phê mà cậu gọi cảnh sát?"
        ],
        "why": "Ông Chu đang trêu người quen cũ. 叫警察 là gọi cảnh sát, nặng quá."
       }
      ]
     },
     "B2": {
      "l": [
       "小陳，別裝不認識。十五年前，你窩在角落準備考試，一坐就是一整天。那三杯咖啡，到現在還賒著。",
       "Xiǎo Chén, bié zhuāng bú rèn shì. Shí wǔ nián qián, nǐ wō zài jiǎo luò zhǔn bèi kǎo shì, yí zuò jiù shì yì zhěng tiān. Nà sān bēi kā fēi, dào xiàn zài hái shē zhe.",
       "Tiểu Trần, đừng giả vờ không quen. Mười lăm năm trước, cậu thu mình ở góc ôn thi, ngồi một cái là cả ngày. Ba ly cà phê đó, tới giờ vẫn còn thiếu."
      ],
      "o": [
       {
        "l": [
         "真看不出來，陳經理也是在這家店熬過來的！",
         "Zhēn kàn bù chū lái, Chén jīng lǐ yě shì zài zhè jiā diàn áo guò lái de!",
         "Thật không ngờ, quản lý Trần cũng từng trải qua những ngày vất vả ở quán này!"
        ],
        "r": [
         "哼。他熬夜，我陪著熬。",
         "Hēng. Tā áo yè, wǒ péi zhe áo.",
         "Hừ. Cậu ta thức, tôi thức theo."
        ]
       },
       {
        "l": [
         "陳經理，連本帶利，今天是不是該結清了？",
         "Chén jīng lǐ, lián běn dài lì, jīn tiān shì bú shì gāi jié qīng le?",
         "Quản lý Trần, cả vốn lẫn lời, hôm nay có phải nên thanh toán rồi không ạ?"
        ],
        "r": [
         "……結什麼清。人肯回來，就算還了。",
         "… jié shén me qīng. Rén kěn huí lái, jiù suàn huán le.",
         "…Thanh toán gì. Người chịu quay về là coi như trả rồi."
        ]
       },
       {
        "l": [
         "賒帳十五年？這種人不能信任。",
         "Shē zhàng shí wǔ nián? Zhè zhǒng rén bù néng xìn rèn.",
         "Thiếu nợ mười lăm năm? Loại người này không thể tin được."
        ],
        "r": [
         "……是我讓他賒的。別亂說。",
         "… shì wǒ ràng tā shē de. Bié luàn shuō.",
         "…Là tôi cho cậu ta thiếu. Đừng nói bậy."
        ],
        "why": "賒 là mua chịu. Ông Chu nhắc món nợ cũ vì thân tình, không phải để kết tội."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "大家聽阿姨說！那個房子的事，阿姨想好了……",
       "Dà jiā tīng ā yí shuō! Nà ge fáng zi de shì, ā yí xiǎng hǎo le…",
       "Mọi người nghe cô nói này! Chuyện căn nhà đó, cô nghĩ xong rồi…"
      ],
      "o": [
       {
        "l": [
         "阿姨，修房子的錢，我們已經有十二萬了！",
         "Ā yí, xiū fáng zi de qián, wǒ mén yǐ jīng yǒu shí èr wàn le!",
         "Cô ơi, tiền sửa nhà, bọn cháu đã có một trăm hai mươi nghìn rồi!"
        ],
        "r": [
         "哎唷！你們這些孩子……阿姨要哭了啦！",
         "Āi yō! Nǐ mén zhè xiē hái zi… ā yí yào kū le la!",
         "Ối dào! Mấy đứa này… cô sắp khóc rồi!"
        ]
       },
       {
        "l": [
         "阿姨，賣不賣，我們都謝謝您。",
         "Ā yí, mài bú mài, wǒ mén dōu xiè xie nín.",
         "Cô ơi, bán hay không, bọn cháu đều cảm ơn cô."
        ],
        "r": [
         "哎唷，你這樣說，阿姨怎麼賣啦！",
         "Āi yō, nǐ zhè yàng shuō, ā yí zěn me mài la!",
         "Ối dào, cháu nói thế thì cô bán sao được!"
        ]
       },
       {
        "l": [
         "大家安靜，聽阿姨說。",
         "Dà jiā ān jìng, tīng ā yí shuō.",
         "Mọi người trật tự, nghe cô nói ạ."
        ],
        "r": [
         "對對對，聽阿姨說！",
         "Duì duì duì, tīng ā yí shuō!",
         "Đúng đúng đúng, nghe cô nói!"
        ]
       },
       {
        "l": [
         "阿姨，快一點，我很忙。",
         "Ā yí, kuài yì diǎn, wǒ hěn máng.",
         "Cô ơi, nhanh lên, cháu bận lắm."
        ],
        "r": [
         "哎唷，急什麼啦！",
         "Āi yō, jí shén me la!",
         "Ối dào, vội gì chứ!"
        ],
        "why": "Giục người lớn là thiếu lễ phép, nhất là lúc họ sắp nói điều quan trọng."
       }
      ]
     },
     "B2": {
      "l": [
       "來來來，換阿姨說幾句！今天聽了一整晚，阿姨的手帕都濕了。那張合約啊，阿姨心裡，已經有答案了……",
       "Lái lái lái, huàn ā yí shuō jǐ jù! Jīn tiān tīng le yì zhěng wǎn, ā yí de shǒu pà dōu shī le. Nà zhāng hé yuē a, ā yí xīn lǐ, yǐ jīng yǒu dá àn le…",
       "Nào nào nào, tới lượt cô nói vài câu! Nghe cả buổi tối nay, khăn tay cô ướt hết rồi. Tờ hợp đồng đó, trong lòng cô đã có câu trả lời…"
      ],
      "o": [
       {
        "l": [
         "阿姨，在您宣布之前，請先看看這個：修屋頂的錢，大家已經湊了十二萬！",
         "Ā yí, zài nín xuān bù zhī qián, qǐng xiān kàn kan zhè ge: xiū wū dǐng de qián, dà jiā yǐ jīng còu le shí èr wàn!",
         "Cô ơi, trước khi cô tuyên bố, xin cô xem cái này đã: tiền sửa mái, mọi người đã góp được một trăm hai mươi nghìn!"
        ],
        "r": [
         "哎唷！你們這些孩子……是存心要讓阿姨哭死喔！",
         "Āi yō! Nǐ mén zhè xiē hái zi… shì cún xīn yào ràng ā yí kū sǐ o!",
         "Ối dào! Mấy đứa này… cố tình làm cô khóc chết phải không!"
        ]
       },
       {
        "l": [
         "無論答案是什麼，您願意坐在這裡聽完，我們就很感激了。",
         "Wú lùn dá àn shì shén me, nín yuàn yì zuò zài zhè lǐ tīng wán, wǒ mén jiù hěn gǎn jī le.",
         "Dù câu trả lời là gì, cô chịu ngồi đây nghe hết là bọn cháu biết ơn lắm rồi."
        ],
        "r": [
         "哎唷，你這樣說，阿姨的心都軟了啦！",
         "Āi yō, nǐ zhè yàng shuō, ā yí de xīn dōu ruǎn le la!",
         "Ối dào, cháu nói thế làm lòng cô mềm nhũn cả ra!"
        ]
       },
       {
        "l": [
         "請大家先把杯子放下，仔細聽阿姨說。",
         "Qǐng dà jiā xiān bǎ bēi zi fàng xià, zǎi xì tīng ā yí shuō.",
         "Mời mọi người đặt tách xuống, lắng nghe cô nói ạ."
        ],
        "r": [
         "不用那麼正式啦，阿姨會緊張！",
         "Bú yòng nà me zhèng shì la, ā yí huì jǐn zhāng!",
         "Không cần trang trọng thế đâu, cô hồi hộp!"
        ]
       },
       {
        "l": [
         "阿姨，請長話短說，後面還有人排隊。",
         "Ā yí, qǐng zhǎng huà duǎn shuō, hòu miàn hái yǒu rén pái duì.",
         "Cô ơi, cô nói vắn tắt giúp, phía sau còn người xếp hàng."
        ],
        "r": [
         "哎唷，阿姨等了一晚上，才說兩句你就趕人！",
         "Āi yō, ā yí děng le yì wǎn shàng, cái shuō liǎng jù nǐ jiù gǎn rén!",
         "Ối dào, cô đợi cả buổi tối, mới nói hai câu cháu đã đuổi!"
        ],
        "why": "長話短說 = nói ngắn gọn. Bảo người lớn như vậy ngay lúc quan trọng nhất thì thất lễ."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "那個房子，阿姨不賣了！可是周老闆，你要幫阿姨做一件事。",
       "Nà ge fáng zi, ā yí bú mài le! Kě shì Zhōu lǎo bǎn, nǐ yào bāng ā yí zuò yí jiàn shì.",
       "Căn nhà đó, cô không bán nữa! Nhưng ông chủ Chu, ông phải làm giúp tôi một việc."
      ],
      "o": [
       {
        "l": [
         "什麼事？您說，我們一定做。",
         "Shén me shì? Nín shuō, wǒ mén yí dìng zuò.",
         "Việc gì ạ? Cô nói đi, bọn cháu nhất định làm."
        ],
        "r": [
         "好孩子！聽阿姨說喔……",
         "Hǎo hái zi! Tīng ā yí shuō o…",
         "Ngoan lắm! Nghe cô nói này…"
        ]
       },
       {
        "l": [
         "太好了！謝謝阿姨！",
         "Tài hǎo le! Xiè xie ā yí!",
         "Tốt quá! Cảm ơn cô!"
        ],
        "r": [
         "哎唷，不要謝啦，快坐下！",
         "Āi yō, bú yào xiè la, kuài zuò xià!",
         "Ối dào, cảm ơn gì, ngồi xuống mau!"
        ]
       },
       {
        "l": [
         "不賣？那您沒有錢了。",
         "Bú mài? Nà nín méi yǒu qián le.",
         "Không bán? Vậy cô không có tiền rồi."
        ],
        "r": [
         "哎唷，你這孩子會不會說話啊！",
         "Āi yō, nǐ zhè hái zi huì bú huì shuō huà a!",
         "Ối dào, thằng bé này có biết ăn nói không vậy!"
        ],
        "why": "Người ta vừa hy sinh vì mình thì phải cảm ơn trước: 謝謝阿姨."
       }
      ]
     },
     "B2": {
      "l": [
       "那棟房子，給阿姨再多錢，阿姨也不賣了啦！不過周老闆，咱們醜話說在前頭，你得答應我一個條件。",
       "Nà dòng fáng zi, gěi ā yí zài duō qián, ā yí yě bú mài le la! Bú guò Zhōu lǎo bǎn, zán mén chǒu huà shuō zài qián tóu, nǐ děi dā yìng wǒ yí ge tiáo jiàn.",
       "Căn nhà đó, trả cô bao nhiêu cô cũng không bán nữa! Nhưng ông chủ Chu, mình nói thẳng trước, ông phải đồng ý với tôi một điều kiện."
      ],
      "o": [
       {
        "l": [
         "別說一個，十個都行！您儘管開口。",
         "Bié shuō yí ge, shí ge dōu xíng! Nín jǐn guǎn kāi kǒu.",
         "Đừng nói một, mười điều cũng được! Cô cứ nói ạ."
        ],
        "r": [
         "哎唷，這孩子嘴巴真甜！一個就好啦！",
         "Āi yō, zhè hái zi zuǐ bā zhēn tián! Yí ge jiù hǎo la!",
         "Ối dào, thằng bé này dẻo miệng thật! Một điều thôi!"
        ]
       },
       {
        "l": [
         "謝謝阿姨成全！我們馬上擬新的合約，條件白紙黑字寫進去。",
         "Xiè xie ā yí chéng quán! Wǒ mén mǎ shàng nǐ xīn de hé yuē, tiáo jiàn bái zhǐ hēi zì xiě jìn qù.",
         "Cảm ơn cô đã tác thành! Bọn cháu soạn hợp đồng mới ngay, ghi điều kiện vào giấy trắng mực đen."
        ],
        "r": [
         "好好好，寫清楚，誰都不能賴！",
         "Hǎo hǎo hǎo, xiě qīng chu, shuí dōu bù néng lài!",
         "Được được được, ghi rõ ràng, không ai chối được!"
        ]
       },
       {
        "l": [
         "醜話？您今天說的話都很美啊。",
         "Chǒu huà? Nín jīn tiān shuō de huà dōu hěn měi a.",
         "\"Lời xấu\"? Hôm nay cô nói lời nào cũng đẹp mà."
        ],
        "r": [
         "哎唷，是「先講清楚」的意思啦！",
         "Āi yō, shì “xiān jiǎng qīng chu” de yì si la!",
         "Ối dào, ý là \"nói rõ trước\" ấy mà!"
        ],
        "why": "醜話說在前頭 = nói trước điều khó nghe để sau khỏi tranh cãi."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "每個星期五，給沒吃飯的孩子一碗熱湯，好不好？",
       "Měi ge xīng qí wǔ, gěi méi chī fàn de hái zi yì wǎn rè tāng, hǎo bù hǎo?",
       "Mỗi thứ Sáu, cho đứa trẻ nào chưa ăn cơm một bát canh nóng, được không?"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "每個星期五，都要留一碗熱湯，給那些還沒吃飯的孩子。少一碗，阿姨就來找你算帳，聽到沒？",
       "Měi ge xīng qí wǔ, dōu yào liú yì wǎn rè tāng, gěi nà xiē hái méi chī fàn de hái zi. Shǎo yì wǎn, ā yí jiù lái zhǎo nǐ suàn zhàng, tīng dào méi?",
       "Thứ Sáu nào cũng phải để dành bát canh nóng cho mấy đứa trẻ chưa ăn cơm. Thiếu một bát là cô tới tính sổ, nghe chưa?"
      ],
      "o": []
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "好，再開十五年。……謝謝。",
       "Hǎo, zài kāi shí wǔ nián.… xiè xie.",
       "Được, mở thêm mười lăm năm. …Cảm ơn."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "新合約，一簽就是十五年。……這輩子，我沒說過幾次「謝謝」。今天，謝謝大家。",
       "Xīn hé yuē, yì qiān jiù shì shí wǔ nián.… zhè bèi zi, wǒ méi shuō guò jǐ cì “xiè xie”. Jīn tiān, xiè xie dà jiā.",
       "Hợp đồng mới, ký một lần mười lăm năm. …Cả đời tôi chẳng nói \"cảm ơn\" được mấy lần. Hôm nay, cảm ơn mọi người."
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
    ],
    "lv": {
     "A2": {
      "l": [
       "嘿，聽說你在報告裡寫「不要拆」？拜託，你不怕喔？",
       "Hēi, tīng shuō nǐ zài bào gào lǐ xiě “bú yào chāi”? Bài tuō, nǐ bú pà o?",
       "Ê, nghe nói cậu viết \"đừng phá\" trong báo cáo? Trời ơi, cậu không sợ à?"
      ],
      "o": [
       {
        "l": [
         "我只是寫我看到的事。",
         "Wǒ zhǐ shì xiě wǒ kàn dào de shì.",
         "Mình chỉ viết điều mình thấy."
        ],
        "r": [
         "厲害。我只看到便當。",
         "Lì hài. Wǒ zhǐ kàn dào biàn dāng.",
         "Giỏi. Mình chỉ thấy cơm hộp."
        ]
       },
       {
        "l": [
         "你覺得我錯了嗎？",
         "Nǐ jué de wǒ cuò le ma?",
         "Cậu thấy mình sai à?"
        ],
        "r": [
         "沒有啦！安啦，我幫你！",
         "Méi yǒu la! Ān la, wǒ bāng nǐ!",
         "Không đâu! Yên tâm, mình giúp cậu!"
        ]
       },
       {
        "l": [
         "怕什麼？狗嗎？",
         "Pà shén me? Gǒu ma?",
         "Sợ gì? Chó à?"
        ],
        "r": [
         "哈哈哈，我是說經理啦！",
         "Hā hā hā, wǒ shì shuō jīng lǐ la!",
         "Ha ha ha, mình nói quản lý cơ!"
        ],
        "why": "你不怕喔？ hỏi có dám trái ý cấp trên không, không phải sợ con vật nào."
       }
      ]
     },
     "B2": {
      "l": [
       "嘿，全公司都在傳，說你在報告裡公然反對拆除！拜託，你是吃了熊心豹子膽喔？",
       "Hēi, quán gōng sī dōu zài chuán, shuō nǐ zài bào gào lǐ gōng rán fǎn duì chāi chú! Bài tuō, nǐ shì chī le xióng xīn bào zi dǎn o?",
       "Ê, cả công ty đang đồn cậu công khai phản đối phá dỡ trong báo cáo! Trời ơi, cậu ăn gan hùm mật báo hả?"
      ],
      "o": [
       {
        "l": [
         "我沒有要反對誰，只是把現場的情況如實寫下來而已。",
         "Wǒ méi yǒu yào fǎn duì shuí, zhǐ shì bǎ xiàn chǎng de qíng kuàng rú shí xiě xià lái ér yǐ.",
         "Mình không định phản đối ai, chỉ ghi lại đúng tình hình ở hiện trường thôi."
        ],
        "r": [
         "如實喔……我去了三次，寫的都是哪家便當好吃。",
         "Rú shí o… wǒ qù le sān cì, xiě de dōu shì nǎ jiā biàn dāng hǎo chī.",
         "Đúng thực tế hả… mình đi ba lần, toàn viết quán cơm hộp nào ngon."
        ]
       },
       {
        "l": [
         "連你也覺得，我不該蹚這渾水嗎？",
         "Lián nǐ yě jué de, wǒ bù gāi tāng zhè hún shuǐ ma?",
         "Đến cậu cũng thấy mình không nên lội vào vũng nước đục này sao?"
        ],
        "r": [
         "才沒有！我是佩服到五體投地！安啦，我挺你到底！",
         "Cái méi yǒu! Wǒ shì pèi fú dào wǔ tǐ tóu dì! Ān la, wǒ tǐng nǐ dào dǐ!",
         "Làm gì có! Mình phục sát đất luôn! Yên tâm, mình ủng hộ cậu tới cùng!"
        ]
       },
       {
        "l": [
         "我吃素，不吃熊也不吃豹。",
         "Wǒ chī sù, bù chī xióng yě bù chī bào.",
         "Mình ăn chay, không ăn gấu cũng không ăn báo."
        ],
        "r": [
         "哈哈哈，救命，是說你膽子大啦！",
         "Hā hā hā, jiù mìng, shì shuō nǐ dǎn zi dà la!",
         "Ha ha ha, cứu với, ý là cậu to gan đó!"
        ],
        "why": "吃了熊心豹子膽 = to gan lớn mật, tương đương \"ăn gan hùm\" trong tiếng Việt."
       }
      ]
     }
    }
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
       "Wǒ kě yǐ zuò yí fèn wèn juàn, diào chá jū mín de yì jiàn.",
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
       "Liǎo jiě, wǒ xiān zuò yí fèn wèn juàn.",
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
    ],
    "lv": {
     "A2": {
      "l": [
       "總經理不看感覺，他看數字。請準備數字。",
       "Zǒng jīng lǐ bú kàn gǎn jué, tā kàn shù zì. Qǐng zhǔn bèi shù zì.",
       "Tổng giám đốc không xem cảm giác, ông ấy xem con số. Hãy chuẩn bị con số."
      ],
      "o": [
       {
        "l": [
         "我去問那裡的人，寫下他們的想法。",
         "Wǒ qù wèn nà lǐ de rén, xiě xià tā mén de xiǎng fǎ.",
         "Tôi sẽ đi hỏi người ở đó, ghi lại suy nghĩ của họ."
        ],
        "r": [
         "可以。問三十個人，星期四以前給我。",
         "Kě yǐ. Wèn sān shí ge rén, xīng qí sì yǐ qián gěi wǒ.",
         "Được. Hỏi ba mươi người, trước thứ Năm đưa tôi."
        ]
       },
       {
        "l": [
         "請問要什麼數字？",
         "Qǐng wèn yào shén me shù zì?",
         "Xin hỏi cần con số gì ạ?"
        ],
        "r": [
         "多少錢，多少時間，會有什麼問題。",
         "Duō shǎo qián, duō shǎo shí jiān, huì yǒu shén me wèn tí.",
         "Bao nhiêu tiền, bao nhiêu thời gian, sẽ có vấn đề gì."
        ]
       },
       {
        "l": [
         "數字我會，一二三四五。",
         "Shù zì wǒ huì, yī èr sān sì wǔ.",
         "Con số thì tôi biết, một hai ba bốn năm."
        ],
        "r": [
         "……不是這種數字。",
         "… bú shì zhè zhǒng shù zì.",
         "…Không phải loại con số đó."
        ],
        "why": "數字 trong công việc là số liệu chứng minh, không phải đếm số."
       }
      ]
     },
     "B2": {
      "l": [
       "總經理是講求證據的人，光憑一腔熱血打動不了他。你需要的是站得住腳的數據。",
       "Zǒng jīng lǐ shì jiǎng qiú zhèng jù de rén, guāng píng yì qiāng rè xuè dǎ dòng bù liǎo tā. Nǐ xū yào de shì zhàn de zhù jiǎo de shù jù.",
       "Tổng giám đốc là người đòi hỏi bằng chứng, chỉ dựa vào bầu nhiệt huyết không lay động được ông ấy. Thứ cậu cần là số liệu đứng vững được."
      ],
      "o": [
       {
        "l": [
         "我打算針對居民做問卷，用統計結果來支持我的論點。",
         "Wǒ dǎ suàn zhēn duì jū mín zuò wèn juàn, yòng tǒng jì jié guǒ lái zhī chí wǒ de lùn diǎn.",
         "Tôi định làm bảng hỏi với cư dân, dùng kết quả thống kê để củng cố luận điểm."
        ],
        "r": [
         "可以。樣本至少三十份，星期四以前完成。",
         "Kě yǐ. Yàng běn zhì shǎo sān shí fèn, xīng qí sì yǐ qián wán chéng.",
         "Được. Ít nhất ba mươi mẫu, xong trước thứ Năm."
        ]
       },
       {
        "l": [
         "請問您認為，哪些數據對他最有說服力？",
         "Qǐng wèn nín rèn wèi, nǎ xiē shù jù duì tā zuì yǒu shuō fú lì?",
         "Xin hỏi theo ông, số liệu nào thuyết phục ông ấy nhất ạ?"
        ],
        "r": [
         "成本、時程、風險。三項，缺一不可。",
         "Chéng běn, shí chéng, fēng xiǎn. Sān xiàng, quē yí bù kě.",
         "Chi phí, tiến độ, rủi ro. Ba mục, không thể thiếu mục nào."
        ]
       },
       {
        "l": [
         "一腔熱血？我最近有捐血。",
         "Yì qiāng rè xuè? Wǒ zuì jìn yǒu juān xuè.",
         "\"Bầu máu nóng\"? Dạo này tôi có đi hiến máu."
        ],
        "r": [
         "……我指的是，熱情。",
         "… wǒ zhǐ de shì, rè qíng.",
         "…Ý tôi là nhiệt tình."
        ],
        "why": "一腔熱血 = bầu nhiệt huyết. 光憑 = chỉ dựa vào."
       }
      ]
     }
    }
   },
   "c3": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "哎唷，你是那個公司的人喔？問卷？阿姨眼睛不好，看不清楚啦。",
     "Āi yō, nǐ shì nà ge gōng sī de rén o? Wèn juàn? Ā yí yǎn jīng bù hǎo, kàn bù qīng chu la.",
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
    ],
    "lv": {
     "A2": {
      "l": [
       "哎唷，你是那個公司的人喔？阿姨眼睛不好，不會寫啦。",
       "Āi yō, nǐ shì nà ge gōng sī de rén o? Ā yí yǎn jīng bù hǎo, bú huì xiě la.",
       "Ối dào, cháu là người công ty đó hả? Mắt cô không tốt, không viết được đâu."
      ],
      "o": [
       {
        "l": [
         "沒關係，您說，我寫。",
         "Méi guān xi, nín shuō, wǒ xiě.",
         "Không sao ạ, cô nói, cháu viết."
        ],
        "r": [
         "這樣喔？好啦，你這孩子不錯。",
         "Zhè yàng o? Hǎo la, nǐ zhè hái zi bú cuò.",
         "Vậy à? Được rồi, thằng bé này khá đấy."
        ]
       },
       {
        "l": [
         "很快，三分鐘就好。",
         "Hěn kuài, sān fēn zhōng jiù hǎo.",
         "Nhanh thôi ạ, ba phút là xong."
        ],
        "r": [
         "三分鐘喔？阿姨很會說話，三分鐘不夠啦！",
         "Sān fēn zhōng o? Ā yí hěn huì shuō huà, sān fēn zhōng bú gòu la!",
         "Ba phút à? Cô nói nhiều lắm, ba phút không đủ đâu!"
        ]
       },
       {
        "l": [
         "您要去看醫生。",
         "Nín yào qù kàn yī shēng.",
         "Cô phải đi khám đi."
        ],
        "r": [
         "哎唷，不寫了不寫了！",
         "Āi yō, bù xiě le bù xiě le!",
         "Ối dào, không viết nữa không viết nữa!"
        ],
        "why": "Có thể cô nói mắt kém để từ chối khéo. Đề nghị giúp thì cô mới mở lòng."
       }
      ]
     },
     "B2": {
      "l": [
       "哎唷，又是那家公司派來的喔？問卷？字那麼小，密密麻麻的，阿姨老花眼，看了頭就暈，你找別人啦。",
       "Āi yō, yòu shì nà jiā gōng sī pài lái de o? Wèn juàn? Zì nà me xiǎo, mì mì má má de, ā yí lǎo huā yǎn, kàn le tóu jiù yūn, nǐ zhǎo bié rén la.",
       "Ối dào, lại là người công ty đó phái tới à? Bảng hỏi? Chữ nhỏ thế, chi chít, cô lão thị, nhìn là hoa mắt, cháu tìm người khác đi."
      ],
      "o": [
       {
        "l": [
         "不用您看，我一題一題唸給您聽，您就當作陪我聊天。",
         "Bú yòng nín kàn, wǒ yì tí yì tí niàn gěi nín tīng, nín jiù dāng zuò péi wǒ liáo tiān.",
         "Cô không cần nhìn, cháu đọc từng câu cho cô nghe, cô cứ xem như trò chuyện với cháu."
        ],
        "r": [
         "聊天喔？這個阿姨在行！來來來，坐下來。",
         "Liáo tiān o? Zhè ge ā yí zài háng! Lái lái lái, zuò xià lái.",
         "Trò chuyện à? Cái này cô rành! Nào nào, ngồi xuống."
        ]
       },
       {
        "l": [
         "其實，這份問卷是為了替你們說話才做的。",
         "Qí shí, zhè fèn wèn juàn shì wèi le tì nǐ mén shuō huà cái zuò de.",
         "Thật ra, bảng hỏi này làm ra là để nói thay cho mọi người."
        ],
        "r": [
         "替我們說話？哎唷，你們公司也有這種人喔。",
         "Tì wǒ mén shuō huà? Āi yō, nǐ mén gōng sī yě yǒu zhè zhǒng rén o.",
         "Nói thay chúng tôi? Ối dào, công ty các cháu cũng có người như vậy à."
        ]
       },
       {
        "l": [
         "這附近就有眼鏡行，您去配一副再來填。",
         "Zhè fù jìn jiù yǒu yǎn jìng háng, nín qù pèi yí fù zài lái tián.",
         "Gần đây có tiệm kính, cô đi cắt một cặp rồi quay lại điền."
        ],
        "r": [
         "哎唷，還要阿姨花錢喔？不填了不填了！",
         "Āi yō, hái yào ā yí huā qián o? Bù tián le bù tián le!",
         "Ối dào, còn bắt cô tốn tiền à? Không điền nữa không điền nữa!"
        ],
        "why": "Cô nói lão thị một phần để từ chối khéo. Bớt phiền cho cô thay vì thêm việc."
       }
      ]
     }
    }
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
    "pl": "Phố Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "好，你要問什麼？你問啦。",
       "Hǎo, nǐ yào wèn shén me? Nǐ wèn la.",
       "Được, cháu muốn hỏi gì? Hỏi đi."
      ],
      "o": [
       {
        "l": [
         "這條街，您最喜歡什麼？",
         "Zhè tiáo jiē, nín zuì xǐ huān shén me?",
         "Con phố này, cô thích điều gì nhất ạ?"
        ],
        "r": [
         "喜歡這裡的人啊。人走了，就不會回來了啦。",
         "Xǐ huān zhè lǐ de rén a. Rén zǒu le, jiù bú huì huí lái le la.",
         "Thích người ở đây chứ. Người đi rồi là không quay lại nữa."
        ]
       },
       {
        "l": [
         "您在這裡住了多久？",
         "Nín zài zhè lǐ zhù le duō jiǔ?",
         "Cô ở đây bao lâu rồi ạ?"
        ],
        "r": [
         "四十年囉！那時候，台北還沒有捷運呢。",
         "Sì shí nián luo! Nà shí hòu, Tái Běi hái méi yǒu jié yùn ne.",
         "Bốn mươi năm rồi! Hồi đó Đài Bắc còn chưa có tàu điện."
        ]
       },
       {
        "l": [
         "您幾歲？有錢嗎？",
         "Nín jǐ suì? Yǒu qián ma?",
         "Cô mấy tuổi? Có tiền không?"
        ],
        "r": [
         "哎唷！第一個就問這個喔？",
         "Āi yō! Dì yī ge jiù wèn zhè ge o?",
         "Ối dào! Câu đầu đã hỏi cái này à?"
        ],
        "why": "幾歲 dùng cho trẻ nhỏ hoặc người ngang hàng. Hỏi tuổi và tiền người lớn ngay câu đầu là thất lễ."
       }
      ]
     },
     "B2": {
      "l": [
       "好啦，阿姨洗耳恭聽。不過先說好，問得太深，阿姨可答不出來喔。",
       "Hǎo la, ā yí xǐ ěr gōng tīng. Bú guò xiān shuō hǎo, wèn de tài shēn, ā yí kě dá bù chū lái o.",
       "Được rồi, cô vểnh tai nghe đây. Nhưng nói trước, hỏi sâu quá là cô không trả lời được đâu."
      ],
      "o": [
       {
        "l": [
         "假如有一天這條街真的消失了，您最懷念的會是什麼？",
         "Jiǎ rú yǒu yì tiān zhè tiáo jiē zhēn de xiāo shī le, nín zuì huái niàn de huì shì shén me?",
         "Giả sử một ngày con phố này thật sự biến mất, điều cô nhớ nhất sẽ là gì ạ?"
        ],
        "r": [
         "……人啊。房子塌了可以重蓋，人散了，就聚不回來了。",
         "… rén a. Fáng zi tā le kě yǐ zhòng gài, rén sàn le, jiù jù bù huí lái le.",
         "…Con người chứ. Nhà sập thì xây lại được, người tản đi rồi là không tụ lại được nữa."
        ]
       },
       {
        "l": [
         "從您搬來到現在，這條街最大的變化是什麼？",
         "Cóng nín bān lái dào xiàn zài, zhè tiáo jiē zuì dà de biàn huà shì shén me?",
         "Từ lúc cô dọn tới giờ, thay đổi lớn nhất của con phố này là gì ạ?"
        ],
        "r": [
         "四十年囉！以前家家戶戶都不鎖門，現在喔，連隔壁姓什麼都不知道。",
         "Sì shí nián luo! Yǐ qián jiā jiā hù hù dōu bù suǒ mén, xiàn zài o, lián gé bì xìng shén me dōu bù zhī dào.",
         "Bốn mươi năm rồi! Hồi trước nhà nhà không khóa cửa, giờ thì hàng xóm họ gì cũng chẳng biết."
        ]
       },
       {
        "l": [
         "請問您每個月的收入有多少？",
         "Qǐng wèn nín měi ge yuè de shōu rù yǒu duō shǎo?",
         "Xin hỏi thu nhập mỗi tháng của cô là bao nhiêu ạ?"
        ],
        "r": [
         "哎唷！一開口就查戶口喔？",
         "Āi yō! Yì kāi kǒu jiù chá hù kǒu o?",
         "Ối dào! Mở miệng là tra hộ khẩu à?"
        ],
        "why": "查戶口 (tra hộ khẩu) là cách trêu người hỏi quá riêng tư. Thu nhập nên để cuối hoặc bỏ qua."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你又來了。",
       "Nǐ yòu lái le.",
       "Cậu lại tới."
      ],
      "o": [
       {
        "l": [
         "今天不說買房子，我有問題想問您。",
         "Jīn tiān bù shuō mǎi fáng zi, wǒ yǒu wèn tí xiǎng wèn nín.",
         "Hôm nay cháu không nói chuyện mua nhà, cháu có câu muốn hỏi chú."
        ],
        "r": [
         "……什麼問題？說吧。",
         "… shén me wèn tí? Shuō ba.",
         "…Câu gì? Nói đi."
        ]
       },
       {
        "l": [
         "我是來喝咖啡的，一杯熱咖啡，謝謝。",
         "Wǒ shì lái hē kā fēi de, yì bēi rè kā fēi, xiè xie.",
         "Cháu tới uống cà phê, một ly cà phê nóng, cảm ơn chú."
        ],
        "r": [
         "……坐。",
         "… zuò.",
         "…Ngồi đi."
        ]
       },
       {
        "l": [
         "對，我又來了，您高興嗎？",
         "Duì, wǒ yòu lái le, nín gāo xìng ma?",
         "Vâng, cháu lại tới, chú vui không ạ?"
        ],
        "r": [
         "你看我高興嗎？",
         "Nǐ kàn wǒ gāo xìng ma?",
         "Cậu nhìn tôi có vui không?"
        ],
        "why": "又來了 thường mang ý \"lại nữa à\", không vui. Nên nói ngay lý do mình tới."
       }
      ]
     },
     "B2": {
      "l": [
       "又是你。陰魂不散。",
       "Yòu shì nǐ. Yīn hún bú sàn.",
       "Lại là cậu. Bám dai như ma."
      ],
      "o": [
       {
        "l": [
         "您放心，今天絕口不提買賣，純粹是來向您請教的。",
         "Nín fàng xīn, jīn tiān jué kǒu bù tí mǎi mài, chún cuì shì lái xiàng nín qǐng jiào de.",
         "Chú yên tâm, hôm nay cháu tuyệt không nhắc chuyện mua bán, chỉ tới xin chú chỉ giáo."
        ],
        "r": [
         "……嘴巴倒是變會說了。問吧。",
         "… zuǐ bā dào shì biàn huì shuō le. Wèn ba.",
         "…Miệng lưỡi khá lên đấy. Hỏi đi."
        ]
       },
       {
        "l": [
         "沒辦法，喝過您的咖啡，別家的都喝不下去了。",
         "Méi bàn fǎ, hē guò nín de kā fēi, bié jiā de dōu hē bú xià qù le.",
         "Biết làm sao được, uống cà phê của chú rồi thì cà phê chỗ khác nuốt không trôi."
        ],
        "r": [
         "……哼。坐。",
         "… hēng. Zuò.",
         "…Hừ. Ngồi."
        ]
       },
       {
        "l": [
         "這裡有鬼嗎？我最怕鬼了！",
         "Zhè lǐ yǒu guǐ ma? Wǒ zuì pà guǐ le!",
         "Ở đây có ma ạ? Cháu sợ ma nhất!"
        ],
        "r": [
         "……我說的是你。",
         "… wǒ shuō de shì nǐ.",
         "…Tôi nói cậu đấy."
        ],
        "why": "陰魂不散 (hồn ma lởn vởn) là lời châm người cứ bám riết. Nên đáp khéo lý do mình tới."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "一天八十杯。一杯六十塊。沒了。",
       "Yì tiān bā shí bēi. Yì bēi liù shí kuài. Méi le.",
       "Một ngày tám mươi ly. Một ly sáu mươi tệ. Hết."
      ],
      "o": [
       {
        "l": [
         "八十杯，有多少是老客人？",
         "Bā shí bēi, yǒu duō shǎo shì lǎo kè rén?",
         "Tám mươi ly, bao nhiêu là khách quen ạ?"
        ],
        "r": [
         "六十杯。名字，我都記得。",
         "Liù shí bēi. Míng zì, wǒ dōu jì de.",
         "Sáu mươi ly. Tên, tôi đều nhớ."
        ]
       },
       {
        "l": [
         "那一天是四千八百塊，對嗎？",
         "Nà yì tiān shì sì qiān bā bǎi kuài, duì ma?",
         "Vậy một ngày là bốn nghìn tám trăm tệ, đúng không ạ?"
        ],
        "r": [
         "嗯。你算得很快。",
         "Ēn. Nǐ suàn de hěn kuài.",
         "Ừ. Cậu tính nhanh đấy."
        ]
       },
       {
        "l": [
         "那一天是四百八十塊，對嗎？",
         "Nà yì tiān shì sì bǎi bā shí kuài, duì ma?",
         "Vậy một ngày là bốn trăm tám mươi tệ, đúng không ạ?"
        ],
        "r": [
         "……再算一次。",
         "… zài suàn yí cì.",
         "…Tính lại lần nữa."
        ],
        "why": "80 × 60 = 4.800, đọc là 四千八百. 四百八十 là 480."
       }
      ]
     },
     "B2": {
      "l": [
       "數據？沒那種東西。一天八十杯上下，一杯六十塊，房租、水電、豆子扣一扣，剩下的，夠我吃飯。",
       "Shù jù? Méi nà zhǒng dōng xi. Yì tiān bā shí bēi shàng xià, yì bēi liù shí kuài, fáng zū, shuǐ diàn, dòu zi kòu yí kòu, shèng xià de, gòu wǒ chī fàn.",
       "Số liệu? Không có thứ đó. Một ngày tầm tám mươi ly, một ly sáu mươi tệ, trừ tiền nhà, điện nước, hạt cà phê, còn lại đủ cho tôi ăn cơm."
      ],
      "o": [
       {
        "l": [
         "這八十杯當中，熟客大約占幾成？",
         "Zhè bā shí bēi dāng zhōng, shú kè dà yuē zhàn jǐ chéng?",
         "Trong tám mươi ly đó, khách quen chiếm khoảng mấy phần ạ?"
        ],
        "r": [
         "七、八成。誰喝什麼，都在我腦子裡。",
         "Qī, bā chéng. Shuí hē shén me, dōu zài wǒ nǎo zi lǐ.",
         "Bảy, tám phần. Ai uống gì đều ở trong đầu tôi."
        ]
       },
       {
        "l": [
         "換句話說，每天的營業額大約是四千八，對嗎？",
         "Huàn jù huà shuō, měi tiān de yíng yè é dà yuē shì sì qiān bā, duì ma?",
         "Nói cách khác, doanh thu mỗi ngày khoảng bốn nghìn tám, đúng không ạ?"
        ],
        "r": [
         "嗯。算得比我快。",
         "Ēn. Suàn de bǐ wǒ kuài.",
         "Ừ. Tính nhanh hơn tôi."
        ]
       },
       {
        "l": [
         "所以您每天淨賺四千八？真不少！",
         "Suǒ yǐ nín měi tiān jìng zhuàn sì qiān bā? Zhēn bù shǎo!",
         "Vậy mỗi ngày chú lãi ròng bốn nghìn tám? Không ít đâu!"
        ],
        "r": [
         "……房租不用付？豆子是天上掉下來的？",
         "… fáng zū bú yòng fù? Dòu zi shì tiān shàng diào xià lái de?",
         "…Tiền nhà không phải trả à? Hạt cà phê từ trên trời rơi xuống à?"
        ],
        "why": "營業額 là doanh thu, 淨賺 là lãi ròng sau khi trừ chi phí. Ông vừa nói phải 扣一扣."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "年輕人啊，你在寫什麼？",
       "Nián qīng rén a, nǐ zài xiě shén me?",
       "Cậu trẻ à, cậu đang viết gì thế?"
      ],
      "o": [
       {
        "l": [
         "我在寫這條街的故事，您可以幫我嗎？",
         "Wǒ zài xiě zhè tiáo jiē de gù shì, nín kě yǐ bāng wǒ ma?",
         "Cháu đang viết chuyện của con phố này, ông giúp cháu được không ạ?"
        ],
        "r": [
         "故事啊……爺爺有一個。",
         "Gù shì a… yé ye yǒu yí ge.",
         "Chuyện à… ông có một câu chuyện."
        ]
       },
       {
        "l": [
         "我在寫公司的報告。",
         "Wǒ zài xiě gōng sī de bào gào.",
         "Cháu đang viết báo cáo cho công ty ạ."
        ],
        "r": [
         "報告啊……要寫真的事喔。",
         "Bào gào a… yào xiě zhēn de shì o.",
         "Báo cáo à… phải viết chuyện thật nhé."
        ]
       },
       {
        "l": [
         "您不要看。",
         "Nín bú yào kàn.",
         "Ông đừng nhìn."
        ],
        "r": [
         "是嗎……對不起，爺爺不看了。",
         "Shì ma… duì bù qǐ, yé ye bú kàn le.",
         "Vậy à… xin lỗi, ông không nhìn nữa."
        ],
        "why": "Rất lạnh lùng với người lớn tuổi. Muốn từ chối nhẹ thì nói 沒什麼，是工作的事."
       }
      ]
     },
     "B2": {
      "l": [
       "年輕人啊，看你眉頭皺了一下午，是在寫什麼了不起的東西嗎？",
       "Nián qīng rén a, kàn nǐ méi tóu zhòu le yí xià wǔ, shì zài xiě shén me liǎo bù qǐ de dōng xi ma?",
       "Cậu trẻ à, thấy cậu nhíu mày cả buổi chiều, đang viết thứ gì ghê gớm lắm sao?"
      ],
      "o": [
       {
        "l": [
         "我想把這條街的故事寫進報告裡，可是不知道從何寫起。",
         "Wǒ xiǎng bǎ zhè tiáo jiē de gù shì xiě jìn bào gào lǐ, kě shì bù zhī dào cóng hé xiě qǐ.",
         "Cháu muốn viết chuyện con phố này vào báo cáo, mà không biết bắt đầu từ đâu."
        ],
        "r": [
         "從何寫起啊……不如，從一張椅子寫起吧。",
         "Cóng hé xiě qǐ a… bù rú, cóng yì zhāng yǐ zi xiě qǐ ba.",
         "Bắt đầu từ đâu à… hay là, bắt đầu từ một chiếc ghế đi."
        ]
       },
       {
        "l": [
         "是下個月要交的報告，怎麼寫都覺得少了點什麼。",
         "Shì xià ge yuè yào jiāo de bào gào, zěn me xiě dōu jué de shǎo le diǎn shén me.",
         "Là báo cáo tháng sau phải nộp, viết thế nào cũng thấy thiếu thiếu gì đó."
        ],
        "r": [
         "少的，往往是最平常的東西啊……",
         "Shǎo de, wǎng wǎng shì zuì píng cháng de dōng xi a…",
         "Cái còn thiếu thường là thứ bình thường nhất đấy…"
        ]
       },
       {
        "l": [
         "商業機密，不方便透露。",
         "Shāng yè jī mì, bù fāng biàn tòu lù.",
         "Bí mật kinh doanh, không tiện tiết lộ."
        ],
        "r": [
         "是嗎……爺爺多嘴了，你忙，你忙。",
         "Shì ma… yé ye duō zuǐ le, nǐ máng, nǐ máng.",
         "Vậy à… ông lắm lời rồi, cậu cứ bận việc đi."
        ],
        "why": "商業機密 với một ông cụ hỏi thăm thì quá cứng. Nói 沒什麼，只是工作 là đủ."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "那邊有一張椅子，是我女兒的。你可以寫這張椅子嗎？",
       "Nà biān yǒu yì zhāng yǐ zi, shì wǒ nǚ ér de. Nǐ kě yǐ xiě zhè zhāng yǐ zi ma?",
       "Đằng kia có một chiếc ghế, là của con gái ông. Cậu viết về chiếc ghế này được không?"
      ],
      "o": [
       {
        "l": [
         "可以，我寫在第一頁。",
         "Kě yǐ, wǒ xiě zài dì yī yè.",
         "Được ạ, cháu viết ở trang đầu."
        ],
        "r": [
         "第一頁啊……謝謝你，孩子。",
         "Dì yī yè a… xiè xie nǐ, hái zi.",
         "Trang đầu à… cảm ơn cháu."
        ]
       },
       {
        "l": [
         "可以，我也會說給大家聽。",
         "Kě yǐ, wǒ yě huì shuō gěi dà jiā tīng.",
         "Được ạ, cháu cũng sẽ kể cho mọi người nghe."
        ],
        "r": [
         "好孩子……那就麻煩你了。",
         "Hǎo hái zi… nà jiù má fan nǐ le.",
         "Cháu ngoan… vậy phiền cháu nhé."
        ]
       },
       {
        "l": [
         "可以，椅子多少錢？",
         "Kě yǐ, yǐ zi duō shǎo qián?",
         "Được ạ, ghế bao nhiêu tiền?"
        ],
        "r": [
         "呵呵……孩子，那張椅子，不賣的。",
         "Hē hē… hái zi, nà zhāng yǐ zi, bú mài de.",
         "Hà hà… cháu à, chiếc ghế đó không bán."
        ],
        "why": "Ông nói về nỗi nhớ con, không phải giá đồ đạc."
       }
      ]
     },
     "B2": {
      "l": [
       "窗邊那張椅子，坐墊都磨破了，老闆說要換，我不肯……那是我女兒的位子。這種小事，你們的報告，容得下嗎？",
       "Chuāng biān nà zhāng yǐ zi, zuò diàn dōu mó pò le, lǎo bǎn shuō yào huàn, wǒ bù kěn… nà shì wǒ nǚ ér de wèi zi. Zhè zhǒng xiǎo shì, nǐ mén de bào gào, róng de xià ma?",
       "Chiếc ghế cạnh cửa sổ kia, đệm mòn rách cả rồi, ông chủ bảo thay mà ông không chịu… đó là chỗ của con gái ông. Chuyện nhỏ thế này, báo cáo của các cậu có chứa nổi không?"
      ],
      "o": [
       {
        "l": [
         "容得下。我會把它放在第一頁，讓所有人先看見它。",
         "Róng de xià. Wǒ huì bǎ tā fàng zài dì yī yè, ràng suǒ yǒu rén xiān kàn jiàn tā.",
         "Chứa được ạ. Cháu sẽ để nó ở trang đầu, cho mọi người thấy nó trước tiên."
        ],
        "r": [
         "第一頁啊……那爺爺得去配副新眼鏡，好好看一看。",
         "Dì yī yè a… nà yé ye de qù pèi fù xīn yǎn jìng, hǎo hǎo kàn yí kàn.",
         "Trang đầu à… vậy ông phải đi cắt cặp kính mới, xem cho kỹ."
        ]
       },
       {
        "l": [
         "數字裝不下的東西，我會親口說給他們聽。",
         "Shù zì zhuāng bú xià de dōng xi, wǒ huì qīn kǒu shuō gěi tā mén tīng.",
         "Những gì con số không chứa hết, cháu sẽ tự miệng kể cho họ nghe."
        ],
        "r": [
         "好孩子……有你這句話，爺爺就放心了。",
         "Hǎo hái zi… yǒu nǐ zhè jù huà, yé ye jiù fàng xīn le.",
         "Cháu ngoan… có câu này của cháu là ông yên lòng rồi."
        ]
       },
       {
        "l": [
         "破了就該換，不然客人坐了會受傷。",
         "Pò le jiù gāi huàn, bù rán kè rén zuò le huì shòu shāng.",
         "Rách thì phải thay, kẻo khách ngồi bị thương."
        ],
        "r": [
         "……是啊，是該換了。只是，再等等吧。",
         "… shì a, shì gāi huàn le. Zhǐ shì, zài děng děng ba.",
         "…Ừ, đúng là nên thay. Chỉ là, chờ thêm chút nữa."
        ],
        "why": "Nói đúng về cái ghế, nhưng bỏ lỡ điều ông muốn nói: ông giữ ghế để đợi con."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "八點半了，你還在工作？要不要我幫你看？",
       "Bā diǎn bàn le, nǐ hái zài gōng zuò? Yào bú yào wǒ bāng nǐ kàn?",
       "Tám rưỡi rồi, cậu vẫn làm việc à? Cần mình xem giúp không?"
      ],
      "o": [
       {
        "l": [
         "好啊，謝謝你！哪裡不清楚？",
         "Hǎo a, xiè xie nǐ! Nǎ lǐ bù qīng chu?",
         "Được, cảm ơn cậu! Chỗ nào chưa rõ?"
        ],
        "r": [
         "第三頁！字太多了，我看到一半就餓了。",
         "Dì sān yè! Zì tài duō le, wǒ kàn dào yí bàn jiù è le.",
         "Trang ba! Nhiều chữ quá, mình đọc nửa chừng là đói."
        ]
       },
       {
        "l": [
         "謝謝，你先回家吧，我快好了。",
         "Xiè xie, nǐ xiān huí jiā ba, wǒ kuài hǎo le.",
         "Cảm ơn, cậu về trước đi, mình sắp xong rồi."
        ],
        "r": [
         "好吧，這個麵包給你吃！",
         "Hǎo ba, zhè ge miàn bāo gěi nǐ chī!",
         "Được rồi, bánh mì này cho cậu!"
        ]
       },
       {
        "l": [
         "好，你看我，我很帥。",
         "Hǎo, nǐ kàn wǒ, wǒ hěn shuài.",
         "Được, cậu nhìn mình đi, mình đẹp trai lắm."
        ],
        "r": [
         "拜託，我是說看報告！",
         "Bài tuō, wǒ shì shuō kàn bào gào!",
         "Trời ơi, mình nói xem báo cáo cơ!"
        ],
        "why": "幫你看 là xem hộ việc của bạn, không phải ngắm bạn."
       }
      ]
     },
     "B2": {
      "l": [
       "救命，都八點半了，整層樓只剩你這盞燈還亮著！要不要我幫你看一看，抓抓錯字也好？",
       "Jiù mìng, dōu bā diǎn bàn le, zhěng céng lóu zhǐ shèng nǐ zhè zhǎn dēng hái liàng zhe! Yào bú yào wǒ bāng nǐ kàn yí kàn, zhuā zhuā cuò zì yě hǎo?",
       "Cứu với, tám rưỡi rồi, cả tầng chỉ còn đèn chỗ cậu sáng! Cần mình xem giúp không, bắt lỗi chính tả cũng được?"
      ],
      "o": [
       {
        "l": [
         "求之不得！你就假裝是總經理，看不懂的地方儘管挑。",
         "Qiú zhī bù dé! Nǐ jiù jiǎ zhuāng shì zǒng jīng lǐ, kàn bù dǒng de dì fāng jǐn guǎn tiāo.",
         "Cầu còn không được! Cậu cứ giả làm tổng giám đốc, chỗ nào không hiểu cứ bắt bẻ."
        ],
        "r": [
         "咳咳……第三頁，字多到像便當裡的飯，菜呢？重點呢？",
         "Hāi hāi… dì sān yè, zì duō dào xiàng biàn dāng lǐ de fàn, cài ne? Zhòng diǎn ne?",
         "E hèm… trang ba, chữ nhiều như cơm trong hộp, thức ăn đâu? Trọng điểm đâu?"
        ]
       },
       {
        "l": [
         "心領了，只剩結論沒寫，你早點回去休息。",
         "Xīn lǐng le, zhǐ shèng jié lùn méi xiě, nǐ zǎo diǎn huí qù xiū xī.",
         "Mình xin nhận tấm lòng, chỉ còn phần kết luận, cậu về nghỉ sớm đi."
        ],
        "r": [
         "好吧，抽屜裡的泡麵隨你拿，別把自己累垮喔！",
         "Hǎo ba, chōu tì lǐ de pào miàn suí nǐ ná, bié bǎ zì jǐ lèi kuǎ o!",
         "Thôi được, mì gói trong ngăn kéo cứ lấy, đừng để kiệt sức nhé!"
        ]
       },
       {
        "l": [
         "錯字會跑嗎？為什麼要抓？",
         "Cuò zì huì pǎo ma? Wèi shén me yào zhuā?",
         "Chữ sai biết chạy à? Sao phải bắt?"
        ],
        "r": [
         "哈哈哈，你加班加到傻了啦！",
         "Hā hā hā, nǐ jiā bān jiā dào shǎ le la!",
         "Ha ha ha, cậu tăng ca tới ngốc luôn rồi!"
        ],
        "why": "抓錯字 = tìm lỗi chính tả. 抓 (bắt) ở đây là nghĩa bóng."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "你還在。……這張照片，是誰給你的？",
       "Nǐ hái zài.… zhè zhāng zhào piān, shì shuí gěi nǐ de?",
       "Cậu vẫn ở đây. …Tấm ảnh này, ai đưa cậu?"
      ],
      "o": [
       {
        "l": [
         "是周老闆給我的。這個年輕人，是您嗎？",
         "Shì Zhōu lǎo bǎn gěi wǒ de. Zhè ge nián qīng rén, shì nín ma?",
         "Là ông chủ Chu đưa tôi ạ. Người trẻ này là ông phải không?"
        ],
        "r": [
         "……你看出來了。",
         "… nǐ kàn chū lái le.",
         "…Cậu nhận ra rồi."
        ]
       },
       {
        "l": [
         "是那條街的人給我的。要拿掉嗎？",
         "Shì nà tiáo jiē de rén gěi wǒ de. Yào ná diào ma?",
         "Là người ở con phố đó đưa tôi ạ. Có cần bỏ đi không?"
        ],
        "r": [
         "……不用。",
         "… bú yòng.",
         "…Không cần."
        ]
       },
       {
        "l": [
         "我不知道，網路上找的。",
         "Wǒ bù zhī dào, wǎng lù shàng zhǎo de.",
         "Tôi không biết, tìm trên mạng ạ."
        ],
        "r": [
         "不知道？報告裡，不可以寫「不知道」。",
         "Bù zhī dào? Bào gào lǐ, bù kě yǐ xiě “bù zhī dào”.",
         "Không biết? Trong báo cáo, không được viết \"không biết\"."
        ],
        "why": "Trong công việc phải nêu nguồn rõ ràng: 是周老闆給我的."
       }
      ]
     },
     "B2": {
      "l": [
       "這麼晚了，你還沒走。……第一頁這張老照片，月河咖啡館，十五年前。你是從哪裡弄來的？",
       "Zhè me wǎn le, nǐ hái méi zǒu.… dì yī yè zhè zhāng lǎo zhào piān, Yuè Hé kā fēi guǎn, shí wǔ nián qián. Nǐ shì cóng nǎ lǐ nòng lái de?",
       "Muộn thế này cậu vẫn chưa về. …Tấm ảnh cũ ở trang đầu này, quán Nguyệt Hà, mười lăm năm trước. Cậu kiếm đâu ra?"
      ],
      "o": [
       {
        "l": [
         "周老闆珍藏的，借我掃描。角落裡埋頭看書的那位，跟您很像。",
         "Zhōu lǎo bǎn zhēn cáng de, jiè wǒ sǎo miáo. Jiǎo luò lǐ mái tóu kàn shū de nà wèi, gēn nín hěn xiàng.",
         "Ông chủ Chu cất giữ, cho tôi mượn quét lại. Người cắm cúi đọc sách ở góc rất giống ông."
        ],
        "r": [
         "……他居然，還留著。",
         "… tā jū rán, hái liú zhe.",
         "…Ông ấy vậy mà vẫn còn giữ."
        ]
       },
       {
        "l": [
         "是當地居民提供的，我有取得同意。您若覺得不妥，我馬上換掉。",
         "Shì dāng dì jū mín tí gōng de, wǒ yǒu qǔ de tóng yì. Nín ruò jué de bù tuǒ, wǒ mǎ shàng huàn diào.",
         "Do cư dân ở đó cung cấp, tôi đã xin phép. Nếu ông thấy không ổn, tôi thay ngay."
        ],
        "r": [
         "……沒有不妥。",
         "… méi yǒu bù tuǒ.",
         "…Không có gì không ổn."
        ]
       },
       {
        "l": [
         "網路上抓的，反正沒人會注意。",
         "Wǎng lù shàng zhuā de, fǎn zhèng méi rén huì zhù yì.",
         "Lấy trên mạng, đằng nào cũng chẳng ai để ý."
        ],
        "r": [
         "我注意到了。來源不明的資料，不該出現在報告裡。",
         "Wǒ zhù yì dào le. Lái yuán bù míng de zī liào, bù gāi chū xiàn zài bào gào lǐ.",
         "Tôi để ý đấy. Tư liệu không rõ nguồn không nên có trong báo cáo."
        ],
        "why": "來源不明 = không rõ nguồn gốc. 反正沒人會注意 cho thấy thái độ cẩu thả."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "……是我。這一頁，不要拿掉。",
       "… shì wǒ. Zhè yí yè, bú yào ná diào.",
       "…Là tôi. Trang này, đừng bỏ."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "……是我。那年冬天，我身上只剩兩百塊，是他讓我坐到打烊。這一頁，請務必保留。",
       "… shì wǒ. Nà nián dōng tiān, wǒ shēn shàng zhǐ shèng liǎng bǎi kuài, shì tā ràng wǒ zuò dào dǎ yàng. Zhè yí yè, qǐng wù bì bǎo liú.",
       "…Là tôi. Mùa đông năm đó, tôi chỉ còn hai trăm tệ trên người, chính ông ấy cho tôi ngồi tới giờ đóng cửa. Trang này, nhất định phải giữ."
      ],
      "o": []
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "不用拿掉。真的事，就要留下來。",
       "Bú yòng ná diào. Zhēn de shì, jiù yào liú xià lái.",
       "Không cần bỏ. Chuyện có thật thì phải giữ lại."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "不必換。事實就是事實，不能因為誰覺得尷尬，就當作沒發生過。",
       "Bú bì huàn. Shì shí jiù shì shì shí, bù néng yīn wèi shuí jué de gān gà, jiù dāng zuò méi fā shēng guò.",
       "Không cần thay. Sự thật là sự thật, không thể vì ai thấy khó xử mà xem như chưa từng xảy ra."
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
    "wèn juàn",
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
    ],
    "lv": {
     "A2": {
      "l": [
       "嘿，今天就要開會了！你昨天有沒有睡覺？眼睛好紅！",
       "Hēi, jīn tiān jiù yào kāi huì le! Nǐ zuó tiān yǒu méi yǒu shuì jué? Yǎn jīng hǎo hóng!",
       "Ê, hôm nay họp rồi! Hôm qua cậu có ngủ không? Mắt đỏ quá!"
      ],
      "o": [
       {
        "l": [
         "我有一點緊張，怎麼辦？",
         "Wǒ yǒu yì diǎn jǐn zhāng, zěn me bàn?",
         "Mình hơi hồi hộp, làm sao đây?"
        ],
        "r": [
         "安啦，看我就好，我會一直笑！",
         "Ān la, kàn wǒ jiù hǎo, wǒ huì yì zhí xiào!",
         "Yên tâm, cứ nhìn mình, mình sẽ cười suốt!"
        ]
       },
       {
        "l": [
         "睡了三個小時，喝咖啡就好了。",
         "Shuì le sān ge xiǎo shí, hē kā fēi jiù hǎo le.",
         "Ngủ ba tiếng, uống cà phê là ổn."
        ],
        "r": [
         "三個小時？救命，你不累嗎？",
         "Sān ge xiǎo shí? Jiù mìng, nǐ bú lèi ma?",
         "Ba tiếng? Cứu với, cậu không mệt à?"
        ]
       },
       {
        "l": [
         "紅色很好看啊。",
         "Hóng sè hěn hǎo kàn a.",
         "Màu đỏ đẹp mà."
        ],
        "r": [
         "拜託，我是說你要多睡一點啦！",
         "Bài tuō, wǒ shì shuō nǐ yào duō shuì yì diǎn la!",
         "Trời ơi, mình bảo cậu phải ngủ nhiều hơn cơ!"
        ],
        "why": "Bạn ấy lo cho bạn, không khen màu mắt. Trả lời câu hỏi: 有沒有睡覺？"
       }
      ]
     },
     "B2": {
      "l": [
       "嘿，決戰的日子到了！看你這副熊貓眼，昨晚該不會又熬夜改簡報了吧？",
       "Hēi, jué zhàn de rì zi dào le! Kàn nǐ zhè fù xióng māo yǎn, zuó wǎn gāi bú huì yòu áo yè gǎi jiǎn bào le ba?",
       "Ê, ngày quyết chiến tới rồi! Nhìn đôi mắt gấu trúc của cậu, tối qua không lẽ lại thức khuya sửa bài thuyết trình?"
      ],
      "o": [
       {
        "l": [
         "被你猜中了。我現在手心都在冒汗，你有沒有什麼祕訣？",
         "Bèi nǐ cāi zhōng le. Wǒ xiàn zài shǒu xīn dōu zài mào hàn, nǐ yǒu méi yǒu shén me mì jué?",
         "Bị cậu đoán trúng rồi. Giờ lòng bàn tay mình toát mồ hôi, cậu có bí quyết gì không?"
        ],
        "r": [
         "把台下的人都當成便當！不然看我也行，我保證從頭點到尾！",
         "Bǎ tái xià de rén dōu dāng chéng biàn dāng! Bù rán kàn wǒ yě xíng, wǒ bǎo zhèng cóng tóu diǎn dào wěi!",
         "Coi người ngồi dưới là cơm hộp hết! Không thì nhìn mình, mình bảo đảm gật đầu từ đầu tới cuối!"
        ]
       },
       {
        "l": [
         "改到凌晨四點。不過該準備的都準備了，剩下的就看臨場表現。",
         "Gǎi dào líng chén sì diǎn. Bú guò gāi zhǔn bèi de dōu zhǔn bèi le, shèng xià de jiù kàn lín chǎng biǎo xiàn.",
         "Sửa tới bốn giờ sáng. Nhưng cần chuẩn bị gì thì đã chuẩn bị, còn lại xem thể hiện tại chỗ."
        ],
        "r": [
         "四點？！救命，結束以後我請你吃十個便當！",
         "Sì diǎn?! Jiù mìng, jié shù yǐ hòu wǒ qǐng nǐ chī shí ge biàn dāng!",
         "Bốn giờ?! Cứu với, xong việc mình mời cậu mười hộp cơm!"
        ]
       },
       {
        "l": [
         "熊貓？公司可以養熊貓嗎？",
         "Xióng māo? Gōng sī kě yǐ yǎng xióng māo ma?",
         "Gấu trúc? Công ty nuôi gấu trúc được à?"
        ],
        "r": [
         "哈哈哈，我是說你的黑眼圈啦！",
         "Hā hā hā, wǒ shì shuō nǐ de hēi yǎn quān la!",
         "Ha ha ha, mình nói quầng thâm mắt của cậu đó!"
        ],
        "why": "熊貓眼 = mắt thâm quầng như gấu trúc vì thiếu ngủ."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "早。我只有十五分鐘。請用一句話告訴我，你想說什麼。",
       "Zǎo. Wǒ zhǐ yǒu shí wǔ fēn zhōng. Qǐng yòng yí jù huà gào sù wǒ, nǐ xiǎng shuō shén me.",
       "Chào. Tôi chỉ có mười lăm phút. Hãy nói tôi nghe bằng một câu, cậu muốn nói gì."
      ],
      "o": [
       {
        "l": [
         "十個人裡面，有八個人不想拆這條街。",
         "Shí ge rén lǐ miàn, yǒu bā ge rén bù xiǎng chāi zhè tiáo jiē.",
         "Trong mười người thì tám người không muốn phá con phố này."
        ],
        "r": [
         "八個。很清楚。然後呢？",
         "Bā ge. Hěn qīng chu. Rán hòu ne?",
         "Tám người. Rất rõ. Rồi sao nữa?"
        ]
       },
       {
        "l": [
         "不拆這條街，對公司更好。",
         "Bù chāi zhè tiáo jiē, duì gōng sī gèng hǎo.",
         "Không phá con phố này thì tốt hơn cho công ty."
        ],
        "r": [
         "更好？為什麼？",
         "Gèng hǎo? Wèi shén me?",
         "Tốt hơn? Vì sao?"
        ]
       },
       {
        "l": [
         "我有很多話要說，請您慢慢聽。",
         "Wǒ yǒu hěn duō huà yào shuō, qǐng nín màn màn tīng.",
         "Tôi có nhiều điều muốn nói, xin ông từ từ nghe."
        ],
        "r": [
         "我說，一句話。再想一想。",
         "Wǒ shuō, yí jù huà. Zài xiǎng yì xiǎng.",
         "Tôi nói là một câu. Nghĩ lại đi."
        ],
        "why": "Người bận muốn nghe kết luận trước. Nói một câu chốt, rồi mới giải thích."
       }
      ]
     },
     "B2": {
      "l": [
       "早。客套話就免了，我十五分鐘後要趕去機場。如果我只能帶走一句話，你希望是哪一句？",
       "Zǎo. Kè tào huà jiù miǎn le, wǒ shí wǔ fēn zhōng hòu yào gǎn qù jī chǎng. Rú guǒ wǒ zhǐ néng dài zǒu yí jù huà, nǐ xī wàng shì nǎ yí jù?",
       "Chào. Miễn lời khách sáo, mười lăm phút nữa tôi phải ra sân bay. Nếu tôi chỉ mang theo được một câu, cậu muốn là câu nào?"
      ],
      "o": [
       {
        "l": [
         "高達八成的居民希望保留這條街，民意站在我們這一邊。",
         "Gāo dá bā chéng de jū mín xī wàng bǎo liú zhè tiáo jiē, mín yì zhàn zài wǒ mén zhè yì biān.",
         "Tới tám mươi phần trăm cư dân mong giữ lại con phố này, lòng dân đứng về phía chúng ta."
        ],
        "r": [
         "八成。數字很漂亮。樣本有多大？……好，繼續。",
         "Bā chéng. Shù zì hěn piào liàng. Yàng běn yǒu duō dà?… hǎo, jì xù.",
         "Tám mươi phần trăm. Con số đẹp đấy. Mẫu bao nhiêu? …Được, tiếp tục."
        ]
       },
       {
        "l": [
         "拆掉它，我們得到一棟樓；留下它，我們得到一個品牌。",
         "Chāi diào tā, wǒ mén dé dào yí dòng lóu; liú xià tā, wǒ mén dé dào yí ge pǐn pái.",
         "Phá nó, ta được một tòa nhà; giữ nó, ta được một thương hiệu."
        ],
        "r": [
         "一個品牌？口氣不小。證明給我看。",
         "Yí ge pǐn pái? Kǒu qì bù xiǎo. Zhèng míng gěi wǒ kàn.",
         "Một thương hiệu? Khẩu khí không nhỏ. Chứng minh cho tôi xem."
        ]
       },
       {
        "l": [
         "這件事說來話長，請容我從公司的歷史開始介紹。",
         "Zhè jiàn shì shuō lái huà zhǎng, qǐng róng wǒ cóng gōng sī de lì shǐ kāi shǐ jiè shào.",
         "Chuyện này kể ra dài lắm, xin cho tôi giới thiệu từ lịch sử công ty."
        ],
        "r": [
         "公司的歷史，我比你清楚。說重點。",
         "Gōng sī de lì shǐ, wǒ bǐ nǐ qīng chu. Shuō zhòng diǎn.",
         "Lịch sử công ty tôi rõ hơn cậu. Nói trọng điểm."
        ],
        "why": "說來話長 là điều người bận không muốn nghe. Đưa kết luận trước, giải thích sau."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "不拆，公司怎麼賺錢？",
       "Bù chāi, gōng sī zěn me zhuàn qián?",
       "Không phá thì công ty kiếm tiền thế nào?"
      ],
      "o": [
       {
        "l": [
         "我們可以把舊房子變漂亮，請很多小店來。",
         "Wǒ mén kě yǐ bǎ jiù fáng zi biàn piào liàng, qǐng hěn duō xiǎo diàn lái.",
         "Ta có thể làm nhà cũ đẹp lên, mời nhiều tiệm nhỏ tới."
        ],
        "r": [
         "變漂亮。要花多少錢？",
         "Biàn piào liàng. Yào huā duō shǎo qián?",
         "Làm đẹp lên. Tốn bao nhiêu tiền?"
        ]
       },
       {
        "l": [
         "第一年賺得少，可是以後會越來越多。",
         "Dì yī nián zhuàn de shǎo, kě shì yǐ hòu huì yuè lái yuè duō.",
         "Năm đầu kiếm ít, nhưng về sau sẽ ngày càng nhiều."
        ],
        "r": [
         "越來越多。我喜歡這句話。",
         "Yuè lái yuè duō. Wǒ xǐ huān zhè jù huà.",
         "Ngày càng nhiều. Tôi thích câu này."
        ]
       },
       {
        "l": [
         "公司很有錢，不用賺。",
         "Gōng sī hěn yǒu qián, bú yòng zhuàn.",
         "Công ty nhiều tiền rồi, không cần kiếm."
        ],
        "r": [
         "是嗎？那下個月，你也不用拿錢了？",
         "Shì ma? Nà xià ge yuè, nǐ yě bú yòng ná qián le?",
         "Vậy sao? Thế tháng sau cậu cũng khỏi nhận tiền?"
        ],
        "why": "Với người điều hành, phải nói lợi ích: 第一年……，以後……."
       }
      ]
     },
     "B2": {
      "l": [
       "感人歸感人，公司不是慈善機構。不拆的話，獲利從哪裡來？",
       "Gǎn rén guī gǎn rén, gōng sī bú shì cí shàn jī gòu. Bù chāi de huà, huò lì cóng nǎ lǐ lái?",
       "Cảm động thì cảm động, công ty không phải tổ chức từ thiện. Không phá thì lợi nhuận từ đâu ra?"
      ],
      "o": [
       {
        "l": [
         "把老屋改造成特色商圈，租金收入加上觀光人潮，三年就能回本。",
         "Bǎ lǎo wū gǎi zào chéng tè sè shāng quān, zū jīn shōu rù jiā shàng guān guāng rén cháo, sān nián jiù néng huí běn.",
         "Cải tạo nhà cũ thành khu thương mại đặc sắc, tiền thuê cộng khách du lịch, ba năm là hoàn vốn."
        ],
        "r": [
         "三年回本。這是你估的，還是算過的？",
         "Sān nián huí běn. Zhè shì nǐ gū de, hái shì suàn guò de?",
         "Ba năm hoàn vốn. Cái này cậu ước chừng hay đã tính?"
        ]
       },
       {
        "l": [
         "短期獲利確實不如蓋大樓，但風險低，長期的現金流也更穩定。",
         "Duǎn qí huò lì què shí bù rú gài dà lóu, dàn fēng xiǎn dī, cháng qí de xiàn jīn liú yě gèng wěn dìng.",
         "Lợi nhuận ngắn hạn đúng là không bằng xây tòa nhà, nhưng rủi ro thấp, dòng tiền dài hạn cũng ổn định hơn."
        ],
        "r": [
         "肯承認缺點，我才聽得下去。繼續。",
         "Kěn chéng rèn quē diǎn, wǒ cái tīng de xià qù. Jì xù.",
         "Chịu thừa nhận điểm yếu thì tôi mới nghe tiếp được. Tiếp tục."
        ]
       },
       {
        "l": [
         "賺錢有那麼重要嗎？做人要有良心。",
         "Zhuàn qián yǒu nà me zhòng yào ma? Zuò rén yào yǒu liáng xīn.",
         "Kiếm tiền quan trọng vậy sao? Làm người phải có lương tâm."
        ],
        "r": [
         "良心發不出薪水。請回答我的問題。",
         "Liáng xīn fā bù chū xīn shuǐ. Qǐng huí dá wǒ de wèn tí.",
         "Lương tâm không phát được lương. Hãy trả lời câu hỏi của tôi."
        ],
        "why": "Lên giọng đạo đức với người ra quyết định thì mất thiện cảm. Nói lợi ích: 回本, 風險, 現金流."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "你的報告，哪裡不夠好？",
       "Nǐ de bào gào, nǎ lǐ bú gòu hǎo?",
       "Báo cáo của cậu, chỗ nào chưa đủ tốt?"
      ],
      "o": [
       {
        "l": [
         "時間。可能會晚三個月。",
         "Shí jiān. Kě néng huì wǎn sān ge yuè.",
         "Thời gian ạ. Có thể trễ ba tháng."
        ],
        "r": [
         "你敢說，很好。那怎麼辦？",
         "Nǐ gǎn shuō, hěn hǎo. Nà zěn me bàn?",
         "Dám nói, tốt lắm. Vậy làm sao?"
        ]
       },
       {
        "l": [
         "錢。第一年賺得不多，所以我寫了第二個辦法。",
         "Qián. Dì yī nián zhuàn de bù duō, suǒ yǐ wǒ xiě le dì èr ge bàn fǎ.",
         "Tiền ạ. Năm đầu lãi không nhiều, nên tôi viết cách thứ hai."
        ],
        "r": [
         "你準備得很好。我多聽五分鐘。",
         "Nǐ zhǔn bèi de hěn hǎo. Wǒ duō tīng wǔ fēn zhōng.",
         "Cậu chuẩn bị tốt lắm. Tôi nghe thêm năm phút."
        ]
       },
       {
        "l": [
         "都很好，沒有問題。",
         "Dōu hěn hǎo, méi yǒu wèn tí.",
         "Đều tốt cả, không có vấn đề gì."
        ],
        "r": [
         "沒有問題的報告，我沒看過。",
         "Méi yǒu wèn tí de bào gào, wǒ méi kàn guò.",
         "Báo cáo không có vấn đề gì, tôi chưa thấy bao giờ."
        ],
        "why": "Nói không có điểm yếu sẽ mất lòng tin. Nêu một điểm thật, kèm cách xử lý."
       }
      ]
     },
     "B2": {
      "l": [
       "換個問題。假如我是反對你的人，我會從哪裡攻擊這份報告？",
       "Huàn ge wèn tí. Jiǎ rú wǒ shì fǎn duì nǐ de rén, wǒ huì cóng nǎ lǐ gōng jī zhè fèn bào gào?",
       "Đổi câu hỏi. Giả sử tôi là người phản đối cậu, tôi sẽ công kích báo cáo này từ chỗ nào?"
      ],
      "o": [
       {
        "l": [
         "您會質疑工期，因為老屋整修變數多，最壞的情況會延後三個月。",
         "Nín huì zhì yí gōng qí, yīn wèi lǎo wū zhěng xiū biàn shù duō, zuì huài de qíng kuàng huì yán hòu sān ge yuè.",
         "Ông sẽ nghi ngờ tiến độ, vì sửa nhà cũ nhiều biến số, xấu nhất là chậm ba tháng."
        ],
        "r": [
         "敢把最壞的情況攤開來講，很好。對策呢？",
         "Gǎn bǎ zuì huài de qíng kuàng tān kāi lái jiǎng, hěn hǎo. Duì cè ne?",
         "Dám bày ra tình huống xấu nhất, tốt lắm. Đối sách đâu?"
        ]
       },
       {
        "l": [
         "您會從第一年的赤字下手，因此我另外擬了一套備案。",
         "Nín huì cóng dì yī nián de chì zì xià shǒu, yīn cǐ wǒ lìng wài nǐ le yí tào bèi àn.",
         "Ông sẽ ra tay từ khoản lỗ năm đầu, vì vậy tôi soạn sẵn một phương án dự phòng."
        ],
        "r": [
         "連備案都有。好，飛機可以晚一點。",
         "Lián bèi àn dōu yǒu. Hǎo, fēi jī kě yǐ wǎn yì diǎn.",
         "Có cả phương án dự phòng. Được, chuyến bay muộn chút cũng được."
        ]
       },
       {
        "l": [
         "您為什麼要攻擊我？我又沒得罪您。",
         "Nín wèi shén me yào gōng jī wǒ? Wǒ yòu méi dé zuì nín.",
         "Sao ông lại muốn công kích tôi? Tôi có đắc tội gì với ông đâu."
        ],
        "r": [
         "……我說的是「假如」。",
         "… wǒ shuō de shì “jiǎ rú”.",
         "…Tôi nói là \"giả sử\"."
        ],
        "why": "假如 đặt giả định để thử lập luận, không phải tấn công cá nhân."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "不好意思，我也想說一句。這條街，我也很熟。",
       "Bù hǎo yì si, wǒ yě xiǎng shuō yí jù. Zhè tiáo jiē, wǒ yě hěn shú.",
       "Xin lỗi, tôi cũng muốn nói một câu. Con phố này, tôi cũng rất quen."
      ],
      "alt": [
       "不好意思，我也想說一句。第一張照片裡的年輕人，就是我。",
       "Bù hǎo yì si, wǒ yě xiǎng shuō yí jù. Dì yī zhāng zhào piān lǐ de nián qīng rén, jiù shì wǒ.",
       "Xin lỗi, tôi cũng muốn nói một câu. Người trẻ trong tấm ảnh đầu tiên chính là tôi."
      ],
      "o": [
       {
        "l": [
         "謝謝經理。請您說給大家聽。",
         "Xiè xie jīng lǐ. Qǐng nín shuō gěi dà jiā tīng.",
         "Cảm ơn quản lý. Mời ông kể cho mọi người nghe ạ."
        ],
        "r": [
         "好。所以，我覺得阿寶說得對。",
         "Hǎo. Suǒ yǐ, wǒ jué de Ā Bǎo shuō de duì.",
         "Được. Vì vậy, tôi thấy A Bảo nói đúng."
        ]
       },
       {
        "l": [
         "謝謝經理。我們看第四頁。",
         "Xiè xie jīng lǐ. Wǒ mén kàn dì sì yè.",
         "Cảm ơn quản lý. Ta xem trang bốn ạ."
        ],
        "r": [
         "請。",
         "Qǐng.",
         "Mời."
        ]
       },
       {
        "l": [
         "經理，請等一下，我還沒說完。",
         "Jīng lǐ, qǐng děng yí xià, wǒ hái méi shuō wán.",
         "Quản lý, xin chờ đã, tôi chưa nói xong."
        ],
        "r": [
         "……我知道。我是在幫你。",
         "… wǒ zhī dào. Wǒ shì zài bāng nǐ.",
         "…Tôi biết. Tôi đang giúp cậu."
        ],
        "why": "Ông đang nói đỡ cho bạn. Đón bằng 謝謝經理 rồi nói tiếp."
       }
      ]
     },
     "B2": {
      "l": [
       "總經理，容我補充一點。月河街對我來說，不只是一個案子，我在那裡度過了人生中最難熬的一段日子。",
       "Zǒng jīng lǐ, róng wǒ bǔ chōng yì diǎn. Yuè Hé jiē duì wǒ lái shuō, bù zhǐ shì yí ge àn zi, wǒ zài nà lǐ dù guò le rén shēng zhōng zuì nán áo de yí duàn rì zi.",
       "Tổng giám đốc, cho phép tôi bổ sung một điểm. Phố Nguyệt Hà với tôi không chỉ là một dự án, tôi đã sống quãng ngày khó khăn nhất đời mình ở đó."
      ],
      "alt": [
       "總經理，容我補充一點。第一頁那張照片，坐在角落埋頭苦讀的年輕人，就是我本人。",
       "Zǒng jīng lǐ, róng wǒ bǔ chōng yì diǎn. Dì yī yè nà zhāng zhào piān, zuò zài jiǎo luò mái tóu kǔ dú de nián qīng rén, jiù shì wǒ běn rén.",
       "Tổng giám đốc, cho phép tôi bổ sung một điểm. Tấm ảnh ở trang đầu, người trẻ ngồi góc cắm cúi học chính là tôi."
      ],
      "o": [
       {
        "l": [
         "感謝經理現身說法，這正是數據無法呈現的價值。",
         "Gǎn xiè jīng lǐ xiàn shēn shuō fǎ, zhè zhèng shì shù jù wú fǎ chéng xiàn de jià zhí.",
         "Cảm ơn quản lý đã lấy chính mình làm dẫn chứng, đây đúng là giá trị số liệu không thể hiện được."
        ],
        "r": [
         "沒錯。因此，我以個人的名義支持這個方案。",
         "Méi cuò. Yīn cǐ, wǒ yǐ ge rén de míng yì zhī chí zhè ge fāng àn.",
         "Đúng vậy. Vì thế, tôi lấy danh nghĩa cá nhân ủng hộ phương án này."
        ]
       },
       {
        "l": [
         "謝謝經理。接下來的第四頁，正好呼應您剛才說的。",
         "Xiè xie jīng lǐ. Jiē xià lái de dì sì yè, zhèng hǎo hū yìng nín gāng cái shuō de.",
         "Cảm ơn quản lý. Trang bốn tiếp theo vừa khớp với điều ông vừa nói."
        ],
        "r": [
         "請繼續。",
         "Qǐng jì xù.",
         "Mời tiếp tục."
        ]
       },
       {
        "l": [
         "經理，私事可以等開完會再說嗎？",
         "Jīng lǐ, sī shì kě yǐ děng kāi wán huì zài shuō ma?",
         "Quản lý, chuyện riêng để họp xong hãy nói được không ạ?"
        ],
        "r": [
         "……我是在替你說話。",
         "… wǒ shì zài tì nǐ shuō huà.",
         "…Tôi đang nói đỡ cho cậu."
        ],
        "why": "Lời kể ấy là chứng cứ mạnh cho đề xuất của bạn. 現身說法 = lấy chuyện thật của mình để thuyết phục."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "那裡的人都同意嗎？有人說不好嗎？",
       "Nà lǐ de rén dōu tóng yì ma? Yǒu rén shuō bù hǎo ma?",
       "Người ở đó đều đồng ý chứ? Có ai nói không tốt không?"
      ],
      "o": [
       {
        "l": [
         "有。他們怕房租變貴，所以我們三年不變。",
         "Yǒu. Tā mén pà fáng zū biàn guì, suǒ yǐ wǒ mén sān nián bú biàn.",
         "Có ạ. Họ sợ tiền nhà đắt lên, nên ta giữ nguyên ba năm."
        ],
        "r": [
         "三年。可以談。",
         "Sān nián. Kě yǐ tán.",
         "Ba năm. Có thể bàn."
        ]
       },
       {
        "l": [
         "有。我們每個月去聽他們說話。",
         "Yǒu. Wǒ mén měi ge yuè qù tīng tā mén shuō huà.",
         "Có ạ. Mỗi tháng ta tới nghe họ nói."
        ],
        "r": [
         "聽了以後，也要做。",
         "Tīng le yǐ hòu, yě yào zuò.",
         "Nghe xong rồi cũng phải làm."
        ]
       },
       {
        "l": [
         "說不好的人，請他們走。",
         "Shuō bù hǎo de rén, qǐng tā mén zǒu.",
         "Ai nói không tốt thì mời họ đi."
        ],
        "r": [
         "那你跟拆房子的人，有什麼不一樣？",
         "Nà nǐ gēn chāi fáng zi de rén, yǒu shén me bù yí yàng?",
         "Vậy cậu khác gì người đi phá nhà?"
        ],
        "why": "Câu này mâu thuẫn với chính đề xuất của bạn. Hãy nêu nỗi lo của họ và cách giải."
       }
      ]
     },
     "B2": {
      "l": [
       "八成贊成，也就是說有兩成反對。那兩成的人，你打算怎麼面對？",
       "Bā chéng zàn chéng, yě jiù shì shuō yǒu liǎng chéng fǎn duì. Nà liǎng chéng de rén, nǐ dǎ suàn zěn me miàn duì?",
       "Tám phần tán thành, tức là hai phần phản đối. Hai phần đó, cậu định đối mặt thế nào?"
      ],
      "o": [
       {
        "l": [
         "他們多半擔心租金水漲船高，因此我們承諾三年內凍漲，寫進合約。",
         "Tā mén duō bàn dān xīn zū jīn shuǐ zhǎng chuán gāo, yīn cǐ wǒ mén chéng nuò sān nián nèi dòng zhǎng, xiě jìn hé yuē.",
         "Phần lớn họ lo tiền thuê đội lên theo, nên ta cam kết ba năm không tăng, ghi vào hợp đồng."
        ],
        "r": [
         "白紙黑字。三年……可以談。",
         "Bái zhǐ hēi zì. Sān nián… kě yǐ tán.",
         "Giấy trắng mực đen. Ba năm… có thể bàn."
        ]
       },
       {
        "l": [
         "不求人人滿意，但求人人有機會說話，所以每個月固定舉辦說明會。",
         "Bù qiú rén rén mǎn yì, dàn qiú rén rén yǒu jī huì shuō huà, suǒ yǐ měi ge yuè gù dìng jǔ bàn shuō míng huì.",
         "Không cầu ai cũng hài lòng, chỉ cầu ai cũng có cơ hội lên tiếng, nên mỗi tháng đều có buổi giải trình."
        ],
        "r": [
         "說明會誰都會開。聽進去了，還要做得到。",
         "Shuō míng huì shuí dōu huì kāi. Tīng jìn qù le, hái yào zuò de dào.",
         "Họp giải trình thì ai chẳng mở được. Nghe vào rồi còn phải làm được."
        ]
       },
       {
        "l": [
         "少數服從多數，他們遲早得接受。",
         "Shǎo shù fú cóng duō shù, tā mén chí zǎo de jiē shòu.",
         "Thiểu số phục tùng đa số, sớm muộn họ cũng phải chấp nhận."
        ],
        "r": [
         "遲早？那你跟拆房子的人，有什麼不同？",
         "Chí zǎo? Nà nǐ gēn chāi fáng zi de rén, yǒu shén me bù tóng?",
         "Sớm muộn? Vậy cậu khác gì người đi phá nhà?"
        ],
        "why": "Câu này gạt bỏ tiếng nói của hai phần còn lại. Nêu nỗi lo của họ và cam kết cụ thể."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "最後，我想問你。你為什麼想做這件事？",
       "Zuì hòu, wǒ xiǎng wèn nǐ. Nǐ wèi shén me xiǎng zuò zhè jiàn shì?",
       "Cuối cùng, tôi muốn hỏi cậu. Vì sao cậu muốn làm việc này?"
      ],
      "o": [
       {
        "l": [
         "有一位老先生，請我在報告裡寫一張椅子。",
         "Yǒu yí wèi lǎo xiān shēng, qǐng wǒ zài bào gào lǐ xiě yì zhāng yǐ zi.",
         "Có một ông cụ nhờ tôi viết một chiếc ghế vào báo cáo."
        ],
        "r": [
         "……第一頁的那張椅子。我記住了。",
         "… dì yī yè de nà zhāng yǐ zi. Wǒ jì zhù le.",
         "…Chiếc ghế ở trang đầu. Tôi nhớ rồi."
        ]
       },
       {
        "l": [
         "有人跟我說，人走了，就不會回來了。",
         "Yǒu rén gēn wǒ shuō, rén zǒu le, jiù bú huì huí lái le.",
         "Có người nói với tôi, người đi rồi là không quay lại nữa."
        ],
        "r": [
         "這句話，比數字更好。",
         "Zhè jù huà, bǐ shù zì gèng hǎo.",
         "Câu này hay hơn con số."
        ]
       },
       {
        "l": [
         "因為我看到了，不能說沒看到。",
         "Yīn wèi wǒ kàn dào le, bù néng shuō méi kàn dào.",
         "Vì tôi thấy rồi, không thể nói là không thấy."
        ],
        "r": [
         "嗯。我想聽的，就是這個。",
         "Ēn. Wǒ xiǎng tīng de, jiù shì zhè ge.",
         "Ừm. Điều tôi muốn nghe chính là câu này."
        ]
       },
       {
        "l": [
         "因為經理叫我做。",
         "Yīn wèi jīng lǐ jiào wǒ zuò.",
         "Vì quản lý bảo tôi làm."
        ],
        "r": [
         "是嗎？那我問經理就好了。",
         "Shì ma? Nà wǒ wèn jīng lǐ jiù hǎo le.",
         "Vậy sao? Thế tôi hỏi quản lý là được rồi."
        ],
        "why": "Người ta hỏi lý do của riêng bạn. Nói điều bạn đã thấy, đã nghe."
       }
      ]
     },
     "B2": {
      "l": [
       "最後一個問題，與報告無關。你才進公司沒多久，何必為了一條跟自己不相干的街，賭上前途？",
       "Zuì hòu yí ge wèn tí, yǔ bào gào wú guān. Nǐ cái jìn gōng sī méi duō jiǔ, hé bì wèi le yì tiáo gēn zì jǐ bù xiāng gān de jiē, dǔ shàng qián tú?",
       "Câu hỏi cuối, không liên quan tới báo cáo. Cậu mới vào công ty chưa bao lâu, việc gì phải đem tiền đồ ra cược cho một con phố chẳng dính dáng tới mình?"
      ],
      "o": [
       {
        "l": [
         "有位老先生問過我，這份報告容不容得下一張椅子。我答應他了。",
         "Yǒu wèi lǎo xiān shēng wèn guò wǒ, zhè fèn bào gào róng bù róng de xià yì zhāng yǐ zi. Wǒ dā yìng tā le.",
         "Có một ông cụ từng hỏi tôi, báo cáo này có chứa nổi một chiếc ghế không. Tôi đã hứa với ông ấy."
        ],
        "r": [
         "……難怪，第一頁是一張空椅子。",
         "… nán guài, dì yī yè shì yì zhāng kōng yǐ zi.",
         "…Hèn gì trang đầu là một chiếc ghế trống."
        ]
       },
       {
        "l": [
         "有人告訴我，房子塌了可以重蓋，人散了就聚不回來了。這句話，我忘不掉。",
         "Yǒu rén gào sù wǒ, fáng zi tā le kě yǐ zhòng gài, rén sàn le jiù jù bù huí lái le. Zhè jù huà, wǒ wàng bú diào.",
         "Có người bảo tôi, nhà sập thì xây lại được, người tản đi rồi là không tụ lại được nữa. Câu đó tôi không quên được."
        ],
        "r": [
         "這句話，比你所有的圖表都有力。",
         "Zhè jù huà, bǐ nǐ suǒ yǒu de tú biǎo dōu yǒu lì.",
         "Câu này mạnh hơn mọi biểu đồ của cậu."
        ]
       },
       {
        "l": [
         "原本確實不相干。可是親眼看見了，就沒辦法再裝作不知道。",
         "Yuán běn què shí bù xiāng gān. Kě shì qīn yǎn kàn jiàn le, jiù méi bàn fǎ zài zhuāng zuò bù zhī dào.",
         "Vốn đúng là không dính dáng. Nhưng tận mắt thấy rồi thì không thể giả vờ không biết nữa."
        ],
        "r": [
         "嗯。這才是我想聽的答案。",
         "Ēn. Zhè cái shì wǒ xiǎng tīng de dá àn.",
         "Ừm. Đây mới là câu trả lời tôi muốn nghe."
        ]
       },
       {
        "l": [
         "我從不賭博，賭博是違法的。",
         "Wǒ cóng bù dǔ bó, dǔ bó shì wéi fǎ de.",
         "Tôi không bao giờ cờ bạc, cờ bạc là phạm pháp."
        ],
        "r": [
         "……我是說，你冒這個險，為了什麼？",
         "… wǒ shì shuō, nǐ mào zhè ge xiǎn, wèi le shén me?",
         "…Ý tôi là, cậu mạo hiểm như vậy vì điều gì?"
        ],
        "why": "賭上前途 = đem tương lai ra đánh cược, nghĩa bóng của mạo hiểm."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "先做一年。做不好，就不做了。誰來做？",
       "Xiān zuò yì nián. Zuò bù hǎo, jiù bú zuò le. Shuí lái zuò?",
       "Làm thử một năm. Làm không tốt thì thôi. Ai làm?"
      ],
      "o": [
       {
        "l": [
         "我來做。",
         "Wǒ lái zuò.",
         "Tôi làm."
        ],
        "r": [
         "好。",
         "Hǎo.",
         "Được."
        ]
       },
       {
        "l": [
         "我來做，也想請陳經理幫我。",
         "Wǒ lái zuò, yě xiǎng qǐng Chén jīng lǐ bāng wǒ.",
         "Tôi làm, và cũng muốn nhờ quản lý Trần giúp ạ."
        ],
        "r": [
         "陳經理，你說呢？",
         "Chén jīng lǐ, nǐ shuō ne?",
         "Quản lý Trần, ông thấy sao?"
        ]
       },
       {
        "l": [
         "小傑來做。",
         "Xiǎo Jié lái zuò.",
         "Tiểu Kiệt làm ạ."
        ],
        "r": [
         "小傑？後面那位一直說「不要」的？",
         "Xiǎo Jié? Hòu miàn nà wèi yì zhí shuō “bú yào” de?",
         "Tiểu Kiệt? Cái cậu phía sau cứ nói \"đừng\" suốt đó hả?"
        ],
        "why": "Đẩy việc cho người khác ngay trước mặt sếp là mất điểm. 我來做 là đủ."
       }
      ]
     },
     "B2": {
      "l": [
       "這樣吧，先試辦一年，達不到目標就喊停，沒有第二次機會。這個責任，誰來扛？",
       "Zhè yàng ba, xiān shì bàn yì nián, dá bú dào mù biāo jiù hǎn tíng, méi yǒu dì èr cì jī huì. Zhè ge zé rèn, shuí lái káng?",
       "Thế này đi, làm thử một năm, không đạt mục tiêu là dừng, không có cơ hội thứ hai. Trách nhiệm này ai gánh?"
      ],
      "o": [
       {
        "l": [
         "方案是我提的，責任當然由我來扛。",
         "Fāng àn shì wǒ tí de, zé rèn dāng rán yóu wǒ lái káng.",
         "Phương án do tôi nêu, trách nhiệm tất nhiên do tôi gánh."
        ],
        "r": [
         "乾脆。我喜歡。",
         "Gān cuì. Wǒ xǐ huān.",
         "Dứt khoát. Tôi thích."
        ]
       },
       {
        "l": [
         "我來扛，但我經驗不足，希望能請陳經理從旁指導。",
         "Wǒ lái káng, dàn wǒ jīng yàn bù zú, xī wàng néng qǐng Chén jīng lǐ cóng páng zhǐ dǎo.",
         "Tôi gánh, nhưng tôi còn thiếu kinh nghiệm, mong được quản lý Trần chỉ dẫn bên cạnh."
        ],
        "r": [
         "懂得找對的人幫忙，也是本事。陳經理？",
         "Dǒng de zhǎo duì de rén bāng máng, yě shì běn shì. Chén jīng lǐ?",
         "Biết tìm đúng người giúp cũng là bản lĩnh. Quản lý Trần?"
        ]
       },
       {
        "l": [
         "責任重不重？太重的話，兩個人一起搬。",
         "Zé rèn zhòng bú zhòng? Tài zhòng de huà, liǎng ge rén yì qǐ bān.",
         "Trách nhiệm có nặng không? Nặng quá thì hai người cùng khiêng."
        ],
        "r": [
         "……我問的是，出了事誰負責。",
         "… wǒ wèn de shì, chū liǎo shì shuí fù zé.",
         "…Tôi hỏi là có chuyện thì ai chịu trách nhiệm."
        ],
        "why": "扛責任 = gánh trách nhiệm (nghĩa bóng), không phải khiêng đồ."
       }
      ]
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "不要忘記你今天說的話。好，開完會了。",
       "Bú yào wàng jì nǐ jīn tiān shuō de huà. Hǎo, kāi wán huì le.",
       "Đừng quên lời cậu nói hôm nay. Được, họp xong rồi."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "一年後的今天，我會回來看那張椅子還在不在。散會。",
       "Yì nián hòu de jīn tiān, wǒ huì huí lái kàn nà zhāng yǐ zi hái zài bú zài. Sàn huì.",
       "Đúng ngày này năm sau, tôi sẽ quay lại xem chiếc ghế đó còn hay không. Tan họp."
      ],
      "o": []
     }
    }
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
    "pl": "Công ty Thần Quang",
    "lv": {
     "A2": {
      "l": [
       "……我們兩個人，一起做。",
       "… wǒ mén liǎng ge rén, yì qǐ zuò.",
       "…Hai chúng ta cùng làm."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "……總經理，這個責任，由我們兩個人一起扛。",
       "… zǒng jīng lǐ, zhè ge zé rèn, yóu wǒ mén liǎng ge rén yì qǐ káng.",
       "…Tổng giám đốc, trách nhiệm này, hai chúng tôi cùng gánh."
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
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，外送嗎？請問是幾號？",
       "Nín hǎo, wài sòng ma? Qǐng wèn shì jǐ hào?",
       "Xin chào, giao hàng ạ? Xin hỏi số mấy ạ?"
      ],
      "o": [
       {
        "l": [
         "四七二號，兩杯拿鐵、一個三明治。",
         "Sì qī èr hào, liǎng bēi ná tiě, yí ge sān míng zhì.",
         "Số 472, hai latte, một bánh sandwich."
        ],
        "r": [
         "四七二……有！馬上來！",
         "Sì qī èr… yǒu! Mǎ shàng lái!",
         "472… có! Có ngay!"
        ]
       },
       {
        "l": [
         "等一下，我看手機……四七二號。",
         "Děng yí xià, wǒ kàn shǒu jī… sì qī èr hào.",
         "Chờ chút, tôi xem điện thoại… số 472."
        ],
        "r": [
         "好的，不急不急！",
         "Hǎo de, bù jí bù jí!",
         "Vâng, không vội không vội!"
        ]
       },
       {
        "l": [
         "今天二十號。",
         "Jīn tiān èr shí hào.",
         "Hôm nay ngày hai mươi."
        ],
        "r": [
         "呃，不是今天幾號，是您的單子幾號啦！",
         "È, bú shì jīn tiān jǐ hào, shì nín de dān zi jǐ hào la!",
         "Ờ, không phải hôm nay ngày mấy, là đơn của anh số mấy!"
        ],
        "why": "幾號 có thể là ngày mấy hoặc số mấy. Ở quầy lấy hàng là hỏi số đơn."
       }
      ]
     },
     "B2": {
      "l": [
       "您好，外送取餐嗎？不好意思，中午單子爆量，麻煩跟我說一下單號後三碼跟品項，我馬上幫您找！",
       "Nín hǎo, wài sòng qǔ cān ma? Bù hǎo yì si, zhōng wǔ dān zi bào liàng, má fan gēn wǒ shuō yí xià dān hào hòu sān mǎ gēn pǐn xiàng, wǒ mǎ shàng bāng nín zhǎo!",
       "Xin chào, lấy đồ giao hàng ạ? Xin lỗi, trưa đơn quá tải, anh cho em ba số cuối của mã đơn và tên món, em tìm ngay ạ!"
      ],
      "o": [
       {
        "l": [
         "後三碼四七二，兩杯拿鐵、一個三明治，其中一杯去冰。",
         "Hòu sān mǎ sì qī èr, liǎng bēi ná tiě, yí ge sān míng zhì, qí zhōng yì bēi qù bīng.",
         "Ba số cuối 472, hai latte, một sandwich, trong đó một ly không đá."
        ],
        "r": [
         "四七二……找到了！餐點齊了，您核對一下！",
         "Sì qī èr… zhǎo dào le! Cān diǎn qí le, nín hé duì yí xià!",
         "472… tìm thấy rồi! Đủ món rồi, anh kiểm tra lại giúp!"
        ]
       },
       {
        "l": [
         "辛苦了，你先忙，輪到我再叫我，單號四七二。",
         "Xīn kǔ le, nǐ xiān máng, lún dào wǒ zài jiào wǒ, dān hào sì qī èr.",
         "Vất vả rồi, em cứ làm đi, tới lượt thì gọi anh, mã đơn 472."
        ],
        "r": [
         "哇，謝謝您體諒！再兩分鐘就好！",
         "Wā, xiè xie nín tǐ liàng! Zài liǎng fēn zhōng jiù hǎo!",
         "Oa, cảm ơn anh thông cảm! Hai phút nữa thôi ạ!"
        ]
       },
       {
        "l": [
         "爆量？哪裡爆炸了？",
         "Bào liàng? Nǎ lǐ bào zhà le?",
         "Quá tải? Chỗ nào nổ?"
        ],
        "r": [
         "呃，沒有爆炸，是單子太多了！",
         "È, méi yǒu bào zhà, shì dān zi tài duō le!",
         "Ờ, không có nổ, là nhiều đơn quá ạ!"
        ],
        "why": "爆量 = số lượng tăng vọt. 爆 ở đây chỉ mức độ, không phải nổ."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "一杯熱的，一杯冰的，要分開放嗎？",
       "Yì bēi rè de, yì bēi bīng de, yào fēn kāi fàng ma?",
       "Một ly nóng, một ly đá, có để riêng không ạ?"
      ],
      "o": [
       {
        "l": [
         "好，請分開放，謝謝。",
         "Hǎo, qǐng fēn kāi fàng, xiè xie.",
         "Được, để riêng giúp, cảm ơn."
        ],
        "r": [
         "沒問題，馬上好！路上小心喔！",
         "Méi wèn tí, mǎ shàng hǎo! Lù shàng xiǎo xīn o!",
         "Không vấn đề gì, xong ngay! Đi đường cẩn thận nhé!"
        ]
       },
       {
        "l": [
         "放一起就好，很近。",
         "Fàng yì qǐ jiù hǎo, hěn jìn.",
         "Để chung là được, gần lắm."
        ],
        "r": [
         "好！五分鐘就到，不會變冷！",
         "Hǎo! Wǔ fēn zhōng jiù dào, bú huì biàn lěng!",
         "Vâng! Năm phút là tới, không nguội đâu!"
        ]
       },
       {
        "l": [
         "分開？我們沒有在一起啊。",
         "Fēn kāi? Wǒ mén méi yǒu zài yì qǐ a.",
         "Chia tay? Mình có quen nhau đâu."
        ],
        "r": [
         "呃……我是說咖啡啦！",
         "È… wǒ shì shuō kā fēi la!",
         "Ờ… em nói cà phê cơ!"
        ],
        "why": "分開 vừa là \"tách riêng\" vừa là \"chia tay\". Đi với 放 thì là để riêng."
       }
      ]
     },
     "B2": {
      "l": [
       "這一單有冷有熱，要不要幫您分兩袋裝？熱的我再加一層杯套，免得半路涼掉。",
       "Zhè yì dān yǒu lěng yǒu rè, yào bú yào bāng nín fēn liǎng dài zhuāng? Rè de wǒ zài jiā yì céng bēi tào, miǎn de bàn lù liáng diào.",
       "Đơn này có nóng có lạnh, em chia làm hai túi cho anh nhé? Ly nóng em bọc thêm một lớp nữa, kẻo giữa đường nguội mất."
      ],
      "o": [
       {
        "l": [
         "你想得真周到，那就麻煩分兩袋，袋口封緊一點。",
         "Nǐ xiǎng de zhēn zhōu dào, nà jiù má fan fēn liǎng dài, dài kǒu fēng jǐn yì diǎn.",
         "Em nghĩ chu đáo thật, vậy chia hai túi giúp anh, miệng túi dán chặt chút."
        ],
        "r": [
         "沒問題！封好了，倒過來都不會漏！",
         "Méi wèn tí! Fēng hǎo le, dào guò lái dōu bú huì lòu!",
         "Không vấn đề gì! Dán xong rồi, lật ngược cũng không rỉ!"
        ]
       },
       {
        "l": [
         "不用那麼麻煩，就在隔壁街，隔個紙板就行了。",
         "Bú yòng nà me má fan, jiù zài gé bì jiē, gé ge zhǐ bǎn jiù xíng le.",
         "Không cần phiền vậy đâu, ngay phố bên cạnh, chèn miếng bìa là được."
        ],
        "r": [
         "好，省一個袋子，環保！",
         "Hǎo, shěng yí ge dài zi, huán bǎo!",
         "Vâng, đỡ được một cái túi, bảo vệ môi trường!"
        ]
       },
       {
        "l": [
         "涼掉？那掉在路上誰負責？",
         "Liáng diào? Nà diào zài lù shàng shuí fù zé?",
         "\"Nguội rơi\"? Vậy rơi trên đường ai chịu trách nhiệm?"
        ],
        "r": [
         "呃，「涼掉」是變涼，不是掉下去啦！",
         "È, “liáng diào” shì biàn liáng, bú shì diào xià qù la!",
         "Ờ, \"涼掉\" là nguội đi, không phải rơi xuống ạ!"
        ],
        "why": "Động từ/tính từ + 掉 chỉ kết quả đã mất đi: 涼掉, 壞掉, 忘掉. Không phải \"rơi\"."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "少年仔，等一下！外送不可以上樓，先在這裡寫名字。",
       "Shào nián zǎi, děng yí xià! Wài sòng bù kě yǐ shàng lóu, xiān zài zhè lǐ xiě míng zì.",
       "Này cậu trai, khoan! Giao hàng không được lên lầu, viết tên ở đây trước đã."
      ],
      "o": [
       {
        "l": [
         "好，寫在哪裡？",
         "Hǎo, xiě zài nǎ lǐ?",
         "Vâng, viết ở đâu ạ?"
        ],
        "r": [
         "這邊這邊，名字、電話，寫一寫就好。",
         "Zhè biān zhè biān, míng zì, diàn huà, xiě yì xiě jiù hǎo.",
         "Đây đây, tên, điện thoại, viết một chút là được."
        ]
       },
       {
        "l": [
         "伯伯，客人在開會，我可以上去嗎？",
         "Bó bo, kè rén zài kāi huì, wǒ kě yǐ shàng qù ma?",
         "Bác ơi, khách đang họp, cháu lên được không ạ?"
        ],
        "r": [
         "開會喔？好啦，寫名字，快去快回。",
         "Kāi huì o? Hǎo la, xiě míng zì, kuài qù kuài huí.",
         "Đang họp à? Được rồi, viết tên, đi nhanh về nhanh."
        ]
       },
       {
        "l": [
         "我不是少年，我二十五歲了。",
         "Wǒ bú shì shào nián, wǒ èr shí wǔ suì le.",
         "Cháu không phải thiếu niên, cháu hai mươi lăm tuổi rồi."
        ],
        "r": [
         "哈哈，伯伯六十五歲，你就是少年仔啦！",
         "Hā hā, bó bo liù shí wǔ suì, nǐ jiù shì shào nián zǎi la!",
         "Ha ha, bác sáu mươi lăm tuổi, cậu vẫn là cậu trai thôi!"
        ],
        "why": "少年仔 là cách các bác lớn tuổi ở Đài Loan gọi thân mật người trẻ."
       }
      ]
     },
     "B2": {
      "l": [
       "少年仔，留步留步！這棟大樓有規定，外送一律在大廳交件，要上樓得先押證件換證，伯伯也是照規矩來喔。",
       "Shào nián zǎi, liú bù liú bù! Zhè dòng dà lóu yǒu guī dìng, wài sòng yí lǜ zài dà tīng jiāo jiàn, yào shàng lóu de xiān yā zhèng jiàn huàn zhèng, bó bo yě shì zhào guī jǔ lái o.",
       "Này cậu trai, dừng bước dừng bước! Tòa nhà này có quy định, giao hàng đều giao ở sảnh, muốn lên lầu phải gửi giấy tờ đổi thẻ, bác cũng làm theo quy củ thôi."
      ],
      "o": [
       {
        "l": [
         "了解，不讓您為難。那我請客人下來，可以借我站一下角落嗎？",
         "Liǎo jiě, bú ràng nín wéi nán. Nà wǒ qǐng kè rén xià lái, kě yǐ jiè wǒ zhàn yí xià jiǎo luò ma?",
         "Cháu hiểu, không làm khó bác. Vậy cháu gọi khách xuống, cho cháu đứng nhờ góc kia một lát được không ạ?"
        ],
        "r": [
         "這麼懂事！站什麼站，那邊有椅子，坐！",
         "Zhè me dǒng shì! Zhàn shén me zhàn, nà biān yǒu yǐ zi, zuò!",
         "Hiểu chuyện thế! Đứng gì mà đứng, đằng kia có ghế, ngồi đi!"
        ]
       },
       {
        "l": [
         "伯伯，客人走不開，我押健保卡換證，五分鐘就下來。",
         "Bó bo, kè rén zǒu bù kāi, wǒ yā jiàn bǎo kǎ huàn zhèng, wǔ fēn zhōng jiù xià lái.",
         "Bác ơi, khách không rời ra được, cháu gửi thẻ bảo hiểm đổi thẻ, năm phút là xuống."
        ],
        "r": [
         "好啦好啦，換一張給你，電梯在左手邊！",
         "Hǎo la hǎo la, huàn yì zhāng gěi nǐ, diàn tī zài zuǒ shǒu biān!",
         "Được rồi được rồi, đổi cho cậu một thẻ, thang máy ở bên tay trái!"
        ]
       },
       {
        "l": [
         "規定是死的，人是活的，通融一下啦！",
         "Guī dìng shì sǐ de, rén shì huó de, tōng róng yí xià la!",
         "Quy định là chết, người là sống, linh động chút đi bác!"
        ],
        "r": [
         "哈哈，伯伯的工作也是活的，不能丟啊！",
         "Hā hā, bó bo de gōng zuò yě shì huó de, bù néng diū a!",
         "Ha ha, công việc của bác cũng còn sống, không để mất được!"
        ],
        "why": "規定是死的，人是活的 là câu xin linh động, nhưng ép người giữ cửa phá lệ thì làm khó họ."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "救命，我的午餐呢？我好餓好餓！",
       "Jiù mìng, wǒ de wǔ cān ne? Wǒ hǎo è hǎo è!",
       "Cứu với, bữa trưa của tôi đâu? Tôi đói lắm đói lắm!"
      ],
      "o": [
       {
        "l": [
         "我在一樓，您可以下來拿嗎？",
         "Wǒ zài yì lóu, nín kě yǐ xià lái ná ma?",
         "Tôi ở tầng một, bạn xuống lấy được không?"
        ],
        "r": [
         "可以可以！我用跑的！",
         "Kě yǐ kě yǐ! Wǒ yòng pǎo de!",
         "Được được! Tôi chạy xuống!"
        ]
       },
       {
        "l": [
         "我到了，要放在哪裡？",
         "Wǒ dào le, yào fàng zài nǎ lǐ?",
         "Tôi tới rồi, để ở đâu ạ?"
        ],
        "r": [
         "五樓門口！大哥，謝謝你！",
         "Wǔ lóu mén kǒu! Dà gē, xiè xie nǐ!",
         "Cửa tầng năm! Đại ca, cảm ơn anh!"
        ]
       },
       {
        "l": [
         "那您先喝水吧。",
         "Nà nín xiān hē shuǐ ba.",
         "Vậy bạn uống nước trước đi."
        ],
        "r": [
         "哈哈哈，拜託，喝水不會飽啦！",
         "Hā hā hā, bài tuō, hē shuǐ bú huì bǎo la!",
         "Ha ha ha, trời ơi, uống nước sao no được!"
        ],
        "why": "Khách hỏi đồ ăn đang ở đâu. Báo chỗ mình đang đứng là đủ: 我在一樓."
       }
      ]
     },
     "B2": {
      "l": [
       "救命，我的午餐到哪裡了？我盯著地圖上那台小機車整整十分鐘，它一直在原地打轉，我快餓昏了！",
       "Jiù mìng, wǒ de wǔ cān dào nǎ lǐ le? Wǒ dīng zhe dì tú shàng nà tái xiǎo jī chē zhěng zhěng shí fēn zhōng, tā yì zhí zài yuán dì dǎ zhuǎn, wǒ kuài è hūn le!",
       "Cứu với, bữa trưa của tôi tới đâu rồi? Tôi dán mắt vào chiếc xe máy bé xíu trên bản đồ tròn mười phút, nó cứ quay tại chỗ, tôi sắp đói xỉu rồi!"
      ],
      "o": [
       {
        "l": [
         "不好意思，地圖慢半拍，我人已經在大廳了，方便下來拿嗎？",
         "Bù hǎo yì si, dì tú màn bàn pāi, wǒ rén yǐ jīng zài dà tīng le, fāng biàn xià lái ná ma?",
         "Xin lỗi, bản đồ chậm nửa nhịp, tôi đã ở sảnh rồi, bạn tiện xuống lấy không?"
        ],
        "r": [
         "方便到不行！電梯太慢，我用滾的下去！",
         "Fāng biàn dào bù xíng! Diàn tī tài màn, wǒ yòng gǔn de xià qù!",
         "Tiện hết sức! Thang máy chậm quá, tôi lăn xuống luôn!"
        ]
       },
       {
        "l": [
         "剛換好證，正要搭電梯，請問放門口還是親手交給您？",
         "Gāng huàn hǎo zhèng, zhèng yào dā diàn tī, qǐng wèn fàng mén kǒu hái shì qīn shǒu jiāo gěi nín?",
         "Vừa đổi thẻ xong, đang lên thang máy, để ở cửa hay đưa tận tay bạn ạ?"
        ],
        "r": [
         "親手！我要當面跟我的英雄道謝！",
         "Qīn shǒu! Wǒ yào dāng miàn gēn wǒ de yīng xióng dào xiè!",
         "Tận tay! Tôi muốn cảm ơn trực tiếp người hùng của tôi!"
        ]
       },
       {
        "l": [
         "餓昏了就叫救護車，我只送便當。",
         "È hūn le jiù jiào jiù hù chē, wǒ zhǐ sòng biàn dāng.",
         "Đói xỉu thì gọi xe cấp cứu, tôi chỉ giao cơm hộp."
        ],
        "r": [
         "哈哈哈，大哥，你好冷喔！",
         "Hā hā hā, dà gē, nǐ hǎo lěng o!",
         "Ha ha ha, đại ca, anh lạnh lùng ghê!"
        ],
        "why": "May là gặp khách vui tính. 餓昏了 chỉ là nói quá, hãy báo vị trí của mình."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "喂？我的便當呢？我兩點要開會！",
       "Wéi? Wǒ de biàn dāng ne? Wǒ liǎng diǎn yào kāi huì!",
       "A lô? Cơm hộp của tôi đâu? Hai giờ tôi họp!"
      ],
      "o": [
       {
        "l": [
         "不好意思，車很多，五分鐘就到。",
         "Bù hǎo yì si, chē hěn duō, wǔ fēn zhōng jiù dào.",
         "Xin lỗi, đông xe quá, năm phút nữa tới."
        ],
        "r": [
         "五分鐘？好，快快快！",
         "Wǔ fēn zhōng? Hǎo, kuài kuài kuài!",
         "Năm phút? Được, nhanh nhanh nhanh!"
        ]
       },
       {
        "l": [
         "我快到了，請問是哪一個門？",
         "Wǒ kuài dào le, qǐng wèn shì nǎ yí ge mén?",
         "Tôi sắp tới rồi, xin hỏi là cửa nào ạ?"
        ],
        "r": [
         "紅色的門！快！",
         "Hóng sè de mén! Kuài!",
         "Cửa màu đỏ! Nhanh!"
        ]
       },
       {
        "l": [
         "要開會，就不要吃了。",
         "Yào kāi huì, jiù bú yào chī le.",
         "Phải họp thì đừng ăn nữa."
        ],
        "r": [
         "什麼？！我早上也沒吃耶！",
         "Shén me?! Wǒ zǎo shàng yě méi chī ye!",
         "Cái gì?! Sáng tôi cũng chưa ăn đấy!"
        ],
        "why": "Câu này như đẩy lỗi cho khách. Xin lỗi, nêu lý do ngắn, rồi báo giờ tới."
       }
      ]
     },
     "B2": {
      "l": [
       "喂？你們平台顯示十二點半送達，現在都一點十分了！我兩點有個重要會議，你到底還要多久？",
       "Wéi? Nǐ mén píng tái xiǎn shì shí èr diǎn bàn sòng dá, xiàn zài dōu yì diǎn shí fēn le! Wǒ liǎng diǎn yǒu ge zhòng yào huì yì, nǐ dào dǐ hái yào duō jiǔ?",
       "A lô? Ứng dụng ghi mười hai rưỡi giao tới, giờ đã một giờ mười rồi! Hai giờ tôi có cuộc họp quan trọng, rốt cuộc cậu còn bao lâu nữa?"
      ],
      "o": [
       {
        "l": [
         "非常抱歉耽誤您用餐，前面有事故，我改走小路，五分鐘內一定到。",
         "Fēi cháng bào qiàn dān wù nín yòng cān, qián miàn yǒu shì gù, wǒ gǎi zǒu xiǎo lù, wǔ fēn zhōng nèi yí dìng dào.",
         "Rất xin lỗi đã làm lỡ bữa của quý khách, phía trước có tai nạn, tôi đổi đường nhỏ, trong năm phút nhất định tới."
        ],
        "r": [
         "……好，有個時間就好。騎車小心！",
         "… hǎo, yǒu ge shí jiān jiù hǎo. Qí chē xiǎo xīn!",
         "…Được, có giờ cụ thể là được. Đi xe cẩn thận!"
        ]
       },
       {
        "l": [
         "我已經到您巷口了，這裡有三棟長得一樣的，請問是哪一棟？",
         "Wǒ yǐ jīng dào nín xiàng kǒu le, zhè lǐ yǒu sān dòng zhǎng de yí yàng de, qǐng wèn shì nǎ yí dòng?",
         "Tôi tới đầu hẻm nhà quý khách rồi, ở đây có ba tòa giống hệt nhau, xin hỏi là tòa nào ạ?"
        ],
        "r": [
         "中間那棟，門口有一盆快死掉的花！快！",
         "Zhōng jiān nà dòng, mén kǒu yǒu yì pén kuài sǐ diào de huā! Kuài!",
         "Tòa ở giữa, trước cửa có chậu hoa sắp chết! Nhanh!"
        ]
       },
       {
        "l": [
         "時間是平台算的，您去罵平台。",
         "Shí jiān shì píng tái suàn de, nín qù mà píng tái.",
         "Thời gian là ứng dụng tính, quý khách đi mà mắng ứng dụng."
        ],
        "r": [
         "平台會幫我送便當嗎？！",
         "Píng tái huì bāng wǒ sòng biàn dāng ma?!",
         "Ứng dụng có giao cơm cho tôi không?!"
        ],
        "why": "Có thể không phải lỗi của bạn, nhưng đổ cho nơi khác làm khách càng bực. Báo giờ tới cụ thể."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "湯在外面了！你看，袋子都是湯！",
       "Tāng zài wài miàn le! Nǐ kàn, dài zi dōu shì tāng!",
       "Canh ra ngoài rồi! Cậu nhìn xem, túi toàn là canh!"
      ],
      "o": [
       {
        "l": [
         "對不起，我騎太快了，湯的錢還您。",
         "Duì bù qǐ, wǒ qí tài kuài le, tāng de qián hái nín.",
         "Xin lỗi, tôi chạy nhanh quá, tôi trả lại tiền canh."
        ],
        "r": [
         "……算了。下次騎慢一點！",
         "… suàn le. Xià cì qí màn yì diǎn!",
         "…Thôi bỏ đi. Lần sau chạy chậm chút!"
        ]
       },
       {
        "l": [
         "對不起，我現在打電話給店裡。",
         "Duì bù qǐ, wǒ xiàn zài dǎ diàn huà gěi diàn lǐ.",
         "Xin lỗi, tôi gọi cho quán ngay."
        ],
        "r": [
         "好，快打。……其實，還有一半啦。",
         "Hǎo, kuài dǎ.… qí shí, hái yǒu yí bàn la.",
         "Được, gọi mau. …Thật ra còn một nửa."
        ]
       },
       {
        "l": [
         "沒關係，還可以喝。",
         "Méi guān xi, hái kě yǐ hē.",
         "Không sao, vẫn uống được."
        ],
        "r": [
         "沒關係？這句話是我說的吧！",
         "Méi guān xi? Zhè jù huà shì wǒ shuō de ba!",
         "Không sao? Câu đó phải để tôi nói chứ!"
        ],
        "why": "沒關係 là lời của người được xin lỗi. Người làm đổ thì phải nói 對不起."
       }
      ]
     },
     "B2": {
      "l": [
       "你自己看！湯灑了半碗，飯都泡爛了，我等了四十分鐘，就等到這個？",
       "Nǐ zì jǐ kàn! Tāng sǎ le bàn wǎn, fàn dōu pào làn le, wǒ děng le sì shí fēn zhōng, jiù děng dào zhè ge?",
       "Cậu tự xem đi! Canh đổ nửa bát, cơm nhũn cả rồi, tôi đợi bốn mươi phút chỉ để đợi thứ này?"
      ],
      "o": [
       {
        "l": [
         "是我轉彎太急，沒顧好，責任在我。這一份我全額賠給您。",
         "Shì wǒ zhuǎn wān tài jí, méi gù hǎo, zé rèn zài wǒ. Zhè yí fèn wǒ quán é péi gěi nín.",
         "Tại tôi cua gấp quá, không giữ kỹ, trách nhiệm ở tôi. Phần này tôi đền toàn bộ."
        ],
        "r": [
         "……算了，看你也滿頭大汗的。賠湯就好，騎慢一點。",
         "… suàn le, kàn nǐ yě mǎn tóu dà hàn de. Péi tāng jiù hǎo, qí màn yì diǎn.",
         "…Thôi, thấy cậu cũng mồ hôi đầm đìa. Đền canh là được, chạy chậm thôi."
        ]
       },
       {
        "l": [
         "真的很對不起，我立刻請店家重做，會議以前送到您手上。",
         "Zhēn de hěn duì bù qǐ, wǒ lì kè qǐng diàn jiā chóng zuò, huì yì yǐ qián sòng dào nín shǒu shàng.",
         "Thật sự xin lỗi, tôi nhờ quán làm lại ngay, trước cuộc họp sẽ tới tay quý khách."
        ],
        "r": [
         "重做來不及啦……好，其實還剩半碗，我湊合著吃。",
         "Chóng zuò lái bù jí la… hǎo, qí shí hái shèng bàn wǎn, wǒ còu hé zhe chī.",
         "Làm lại không kịp đâu… thôi, thật ra còn nửa bát, tôi ăn tạm."
        ]
       },
       {
        "l": [
         "湯泡飯更入味，您吃吃看嘛。",
         "Tāng pào fàn gèng rù wèi, nín chī chī kàn ma.",
         "Cơm chan canh càng đậm đà, quý khách ăn thử xem."
        ],
        "r": [
         "……你再說一次？",
         "… nǐ zài shuō yí cì?",
         "…Cậu nói lại lần nữa xem?"
        ],
        "why": "入味 là thấm vị. Đùa trước khi xin lỗi làm khách thấy bị coi thường."
       }
      ]
     }
    }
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
       "Zuò zuò zuò! Chī bǎo le méi? Zhè lǐ yǒu bǐng gān la!",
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
    ],
    "wx": "mua",
    "lv": {
     "A2": {
      "l": [
       "少年仔！騎慢一點！雨很大，快進來坐一下！",
       "Shào nián zǎi! Qí màn yì diǎn! Yǔ hěn dà, kuài jìn lái zuò yí xià!",
       "Này cậu kia! Chạy chậm thôi! Mưa to lắm, vào ngồi một lát mau!"
      ],
      "o": [
       {
        "l": [
         "謝謝阿姨，我還要送一個便當，等一下再來。",
         "Xiè xie ā yí, wǒ hái yào sòng yí ge biàn dāng, děng yí xià zài lái.",
         "Cảm ơn cô, cháu còn phải giao một hộp cơm, lát cháu quay lại."
        ],
        "r": [
         "哎唷，這件雨衣給你，快穿！",
         "Āi yō, zhè jiàn yǔ yī gěi nǐ, kuài chuān!",
         "Ối dào, cái áo mưa này cho cháu, mặc mau!"
        ]
       },
       {
        "l": [
         "好，我坐五分鐘，謝謝阿姨。",
         "Hǎo, wǒ zuò wǔ fēn zhōng, xiè xie ā yí.",
         "Vâng, cháu ngồi năm phút, cảm ơn cô."
        ],
        "r": [
         "坐坐坐！吃飽了沒？",
         "Zuò zuò zuò! Chī bǎo le méi?",
         "Ngồi ngồi ngồi! Ăn no chưa?"
        ]
       },
       {
        "l": [
         "您為什麼生氣？",
         "Nín wèi shén me shēng qì?",
         "Sao cô giận ạ?"
        ],
        "r": [
         "哎唷，阿姨沒有生氣，是怕你受傷啦！",
         "Āi yō, ā yí méi yǒu shēng qì, shì pà nǐ shòu shāng la!",
         "Ối dào, cô đâu có giận, sợ cháu bị thương thôi!"
        ],
        "why": "Giọng to nhưng ý là lo lắng: mưa to, chạy nhanh nguy hiểm."
       }
      ]
     },
     "B2": {
      "l": [
       "喂，少年仔！雨下得跟用倒的一樣，你還騎那麼快，命不要了喔？快進來躲一躲，錢再賺就有啦！",
       "Wéi, shào nián zǎi! Yǔ xià de gēn yòng dào de yí yàng, nǐ hái qí nà me kuài, mìng bú yào le o? Kuài jìn lái duǒ yì duǒ, qián zài zhuàn jiù yǒu la!",
       "Này, cậu kia! Mưa như trút nước mà còn chạy nhanh thế, không cần mạng à? Vào trú mau, tiền thì kiếm lại được!"
      ],
      "o": [
       {
        "l": [
         "謝謝阿姨關心，只差最後一單了，送完一定回來跟您報平安。",
         "Xiè xie ā yí guān xīn, zhǐ chà zuì hòu yì dān le, sòng wán yí dìng huí lái gēn nín bào píng ān.",
         "Cảm ơn cô quan tâm, chỉ còn đơn cuối cùng, giao xong cháu nhất định về báo bình an với cô."
        ],
        "r": [
         "哎唷，那這件雨衣穿走！破了幾個洞，總比沒有好！",
         "Āi yō, nà zhè jiàn yǔ yī chuān zǒu! Pò le jǐ ge dòng, zǒng bǐ méi yǒu hǎo!",
         "Ối dào, vậy mặc áo mưa này đi! Thủng mấy lỗ nhưng có còn hơn không!"
        ]
       },
       {
        "l": [
         "您說得對，安全第一。那我躲個五分鐘，順便擦擦手機。",
         "Nín shuō de duì, ān quán dì yī. Nà wǒ duǒ ge wǔ fēn zhōng, shùn biàn cā cā shǒu jī.",
         "Cô nói đúng, an toàn là trên hết. Vậy cháu trú năm phút, tiện lau điện thoại."
        ],
        "r": [
         "這才對嘛！來，毛巾，餅乾，熱茶，都拿去！",
         "Zhè cái duì ma! Lái, máo jīn, bǐng gān, rè chá, dōu ná qù!",
         "Thế mới đúng chứ! Nào, khăn, bánh, trà nóng, cầm hết đi!"
        ]
       },
       {
        "l": [
         "我的命很好，算命的說的。",
         "Wǒ de mìng hěn hǎo, suàn mìng de shuō de.",
         "Số cháu tốt lắm, thầy bói bảo thế."
        ],
        "r": [
         "哎唷，阿姨是說你不要命，不是說命好不好啦！",
         "Āi yō, ā yí shì shuō nǐ bú yào mìng, bú shì shuō mìng hǎo bù hǎo la!",
         "Ối dào, cô nói cháu không cần mạng, chứ có nói số tốt hay xấu đâu!"
        ],
        "why": "命 vừa là tính mạng vừa là số mệnh. 命不要了喔？ là lời mắng vì lo."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "年輕人啊……月河咖啡館，怎麼走？我好像走錯路了。",
       "Nián qīng rén a… Yuè Hé kā fēi guǎn, zěn me zǒu? Wǒ hǎo xiàng zǒu cuò lù le.",
       "Cậu trẻ à… quán Nguyệt Hà đi thế nào? Hình như ông đi nhầm đường rồi."
      ],
      "o": [
       {
        "l": [
         "在那邊，我和您一起走。",
         "Zài nà biān, wǒ hé nín yì qǐ zǒu.",
         "Ở đằng kia ạ, cháu đi cùng ông."
        ],
        "r": [
         "你不用工作嗎？……謝謝你啊。",
         "Nǐ bú yòng gōng zuò ma?… xiè xie nǐ a.",
         "Cậu không phải làm việc à? …Cảm ơn cậu."
        ]
       },
       {
        "l": [
         "您先坐一下，我看地圖。",
         "Nín xiān zuò yí xià, wǒ kàn dì tú.",
         "Ông ngồi một lát, cháu xem bản đồ."
        ],
        "r": [
         "地圖啊……以前，我不用看地圖的。",
         "Dì tú a… yǐ qián, wǒ bú yòng kàn dì tú de.",
         "Bản đồ à… hồi trước ông đâu cần xem bản đồ."
        ]
       },
       {
        "l": [
         "您看手機就知道了。",
         "Nín kàn shǒu jī jiù zhī dào le.",
         "Ông xem điện thoại là biết."
        ],
        "r": [
         "手機啊……爺爺只會打電話。",
         "Shǒu jī a… yé ye zhǐ huì dǎ diàn huà.",
         "Điện thoại à… ông chỉ biết gọi điện thôi."
        ],
        "why": "Người già không phải ai cũng dùng bản đồ trên máy. Chỉ tay hoặc đi cùng là tốt nhất."
       }
      ]
     },
     "B2": {
      "l": [
       "年輕人啊，打擾你一下……月河咖啡館，不是過了這個路口就到了嗎？我繞來繞去，怎麼每條巷子都長得一樣……",
       "Nián qīng rén a, dǎ rǎo nǐ yí xià… Yuè Hé kā fēi guǎn, bú shì guò le zhè ge lù kǒu jiù dào le ma? Wǒ rào lái rào qù, zěn me měi tiáo xiàng zi dōu zhǎng de yí yàng…",
       "Cậu trẻ à, làm phiền chút… quán Nguyệt Hà, chẳng phải qua ngã tư này là tới sao? Ông vòng đi vòng lại, sao hẻm nào cũng giống nhau thế…"
      ],
      "o": [
       {
        "l": [
         "下雨天看不清楚，本來就容易繞錯。我陪您走一段吧。",
         "Xià yǔ tiān kàn bù qīng chu, běn lái jiù róng yì rào cuò. Wǒ péi nín zǒu yí duàn ba.",
         "Trời mưa nhìn không rõ, vốn dễ đi nhầm mà. Cháu đi với ông một đoạn."
        ],
        "r": [
         "你還有東西要送吧？……唉，耽誤你了。",
         "Nǐ hái yǒu dōng xi yào sòng ba?… āi, dān wù nǐ le.",
         "Cậu còn đồ phải giao mà? …Haiz, làm lỡ việc của cậu."
        ]
       },
       {
        "l": [
         "您先到屋簷下，別淋濕了。我查一下，看走哪條比較近。",
         "Nín xiān dào wū yán xià, bié lín shī le. Wǒ chá yí xià, kàn zǒu nǎ tiáo bǐ jiào jìn.",
         "Ông vào dưới mái hiên trước, kẻo ướt. Cháu tra xem đường nào gần hơn."
        ],
        "r": [
         "這條路，我閉著眼睛都會走的……以前。",
         "Zhè tiáo lù, wǒ bì zhe yǎn jīng dōu huì zǒu de… yǐ qián.",
         "Con đường này, nhắm mắt ông cũng đi được… hồi trước."
        ]
       },
       {
        "l": [
         "每條巷子都不一樣啊，路牌上寫得很清楚。",
         "Měi tiáo xiàng zi dōu bù yí yàng a, lù pái shàng xiě de hěn qīng chu.",
         "Hẻm nào cũng khác nhau mà, biển đường ghi rõ lắm."
        ],
        "r": [
         "是嗎……爺爺的眼睛，不中用了。",
         "Shì ma… yé ye de yǎn jīng, bù zhōng yòng le.",
         "Vậy à… mắt ông vô dụng rồi."
        ],
        "why": "Câu đúng nhưng làm ông thấy mình kém cỏi. Nên đỡ lời: 本來就容易繞錯."
       }
      ]
     }
    }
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
    "pl": "Phố Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "可是今天不是星期五啊。我怎麼……忘記了呢？",
       "Kě shì jīn tiān bú shì xīng qí wǔ a. Wǒ zěn me… wàng jì le ne?",
       "Nhưng hôm nay đâu phải thứ Sáu. Sao ông lại… quên mất nhỉ?"
      ],
      "o": [
       {
        "l": [
         "沒關係，我也常常忘記。我送您回家，好嗎？",
         "Méi guān xi, wǒ yě cháng cháng wàng jì. Wǒ sòng nín huí jiā, hǎo ma?",
         "Không sao ạ, cháu cũng hay quên. Cháu đưa ông về nhà nhé?"
        ],
        "r": [
         "好……好。家，我還記得。",
         "Hǎo… hǎo. Jiā, wǒ hái jì de.",
         "Được… được. Nhà thì ông còn nhớ."
        ]
       },
       {
        "l": [
         "爺爺，有沒有家人的電話？我幫您打。",
         "Yé ye, yǒu méi yǒu jiā rén de diàn huà? Wǒ bāng nín dǎ.",
         "Ông ơi, ông có số điện thoại người nhà không? Cháu gọi giúp."
        ],
        "r": [
         "電話啊……有一個。",
         "Diàn huà a… yǒu yí ge.",
         "Điện thoại à… có một số."
        ]
       },
       {
        "l": [
         "您老了，不要一個人出來。",
         "Nín lǎo le, bú yào yí ge rén chū lái.",
         "Ông già rồi, đừng ra ngoài một mình."
        ],
        "r": [
         "……是啊。老了。",
         "… shì a. Lǎo le.",
         "…Ừ. Già rồi."
        ],
        "why": "Nói thẳng 您老了 làm ông buồn. An ủi bằng 我也常常忘記 thì nhẹ hơn nhiều."
       }
      ]
     },
     "B2": {
      "l": [
       "等等，今天……是星期四？那我換了衣服、戴了帽子，走了大半天，是要去見誰呢……我怎麼，連日子都記不住了。",
       "Děng děng, jīn tiān… shì xīng qí sì? Nà wǒ huàn le yī fú, dài le mào zi, zǒu le dà bàn tiān, shì yào qù jiàn shuí ne… wǒ zěn me, lián rì zi dōu jì bú zhù le.",
       "Khoan, hôm nay… là thứ Năm? Vậy ông thay quần áo, đội mũ, đi cả nửa ngày, là để gặp ai nhỉ… sao đến ngày tháng ông cũng không nhớ nổi nữa."
      ],
      "o": [
       {
        "l": [
         "我忙起來也常常搞不清楚星期幾。天色晚了，我送您回去，好不好？",
         "Wǒ máng qǐ lái yě cháng cháng gǎo bù qīng chu xīng qí jǐ. Tiān sè wǎn le, wǒ sòng nín huí qù, hǎo bù hǎo?",
         "Lúc bận cháu cũng hay lẫn thứ mấy. Trời tối rồi, cháu đưa ông về nhé?"
        ],
        "r": [
         "你也會啊……呵呵，那爺爺就放心了。",
         "Nǐ yě huì a… hē hē, nà yé ye jiù fàng xīn le.",
         "Cậu cũng thế à… hà hà, vậy ông yên tâm rồi."
        ]
       },
       {
        "l": [
         "家裡有人在等您嗎？您給我號碼，我幫您報個平安。",
         "Jiā lǐ yǒu rén zài děng nín ma? Nín gěi wǒ hào mǎ, wǒ bāng nín bào ge píng ān.",
         "Ở nhà có ai đợi ông không? Ông cho cháu số, cháu báo bình an giúp."
        ],
        "r": [
         "等我的人啊……是我，在等她。",
         "Děng wǒ de rén a… shì wǒ, zài děng tā.",
         "Người đợi ông à… là ông đang đợi nó."
        ]
       },
       {
        "l": [
         "這很嚴重喔，您應該去檢查腦部。",
         "Zhè hěn yán zhòng o, nín yīng gāi qù jiǎn chá nǎo bù.",
         "Nghiêm trọng đấy, ông nên đi kiểm tra não."
        ],
        "r": [
         "……是嗎。原來，已經這麼嚴重了。",
         "… shì ma. Yuán lái, yǐ jīng zhè me yán zhòng le.",
         "…Vậy sao. Thì ra đã nghiêm trọng thế rồi."
        ],
        "why": "Có thể đúng, nhưng nói thẳng lúc ông đang hoang mang chỉ làm ông sợ. Trấn an và đưa ông về trước."
       }
      ]
     }
    }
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
    "pl": "Phố Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "謝謝你，孩子。明天是星期五，對吧？",
       "Xiè xie nǐ, hái zi. Míng tiān shì xīng qí wǔ, duì ba?",
       "Cảm ơn cháu. Ngày mai là thứ Sáu, phải không?"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "謝謝你送我這一程，孩子。明天……明天才是星期五，我沒記錯吧？她最喜歡星期五了。",
       "Xiè xie nǐ sòng wǒ zhè yì chéng, hái zi. Míng tiān… míng tiān cái shì xīng qí wǔ, wǒ méi jì cuò ba? Tā zuì xǐ huān xīng qí wǔ le.",
       "Cảm ơn cháu đưa ông đoạn đường này. Ngày mai… ngày mai mới là thứ Sáu, ông không nhớ nhầm chứ? Nó thích thứ Sáu nhất."
      ],
      "o": []
     }
    }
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
    "pl": "Phố Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "有一個電話……五年沒打了。孩子，請你幫我寫下來。",
       "Yǒu yí ge diàn huà… wǔ nián méi dǎ le. Hái zi, qǐng nǐ bāng wǒ xiě xià lái.",
       "Có một số điện thoại… năm năm chưa gọi. Cháu à, viết lại giúp ông nhé."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "有一個號碼，我背得滾瓜爛熟，卻五年不敢撥出去……孩子，哪天爺爺忘了，你替我記著。",
       "Yǒu yí ge hào mǎ, wǒ bèi de gǔn guā làn shú, què wǔ nián bù gǎn bō chū qù… hái zi, nǎ tiān yé ye wàng le, nǐ tì wǒ jì zhe.",
       "Có một số điện thoại, ông thuộc làu làu, vậy mà năm năm không dám bấm… cháu à, ngày nào ông quên mất, cháu nhớ thay ông nhé."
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
    ],
    "lv": {
     "A2": {
      "l": [
       "阿德啊，阿姨做了很多湯，要送到咖啡館，你可以幫我送嗎？",
       "Ā Dé a, ā yí zuò le hěn duō tāng, yào sòng dào kā fēi guǎn, nǐ kě yǐ bāng wǒ sòng ma?",
       "A Đức à, cô nấu nhiều canh lắm, phải đưa tới quán cà phê, cháu giao giúp cô được không?"
      ],
      "o": [
       {
        "l": [
         "可以，沒問題！",
         "Kě yǐ, méi wèn tí!",
         "Được ạ, không vấn đề gì!"
        ],
        "r": [
         "好！很重喔，小心！",
         "Hǎo! Hěn zhòng o, xiǎo xīn!",
         "Tốt! Nặng lắm đấy, cẩn thận!"
        ]
       },
       {
        "l": [
         "這麼多？要給幾個人喝？",
         "Zhè me duō? Yào gěi jǐ ge rén hē?",
         "Nhiều thế? Cho mấy người uống ạ?"
        ],
        "r": [
         "很多人啊！今天晚上大家都會來！",
         "Hěn duō rén a! Jīn tiān wǎn shàng dà jiā dōu huì lái!",
         "Nhiều người lắm! Tối nay mọi người đều tới!"
        ]
       },
       {
        "l": [
         "不可以，我不喜歡喝湯。",
         "Bù kě yǐ, wǒ bù xǐ huān hē tāng.",
         "Không được, cháu không thích uống canh."
        ],
        "r": [
         "哎唷，不是給你喝的啦！",
         "Āi yō, bú shì gěi nǐ hē de la!",
         "Ối dào, có phải cho cháu uống đâu!"
        ],
        "why": "Cô nhờ giao canh (送), không mời uống. Đáp: 可以 hoặc 不好意思，我沒有時間."
       }
      ]
     },
     "B2": {
      "l": [
       "阿德啊，你來得正好！阿姨熬了一整天的排骨湯，三十人份，要送去咖啡館，別人都說載不動，你敢不敢接這一單？",
       "Ā Dé a, nǐ lái de zhèng hǎo! Ā yí áo le yì zhěng tiān de pái gǔ tāng, sān shí rén fèn, yào sòng qù kā fēi guǎn, bié rén dōu shuō zài bú dòng, nǐ gǎn bù gǎn jiē zhè yì dān?",
       "A Đức à, cháu tới đúng lúc lắm! Cô hầm canh sườn cả ngày, ba mươi suất, phải đưa tới quán cà phê, ai cũng bảo chở không nổi, cháu dám nhận đơn này không?"
      ],
      "o": [
       {
        "l": [
         "阿姨開口，哪有不接的道理？鍋蓋封好，綁牢就行。",
         "Ā yí kāi kǒu, nǎ yǒu bù jiē de dào lǐ? Guō gài fēng hǎo, bǎng láo jiù xíng.",
         "Cô đã mở lời, làm gì có lý nào không nhận? Đậy kín nắp nồi, buộc chắc là được."
        ],
        "r": [
         "夠義氣！繩子、膠帶、保鮮膜，阿姨通通準備好了！",
         "Gòu yì qì! Shéng zi, jiāo dài, bǎo xiān mó, ā yí tōng tōng zhǔn bèi hǎo le!",
         "Trượng nghĩa lắm! Dây, băng keo, màng bọc, cô chuẩn bị đủ cả rồi!"
        ]
       },
       {
        "l": [
         "三十人份？今天是有什麼大活動嗎？",
         "Sān shí rén fèn? Jīn tiān shì yǒu shén me dà huó dòng ma?",
         "Ba mươi suất? Hôm nay có sự kiện gì lớn ạ?"
        ],
        "r": [
         "月河之夜啊！整條街都要去捧場，你送完也留下來！",
         "Yuè Hé zhī yè a! Zhěng tiáo jiē dōu yào qù pěng chǎng, nǐ sòng wán yě liú xià lái!",
         "Đêm Nguyệt Hà đó! Cả phố đều đi ủng hộ, cháu giao xong cũng ở lại nhé!"
        ]
       },
       {
        "l": [
         "熬了一整天？阿姨您熬夜喔？",
         "Áo le yì zhěng tiān? Ā yí nín áo yè o?",
         "\"Ngao\" cả ngày? Cô thức đêm ạ?"
        ],
        "r": [
         "哎唷，是熬湯，不是熬夜啦！",
         "Āi yō, shì áo tāng, bú shì áo yè la!",
         "Ối dào, là hầm canh, không phải thức đêm!"
        ],
        "why": "熬湯 (áo) là hầm canh lâu, 熬夜 là thức khuya. Cùng một chữ, khác nghĩa."
       }
      ]
     }
    }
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
    "pl": "Nhà trọ",
    "lv": {
     "A2": {
      "l": [
       "慢慢騎！湯沒有了沒關係，你受傷了，阿姨會生氣喔！",
       "Màn màn qí! Tāng méi yǒu le méi guān xi, nǐ shòu shāng le, ā yí huì shēng qì o!",
       "Chạy từ từ thôi! Canh mất cũng không sao, cháu mà bị thương là cô giận đấy!"
      ],
      "o": [
       {
        "l": [
         "知道了，我到了打電話給您。",
         "Zhī dào le, wǒ dào le dǎ diàn huà gěi nín.",
         "Cháu biết rồi, tới nơi cháu gọi cô."
        ],
        "r": [
         "好，好，去吧！",
         "Hǎo, hǎo, qù ba!",
         "Được, được, đi đi!"
        ]
       },
       {
        "l": [
         "好，我會小心。",
         "Hǎo, wǒ huì xiǎo xīn.",
         "Vâng, cháu sẽ cẩn thận."
        ],
        "r": [
         "好好好，安全帽戴好！",
         "Hǎo hǎo hǎo, ān quán mào dài hǎo!",
         "Được được được, đội mũ bảo hiểm cho kỹ!"
        ]
       },
       {
        "l": [
         "您為什麼要生氣？",
         "Nín wèi shén me yào shēng qì?",
         "Sao cô lại giận ạ?"
        ],
        "r": [
         "哎唷，這是關心，關心啦！",
         "Āi yō, zhè shì guān xīn, guān xīn la!",
         "Ối dào, đây là quan tâm, quan tâm đấy!"
        ],
        "why": "Dọa giận ở đây là cách thương của người lớn: đừng để bị thương nhé."
       }
      ]
     },
     "B2": {
      "l": [
       "路上慢慢來，別逞強。湯灑了，再煮就有；你要是摔了，阿姨可饒不了你，聽到沒？",
       "Lù shàng màn màn lái, bié chěng qiáng. Tāng sǎ le, zài zhǔ jiù yǒu; nǐ yào shì shuāi le, ā yí kě ráo bù liǎo nǐ, tīng dào méi?",
       "Đi đường cứ từ từ, đừng cố quá. Canh đổ thì nấu lại; cháu mà ngã là cô không tha cho đâu, nghe chưa?"
      ],
      "o": [
       {
        "l": [
         "遵命！我一到就跟您報告，讓您放心。",
         "Zūn mìng! Wǒ yí dào jiù gēn nín bào gào, ràng nín fàng xīn.",
         "Tuân lệnh! Vừa tới nơi cháu báo cáo ngay cho cô yên tâm."
        ],
        "r": [
         "這還差不多！快去快回，不對，慢去慢回！",
         "Zhè hái chà bù duō! Kuài qù kuài huí, bú duì, màn qù màn huí!",
         "Thế còn được! Đi nhanh về nhanh, à không, đi chậm về chậm!"
        ]
       },
       {
        "l": [
         "您放一百個心，我寧可遲到，也不闖紅燈。",
         "Nín fàng yì bǎi ge xīn, wǒ níng kě chí dào, yě bù chuǎng hóng dēng.",
         "Cô cứ yên tâm trăm phần trăm, cháu thà trễ chứ không vượt đèn đỏ."
        ],
        "r": [
         "這孩子懂事！來，安全帽扣緊，阿姨檢查一下。",
         "Zhè hái zi dǒng shì! Lái, ān quán mào kòu jǐn, ā yí jiǎn chá yí xià.",
         "Đứa trẻ này hiểu chuyện! Nào, cài chặt mũ bảo hiểm, cô kiểm tra xem."
        ]
       },
       {
        "l": [
         "饒不了我？阿姨您要告我喔？",
         "Ráo bù liǎo wǒ? Ā yí nín yào gào wǒ o?",
         "Không tha cho cháu? Cô định kiện cháu à?"
        ],
        "r": [
         "哎唷，阿姨是疼你啦，傻孩子！",
         "Āi yō, ā yí shì téng nǐ la, shǎ hái zi!",
         "Ối dào, cô thương cháu đấy, đồ ngốc!"
        ],
        "why": "饒不了你 = không tha cho cậu đâu, ở đây là lời dọa yêu vì lo lắng."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "少年仔，前面在修路，不可以走喔！",
       "Shào nián zǎi, qián miàn zài xiū lù, bù kě yǐ zǒu o!",
       "Này cậu trai, phía trước đang sửa đường, không đi được đâu!"
      ],
      "o": [
       {
        "l": [
         "請問，有別的路嗎？",
         "Qǐng wèn, yǒu bié de lù ma?",
         "Cho cháu hỏi, có đường khác không ạ?"
        ],
        "r": [
         "有啊！前面右轉，看到廟再左轉，兩分鐘就到。",
         "Yǒu a! Qián miàn yòu zhuǎn, kàn dào miào zài zuǒ zhuǎn, liǎng fēn zhōng jiù dào.",
         "Có chứ! Phía trước rẽ phải, thấy miếu thì rẽ trái, hai phút là tới."
        ]
       },
       {
        "l": [
         "伯伯，我有熱湯，走哪一條路好？",
         "Bó bo, wǒ yǒu rè tāng, zǒu nǎ yì tiáo lù hǎo?",
         "Bác ơi, cháu chở canh nóng, đi đường nào tốt ạ?"
        ],
        "r": [
         "前面右轉，看到廟再左轉，那條路很好走。",
         "Qián miàn yòu zhuǎn, kàn dào miào zài zuǒ zhuǎn, nà tiáo lù hěn hǎo zǒu.",
         "Phía trước rẽ phải, thấy miếu thì rẽ trái, đường đó dễ đi."
        ]
       },
       {
        "l": [
         "那我不送了，湯給您喝。",
         "Nà wǒ bú sòng le, tāng gěi nín hē.",
         "Vậy cháu không giao nữa, canh cho bác uống."
        ],
        "r": [
         "哈哈，我也想喝，可是人家在等你啦！",
         "Hā hā, wǒ yě xiǎng hē, kě shì rén jiā zài děng nǐ la!",
         "Ha ha, bác cũng muốn uống, nhưng người ta đang đợi cậu!"
        ],
        "why": "Đường chính bị chặn thì hỏi đường khác: 有別的路嗎？"
       }
      ]
     },
     "B2": {
      "l": [
       "少年仔，又是你啊！前面在挖馬路，坑坑洞洞的，禁止通行，你載著那麼大一鍋，過去保證灑光光！",
       "Shào nián zǎi, yòu shì nǐ a! Qián miàn zài wā mǎ lù, kēng kēng dòng dòng de, jìn zhǐ tōng xíng, nǐ zài zhe nà me dà yì guō, guò qù bǎo zhèng sǎ guāng guāng!",
       "Này cậu trai, lại là cậu à! Phía trước đang đào đường, ổ gà ổ voi, cấm đi, cậu chở cái nồi to thế, qua đó bảo đảm đổ sạch!"
      ],
      "o": [
       {
        "l": [
         "好險有您提醒！那要繞哪邊才到得了月河街？",
         "Hǎo xiǎn yǒu nín tí xǐng! Nà yào rào nǎ biān cái dào de le Yuè Hé jiē?",
         "May mà có bác nhắc! Vậy phải vòng lối nào mới tới được phố Nguyệt Hà ạ?"
        ],
        "r": [
         "聽好喔！前面右轉，看到廟再左轉，兩分鐘就到。",
         "Tīng hǎo o! Qián miàn yòu zhuǎn, kàn dào miào zài zuǒ zhuǎn, liǎng fēn zhōng jiù dào.",
         "Nghe kỹ nhé! Phía trước rẽ phải, thấy miếu thì rẽ trái, hai phút là tới."
        ]
       },
       {
        "l": [
         "伯伯，這附近您最熟，哪條路最平穩，湯才不會晃？",
         "Bó bo, zhè fù jìn nín zuì shú, nǎ tiáo lù zuì píng wěn, tāng cái bú huì huǎng?",
         "Bác ơi, khu này bác rành nhất, đường nào êm nhất để canh khỏi sóng sánh ạ?"
        ],
        "r": [
         "問我就對了！前面右轉，看到廟再左轉，那條剛鋪好，平得很！",
         "Wèn wǒ jiù duì le! Qián miàn yòu zhuǎn, kàn dào miào zài zuǒ zhuǎn, nà tiáo gāng pù hǎo, píng de hěn!",
         "Hỏi bác là đúng rồi! Phía trước rẽ phải, thấy miếu thì rẽ trái, đường đó mới trải, phẳng lắm!"
        ]
       },
       {
        "l": [
         "沒差，我技術好，直接衝過去。",
         "Méi chà, wǒ jì shù hǎo, zhí jiē chōng guò qù.",
         "Không sao, tay lái cháu cứng, phóng thẳng qua luôn."
        ],
        "r": [
         "不行不行！伯伯站在這裡，就是不讓你衝！",
         "Bù xíng bù xíng! Bó bo zhàn zài zhè lǐ, jiù shì bú ràng nǐ chōng!",
         "Không được không được! Bác đứng đây chính là để không cho cậu phóng!"
        ],
        "why": "Đường 禁止通行 là cấm đi. Tự tin quá mức vừa nguy hiểm vừa làm khó người gác."
       }
      ]
     }
    }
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
    "pl": "Phố Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "你記得嗎？來，你說一次。",
       "Nǐ jì de ma? Lái, nǐ shuō yí cì.",
       "Cậu nhớ chưa? Nào, cậu nói lại một lần."
      ],
      "o": [
       {
        "l": [
         "前面右轉，看到廟再左轉。",
         "Qián miàn yòu zhuǎn, kàn dào miào zài zuǒ zhuǎn.",
         "Phía trước rẽ phải, thấy miếu thì rẽ trái."
        ],
        "r": [
         "對對對！你很聰明！",
         "Duì duì duì! Nǐ hěn cōng míng!",
         "Đúng đúng đúng! Cậu thông minh lắm!"
        ]
       },
       {
        "l": [
         "前面左轉，看到廟再右轉。",
         "Qián miàn zuǒ zhuǎn, kàn dào miào zài yòu zhuǎn.",
         "Phía trước rẽ trái, thấy miếu thì rẽ phải."
        ],
        "r": [
         "不對不對，那邊是河啦！",
         "Bú duì bú duì, nà biān shì hé la!",
         "Không đúng không đúng, bên đó là sông!"
        ],
        "why": "右 là phải, 左 là trái. Bác nói: 前面右轉 trước, rồi mới 左轉."
       },
       {
        "l": [
         "前面右轉，看到廟就到了。",
         "Qián miàn yòu zhuǎn, kàn dào miào jiù dào le.",
         "Phía trước rẽ phải, thấy miếu là tới."
        ],
        "r": [
         "還沒到啦！看到廟，還要左轉！",
         "Hái méi dào la! Kàn dào miào, hái yào zuǒ zhuǎn!",
         "Chưa tới đâu! Thấy miếu rồi còn phải rẽ trái!"
        ],
        "why": "看到廟再左轉: thấy miếu rồi mới rẽ trái, chưa phải tới nơi."
       }
      ]
     },
     "B2": {
      "l": [
       "年輕人都嘛說「知道了知道了」，一騎出去就忘光光。來，你從頭到尾講一遍給伯伯聽。",
       "Nián qīng rén dōu ma shuō “zhī dào le zhī dào le”, yì qí chū qù jiù wàng guāng guāng. Lái, nǐ cóng tóu dào wěi jiǎng yí biàn gěi bó bo tīng.",
       "Người trẻ ai cũng \"biết rồi biết rồi\", chạy ra là quên sạch. Nào, cậu nói lại từ đầu tới cuối cho bác nghe."
      ],
      "o": [
       {
        "l": [
         "先在前面右轉，一直騎到看見廟，再左轉就到了。",
         "Xiān zài qián miàn yòu zhuǎn, yì zhí qí dào kàn jiàn miào, zài zuǒ zhuǎn jiù dào le.",
         "Trước hết rẽ phải ở phía trước, chạy tới khi thấy miếu, rồi rẽ trái là tới."
        ],
        "r": [
         "一字不差！記性比伯伯好一百倍！",
         "Yí zì bú chà! Jì xìng bǐ bó bo hǎo yì bǎi bèi!",
         "Không sai một chữ! Trí nhớ tốt hơn bác gấp trăm lần!"
        ]
       },
       {
        "l": [
         "先在前面左轉，一直騎到看見廟，再右轉就到了。",
         "Xiān zài qián miàn zuǒ zhuǎn, yì zhí qí dào kàn jiàn miào, zài yòu zhuǎn jiù dào le.",
         "Trước hết rẽ trái ở phía trước, chạy tới khi thấy miếu, rồi rẽ phải là tới."
        ],
        "r": [
         "左右顛倒了啦！那樣你會騎到河裡去餵魚！",
         "Zuǒ yòu diān dǎo le la! Nà yàng nǐ huì qí dào hé lǐ qù wèi yú!",
         "Ngược trái phải rồi! Thế là cậu chạy xuống sông cho cá ăn đấy!"
        ],
        "why": "左右顛倒 = lẫn lộn trái phải. Bác nói 前面右轉 trước, rồi mới 左轉."
       },
       {
        "l": [
         "先右轉，在廟的前一個路口左轉，就到了。",
         "Xiān yòu zhuǎn, zài miào de qián yí ge lù kǒu zuǒ zhuǎn, jiù dào le.",
         "Rẽ phải trước, rồi rẽ trái ở ngã tư trước miếu là tới."
        ],
        "r": [
         "太早了太早了！要看到廟才轉！",
         "Tài zǎo le tài zǎo le! Yào kàn dào miào cái zhuǎn!",
         "Sớm quá sớm quá! Phải thấy miếu mới rẽ!"
        ],
        "why": "看到廟再左轉: 再 ở đây là \"rồi mới\". Rẽ trước khi thấy miếu là sai."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "喂……年輕人嗎？今天是星期五……可是爺爺的腳很痛，不能走了。",
       "Wéi… nián qīng rén ma? Jīn tiān shì xīng qí wǔ… kě shì yé ye de jiǎo hěn tòng, bù néng zǒu le.",
       "A lô… cậu trẻ phải không? Hôm nay thứ Sáu… nhưng chân ông đau lắm, không đi được nữa."
      ],
      "o": [
       {
        "l": [
         "您在哪裡？我去接您。",
         "Nín zài nǎ lǐ? Wǒ qù jiē nín.",
         "Ông đang ở đâu? Cháu tới đón ông."
        ],
        "r": [
         "在家門口……不急，不急。",
         "Zài jiā mén kǒu… bù jí, bù jí.",
         "Ở trước cửa nhà… không vội, không vội."
        ]
       },
       {
        "l": [
         "您先坐，要不要看醫生？",
         "Nín xiān zuò, yào bú yào kàn yī shēng?",
         "Ông ngồi trước đã, có cần khám bác sĩ không ạ?"
        ],
        "r": [
         "不用，不用……爺爺想去咖啡館。",
         "Bú yòng, bú yòng… yé ye xiǎng qù kā fēi guǎn.",
         "Không cần, không cần… ông muốn tới quán cà phê."
        ]
       },
       {
        "l": [
         "那今天不要去了。",
         "Nà jīn tiān bú yào qù le.",
         "Vậy hôm nay đừng đi nữa."
        ],
        "r": [
         "可是……今天是星期五啊。",
         "Kě shì… jīn tiān shì xīng qí wǔ a.",
         "Nhưng… hôm nay là thứ Sáu mà."
        ],
        "why": "Với ông, thứ Sáu là ngày không thể bỏ. Hỏi xem mình giúp được gì trước đã."
       }
      ]
     },
     "B2": {
      "l": [
       "喂……是昨天那位年輕人嗎？真不好意思……今天是星期五，我都走到門口了，這兩條腿，偏偏不聽使喚。",
       "Wéi… shì zuó tiān nà wèi nián qīng rén ma? Zhēn bù hǎo yì si… jīn tiān shì xīng qí wǔ, wǒ dōu zǒu dào mén kǒu le, zhè liǎng tiáo tuǐ, piān piān bù tīng shǐ huàn.",
       "A lô… cậu trẻ hôm qua phải không? Ngại quá… hôm nay thứ Sáu, ông ra tới cửa rồi, mà hai cái chân này lại chẳng chịu nghe lời."
      ],
      "o": [
       {
        "l": [
         "您打給我就對了！在門口坐好，別急，我十分鐘就到。",
         "Nín dǎ gěi wǒ jiù duì le! Zài mén kǒu zuò hǎo, bié jí, wǒ shí fēn zhōng jiù dào.",
         "Ông gọi cháu là đúng rồi! Ông ngồi yên ở cửa, đừng vội, mười phút nữa cháu tới."
        ],
        "r": [
         "好……爺爺坐著等。等人，爺爺最拿手了。",
         "Hǎo… yé ye zuò zhe děng. Děng rén, yé ye zuì ná shǒu le.",
         "Được… ông ngồi đợi. Đợi người thì ông giỏi nhất."
        ]
       },
       {
        "l": [
         "先別勉強站起來。有沒有哪裡特別痛？需不需要叫救護車？",
         "Xiān bié miǎn qiǎng zhàn qǐ lái. Yǒu méi yǒu nǎ lǐ tè bié tòng? Xū bù xū yào jiào jiù hù chē?",
         "Ông khoan gắng đứng lên. Có chỗ nào đau nhiều không? Có cần gọi xe cấp cứu không ạ?"
        ],
        "r": [
         "沒那麼嚴重，天氣一變就這樣……爺爺只是，不想錯過今天。",
         "Méi nà me yán zhòng, tiān qì yí biàn jiù zhè yàng… yé ye zhǐ shì, bù xiǎng cuò guò jīn tiān.",
         "Không tới mức đó, trở trời là vậy thôi… ông chỉ không muốn lỡ hôm nay."
        ]
       },
       {
        "l": [
         "少去一次也不會怎麼樣吧？",
         "Shǎo qù yí cì yě bú huì zěn me yàng ba?",
         "Bớt đi một lần cũng có sao đâu ạ?"
        ],
        "r": [
         "萬一……她偏偏是今天回來呢？",
         "Wàn yī… tā piān piān shì jīn tiān huí lái ne?",
         "Lỡ như… nó lại về đúng hôm nay thì sao?"
        ],
        "why": "Câu này coi nhẹ điều ông chờ suốt năm năm. Hỏi xem giúp được gì trước."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "摩托車啊……爺爺三十年沒坐了。",
       "Mó tuō chē a… yé ye sān shí nián méi zuò le.",
       "Xe máy à… ba mươi năm rồi ông chưa ngồi."
      ],
      "o": [
       {
        "l": [
         "安全帽戴好，我騎很慢。",
         "Ān quán mào dài hǎo, wǒ qí hěn màn.",
         "Ông đội mũ cho kỹ, cháu chạy chậm lắm."
        ],
        "r": [
         "好……哎呀，好舒服啊。",
         "Hǎo… āi yā, hǎo shū fú a.",
         "Được… ôi chao, dễ chịu quá."
        ]
       },
       {
        "l": [
         "您怕不怕？我們也可以坐計程車。",
         "Nín pà bú pà? Wǒ mén yě kě yǐ zuò jì chéng chē.",
         "Ông có sợ không? Mình đi taxi cũng được ạ."
        ],
        "r": [
         "不怕，不怕……爺爺只怕晚到。",
         "Bú pà, bú pà… yé ye zhǐ pà wǎn dào.",
         "Không sợ, không sợ… ông chỉ sợ tới muộn."
        ]
       },
       {
        "l": [
         "三十年的車，還可以騎嗎？",
         "Sān shí nián de chē, hái kě yǐ qí ma?",
         "Xe ba mươi năm rồi, còn chạy được ạ?"
        ],
        "r": [
         "呵呵……不是車，是我啊。",
         "Hē hē… bú shì chē, shì wǒ a.",
         "Hà hà… không phải xe, là ông cơ."
        ],
        "why": "Ông nói ba mươi năm chưa ngồi xe máy, không nói tuổi chiếc xe."
       }
      ]
     },
     "B2": {
      "l": [
       "摩托車啊……上次坐，是載女兒去上學，她在後面抱著我，一路唱歌。一轉眼，三十年囉。",
       "Mó tuō chē a… shàng cì zuò, shì zài nǚ ér qù shàng xué, tā zài hòu miàn bào zhe wǒ, yí lù chàng gē. Yì zhuǎn yǎn, sān shí nián luo.",
       "Xe máy à… lần cuối ngồi là chở con gái đi học, nó ngồi sau ôm ông, hát suốt dọc đường. Thoáng cái đã ba mươi năm rồi."
      ],
      "o": [
       {
        "l": [
         "那今天換我載您。抱緊囉，想唱歌也可以。",
         "Nà jīn tiān huàn wǒ zài nín. Bào jǐn luo, xiǎng chàng gē yě kě yǐ.",
         "Vậy hôm nay đổi lại cháu chở ông. Ôm chặt nhé, muốn hát cũng được ạ."
        ],
        "r": [
         "呵呵……歌詞都忘了，曲子倒還記得。",
         "Hē hē… gē cí dōu wàng le, qǔ zi dào hái jì de.",
         "Hà hà… lời thì quên hết rồi, giai điệu lại còn nhớ."
        ]
       },
       {
        "l": [
         "您要是不放心，我們改叫計程車，不勉強。",
         "Nín yào shì bú fàng xīn, wǒ mén gǎi jiào jì chéng chē, bù miǎn qiǎng.",
         "Nếu ông không yên tâm thì mình gọi taxi, không gượng ép ạ."
        ],
        "r": [
         "不用，不用。這風，爺爺想再吹一次。",
         "Bú yòng, bú yòng. Zhè fēng, yé ye xiǎng zài chuī yí cì.",
         "Không cần, không cần. Cơn gió này, ông muốn được thổi qua lần nữa."
        ]
       },
       {
        "l": [
         "三十年前就有駕照了？您超速過嗎？",
         "Sān shí nián qián jiù yǒu jià zhào le? Nín chāo sù guò ma?",
         "Ba mươi năm trước ông đã có bằng lái ạ? Ông từng chạy quá tốc độ chưa?"
        ],
        "r": [
         "呵呵……帶著女兒，哪捨得騎快啊。",
         "Hē hē… dài zhe nǚ ér, nǎ shě de qí kuài a.",
         "Hà hà… chở con gái, nỡ nào chạy nhanh."
        ],
        "why": "Không sai, nhưng bỏ lỡ kỷ niệm ông vừa kể. Hãy đáp vào chuyện chở con gái."
       }
      ]
     }
    }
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
    ],
    "lv": {
     "A2": {
      "l": [
       "歡迎光臨！啊，何爺爺！您來了，太好了！請坐！",
       "Huān yíng guāng lín! A, Hé yé ye! Nín lái le, tài hǎo le! Qǐng zuò!",
       "Chào mừng! A, ông Hà! Ông tới rồi, tốt quá! Mời ông ngồi!"
      ],
      "o": [
       {
        "l": [
         "爺爺的腳很痛，請給他一杯溫水。",
         "Yé ye de jiǎo hěn tòng, qǐng gěi tā yì bēi wēn shuǐ.",
         "Chân ông đau lắm, cho ông một ly nước ấm nhé."
        ],
        "r": [
         "好，馬上來！爺爺，慢慢走。",
         "Hǎo, mǎ shàng lái! Yé ye, màn màn zǒu.",
         "Vâng, có ngay! Ông ơi, đi từ từ thôi ạ."
        ]
       },
       {
        "l": [
         "今天最重要的，送到了！",
         "Jīn tiān zuì zhòng yào de, sòng dào le!",
         "Thứ quan trọng nhất hôm nay, giao tới rồi!"
        ],
        "r": [
         "哈哈，收到！謝謝你！",
         "Hā hā, shōu dào! Xiè xie nǐ!",
         "Ha ha, đã nhận! Cảm ơn anh!"
        ]
       },
       {
        "l": [
         "一百二十塊，誰要給？",
         "Yì bǎi èr shí kuài, shuí yào gěi?",
         "Một trăm hai mươi tệ, ai trả?"
        ],
        "r": [
         "呃……送爺爺也要錢喔？",
         "È… sòng yé ye yě yào qián o?",
         "Ờ… đưa ông cũng tính tiền à?"
        ],
        "why": "Ông cụ đâu phải món hàng. Lúc này nên nhắc tới cái chân đau của ông."
       }
      ]
     },
     "B2": {
      "l": [
       "歡迎光臨！啊，何爺爺！大家看您六點半還沒到，急得差點要出去找人呢，位子一直幫您留著！",
       "Huān yíng guāng lín! A, Hé yé ye! Dà jiā kàn nín liù diǎn bàn hái méi dào, jí de chà diǎn yào chū qù zhǎo rén ne, wèi zi yì zhí bāng nín liú zhe!",
       "Chào mừng! A, ông Hà! Mọi người thấy sáu rưỡi mà ông chưa tới, lo quá suýt nữa đi tìm, chỗ vẫn giữ cho ông đây ạ!"
      ],
      "o": [
       {
        "l": [
         "爺爺膝蓋不太舒服，麻煩拿張有靠背的椅子，再來杯溫水。",
         "Yé ye xī gài bú tài shū fú, má fan ná zhāng yǒu kào bèi de yǐ zi, zài lái bēi wēn shuǐ.",
         "Đầu gối ông không được khỏe, phiền lấy giúp cái ghế có tựa lưng, thêm ly nước ấm."
        ],
        "r": [
         "沒問題，馬上來！我扶您，慢慢走，不急！",
         "Méi wèn tí, mǎ shàng lái! Wǒ fú nín, màn màn zǒu, bù jí!",
         "Không vấn đề gì, có ngay! Cháu đỡ ông, đi từ từ, không vội!"
        ]
       },
       {
        "l": [
         "本日最重要的一件，準時……呃，遲了二十分鐘，請簽收！",
         "Běn rì zuì zhòng yào de yí jiàn, zhǔn shí… è, chí le èr shí fēn zhōng, qǐng qiān shōu!",
         "Món quan trọng nhất hôm nay, đúng giờ… ờ, trễ hai mươi phút, xin ký nhận!"
        ],
        "r": [
         "哈哈，簽收！這一單，我給您打滿分！",
         "Hā hā, qiān shōu! Zhè yì dān, wǒ gěi nín dǎ mǎn fēn!",
         "Ha ha, ký nhận! Đơn này em chấm anh điểm tối đa!"
        ]
       },
       {
        "l": [
         "急什麼？他又不是小孩。",
         "Jí shén me? Tā yòu bú shì xiǎo hái.",
         "Vội gì? Ông có phải trẻ con đâu."
        ],
        "r": [
         "呃……大家也是關心爺爺嘛。",
         "È… dà jiā yě shì guān xīn yé ye ma.",
         "Ờ… mọi người cũng vì quan tâm ông mà."
        ],
        "why": "Mọi người lo thật lòng. Đáp bằng tình hình của ông (膝蓋不太舒服) thì hơn."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "年輕人啊，你也坐，喝碗湯再走吧。",
       "Nián qīng rén a, nǐ yě zuò, hē wǎn tāng zài zǒu ba.",
       "Cậu trẻ à, cậu cũng ngồi đi, uống bát canh rồi hãy đi."
      ],
      "o": [
       {
        "l": [
         "好，今天我不工作了。",
         "Hǎo, jīn tiān wǒ bù gōng zuò le.",
         "Vâng, hôm nay cháu nghỉ làm."
        ],
        "r": [
         "好，好……坐這邊。",
         "Hǎo, hǎo… zuò zhè biān.",
         "Tốt, tốt… ngồi đây."
        ]
       },
       {
        "l": [
         "謝謝爺爺，我送完最後一個就回來。",
         "Xiè xie yé ye, wǒ sòng wán zuì hòu yí ge jiù huí lái.",
         "Cảm ơn ông, cháu giao nốt cái cuối rồi quay lại."
        ],
        "r": [
         "好，爺爺等你。",
         "Hǎo, yé ye děng nǐ.",
         "Được, ông đợi cậu."
        ]
       },
       {
        "l": [
         "不要，我不想喝。",
         "Bú yào, wǒ bù xiǎng hē.",
         "Không, cháu không muốn uống."
        ],
        "r": [
         "……好，好。那，路上小心。",
         "… hǎo, hǎo. Nà, lù shàng xiǎo xīn.",
         "…Được, được. Vậy, đi đường cẩn thận."
        ],
        "why": "Từ chối cụt lủn phụ lòng người mời. Nói 謝謝，我還有事 thì nhẹ hơn."
       }
      ]
     },
     "B2": {
      "l": [
       "年輕人啊，你送了一整天，都是別人的晚餐，自己的呢？來，坐下，這碗湯，是你載來的，也該有你的份。",
       "Nián qīng rén a, nǐ sòng le yì zhěng tiān, dōu shì bié rén de wǎn cān, zì jǐ de ne? Lái, zuò xià, zhè wǎn tāng, shì nǐ zài lái de, yě gāi yǒu nǐ de fèn.",
       "Cậu trẻ à, cậu giao cả ngày toàn là bữa tối của người khác, còn của mình đâu? Nào, ngồi xuống, bát canh này cậu chở tới, cũng nên có phần cậu."
      ],
      "o": [
       {
        "l": [
         "……被您這麼一說，肚子真的餓了。今天，我就收工了。",
         "… bèi nín zhè me yì shuō, dǔ zi zhēn de è le. Jīn tiān, wǒ jiù shōu gōng le.",
         "…Nghe ông nói vậy, bụng đói thật. Hôm nay cháu nghỉ luôn."
        ],
        "r": [
         "這就對了……人，不能一直在路上啊。",
         "Zhè jiù duì le… rén, bù néng yì zhí zài lù shàng a.",
         "Thế mới đúng… người ta không thể cứ ở ngoài đường mãi."
        ]
       },
       {
        "l": [
         "爺爺這份心意我記住了，還差一單，送完馬上回來陪您喝。",
         "Yé ye zhè fèn xīn yì wǒ jì zhù le, hái chà yì dān, sòng wán mǎ shàng huí lái péi nín hē.",
         "Tấm lòng của ông cháu ghi nhớ, còn thiếu một đơn, giao xong cháu về uống cùng ông ngay."
        ],
        "r": [
         "好……湯，爺爺幫你溫著。",
         "Hǎo… tāng, yé ye bāng nǐ wēn zhe.",
         "Được… canh, ông giữ ấm cho cậu."
        ]
       },
       {
        "l": [
         "我一停下來就是賠錢，時間就是金錢。",
         "Wǒ yì tíng xià lái jiù shì péi qián, shí jiān jiù shì jīn qián.",
         "Cháu dừng lại là lỗ tiền, thời gian là tiền bạc."
        ],
        "r": [
         "時間啊……爺爺用五年，才知道它不是錢。",
         "Shí jiān a… yé ye yòng wǔ nián, cái zhī dào tā bú shì qián.",
         "Thời gian à… ông mất năm năm mới biết nó không phải là tiền."
        ],
        "why": "時間就是金錢 đúng với công việc, nhưng ông đang mời bằng tấm lòng. Cảm ơn trước đã."
       }
      ]
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "哇，外送大哥坐下來了耶！來，這碗最大的給你！",
       "Wā, wài sòng dà gē zuò xià lái le ye! Lái, zhè wǎn zuì dà de gěi nǐ!",
       "Oa, anh giao hàng ngồi xuống rồi kìa! Nào, bát to nhất này cho anh!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "哇，傳說中停不下來的外送大哥，終於坐下來了耶！來，最大碗、料最多的，通通給你！",
       "Wā, chuán shuō zhōng tíng bú xià lái de wài sòng dà gē, zhōng yú zuò xià lái le ye! Lái, zuì dà wǎn, liào zuì duō de, tōng tōng gěi nǐ!",
       "Oa, anh giao hàng không bao giờ dừng trong truyền thuyết cuối cùng cũng ngồi xuống! Nào, bát to nhất, nhiều đồ nhất, cho anh hết!"
      ],
      "o": []
     }
    }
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
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "好……爺爺等你，這個位子給你。",
       "Hǎo… yé ye děng nǐ, zhè ge wèi zi gěi nǐ.",
       "Được… ông đợi cậu, chỗ này cho cậu."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "好……那爺爺幫你留個位子。留位子這件事，爺爺，最有經驗了。",
       "Hǎo… nà yé ye bāng nǐ liú ge wèi zi. Liú wèi zi zhè jiàn shì, yé ye, zuì yǒu jīng yàn le.",
       "Được… vậy ông giữ cho cậu một chỗ. Chuyện giữ chỗ thì ông nhiều kinh nghiệm nhất."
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
       "Wǒ gǎn mào le, kě yǐ bāng wǒ gēn lǎo shī qǐng jià ma?",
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
       "Míng Ān tóng xué, bìng hǎo le zài lái, qǐng bú yào miǎn qiǎng zì jǐ. Luò hòu de jìn dù, lǎo shī huì bāng nǐ bǔ shàng.",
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
    "qǐng jià",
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
         "Xǐ qián? Wǒ de qián hěn gān jìng, bú yòng xǐ.",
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
 },
 "thue": {
  "start": "za1",
  "nodes": {
   "za1": {
    "bg": "quan",
    "who": "an",
    "mood": "calm",
    "l": [
     "那個……阿梅，你房子找得怎麼樣了？",
     "Nà ge… Ā Méi, nǐ fáng zi zhǎo de zěn me yàng le?",
     "À… Mai ơi, chuyện tìm nhà của bạn tới đâu rồi?"
    ],
    "g": "Kể cho Minh An tình hình.",
    "o": [
     {
      "t": "ok",
      "l": [
       "還在找，台北的房租好貴。",
       "Hái zài zhǎo, Tái Běi de fáng zū hǎo guì.",
       "Vẫn đang tìm, tiền thuê nhà ở Đài Bắc đắt quá."
      ],
      "rel": 1,
      "go": "za2",
      "r": [
       "對啊……我剛來的時候也嚇了一跳。",
       "Duì a… wǒ gāng lái de shí hòu yě xià le yí tiào.",
       "Đúng rồi… hồi mới tới mình cũng giật mình."
      ],
      "nat": [
       "還在找，台北房租真的不便宜。",
       "Hái zài zhǎo, Tái Běi fáng zū zhēn de bú biàn yí.",
       "不便宜: \"không rẻ\", cách than giá đắt nhẹ nhàng hơn 好貴."
      ]
     },
     {
      "t": "ok",
      "l": [
       "看了三間，都不太適合我。",
       "Kàn le sān jiān, dōu bú tài shì hé wǒ.",
       "Mình xem ba phòng rồi, đều không hợp lắm."
      ],
      "rel": 1,
      "go": "za2",
      "r": [
       "三間都不行？那個……你別急。",
       "Sān jiān dōu bù xíng? Nà ge… nǐ bié jí.",
       "Cả ba đều không được à? À… bạn đừng vội."
      ]
     },
     {
      "t": "bad",
      "l": [
       "房子已經找到我了。",
       "Fáng zi yǐ jīng zhǎo dào wǒ le.",
       "Căn nhà đã tìm thấy mình rồi."
      ],
      "rel": 0,
      "r": [
       "咦？房子……會走路嗎？",
       "Yí? Fáng zi… huì zǒu lù ma?",
       "Ơ? Nhà… biết đi à?"
      ],
      "why": "Chủ ngữ bị ngược. Người tìm nhà: 我找到房子了."
     }
    ],
    "nar": "Bạn là Mai, vừa có việc làm ở Đài Bắc. Ký túc xá công ty chỉ cho ở thêm hai tuần.",
    "pl": "Tin nhắn",
    "at": [
     3,
     730
    ],
    "lv": {
     "A2": {
      "l": [
       "那個……阿梅，你找到房子了嗎？",
       "Nà ge… Ā Méi, nǐ zhǎo dào fáng zi le ma?",
       "À… Mai ơi, bạn tìm được nhà chưa?"
      ],
      "o": [
       {
        "l": [
         "還沒有，房子都很貴。",
         "Hái méi yǒu, fáng zi dōu hěn guì.",
         "Chưa, nhà nào cũng đắt."
        ],
        "r": [
         "對啊……台北的房子真的很貴。",
         "Duì a… Tái Běi de fáng zi zhēn de hěn guì.",
         "Đúng rồi… nhà ở Đài Bắc đắt thật."
        ]
       },
       {
        "l": [
         "還沒有，我不喜歡那些房間。",
         "Hái méi yǒu, wǒ bù xǐ huān nà xiē fáng jiān.",
         "Chưa, mình không thích mấy phòng đó."
        ],
        "r": [
         "沒關係，我們再找找看。",
         "Méi guān xi, wǒ mén zài zhǎo zhǎo kàn.",
         "Không sao, mình tìm tiếp xem."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "那個……阿梅，你租房子的事有眉目了嗎？宿舍不是快到期了？",
       "Nà ge… Ā Méi, nǐ zū fáng zi de shì yǒu méi mù le ma? Sù shè bú shì kuài dào qí le?",
       "À… Mai ơi, chuyện thuê nhà của bạn có manh mối gì chưa? Ký túc xá sắp hết hạn rồi mà?"
      ],
      "o": [
       {
        "l": [
         "預算有限，看來看去都是又小又舊的房子。",
         "Yù suàn yǒu xiàn, kàn lái kàn qù dōu shì yòu xiǎo yòu jiù de fáng zi.",
         "Ngân sách có hạn, xem đi xem lại toàn nhà vừa nhỏ vừa cũ."
        ],
        "r": [
         "我懂……那個，照片跟實際常常差很多。",
         "Wǒ dǒng… nà ge, zhào piān gēn shí jì cháng cháng chà hěn duō.",
         "Mình hiểu… À, ảnh với thực tế thường khác nhau nhiều lắm."
        ]
       },
       {
        "l": [
         "跑了三間，不是太吵就是離公司太遠。",
         "Pǎo le sān jiān, bú shì tài chǎo jiù shì lí gōng sī tài yuǎn.",
         "Mình chạy xem ba phòng, không ồn quá thì cũng xa công ty quá."
        ],
        "r": [
         "唉……總是差一點點，對不對？",
         "Āi… zǒng shì chà yì diǎn diǎn, duì bú duì?",
         "Haizz… lúc nào cũng thiếu một chút, phải không?"
        ]
       },
       {
        "l": [
         "已經到期了，所以我不用再找了。",
         "Yǐ jīng dào qí le, suǒ yǐ wǒ bú yòng zài zhǎo le.",
         "Hết hạn rồi, nên mình không cần tìm nữa."
        ],
        "r": [
         "咦？到期了……那你今天晚上要睡哪裡？",
         "Yí? Dào qí le… nà nǐ jīn tiān wǎn shàng yào shuì nǎ lǐ?",
         "Ơ? Hết hạn rồi… thế tối nay bạn ngủ ở đâu?"
        ],
        "why": "到期 là hết hạn. Hết hạn ở thì càng phải tìm nhà gấp, nên câu này tự mâu thuẫn."
       }
      ]
     }
    }
   },
   "za2": {
    "bg": "quan",
    "who": "an",
    "mood": "calm",
    "l": [
     "你想找什麼樣的房間？我可以幫你問問看。",
     "Nǐ xiǎng zhǎo shén me yàng de fáng jiān? Wǒ kě yǐ bāng nǐ wèn wen kàn.",
     "Bạn muốn tìm phòng thế nào? Mình hỏi giúp cho."
    ],
    "g": "Nói rõ loại phòng bạn cần.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我想找套房，離捷運站近一點。",
       "Wǒ xiǎng zhǎo tào fáng, lí jié yùn zhàn jìn yì diǎn.",
       "Mình muốn tìm phòng khép kín, gần ga tàu điện một chút."
      ],
      "rel": 1,
      "go": "za3",
      "r": [
       "套房有自己的浴室，比較方便。我傳一個網站給你！",
       "Tào fáng yǒu zì jǐ de yù shì, bǐ jiào fāng biàn. Wǒ chuán yí ge wǎng zhàn gěi nǐ!",
       "Phòng khép kín có phòng tắm riêng, tiện hơn. Mình gửi bạn một trang web nhé!"
      ],
      "nat": [
       "套房最好，走路能到捷運站就行。",
       "Tào fáng zuì hǎo, zǒu lù néng dào jié yùn zhàn jiù xíng.",
       "走路能到……就行: \"đi bộ tới được là ổn\", cách nêu điều kiện rất tự nhiên."
      ]
     },
     {
      "t": "ok",
      "l": [
       "雅房也可以，便宜跟安靜最重要。",
       "Yǎ fáng yě kě yǐ, pián yi gēn ān jìng zuì zhòng yào.",
       "Phòng dùng chung nhà tắm cũng được, quan trọng nhất là rẻ và yên tĩnh."
      ],
      "rel": 1,
      "go": "za3",
      "r": [
       "安靜……我懂。我傳一個網站給你。",
       "Ān jìng… wǒ dǒng. Wǒ chuán yí ge wǎng zhàn gěi nǐ.",
       "Yên tĩnh… mình hiểu. Mình gửi bạn một trang web."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我想找很有名的公司。",
       "Wǒ xiǎng zhǎo hěn yǒu míng de gōng sī.",
       "Mình muốn tìm công ty thật nổi tiếng."
      ],
      "rel": 0,
      "r": [
       "那個……你不是已經有工作了嗎？",
       "Nà ge… nǐ bú shì yǐ jīng yǒu gōng zuò le ma?",
       "À… chẳng phải bạn có việc rồi sao?"
      ],
      "why": "Bạn ấy hỏi 房間 (phòng ở), không phải 公司 (công ty)."
     }
    ],
    "pl": "Tin nhắn",
    "lv": {
     "A2": {
      "l": [
       "你想要什麼房間？我幫你找。",
       "Nǐ xiǎng yào shén me fáng jiān? Wǒ bāng nǐ zhǎo.",
       "Bạn muốn phòng thế nào? Mình tìm giúp."
      ],
      "o": [
       {
        "l": [
         "我想要有浴室的房間，在捷運站旁邊。",
         "Wǒ xiǎng yào yǒu yù shì de fáng jiān, zài jié yùn zhàn páng biān.",
         "Mình muốn phòng có nhà tắm, cạnh ga tàu điện."
        ],
        "r": [
         "這種叫「套房」。我傳一個網站給你！",
         "Zhè zhǒng jiào “tào fáng”. Wǒ chuán yí ge wǎng zhàn gěi nǐ!",
         "Loại đó gọi là \"套房\" (phòng khép kín). Mình gửi bạn một trang web nhé!"
        ]
       },
       {
        "l": [
         "我想要便宜、安靜的房間。",
         "Wǒ xiǎng yào pián yi, ān jìng de fáng jiān.",
         "Mình muốn phòng rẻ và yên tĩnh."
        ],
        "r": [
         "安靜……我也喜歡。我傳一個網站給你。",
         "Ān jìng… wǒ yě xǐ huān. Wǒ chuán yí ge wǎng zhàn gěi nǐ.",
         "Yên tĩnh… mình cũng thích. Mình gửi bạn một trang web."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "你有什麼條件是絕對不能讓步的？我可以幫你留意。",
       "Nǐ yǒu shén me tiáo jiàn shì jué duì bù néng ràng bù de? Wǒ kě yǐ bāng nǐ liú yì.",
       "Điều kiện nào bạn nhất định không nhượng bộ? Mình để ý giúp cho."
      ],
      "o": [
       {
        "l": [
         "至少要有獨立衛浴，通勤最好不要超過半小時。",
         "Zhì shǎo yào yǒu dú lì wèi yù, tōng qín zuì hǎo bú yào chāo guò bàn xiǎo shí.",
         "Ít nhất phải có nhà vệ sinh riêng, đi làm tốt nhất đừng quá nửa tiếng."
        ],
        "r": [
         "那就是套房了。我傳一個租屋網站給你！",
         "Nà jiù shì tào fáng le. Wǒ chuán yí ge zū wū wǎng zhàn gěi nǐ!",
         "Vậy là phòng khép kín rồi. Mình gửi bạn một trang tìm nhà nhé!"
        ]
       },
       {
        "l": [
         "設備簡單沒關係，但隔音一定要好。",
         "Shè bèi jiǎn dān méi guān xi, dàn gé yīn yí dìng yào hǎo.",
         "Đồ đạc đơn giản không sao, nhưng cách âm nhất định phải tốt."
        ],
        "r": [
         "隔音……這個要親自去聽才知道。我傳一個網站給你。",
         "Gé yīn… zhè ge yào qīn zì qù tīng cái zhī dào. Wǒ chuán yí ge wǎng zhàn gěi nǐ.",
         "Cách âm… cái này phải tự tới nghe mới biết. Mình gửi bạn một trang web."
        ]
       },
       {
        "l": [
         "我絕對不會讓座的。",
         "Wǒ jué duì bú huì ràng zuò de.",
         "Mình nhất quyết không nhường ghế đâu."
        ],
        "r": [
         "那個……我說的是「讓步」，不是捷運上的讓座。",
         "Nà ge… wǒ shuō de shì “ràng bù”, bú shì jié yùn shàng de ràng zuò.",
         "À… mình nói \"nhượng bộ\", không phải nhường ghế trên tàu."
        ],
        "why": "讓步 là nhượng bộ, 讓座 là nhường ghế."
       }
      ]
     }
    }
   },
   "za3": {
    "bg": "quan",
    "who": "ye",
    "mood": "calm",
    "l": [
     "您好，我是房仲小葉！您是看到網站上那間套房，對不對？",
     "Nín hǎo, wǒ shì fáng zhòng Xiǎo Yè! Nín shì kàn dào wǎng zhàn shàng nà jiān tào fáng, duì bú duì?",
     "Chào chị, em là Tiểu Diệp bên môi giới! Chị xem thấy căn phòng khép kín trên mạng đúng không ạ?"
    ],
    "g": "Hỏi về căn phòng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "對，請問那間還在嗎？",
       "Duì, qǐng wèn nà jiān hái zài ma?",
       "Đúng, cho hỏi phòng đó còn không?"
      ],
      "rel": 1,
      "go": "za4",
      "r": [
       "還在還在！您運氣真好！",
       "Hái zài hái zài! Nín yùn qì zhēn hǎo!",
       "Còn ạ, còn ạ! Chị may thật đấy!"
      ],
      "nat": [
       "對，那間租出去了嗎？",
       "Duì, nà jiān zū chū qù le ma?",
       "租出去了嗎: \"đã cho thuê mất chưa\", câu hỏi quen thuộc khi gọi cho môi giới."
      ]
     },
     {
      "t": "ok",
      "l": [
       "是的，我想先了解一下租金和地點。",
       "Shì de, wǒ xiǎng xiān liǎo jiě yí xià zū jīn hé dì diǎn.",
       "Vâng, tôi muốn tìm hiểu trước tiền thuê và địa điểm."
      ],
      "rel": 1,
      "go": "za4",
      "r": [
       "一個月一萬二，走路五分鐘就到捷運站！",
       "Yí ge yuè yí wàn èr, zǒu lù wǔ fēn zhōng jiù dào jié yùn zhàn!",
       "Một tháng mười hai nghìn, đi bộ năm phút là tới ga tàu điện!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "對，我要買那間套房。",
       "Duì, wǒ yào mǎi nà jiān tào fáng.",
       "Đúng, tôi muốn mua căn phòng đó."
      ],
      "rel": 0,
      "r": [
       "買？哇……那間是出租的，不賣喔。",
       "Mǎi? Wā… nà jiān shì chū zū de, bú mài o.",
       "Mua ạ? Ôi… phòng đó cho thuê, không bán đâu ạ."
      ],
      "why": "租 là thuê, 買 là mua."
     }
    ],
    "pl": "Điện thoại",
    "at": [
     3,
     760
    ],
    "lv": {
     "A2": {
      "l": [
       "您好，我是小葉！您想看那間套房嗎？",
       "Nín hǎo, wǒ shì Xiǎo Yè! Nín xiǎng kàn nà jiān tào fáng ma?",
       "Chào chị, em là Tiểu Diệp! Chị muốn xem căn phòng đó ạ?"
      ],
      "o": [
       {
        "l": [
         "對，那間房間還有嗎？",
         "Duì, nà jiān fáng jiān hái yǒu ma?",
         "Đúng, phòng đó còn không?"
        ],
        "r": [
         "有有有！您運氣真好！",
         "Yǒu yǒu yǒu! Nín yùn qì zhēn hǎo!",
         "Có có có! Chị may thật đấy!"
        ]
       },
       {
        "l": [
         "對，一個月多少錢？在哪裡？",
         "Duì, yí ge yuè duō shǎo qián? Zài nǎ lǐ?",
         "Đúng, một tháng bao nhiêu tiền? Ở đâu vậy?"
        ],
        "r": [
         "一萬二！離捷運站很近喔！",
         "Yí wàn èr! Lí jié yùn zhàn hěn jìn o!",
         "Mười hai nghìn! Gần ga tàu điện lắm ạ!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "您好，月河房屋小葉為您服務！您詢問的那間套房，條件真的沒話說喔！",
       "Nín hǎo, Yuè Hé fáng wū Xiǎo Yè wèi nín fú wù! Nín xún wèn de nà jiān tào fáng, tiáo jiàn zhēn de méi huà shuō o!",
       "Chào chị, Tiểu Diệp bên nhà đất Nguyệt Hà xin phục vụ! Căn phòng chị hỏi, điều kiện thật sự không chê vào đâu được!"
      ],
      "o": [
       {
        "l": [
         "請問那間還沒租出去吧？我擔心網站沒有更新。",
         "Qǐng wèn nà jiān hái méi zū chū qù ba? Wǒ dān xīn wǎng zhàn méi yǒu gēng xīn.",
         "Phòng đó chưa cho thuê mất chứ? Tôi lo trang web chưa cập nhật."
        ],
        "r": [
         "還在還在！剛剛才有人取消，您運氣真好！",
         "Hái zài hái zài! Gāng gāng cái yǒu rén qǔ xiāo, nín yùn qì zhēn hǎo!",
         "Còn ạ, còn ạ! Vừa có người hủy xong, chị may thật đấy!"
        ]
       },
       {
        "l": [
         "照片看起來不錯，不過我想確認實際的坪數跟屋齡。",
         "Zhào piān kàn qǐ lái bú cuò, bú guò wǒ xiǎng què rèn shí jì de píng shù gēn wū líng.",
         "Ảnh trông ổn, nhưng tôi muốn xác nhận diện tích thật và tuổi của căn nhà."
        ],
        "r": [
         "八坪，屋齡三十年……但是保養得像新的一樣！",
         "Bā píng, wū líng sān shí nián… dàn shì bǎo yǎng de xiàng xīn de yí yàng!",
         "Tám bình, nhà ba mươi năm… nhưng giữ gìn như mới ạ!"
        ]
       },
       {
        "l": [
         "既然沒話說，那我們就不用說了。",
         "Jì rán méi huà shuō, nà wǒ mén jiù bú yòng shuō le.",
         "Đã không còn gì để nói thì khỏi nói nữa."
        ],
        "r": [
         "欸欸，別掛電話！我是說「好得沒話說」！",
         "Èi èi, bié guà diàn huà! Wǒ shì shuō “hǎo de méi huà shuō”!",
         "Ấy ấy, chị đừng cúp máy! Ý em là \"tốt khỏi chê\"!"
        ],
        "why": "沒話說 ở đây là khen: tốt tới mức không chê được. Đừng hiểu theo từng chữ."
       }
      ]
     }
    }
   },
   "za4": {
    "bg": "quan",
    "who": "ye",
    "mood": "calm",
    "l": [
     "這間很搶手，早上已經有三個人問了！您什麼時候方便看房？",
     "Zhè jiān hěn qiǎng shǒu, zǎo shàng yǐ jīng yǒu sān ge rén wèn le! Nín shén me shí hòu fāng biàn kàn fáng?",
     "Phòng này đắt khách lắm, sáng nay đã có ba người hỏi rồi! Khi nào chị tiện đi xem ạ?"
    ],
    "g": "Hẹn giờ xem phòng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "今天下班以後，六點半可以嗎？",
       "Jīn tiān xià bān yǐ hòu, liù diǎn bàn kě yǐ ma?",
       "Hôm nay sau giờ làm, sáu rưỡi được không?"
      ],
      "rel": 1,
      "go": "za5",
      "r": [
       "六點半！沒問題，我在樓下等您！",
       "Liù diǎn bàn! Méi wèn tí, wǒ zài lóu xià děng nín!",
       "Sáu rưỡi! Không vấn đề, em đợi chị dưới nhà!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "我今天晚上就有空，越早越好。",
       "Wǒ jīn tiān wǎn shàng jiù yǒu kòng, yuè zǎo yuè hǎo.",
       "Tối nay tôi rảnh luôn, càng sớm càng tốt."
      ],
      "rel": 1,
      "go": "za5",
      "r": [
       "那就六點半！我先跟房東拿鑰匙！",
       "Nà jiù liù diǎn bàn! Wǒ xiān gēn fáng dōng ná yào shi!",
       "Vậy sáu rưỡi nhé! Em lấy chìa khóa của chủ nhà trước!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我很方便，走路就到了。",
       "Wǒ hěn fāng biàn, zǒu lù jiù dào le.",
       "Tôi tiện lắm, đi bộ là tới."
      ],
      "rel": 0,
      "r": [
       "呵呵，我是問「時間」啦！",
       "Hē hē, wǒ shì wèn “shí jiān” la!",
       "Hi hi, em hỏi \"thời gian\" cơ ạ!"
      ],
      "why": "什麼時候方便 hỏi lúc nào bạn rảnh. Hãy trả lời bằng một giờ cụ thể."
     }
    ],
    "pl": "Điện thoại",
    "lv": {
     "A2": {
      "l": [
       "很多人想看這間！您什麼時候有空？",
       "Hěn duō rén xiǎng kàn zhè jiān! Nín shén me shí hòu yǒu kòng?",
       "Nhiều người muốn xem phòng này lắm! Khi nào chị rảnh ạ?"
      ],
      "o": [
       {
        "l": [
         "今天晚上六點半，可以嗎？",
         "Jīn tiān wǎn shàng liù diǎn bàn, kě yǐ ma?",
         "Sáu rưỡi tối nay được không?"
        ],
        "r": [
         "可以！我在樓下等您！",
         "Kě yǐ! Wǒ zài lóu xià děng nín!",
         "Được ạ! Em đợi chị dưới nhà!"
        ]
       },
       {
        "l": [
         "我今天下班以後有空。",
         "Wǒ jīn tiān xià bān yǐ hòu yǒu kòng.",
         "Hôm nay sau giờ làm tôi rảnh."
        ],
        "r": [
         "那六點半見！",
         "Nà liù diǎn bàn jiàn!",
         "Vậy sáu rưỡi gặp chị!"
        ]
       },
       {
        "l": [
         "我有空房間。",
         "Wǒ yǒu kòng fáng jiān.",
         "Tôi có phòng trống."
        ],
        "r": [
         "呵呵，我是問您的「時間」！",
         "Hē hē, wǒ shì wèn nín de “shí jiān”!",
         "Hi hi, em hỏi \"thời gian\" của chị ạ!"
        ],
        "why": "有空 là rảnh. 空房間 là phòng trống."
       }
      ]
     },
     "B2": {
      "l": [
       "這間詢問度超高，晚一步可能就被別人訂走了！您今天抽得出時間嗎？",
       "Zhè jiān xún wèn dù chāo gāo, wǎn yí bù kě néng jiù bèi bié rén dìng zǒu le! Nín jīn tiān chōu de chū shí jiān ma?",
       "Phòng này nhiều người hỏi lắm, chậm một bước là người khác đặt mất! Hôm nay chị thu xếp được thời gian không ạ?"
      ],
      "o": [
       {
        "l": [
         "我六點下班，最快也要六點半才到得了。",
         "Wǒ liù diǎn xià bān, zuì kuài yě yào liù diǎn bàn cái dào de le.",
         "Sáu giờ tôi tan làm, nhanh nhất cũng phải sáu rưỡi mới tới được."
        ],
        "r": [
         "六點半沒問題！我一定幫您保留到那個時候！",
         "Liù diǎn bàn méi wèn tí! Wǒ yí dìng bāng nín bǎo liú dào nà ge shí hòu!",
         "Sáu rưỡi không vấn đề! Em nhất định giữ cho chị tới lúc đó!"
        ]
       },
       {
        "l": [
         "晚上我可以，不過看完我不一定會馬上決定。",
         "Wǎn shàng wǒ kě yǐ, bú guò kàn wán wǒ bù yí dìng huì mǎ shàng jué dìng.",
         "Buổi tối thì được, nhưng xem xong chưa chắc tôi quyết định ngay."
        ],
        "r": [
         "沒關係！六點半，您看了一定會喜歡！",
         "Méi guān xi! Liù diǎn bàn, nín kàn le yí dìng huì xǐ huān!",
         "Không sao ạ! Sáu rưỡi, chị xem là thích ngay!"
        ]
       },
       {
        "l": [
         "我抽不出來，抽屜卡住了。",
         "Wǒ chōu bù chū lái, chōu tì kǎ zhù le.",
         "Tôi rút không ra, ngăn kéo bị kẹt rồi."
        ],
        "r": [
         "抽屜？我是說「抽時間」啦！",
         "Chōu tì? Wǒ shì shuō “chōu shí jiān” la!",
         "Ngăn kéo ạ? Em nói \"thu xếp thời gian\" cơ!"
        ],
        "why": "抽時間 là dành ra chút thời gian. 抽屜 là ngăn kéo."
       }
      ]
     }
    }
   },
   "za5": {
    "bg": "quan",
    "who": "ye",
    "mood": "calm",
    "l": [
     "請進請進！您看，採光多好！",
     "Qǐng jìn qǐng jìn! Nín kàn, cǎi guāng duō hǎo!",
     "Mời vào, mời vào! Chị xem, ánh sáng tự nhiên tốt chưa kìa!"
    ],
    "g": "Đáp lại lời quảng cáo.",
    "o": [
     {
      "t": "ok",
      "l": [
       "現在是晚上，好像看不出來吧？",
       "Xiàn zài shì wǎn shàng, hǎo xiàng kàn bù chū lái ba?",
       "Bây giờ là buổi tối, hình như đâu có nhìn ra được?"
      ],
      "rel": 2,
      "go": "za6",
      "r": [
       "呃……我是說「燈」的光，也很好！",
       "È… wǒ shì shuō “dēng” de guāng, yě hěn hǎo!",
       "Ờ… ý em là ánh sáng \"đèn\", cũng tốt mà!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "請問白天太陽照得進來嗎？",
       "Qǐng wèn bái tiān tài yáng zhào de jìn lái ma?",
       "Cho hỏi ban ngày nắng có chiếu vào được không?"
      ],
      "rel": 1,
      "go": "za6",
      "r": [
       "早上會！這扇窗戶是朝東的。",
       "Zǎo shàng huì! Zhè shàn chuāng hù shì cháo dōng de.",
       "Buổi sáng có ạ! Cửa sổ này hướng Đông."
      ]
     },
     {
      "t": "bad",
      "l": [
       "對，彩色很好，我喜歡紅色。",
       "Duì, cǎi sè hěn hǎo, wǒ xǐ huān hóng sè.",
       "Đúng, màu sắc đẹp, tôi thích màu đỏ."
      ],
      "rel": 0,
      "r": [
       "紅色？呵呵，我說的是「採光」喔。",
       "Hóng sè? Hē hē, wǒ shuō de shì “cǎi guāng” o.",
       "Màu đỏ? Hi hi, em nói \"ánh sáng tự nhiên\" cơ ạ."
      ],
      "why": "採光 là ánh sáng tự nhiên trong phòng. 彩色 là nhiều màu. Hai từ nghe gần giống nhau."
     }
    ],
    "nar": "Ngoài cửa sổ trời đã tối đen. Tiểu Diệp bật hết mọi ngọn đèn trong phòng.",
    "pl": "Phòng cho thuê",
    "at": [
     3,
     1110
    ],
    "lv": {
     "A2": {
      "l": [
       "請進！您看，這個房間很亮吧？",
       "Qǐng jìn! Nín kàn, zhè ge fáng jiān hěn liàng ba?",
       "Mời vào! Chị xem, phòng này sáng chứ ạ?"
      ],
      "o": [
       {
        "l": [
         "現在是晚上，我看不到太陽。",
         "Xiàn zài shì wǎn shàng, wǒ kàn bú dào tài yáng.",
         "Bây giờ là buổi tối, tôi không thấy mặt trời."
        ],
        "r": [
         "呃……可是燈很亮啊！",
         "È… kě shì dēng hěn liàng a!",
         "Ờ… nhưng đèn sáng mà!"
        ]
       },
       {
        "l": [
         "早上有太陽嗎？",
         "Zǎo shàng yǒu tài yáng ma?",
         "Buổi sáng có nắng không?"
        ],
        "r": [
         "有！早上太陽會從這裡進來。",
         "Yǒu! Zǎo shàng tài yáng huì cóng zhè lǐ jìn lái.",
         "Có ạ! Buổi sáng nắng vào từ chỗ này."
        ]
       },
       {
        "l": [
         "對，你的衣服很漂亮。",
         "Duì, nǐ de yī fú hěn piào liàng.",
         "Ừ, áo của em đẹp lắm."
        ],
        "r": [
         "謝謝！不過，我說的是「很亮」喔。",
         "Xiè xie! Bú guò, wǒ shuō de shì “hěn liàng” o.",
         "Cảm ơn chị! Nhưng em nói \"sáng\" cơ ạ."
        ],
        "why": "亮 là sáng, 漂亮 là đẹp. Hai từ có chung một chữ."
       }
      ]
     },
     "B2": {
      "l": [
       "請進請進！這間採光、通風都是一流的，住進來心情都會變好！",
       "Qǐng jìn qǐng jìn! Zhè jiān cǎi guāng, tōng fēng dōu shì yì liú de, zhù jìn lái xīn qíng dōu huì biàn hǎo!",
       "Mời vào, mời vào! Phòng này ánh sáng, thoáng khí đều hạng nhất, dọn vào là tâm trạng tốt lên ngay!"
      ],
      "o": [
       {
        "l": [
         "外面天都黑了，您是怎麼看出來的？",
         "Wài miàn tiān dōu hēi le, nín shì zěn me kàn chū lái de?",
         "Ngoài trời tối đen rồi, em nhìn ra bằng cách nào vậy?"
        ],
        "r": [
         "呃……憑我的專業！還有，這幾盞燈也不錯嘛！",
         "È… píng wǒ de zhuān yè! Hái yǒu, zhè jǐ zhǎn dēng yě bú cuò ma!",
         "Ờ… nhờ chuyên môn của em! Với lại mấy cái đèn này cũng tốt mà!"
        ]
       },
       {
        "l": [
         "窗戶對面就是牆，白天真的不需要開燈嗎？",
         "Chuāng hù duì miàn jiù shì qiáng, bái tiān zhēn de bù xū yào kāi dēng ma?",
         "Đối diện cửa sổ là bức tường, ban ngày thật sự không cần bật đèn sao?"
        ],
        "r": [
         "早上九點以前……陽光會從旁邊照進來一點點！",
         "Zǎo shàng jiǔ diǎn yǐ qián… yáng guāng huì cóng páng biān zhào jìn lái yì diǎn diǎn!",
         "Trước chín giờ sáng… nắng sẽ lọt vào từ bên cạnh một chút xíu ạ!"
        ]
       },
       {
        "l": [
         "通風很好，那我會不會感冒？",
         "Tōng fēng hěn hǎo, nà wǒ huì bú huì gǎn mào?",
         "Thoáng gió thế, vậy tôi có bị cảm không?"
        ],
        "r": [
         "呵呵，通風是空氣好，不是一直吹風啦！",
         "Hē hē, tōng fēng shì kōng qì hǎo, bú shì yì zhí chuī fēng la!",
         "Hi hi, thoáng khí là không khí tốt, không phải gió thổi suốt đâu ạ!"
        ],
        "why": "通風 là thoáng khí, một ưu điểm của phòng."
       }
      ]
     }
    }
   },
   "za6": {
    "bg": "quan",
    "who": "ye",
    "mood": "calm",
    "l": [
     "冷氣、冰箱都有，洗衣機在頂樓。您還想看哪裡？",
     "Lěng qì, bīng xiāng dōu yǒu, xǐ yī jī zài dǐng lóu. Nín hái xiǎng kàn nǎ lǐ?",
     "Máy lạnh, tủ lạnh có đủ, máy giặt ở sân thượng. Chị còn muốn xem chỗ nào ạ?"
    ],
    "g": "Kiểm tra căn phòng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我可以開水龍頭，看看水夠不夠大嗎？",
       "Wǒ kě yǐ kāi shuǐ lóng tóu, kàn kan shuǐ gòu bú gòu dà ma?",
       "Tôi mở vòi nước xem nước chảy có mạnh không, được không?"
      ],
      "rel": 2,
      "go": "za7",
      "r": [
       "當然可以！……哇，很會看房喔！",
       "Dāng rán kě yǐ!… wā, hěn huì kàn fáng o!",
       "Tất nhiên được ạ! …Ôi, chị biết xem nhà ghê!"
      ],
      "nat": [
       "我試一下水壓，可以嗎？",
       "Wǒ shì yí xià shuǐ yā, kě yǐ ma?",
       "水壓: áp lực nước. 試一下: thử một chút."
      ]
     },
     {
      "t": "ok",
      "l": [
       "牆角這塊黑黑的是什麼？",
       "Qiáng jiǎo zhè kuài hēi hēi de shì shén me?",
       "Chỗ đen đen ở góc tường này là gì vậy?"
      ],
      "rel": 2,
      "go": "za7",
      "r": [
       "喔，那個……以前漏過水，房東說修好了啦。",
       "O, nà ge… yǐ qián lòu guò shuǐ, fáng dōng shuō xiū hǎo le la.",
       "À, cái đó… trước từng bị thấm nước, chủ nhà bảo sửa xong rồi ạ."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我還想看電影。",
       "Wǒ hái xiǎng kàn diàn yǐng.",
       "Tôi còn muốn xem phim."
      ],
      "rel": 0,
      "r": [
       "電影？那要去西門町喔！我們先看房間。",
       "Diàn yǐng? Nà yào qù Xī Mén Dīng o! Wǒ mén xiān kàn fáng jiān.",
       "Phim ạ? Vậy phải ra Tây Môn Đình! Mình xem phòng trước đã."
      ],
      "why": "看哪裡 ở đây là xem chỗ nào trong phòng: 水龍頭, 牆壁, 窗戶, 浴室."
     }
    ],
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "這裡有冷氣，也有冰箱。您還想看什麼？",
       "Zhè lǐ yǒu lěng qì, yě yǒu bīng xiāng. Nín hái xiǎng kàn shén me?",
       "Ở đây có máy lạnh, có cả tủ lạnh. Chị còn muốn xem gì ạ?"
      ],
      "o": [
       {
        "l": [
         "我可以看一下浴室的水嗎？",
         "Wǒ kě yǐ kàn yí xià yù shì de shuǐ ma?",
         "Tôi xem nước trong phòng tắm một chút được không?"
        ],
        "r": [
         "可以可以！您看，水很大喔！",
         "Kě yǐ kě yǐ! Nín kàn, shuǐ hěn dà o!",
         "Được ạ, được ạ! Chị xem, nước mạnh lắm!"
        ]
       },
       {
        "l": [
         "這裡為什麼黑黑的？",
         "Zhè lǐ wèi shén me hēi hēi de?",
         "Sao chỗ này đen đen vậy?"
        ],
        "r": [
         "喔，那個……以前下雨，水會進來。現在好了！",
         "O, nà ge… yǐ qián xià yǔ, shuǐ huì jìn lái. Xiàn zài hǎo le!",
         "À, cái đó… trước đây trời mưa thì nước vào. Giờ ổn rồi ạ!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "家具家電一應俱全，拎著行李就能入住！還有哪裡想再確認的嗎？",
       "Jiā jù jiā diàn yì yīng jù quán, līn zhe xíng lǐ jiù néng rù zhù! Hái yǒu nǎ lǐ xiǎng zài què rèn de ma?",
       "Nội thất, đồ điện đủ cả, xách hành lý là vào ở được! Chị còn chỗ nào muốn kiểm tra thêm không ạ?"
      ],
      "o": [
       {
        "l": [
         "我想試一下水壓，順便看看排水順不順。",
         "Wǒ xiǎng shì yí xià shuǐ yā, shùn biàn kàn kan pái shuǐ shùn bú shùn.",
         "Tôi muốn thử áp lực nước, tiện xem thoát nước có trôi không."
        ],
        "r": [
         "哇，您是內行人！請請請，隨便試！",
         "Wā, nín shì nèi xíng rén! Qǐng qǐng qǐng, suí biàn shì!",
         "Ôi, chị là người sành rồi! Mời mời mời, chị cứ thử!"
        ]
       },
       {
        "l": [
         "牆角這片水漬，是不是代表這裡漏過水？",
         "Qiáng jiǎo zhè piàn shuǐ zì, shì bú shì dài biǎo zhè lǐ lòu guò shuǐ?",
         "Mảng vết nước ở góc tường này, có phải là chỗ này từng bị thấm không?"
        ],
        "r": [
         "喔，那個……樓上以前漏過水，房東說處理好了啦。",
         "O, nà ge… lóu shàng yǐ qián lòu guò shuǐ, fáng dōng shuō chǔ lǐ hǎo le la.",
         "À, cái đó… trước đây tầng trên bị rò nước, chủ nhà bảo xử lý xong rồi ạ."
        ]
       },
       {
        "l": [
         "我沒有行李，所以不能入住。",
         "Wǒ méi yǒu xíng lǐ, suǒ yǐ bù néng rù zhù.",
         "Tôi không có hành lý nên không vào ở được."
        ],
        "r": [
         "呵呵，那只是一種說法，意思是什麼都有了！",
         "Hē hē, nà zhǐ shì yì zhǒng shuō fǎ, yì si shì shén me dōu yǒu le!",
         "Hi hi, đó chỉ là cách nói, ý là có sẵn mọi thứ rồi ạ!"
        ],
        "why": "拎著行李就能入住 là cách quảng cáo: phòng đủ đồ, chỉ cần mang hành lý tới."
       }
      ]
     }
    }
   },
   "za7": {
    "bg": "quan",
    "who": "ye",
    "mood": "calm",
    "l": [
     "一個月一萬二，押金兩個月。您覺得怎麼樣？",
     "Yí ge yuè yí wàn èr, yā jīn liǎng ge yuè. Nín jué de zěn me yàng?",
     "Một tháng mười hai nghìn, cọc hai tháng. Chị thấy thế nào ạ?"
    ],
    "g": "Hỏi thêm về tiền.",
    "o": [
     {
      "t": "ok",
      "l": [
       "水費、電費跟網路，都包含在裡面嗎？",
       "Shuǐ fèi, diàn fèi gēn wǎng lù, dōu bāo hán zài lǐ miàn ma?",
       "Tiền nước, tiền điện và mạng đã gồm trong đó chưa?"
      ],
      "rel": 1,
      "go": "za8",
      "r": [
       "水跟網路有包，電費要另外算喔。",
       "Shuǐ gēn wǎng lù yǒu bāo, diàn fèi yào lìng wài suàn o.",
       "Nước và mạng thì bao, tiền điện tính riêng ạ."
      ]
     },
     {
      "t": "ok",
      "l": [
       "如果我租一年，房租可以少一點嗎？",
       "Rú guǒ wǒ zū yì nián, fáng zū kě yǐ shǎo yì diǎn ma?",
       "Nếu tôi thuê một năm, tiền thuê bớt chút được không?"
      ],
      "rel": 2,
      "go": "za8",
      "r": [
       "我幫您問問看……房東說一萬一千五，不能再少了！",
       "Wǒ bāng nín wèn wen kàn… fáng dōng shuō yí wàn yì qiān wǔ, bù néng zài shǎo le!",
       "Để em hỏi giúp… Chủ nhà bảo mười một nghìn rưỡi, không bớt được nữa!"
      ],
      "set": "bot",
      "nat": [
       "租一年的話，可以算便宜一點嗎？",
       "Zū yì nián de huà, kě yǐ suàn pián yi yì diǎn ma?",
       "算便宜一點: \"tính rẻ một chút\", câu trả giá phổ biến nhất ở Đài Loan."
      ]
     },
     {
      "t": "off",
      "l": [
       "太貴了，我不要。",
       "Tài guì le, wǒ bú yào.",
       "Đắt quá, tôi không lấy."
      ],
      "rel": 0,
      "r": [
       "別急著走嘛！價錢可以談啊。",
       "Bié jí zhe zǒu ma! Jià qián kě yǐ tán a.",
       "Chị đừng vội đi mà! Giá cả thương lượng được mà."
      ],
      "why": "Nói vậy là chấm dứt cuộc nói chuyện. Muốn bớt giá, hãy đưa lý do: 如果我租一年，可以少一點嗎？"
     }
    ],
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "一個月一萬二，還要給兩個月的押金。可以嗎？",
       "Yí ge yuè yí wàn èr, hái yào gěi liǎng ge yuè de yā jīn. Kě yǐ ma?",
       "Một tháng mười hai nghìn, còn phải đưa hai tháng tiền cọc. Được không ạ?"
      ],
      "o": [
       {
        "l": [
         "水、電跟網路也要付錢嗎？",
         "Shuǐ, diàn gēn wǎng lù yě yào fù qián ma?",
         "Nước, điện và mạng cũng phải trả tiền à?"
        ],
        "r": [
         "水跟網路不用，電要付喔。",
         "Shuǐ gēn wǎng lù bú yòng, diàn yào fù o.",
         "Nước và mạng thì không, điện thì phải trả ạ."
        ]
       },
       {
        "l": [
         "我想住一年，可以便宜一點嗎？",
         "Wǒ xiǎng zhù yì nián, kě yǐ pián yi yì diǎn ma?",
         "Tôi muốn ở một năm, rẻ hơn chút được không?"
        ],
        "r": [
         "我問問看……房東說一萬一千五！",
         "Wǒ wèn wen kàn… fáng dōng shuō yí wàn yì qiān wǔ!",
         "Để em hỏi… Chủ nhà bảo mười một nghìn rưỡi!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "月租一萬二，押金兩個月，以這個地段來說，已經算很划算了！您覺得呢？",
       "Yuè zū yí wàn èr, yā jīn liǎng ge yuè, yǐ zhè ge dì duàn lái shuō, yǐ jīng suàn hěn huá suàn le! Nín jué de ne?",
       "Tiền thuê mười hai nghìn một tháng, cọc hai tháng, với khu này thì đã là rất hời rồi! Chị thấy sao ạ?"
      ],
      "o": [
       {
        "l": [
         "除了房租，每個月還有哪些額外的費用？",
         "Chú le fáng zū, měi ge yuè hái yǒu nǎ xiē é wài de fèi yòng?",
         "Ngoài tiền thuê, mỗi tháng còn những khoản phát sinh nào?"
        ],
        "r": [
         "電費要另外算，水費跟網路都包了，沒有管理費！",
         "Diàn fèi yào lìng wài suàn, shuǐ fèi gēn wǎng lù dōu bāo le, méi yǒu guǎn lǐ fèi!",
         "Tiền điện tính riêng, nước và mạng bao hết, không có phí quản lý ạ!"
        ]
       },
       {
        "l": [
         "如果我一次簽一年，房東願不願意降一點？",
         "Rú guǒ wǒ yí cì qiān yì nián, fáng dōng yuàn bú yuàn yì jiàng yì diǎn?",
         "Nếu tôi ký luôn một năm, chủ nhà có chịu giảm chút không?"
        ],
        "r": [
         "我幫您爭取……成功！一萬一千五，這是底線了喔！",
         "Wǒ bāng nín zhēng qǔ… chéng gōng! Yí wàn yì qiān wǔ, zhè shì dǐ xiàn le o!",
         "Để em xin giúp… Thành công! Mười một nghìn rưỡi, đây là mức thấp nhất rồi ạ!"
        ]
       },
       {
        "l": [
         "這種房子也敢收一萬二？",
         "Zhè zhǒng fáng zi yě gǎn shōu yí wàn èr?",
         "Phòng thế này mà cũng dám lấy mười hai nghìn?"
        ],
        "r": [
         "唉……您這樣講，我很難幫您跟房東談耶。",
         "Āi… nín zhè yàng jiǎng, wǒ hěn nán bāng nín gēn fáng dōng tán ye.",
         "Haizz… chị nói vậy thì em khó thương lượng với chủ nhà giúp chị lắm."
        ],
        "why": "Chê thẳng làm người giúp bạn mất hứng. Đưa điều kiện đổi lấy giá: 如果我一次簽一年……"
       }
      ]
     }
    }
   },
   "za8": {
    "bg": "quan",
    "who": "wu",
    "mood": "calm",
    "l": [
     "你是新來的啊？長得真可愛！",
     "Nǐ shì xīn lái de a? Zhǎng de zhēn kě ài!",
     "Cháu là người mới tới à? Trông dễ thương quá!"
    ],
    "g": "Chào bà cụ ở phòng bên cạnh.",
    "o": [
     {
      "t": "ok",
      "l": [
       "奶奶好，我今天只是來看房子。",
       "Nǎi nǎi hǎo, wǒ jīn tiān zhǐ shì lái kàn fáng zi.",
       "Cháu chào bà, hôm nay cháu chỉ tới xem phòng ạ."
      ],
      "rel": 1,
      "go": "za9",
      "r": [
       "看房子？好啊好啊，搬來跟奶奶作伴！",
       "Kàn fáng zi? Hǎo a hǎo a, bān lái gēn nǎi nǎi zuò bàn!",
       "Xem phòng à? Tốt quá, dọn tới bầu bạn với bà!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "奶奶，請問這裡晚上安靜嗎？",
       "Nǎi nǎi, qǐng wèn zhè lǐ wǎn shàng ān jìng ma?",
       "Bà ơi, cho cháu hỏi ở đây buổi tối có yên tĩnh không ạ?"
      ],
      "rel": 2,
      "go": "za9",
      "r": [
       "你說什麼？……喔，安靜！我什麼都聽不到！",
       "Nǐ shuō shén me?… o, ān jìng! Wǒ shén me dōu tīng bú dào!",
       "Cháu nói gì cơ? …À, yên tĩnh! Bà chẳng nghe thấy gì hết!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我不是新的，我二十四歲了。",
       "Wǒ bú shì xīn de, wǒ èr shí sì suì le.",
       "Cháu không mới, cháu hai mươi bốn tuổi rồi."
      ],
      "rel": 0,
      "r": [
       "哈哈，奶奶是問你，是不是剛搬來啦！",
       "Hā hā, nǎi nǎi shì wèn nǐ, shì bú shì gāng bān lái la!",
       "Ha ha, bà hỏi có phải cháu mới dọn tới không cơ!"
      ],
      "why": "新來的 là người mới tới, không nói về tuổi tác."
     }
    ],
    "pl": "Hành lang tầng ba",
    "at": [
     3,
     1135
    ],
    "lv": {
     "A2": {
      "l": [
       "你住這裡嗎？我沒看過你！",
       "Nǐ zhù zhè lǐ ma? Wǒ méi kàn guò nǐ!",
       "Cháu sống ở đây à? Bà chưa thấy cháu bao giờ!"
      ],
      "o": [
       {
        "l": [
         "奶奶好，我來看房子。",
         "Nǎi nǎi hǎo, wǒ lái kàn fáng zi.",
         "Cháu chào bà, cháu tới xem phòng ạ."
        ],
        "r": [
         "好啊好啊，來住奶奶旁邊！",
         "Hǎo a hǎo a, lái zhù nǎi nǎi páng biān!",
         "Tốt quá tốt quá, tới ở cạnh bà nhé!"
        ]
       },
       {
        "l": [
         "奶奶，這裡晚上很安靜嗎？",
         "Nǎi nǎi, zhè lǐ wǎn shàng hěn ān jìng ma?",
         "Bà ơi, ở đây buổi tối yên tĩnh không ạ?"
        ],
        "r": [
         "你說什麼？……喔，很安靜！我什麼都聽不到！",
         "Nǐ shuō shén me?… o, hěn ān jìng! Wǒ shén me dōu tīng bú dào!",
         "Cháu nói gì cơ? …À, yên tĩnh lắm! Bà chẳng nghe thấy gì hết!"
        ]
       },
       {
        "l": [
         "對，我是學生。",
         "Duì, wǒ shì xué shēng.",
         "Vâng, cháu là học sinh."
        ],
        "r": [
         "學生？奶奶是問你住不住這裡啦！",
         "Xué shēng? Nǎi nǎi shì wèn nǐ zhù bú zhù zhè lǐ la!",
         "Học sinh? Bà hỏi cháu có sống ở đây không cơ!"
        ],
        "why": "Bà hỏi 你住這裡嗎. Đáp: 還沒有，我來看房子."
       }
      ]
     },
     "B2": {
      "l": [
       "唉呀，好久沒有年輕人搬來了！你是要租隔壁這間嗎？",
       "Āi ya, hǎo jiǔ méi yǒu nián qīng rén bān lái le! Nǐ shì yào zū gé bì zhè jiān ma?",
       "Ôi chao, lâu lắm rồi mới có người trẻ dọn tới! Cháu định thuê phòng bên cạnh này à?"
      ],
      "o": [
       {
        "l": [
         "我還在考慮，今天先來了解一下環境。",
         "Wǒ hái zài kǎo lǜ, jīn tiān xiān lái liǎo jiě yí xià huán jìng.",
         "Cháu còn đang cân nhắc, hôm nay tới tìm hiểu khu này trước ạ."
        ],
        "r": [
         "環境好得很！鄰居也好，就是我嘛！",
         "Huán jìng hǎo de hěn! Lín jū yě hǎo, jiù shì wǒ ma!",
         "Khu này tốt lắm! Hàng xóm cũng tốt, là bà đây này!"
        ]
       },
       {
        "l": [
         "如果真的租下來，想請教您，這邊晚上會不會很吵？",
         "Rú guǒ zhēn de zū xià lái, xiǎng qǐng jiào nín, zhè biān wǎn shàng huì bú huì hěn chǎo?",
         "Nếu cháu thuê thật thì cho cháu hỏi, ở đây buổi tối có ồn lắm không ạ?"
        ],
        "r": [
         "你說什麼？……吵？不會不會，我從來沒聽過什麼聲音！",
         "Nǐ shuō shén me?… chǎo? Bú huì bú huì, wǒ cóng lái méi tīng guò shén me shēng yīn!",
         "Cháu nói gì cơ? …Ồn? Không không, bà chưa từng nghe thấy tiếng gì cả!"
        ]
       },
       {
        "l": [
         "我不年輕了，您看錯了。",
         "Wǒ bù nián qīng le, nín kàn cuò le.",
         "Cháu không trẻ nữa, bà nhìn nhầm rồi."
        ],
        "r": [
         "哈哈，在奶奶面前，誰都是年輕人！",
         "Hā hā, zài nǎi nǎi miàn qián, shuí dōu shì nián qīng rén!",
         "Ha ha, đứng trước bà thì ai cũng là người trẻ!"
        ],
        "why": "Bà đang chào đón, không cần đính chính. Hãy trả lời câu hỏi: 我還在考慮."
       }
      ]
     }
    }
   },
   "za9": {
    "bg": "quan",
    "who": "ye",
    "mood": "calm",
    "l": [
     "喜歡的話，今天先付訂金，我就幫您留！",
     "Xǐ huān de huà, jīn tiān xiān fù dìng jīn, wǒ jiù bāng nín liú!",
     "Nếu chị thích, hôm nay đặt cọc giữ chỗ trước, em giữ cho chị luôn!"
    ],
    "g": "Đừng để bị giục.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我想考慮一下，明天中午以前回覆您。",
       "Wǒ xiǎng kǎo lǜ yí xià, míng tiān zhōng wǔ yǐ qián huí fù nín.",
       "Tôi muốn suy nghĩ thêm, trưa mai trước mười hai giờ sẽ trả lời em."
      ],
      "rel": 1,
      "go": "zaA",
      "r": [
       "好……那您要快一點喔！",
       "Hǎo… nà nín yào kuài yì diǎn o!",
       "Vâng… vậy chị nhanh lên nhé!"
      ],
      "nat": [
       "我考慮看看，明天跟您說。",
       "Wǒ kǎo lǜ kàn kan, míng tiān gēn nín shuō.",
       "考慮看看: \"để tôi cân nhắc xem\", cách hoãn quyết định rất lịch sự."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我很喜歡，不過想先看合約再付錢。",
       "Wǒ hěn xǐ huān, bú guò xiǎng xiān kàn hé yuē zài fù qián.",
       "Tôi rất thích, nhưng muốn xem hợp đồng trước rồi mới trả tiền."
      ],
      "rel": 2,
      "go": "zaB",
      "r": [
       "先看合約啊……好，我請房東準備。",
       "Xiān kàn hé yuē a… hǎo, wǒ qǐng fáng dōng zhǔn bèi.",
       "Xem hợp đồng trước ạ… Vâng, để em nhờ chủ nhà chuẩn bị."
      ]
     },
     {
      "t": "bad",
      "l": [
       "好，我現在就把錢全部給您！",
       "Hǎo, wǒ xiàn zài jiù bǎ qián quán bù gěi nín!",
       "Được, tôi đưa hết tiền cho em luôn bây giờ!"
      ],
      "rel": 0,
      "r": [
       "全部？呃……連我都覺得您太快了。",
       "Quán bù? È… lián wǒ dōu jué de nín tài kuài le.",
       "Hết luôn ạ? Ờ… tới em còn thấy chị nhanh quá."
      ],
      "why": "Chưa xem hợp đồng, chưa gặp chủ nhà thì đừng đưa tiền. Nói 我想先看合約."
     }
    ],
    "pl": "Hành lang tầng ba",
    "lv": {
     "A2": {
      "l": [
       "您喜歡嗎？今天先付一點錢，好不好？",
       "Nín xǐ huān ma? Jīn tiān xiān fù yì diǎn qián, hǎo bù hǎo?",
       "Chị thích không ạ? Hôm nay trả trước một chút tiền nhé?"
      ],
      "o": [
       {
        "l": [
         "我要想一想，明天早上告訴您。",
         "Wǒ yào xiǎng yì xiǎng, míng tiān zǎo shàng gào sù nín.",
         "Tôi phải nghĩ đã, sáng mai sẽ nói với em."
        ],
        "r": [
         "好……那您要早一點打給我喔！",
         "Hǎo… nà nín yào zǎo yì diǎn dǎ gěi wǒ o!",
         "Vâng… vậy chị gọi cho em sớm nhé!"
        ]
       },
       {
        "l": [
         "我喜歡，可是我想先看合約。",
         "Wǒ xǐ huān, kě shì wǒ xiǎng xiān kàn hé yuē.",
         "Tôi thích, nhưng tôi muốn xem hợp đồng trước."
        ],
        "r": [
         "合約啊……好，我去問房東。",
         "Hé yuē a… hǎo, wǒ qù wèn fáng dōng.",
         "Hợp đồng ạ… Vâng, em đi hỏi chủ nhà."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "說真的，等一下還有一組客人要來看。您要是喜歡，先下訂比較保險！",
       "Shuō zhēn de, děng yí xià hái yǒu yì zǔ kè rén yào lái kàn. Nín yào shì xǐ huān, xiān xià dìng bǐ jiào bǎo xiǎn!",
       "Nói thật, lát nữa còn một nhóm khách tới xem. Nếu chị thích thì đặt cọc trước cho chắc ạ!"
      ],
      "o": [
       {
        "l": [
         "謝謝您提醒，但我習慣想清楚再決定，明天中午前給您答覆。",
         "Xiè xie nín tí xǐng, dàn wǒ xí guàn xiǎng qīng chu zài jué dìng, míng tiān zhōng wǔ qián gěi nín dá fù.",
         "Cảm ơn em đã nhắc, nhưng tôi quen nghĩ kỹ rồi mới quyết, trước trưa mai sẽ trả lời em."
        ],
        "r": [
         "好……那我盡量幫您擋一下！",
         "Hǎo… nà wǒ jǐn liàng bāng nín dǎng yí xià!",
         "Vâng… vậy em cố giữ chân họ giúp chị!"
        ]
       },
       {
        "l": [
         "我有意願，不過請先把合約給我看，沒問題我就簽。",
         "Wǒ yǒu yì yuàn, bú guò qǐng xiān bǎ hé yuē gěi wǒ kàn, méi wèn tí wǒ jiù qiān.",
         "Tôi có ý thuê, nhưng xin cho tôi xem hợp đồng trước, không vấn đề gì tôi ký."
        ],
        "r": [
         "這麼謹慎！好，我請房東今晚就準備。",
         "Zhè me jǐn shèn! Hǎo, wǒ qǐng fáng dōng jīn wǎn jiù zhǔn bèi.",
         "Cẩn thận thế ạ! Vâng, em nhờ chủ nhà chuẩn bị ngay tối nay."
        ]
       },
       {
        "l": [
         "那我先付全額，合約有空再補就好。",
         "Nà wǒ xiān fù quán é, hé yuē yǒu kòng zài bǔ jiù hǎo.",
         "Vậy tôi trả đủ luôn, hợp đồng khi nào rảnh bổ sung là được."
        ],
        "r": [
         "全額？您……這樣連我都替您擔心耶。",
         "Quán é? Nín… zhè yàng lián wǒ dōu tì nín dān xīn ye.",
         "Trả đủ ạ? Chị… thế này tới em còn lo thay chị."
        ],
        "why": "Trả tiền trước, hợp đồng sau là cách dễ mất tiền nhất. Hãy đòi xem hợp đồng trước."
       }
      ]
     }
    }
   },
   "zaA": {
    "bg": "quan",
    "who": "ye",
    "mood": "calm",
    "l": [
     "好消息！房東說留給您！星期六早上十點簽約，記得帶證件喔！",
     "Hǎo xiāo xī! Fáng dōng shuō liú gěi nín! Xīng qí liù zǎo shàng shí diǎn qiān yuē, jì de dài zhèng jiàn o!",
     "Tin vui! Chủ nhà bảo giữ cho chị! Mười giờ sáng thứ Bảy ký hợp đồng, chị nhớ mang giấy tờ nhé!"
    ],
    "end": [
     "Một đêm để suy nghĩ",
     "Trưa hôm sau bạn nhắn đồng ý. \"Ba người cùng hỏi\" mà Tiểu Diệp kể hóa ra không ai quay lại."
    ],
    "pl": "Tin nhắn",
    "at": [
     4,
     750
    ],
    "lv": {
     "A2": {
      "l": [
       "房東說可以！星期六早上十點，請帶證件來！",
       "Fáng dōng shuō kě yǐ! Xīng qí liù zǎo shàng shí diǎn, qǐng dài zhèng jiàn lái!",
       "Chủ nhà bảo được ạ! Mười giờ sáng thứ Bảy, chị mang giấy tờ tới nhé!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "恭喜您搶到了！星期六早上十點簽約，請準備好證件，房東很重視規矩喔！",
       "Gōng xǐ nín qiǎng dào le! Xīng qí liù zǎo shàng shí diǎn qiān yuē, qǐng zhǔn bèi hǎo zhèng jiàn, fáng dōng hěn zhòng shì guī jǔ o!",
       "Chúc mừng chị giành được rồi! Mười giờ sáng thứ Bảy ký hợp đồng, chị chuẩn bị sẵn giấy tờ nhé, chủ nhà rất trọng quy tắc đấy ạ!"
      ],
      "o": []
     }
    }
   },
   "zaB": {
    "bg": "quan",
    "who": "ye",
    "mood": "calm",
    "l": [
     "合約寄給您了！房東說，很少有人會先看合約呢。星期六十點見！",
     "Hé yuē jì gěi nín le! Fáng dōng shuō, hěn shǎo yǒu rén huì xiān kàn hé yuē ne. Xīng qí liù shí diǎn jiàn!",
     "Em gửi hợp đồng cho chị rồi ạ! Chủ nhà bảo hiếm có ai đòi xem hợp đồng trước đấy. Mười giờ thứ Bảy gặp chị!"
    ],
    "end": [
     "Xem trước, trả sau",
     "Bản hợp đồng dài sáu trang, chữ nhỏ như kiến. Bạn pha một ly trà và lấy bút dạ quang ra."
    ],
    "pl": "Tin nhắn",
    "at": [
     4,
     570
    ],
    "lv": {
     "A2": {
      "l": [
       "合約在這裡，請您先看。我們星期六十點見！",
       "Hé yuē zài zhè lǐ, qǐng nín xiān kàn. Wǒ mén xīng qí liù shí diǎn jiàn!",
       "Hợp đồng đây ạ, mời chị xem trước. Mười giờ thứ Bảy gặp nhau!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "合約寄過去了！房東還問我，這位房客是不是當律師的呢。星期六十點見！",
       "Hé yuē jì guò qù le! Fáng dōng hái wèn wǒ, zhè wèi fáng kè shì bú shì dāng lǜ shī de ne. Xīng qí liù shí diǎn jiàn!",
       "Em gửi hợp đồng qua rồi ạ! Chủ nhà còn hỏi em, vị khách này có phải làm luật sư không. Mười giờ thứ Bảy gặp chị!"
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
    "房租",
    "fáng zū",
    "tiền thuê nhà",
    "A2"
   ],
   [
    "套房",
    "tào fáng",
    "phòng khép kín",
    "C1"
   ],
   [
    "捷運",
    "jié yùn",
    "tàu điện",
    "B1"
   ],
   [
    "押金",
    "yā jīn",
    "tiền cọc",
    "C1"
   ],
   [
    "漏水",
    "lòu shuǐ",
    "thấm nước, rò nước",
    ""
   ],
   [
    "考慮",
    "kǎo lǜ",
    "cân nhắc",
    "B2"
   ],
   [
    "適合",
    "shì hé",
    "phù hợp",
    "B1"
   ],
   [
    "包含",
    "bāo hán",
    "bao gồm",
    "B2"
   ]
  ]
 },
 "thue2": {
  "start": "zb1",
  "nodes": {
   "zb1": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "你就是明安的朋友喔？哎唷，簽約不能隨便簽啦！",
     "Nǐ jiù shì Míng Ān de péng you o? Āi yō, qiān yuē bù néng suí biàn qiān la!",
     "Cháu là bạn của Minh An à? Ối dào, hợp đồng không ký bừa được đâu!"
    ],
    "g": "Hỏi kinh nghiệm của cô Lâm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "阿姨好，請問我要注意什麼？",
       "Ā yí hǎo, qǐng wèn wǒ yào zhù yì shén me?",
       "Cháu chào cô, cho cháu hỏi cần chú ý gì ạ?"
      ],
      "rel": 1,
      "go": "zb2",
      "r": [
       "看押金、看誰付修理費、看能不能提早搬！",
       "Kàn yā jīn, kàn shuí fù xiū lǐ fèi, kàn néng bù néng tí zǎo bān!",
       "Xem tiền cọc, xem ai trả tiền sửa chữa, xem có được dọn đi sớm không!"
      ],
      "nat": [
       "阿姨好，簽約前我該注意哪些地方？",
       "Ā yí hǎo, qiān yuē qián wǒ gāi zhù yì nǎ xiē dì fāng?",
       "該注意哪些地方: hỏi lời khuyên một cách cụ thể và lễ phép."
      ]
     },
     {
      "t": "ok",
      "l": [
       "阿姨，合約上的字，我有很多看不懂。",
       "Ā yí, hé yuē shàng de zì, wǒ yǒu hěn duō kàn bù dǒng.",
       "Cô ơi, chữ trong hợp đồng cháu nhiều chỗ đọc không hiểu."
      ],
      "rel": 2,
      "go": "zb2",
      "r": [
       "看不懂就問，問到懂為止！不要不好意思！",
       "Kàn bù dǒng jiù wèn, wèn dào dǒng wèi zhǐ! Bú yào bù hǎo yì si!",
       "Không hiểu thì hỏi, hỏi tới khi hiểu thì thôi! Đừng có ngại!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "沒關係，我的簽名很漂亮。",
       "Méi guān xi, wǒ de qiān míng hěn piào liàng.",
       "Không sao, chữ ký của cháu đẹp lắm."
      ],
      "rel": 0,
      "r": [
       "哎唷，不是字漂不漂亮的問題啦！",
       "Āi yō, bú shì zì piào bú piào liàng de wèn tí la!",
       "Ối dào, đâu phải chuyện chữ đẹp hay không!"
      ],
      "why": "簽約 là ký hợp đồng. Cô lo nội dung bạn sẽ ký, không phải chữ ký."
     }
    ],
    "nar": "Sáng thứ Bảy. Minh An nhờ cô Lâm gọi cho bạn trước giờ ký.",
    "pl": "Điện thoại",
    "at": [
     6,
     560
    ],
    "lv": {
     "A2": {
      "l": [
       "你是明安的朋友喔？今天要簽約，對不對？要小心啦！",
       "Nǐ shì Míng Ān de péng you o? Jīn tiān yào qiān yuē, duì bú duì? Yào xiǎo xīn la!",
       "Cháu là bạn của Minh An à? Hôm nay ký hợp đồng đúng không? Phải cẩn thận đấy!"
      ],
      "o": [
       {
        "l": [
         "阿姨好，我要看什麼？",
         "Ā yí hǎo, wǒ yào kàn shén me?",
         "Cháu chào cô, cháu phải xem gì ạ?"
        ],
        "r": [
         "看押金多少，看東西壞了誰付錢！",
         "Kàn yā jīn duō shǎo, kàn dōng xi huài le shuí fù qián!",
         "Xem cọc bao nhiêu, xem đồ hỏng thì ai trả tiền!"
        ]
       },
       {
        "l": [
         "阿姨，很多字我看不懂。",
         "Ā yí, hěn duō zì wǒ kàn bù dǒng.",
         "Cô ơi, nhiều chữ cháu đọc không hiểu."
        ],
        "r": [
         "不懂就要問！不要怕啦！",
         "Bù dǒng jiù yào wèn! Bú yào pà la!",
         "Không hiểu thì phải hỏi! Đừng sợ!"
        ]
       },
       {
        "l": [
         "我很小，今年二十四歲。",
         "Wǒ hěn xiǎo, jīn nián èr shí sì suì.",
         "Cháu nhỏ, năm nay hai mươi bốn tuổi."
        ],
        "r": [
         "哎唷，「小心」不是說你年紀小啦！",
         "Āi yō, “xiǎo xīn” bú shì shuō nǐ nián jì xiǎo la!",
         "Ối dào, \"cẩn thận\" đâu phải nói cháu nhỏ tuổi!"
        ],
        "why": "小心 là cẩn thận, không liên quan tới tuổi hay cỡ."
       }
      ]
     },
     "B2": {
      "l": [
       "你就是明安常提起的阿梅喔？哎唷，簽約這種事，寧可囉嗦一點，也不能吃虧啦！",
       "Nǐ jiù shì Míng Ān cháng tí qǐ de Ā Méi o? Āi yō, qiān yuē zhè zhǒng shì, níng kě luo suo yì diǎn, yě bù néng chī kuī la!",
       "Cháu là Mai mà Minh An hay nhắc tới đấy à? Ối dào, chuyện ký hợp đồng thì thà lắm lời một chút còn hơn chịu thiệt!"
      ],
      "o": [
       {
        "l": [
         "阿姨好，哪些條款是最容易出問題的？",
         "Ā yí hǎo, nǎ xiē tiáo kuǎn shì zuì róng yì chū wèn tí de?",
         "Cháu chào cô, những điều khoản nào dễ xảy ra vấn đề nhất ạ?"
        ],
        "r": [
         "押金怎麼退、誰負責修繕、提早解約罰多少，這三條最要緊！",
         "Yā jīn zěn me tuì, shuí fù zé xiū shàn, tí zǎo jiě yuē fá duō shǎo, zhè sān tiáo zuì yào jǐn!",
         "Cọc trả thế nào, ai lo sửa chữa, hủy sớm phạt bao nhiêu, ba điều đó quan trọng nhất!"
        ]
       },
       {
        "l": [
         "我怕有些用詞太專業，簽了才發現理解錯了。",
         "Wǒ pà yǒu xiē yòng cí tài zhuān yè, qiān le cái fā xiàn lǐ jiě cuò le.",
         "Cháu sợ có từ chuyên môn quá, ký rồi mới biết mình hiểu sai."
        ],
        "r": [
         "那就請他用白話解釋一遍！解釋不清楚的，就不要簽！",
         "Nà jiù qǐng tā yòng bái huà jiě shì yí biàn! Jiě shì bù qīng chu de, jiù bú yào qiān!",
         "Thì bảo ông ấy giải thích lại bằng lời thường! Giải thích không rõ thì đừng ký!"
        ]
       },
       {
        "l": [
         "我不會吃蝦的，請放心。",
         "Wǒ bú huì chī xiā de, qǐng fàng xīn.",
         "Cháu không ăn tôm đâu, cô yên tâm."
        ],
        "r": [
         "哎唷，是「吃虧」不是「吃蝦」啦！",
         "Āi yō, shì “chī kuī” bú shì “chī xiā” la!",
         "Ối dào, là \"chịu thiệt\" chứ không phải \"ăn tôm\"!"
        ],
        "why": "吃虧 (chīkuī) là chịu thiệt. 吃蝦 (chī xiā) là ăn tôm."
       }
      ]
     }
    }
   },
   "zb2": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "我姓羅，是房東。照規矩，先看證件。",
     "Wǒ xìng Luó, shì fáng dōng. Zhào guī jǔ, xiān kàn zhèng jiàn.",
     "Tôi họ La, chủ nhà. Theo quy tắc, xem giấy tờ trước."
    ],
    "g": "Đưa giấy tờ, hoặc kiểm tra lại chủ nhà.",
    "o": [
     {
      "t": "ok",
      "l": [
       "羅先生您好，這是我的居留證。",
       "Luó xiān shēng nín hǎo, zhè shì wǒ de jū liú zhèng.",
       "Chào ông La, đây là thẻ cư trú của tôi."
      ],
      "rel": 1,
      "go": "zb3",
      "r": [
       "嗯，照片跟本人一樣。",
       "Ēn, zhào piān gēn běn rén yí yàng.",
       "Ừm, ảnh giống người."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您好。我也可以看一下您的證件嗎？",
       "Nín hǎo. Wǒ yě kě yǐ kàn yí xià nín de zhèng jiàn ma?",
       "Chào ông. Tôi cũng xem giấy tờ của ông một chút được không ạ?"
      ],
      "rel": 2,
      "go": "zb3",
      "r": [
       "哦？你很懂。可以，這是房屋權狀。",
       "Ó? Nǐ hěn dǒng. Kě yǐ, zhè shì fáng wū quán zhuàng.",
       "Ồ? Cô rành đấy. Được, đây là giấy chủ quyền nhà."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我沒有證件，只有畢業證書。",
       "Wǒ méi yǒu zhèng jiàn, zhǐ yǒu bì yè zhèng shū.",
       "Tôi không có giấy tờ, chỉ có bằng tốt nghiệp."
      ],
      "rel": 0,
      "r": [
       "證書？我又不是要請你上班。",
       "Zhèng shū? Wǒ yòu bú shì yào qǐng nǐ shàng bān.",
       "Bằng cấp? Tôi có tuyển cô đi làm đâu."
      ],
      "why": "證件 là giấy tờ tùy thân (居留證, 護照). 證書 là bằng cấp, chứng chỉ."
     }
    ],
    "pl": "Phòng cho thuê",
    "at": [
     6,
     600
    ],
    "lv": {
     "A2": {
      "l": [
       "我姓羅，是房東。請給我看你的證件。",
       "Wǒ xìng Luó, shì fáng dōng. Qǐng gěi wǒ kàn nǐ de zhèng jiàn.",
       "Tôi họ La, chủ nhà. Cho tôi xem giấy tờ của cô."
      ],
      "o": [
       {
        "l": [
         "羅先生好，這是我的居留證。",
         "Luó xiān shēng hǎo, zhè shì wǒ de jū liú zhèng.",
         "Chào ông La, đây là thẻ cư trú của tôi."
        ],
        "r": [
         "嗯。好。",
         "Ēn. Hǎo.",
         "Ừm. Được."
        ]
       },
       {
        "l": [
         "好。我也想看您的證件，可以嗎？",
         "Hǎo. Wǒ yě xiǎng kàn nín de zhèng jiàn, kě yǐ ma?",
         "Vâng. Tôi cũng muốn xem giấy tờ của ông, được không ạ?"
        ],
        "r": [
         "哦？可以。你看。",
         "Ó? Kě yǐ. Nǐ kàn.",
         "Ồ? Được. Cô xem đi."
        ]
       },
       {
        "l": [
         "我沒有證件，我有手機。",
         "Wǒ méi yǒu zhèng jiàn, wǒ yǒu shǒu jī.",
         "Tôi không có giấy tờ, tôi có điện thoại."
        ],
        "r": [
         "手機不能證明你是誰。",
         "Shǒu jī bù néng zhèng míng nǐ shì shuí.",
         "Điện thoại không chứng minh được cô là ai."
        ],
        "why": "證件 là giấy tờ có tên và ảnh của bạn, như 居留證 hoặc 護照."
       }
      ]
     },
     "B2": {
      "l": [
       "敝姓羅，是這裡的房東。照規矩，簽約前先核對雙方身分。",
       "Bì xìng Luó, shì zhè lǐ de fáng dōng. Zhào guī jǔ, qiān yuē qián xiān hé duì shuāng fāng shēn fèn.",
       "Tôi họ La, chủ nhà này. Theo quy tắc, trước khi ký phải đối chiếu thân phận hai bên."
      ],
      "o": [
       {
        "l": [
         "應該的，這是我的居留證，影本我也準備好了。",
         "Yīng gāi de, zhè shì wǒ de jū liú zhèng, yǐng běn wǒ yě zhǔn bèi hǎo le.",
         "Nên thế ạ, đây là thẻ cư trú của tôi, bản sao tôi cũng chuẩn bị rồi."
        ],
        "r": [
         "嗯。影本上寫「僅供租屋使用」，免得被人拿去亂用。",
         "Ēn. Yǐng běn shàng xiě “jǐn gōng zū wū shǐ yòng”, miǎn de bèi rén ná qù luàn yòng.",
         "Ừm. Trên bản sao ghi \"chỉ dùng để thuê nhà\", kẻo bị người ta đem dùng bậy."
        ]
       },
       {
        "l": [
         "既然是核對雙方，也麻煩您出示房屋所有權的文件。",
         "Jì rán shì hé duì shuāng fāng, yě má fan nín chū shì fáng wū suǒ yǒu quán de wén jiàn.",
         "Đã là đối chiếu hai bên, cũng phiền ông cho xem giấy tờ sở hữu nhà ạ."
        ],
        "r": [
         "……很好。很少有房客會問這一句。",
         "… hěn hǎo. Hěn shǎo yǒu fáng kè huì wèn zhè yí jù.",
         "…Rất tốt. Hiếm có người thuê nào hỏi câu này."
        ]
       },
       {
        "l": [
         "您不必客氣，叫我阿梅就好，不用核對了。",
         "Nín bú bì kè qì, jiào wǒ Ā Méi jiù hǎo, bú yòng hé duì le.",
         "Ông khỏi khách sáo, gọi tôi là Mai được rồi, khỏi đối chiếu."
        ],
        "r": [
         "我不是客氣。這是程序。",
         "Wǒ bú shì kè qì. Zhè shì chéng xù.",
         "Tôi không khách sáo. Đây là thủ tục."
        ],
        "why": "核對身分 là kiểm tra giấy tờ, một bước cần có, không phải lời xã giao."
       }
      ]
     }
    }
   },
   "zb3": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "租約一年，押金兩個月，每個月五號以前付房租。有問題嗎？",
     "Zū yuē yì nián, yā jīn liǎng ge yuè, měi ge yuè wǔ hào yǐ qián fù fáng zū. Yǒu wèn tí ma?",
     "Hợp đồng một năm, cọc hai tháng, tiền thuê trả trước mùng năm mỗi tháng. Có hỏi gì không?"
    ],
    "g": "Hỏi cho rõ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "沒問題。請問可以用轉帳的嗎？",
       "Méi wèn tí. Qǐng wèn kě yǐ yòng zhuǎn zhàng de ma?",
       "Không vấn đề. Cho hỏi chuyển khoản được không ạ?"
      ],
      "rel": 1,
      "go": "zb4",
      "r": [
       "可以。轉完傳訊息給我，有紀錄。",
       "Kě yǐ. Zhuǎn wán chuán xùn xī gěi wǒ, yǒu jì lù.",
       "Được. Chuyển xong nhắn tôi, để có dấu vết."
      ],
      "nat": [
       "房租可以直接轉帳嗎？",
       "Fáng zū kě yǐ zhí jiē zhuǎn zhàng ma?",
       "直接轉帳: chuyển khoản thẳng, đỡ phải gặp mặt."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請問退租的時候，押金會全部退嗎？",
       "Qǐng wèn tuì zū de shí hòu, yā jīn huì quán bù tuì ma?",
       "Cho hỏi khi trả phòng, tiền cọc có được trả lại hết không?"
      ],
      "rel": 2,
      "go": "zb4",
      "r": [
       "房子沒壞，就全部退。一塊錢都不會少。",
       "Fáng zi méi huài, jiù quán bù tuì. Yí kuài qián dōu bú huì shǎo.",
       "Nhà không hỏng thì trả hết. Một đồng cũng không thiếu."
      ],
      "set": "hua"
     },
     {
      "t": "bad",
      "l": [
       "五號太早了，我八點才起床。",
       "Wǔ hào tài zǎo le, wǒ bā diǎn cái qǐ chuáng.",
       "Năm giờ sớm quá, tám giờ tôi mới dậy."
      ],
      "rel": 0,
      "r": [
       "五號是日期。不是五點。",
       "Wǔ hào shì rì qí. Bú shì wǔ diǎn.",
       "Mùng năm là ngày. Không phải năm giờ."
      ],
      "why": "五號 là ngày mùng năm, 五點 mới là năm giờ."
     }
    ],
    "alt": {
     "need": "bot",
     "l": [
      "小葉說你很會講價。好，一萬一千五。租約一年，押金兩個月，每個月五號以前付。",
      "Xiǎo Yè shuō nǐ hěn huì jiǎng jià. Hǎo, yí wàn yì qiān wǔ. Zū yuē yì nián, yā jīn liǎng ge yuè, měi ge yuè wǔ hào yǐ qián fù.",
      "Tiểu Diệp bảo cô giỏi trả giá. Được, mười một nghìn rưỡi. Hợp đồng một năm, cọc hai tháng, trả trước mùng năm mỗi tháng."
     ]
    },
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "住一年，押金兩個月，每個月五號以前給我房租。好嗎？",
       "Zhù yì nián, yā jīn liǎng ge yuè, měi ge yuè wǔ hào yǐ qián gěi wǒ fáng zū. Hǎo ma?",
       "Ở một năm, cọc hai tháng, đưa tiền thuê cho tôi trước mùng năm mỗi tháng. Được không?"
      ],
      "alt": [
       "小葉說你會講價。好，一萬一千五。押金兩個月，每個月五號以前給我房租。",
       "Xiǎo Yè shuō nǐ huì jiǎng jià. Hǎo, yí wàn yì qiān wǔ. Yā jīn liǎng ge yuè, měi ge yuè wǔ hào yǐ qián gěi wǒ fáng zū.",
       "Tiểu Diệp bảo cô biết trả giá. Được, mười một nghìn rưỡi. Cọc hai tháng, đưa tiền thuê trước mùng năm mỗi tháng."
      ],
      "o": [
       {
        "l": [
         "好。我可以從銀行轉錢給您嗎？",
         "Hǎo. Wǒ kě yǐ cóng yín háng zhuǎn qián gěi nín ma?",
         "Vâng. Tôi chuyển tiền từ ngân hàng cho ông được không ạ?"
        ],
        "r": [
         "可以。轉完告訴我。",
         "Kě yǐ. Zhuǎn wán gào sù wǒ.",
         "Được. Chuyển xong báo tôi."
        ]
       },
       {
        "l": [
         "我搬走的時候，您會還我押金嗎？",
         "Wǒ bān zǒu de shí hòu, nín huì huán wǒ yā jīn ma?",
         "Lúc tôi dọn đi, ông có trả lại tiền cọc cho tôi không ạ?"
        ],
        "r": [
         "房子沒壞，就全部還你。一塊錢都不會少。",
         "Fáng zi méi huài, jiù quán bù huán nǐ. Yí kuài qián dōu bú huì shǎo.",
         "Nhà không hỏng thì trả cô hết. Một đồng cũng không thiếu."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "租期一年，押金兩個月，租金最晚每月五號入帳，逾期我會打電話。有異議嗎？",
       "Zū qí yì nián, yā jīn liǎng ge yuè, zū jīn zuì wǎn měi yuè wǔ hào rù zhàng, yú qí wǒ huì dǎ diàn huà. Yǒu yì yì ma?",
       "Thời hạn một năm, cọc hai tháng, tiền thuê chậm nhất mùng năm mỗi tháng phải vào tài khoản, quá hạn tôi sẽ gọi. Có ý kiến gì không?"
      ],
      "alt": [
       "聽小葉說，你很會討價還價。也罷，一萬一千五。租期一年，押金兩個月，每月五號前入帳。",
       "Tīng Xiǎo Yè shuō, nǐ hěn huì tǎo jià huán jià. Yě bà, yí wàn yì qiān wǔ. Zū qí yì nián, yā jīn liǎng ge yuè, měi yuè wǔ hào qián rù zhàng.",
       "Nghe Tiểu Diệp nói cô rất giỏi mặc cả. Thôi được, mười một nghìn rưỡi. Thời hạn một năm, cọc hai tháng, vào tài khoản trước mùng năm mỗi tháng."
      ],
      "o": [
       {
        "l": [
         "沒有異議，我會設定自動轉帳，免得忘記。",
         "Méi yǒu yì yì, wǒ huì shè dìng zì dòng zhuǎn zhàng, miǎn de wàng jì.",
         "Tôi không có ý kiến, tôi sẽ đặt chuyển khoản tự động để khỏi quên."
        ],
        "r": [
         "自動轉帳。好，省得我打電話。",
         "Zì dòng zhuǎn zhàng. Hǎo, shěng de wǒ dǎ diàn huà.",
         "Chuyển tự động. Tốt, đỡ mất công tôi gọi."
        ]
       },
       {
        "l": [
         "想先跟您確認，押金在什麼情況下會被扣？",
         "Xiǎng xiān gēn nín què rèn, yā jīn zài shén me qíng kuàng xià huì bèi kòu?",
         "Tôi muốn xác nhận trước với ông, tiền cọc sẽ bị trừ trong trường hợp nào ạ?"
        ],
        "r": [
         "人為損壞才扣。房子沒壞，一塊錢都不會少。",
         "Rén wèi sǔn huài cái kòu. Fáng zi méi huài, yí kuài qián dōu bú huì shǎo.",
         "Do người làm hỏng mới trừ. Nhà không hỏng thì một đồng cũng không thiếu."
        ]
       },
       {
        "l": [
         "我沒有異議，因為我不知道這個月有幾號。",
         "Wǒ méi yǒu yì yì, yīn wèi wǒ bù zhī dào zhè ge yuè yǒu jǐ hào.",
         "Tôi không có ý kiến, vì tôi không biết tháng này có mấy ngày."
        ],
        "r": [
         "……每個月都有五號。",
         "… měi ge yuè dōu yǒu wǔ hào.",
         "…Tháng nào cũng có mùng năm."
        ],
        "why": "異議 là ý kiến phản đối. Vế sau không liên quan. Muốn hỏi thêm thì nói 想先跟您確認……"
       }
      ]
     }
    }
   },
   "zb4": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "電費一度五塊，看電表算。",
     "Diàn fèi yí dù wǔ kuài, kàn diàn biǎo suàn.",
     "Tiền điện năm tệ một số, tính theo đồng hồ."
    ],
    "g": "Bàn về tiền điện.",
    "o": [
     {
      "t": "ok",
      "l": [
       "電費可以照台電的帳單算嗎？",
       "Diàn fèi kě yǐ zhào tái diàn de zhàng dān suàn ma?",
       "Tiền điện tính theo hóa đơn của công ty điện lực được không ạ?"
      ],
      "rel": 2,
      "go": "zb5",
      "r": [
       "……你有做功課。好，照帳單算。",
       "… nǐ yǒu zuò gōng kè. Hǎo, zhào zhàng dān suàn.",
       "…Cô có tìm hiểu đấy. Được, tính theo hóa đơn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "那我先拍一下現在的電表，可以嗎？",
       "Nà wǒ xiān pāi yí xià xiàn zài de diàn biǎo, kě yǐ ma?",
       "Vậy tôi chụp đồng hồ điện lúc này trước nhé, được không ạ?"
      ],
      "rel": 1,
      "go": "zb5",
      "r": [
       "好習慣。拍清楚一點。",
       "Hǎo xí guàn. Pāi qīng chu yì diǎn.",
       "Thói quen tốt. Chụp rõ vào."
      ]
     },
     {
      "t": "bad",
      "l": [
       "一度？今天三十度，很熱啊。",
       "Yí dù? Jīn tiān sān shí dù, hěn rè a.",
       "Một độ? Hôm nay ba mươi độ, nóng lắm mà."
      ],
      "rel": 0,
      "r": [
       "我說的是電，不是天氣。",
       "Wǒ shuō de shì diàn, bú shì tiān qì.",
       "Tôi nói điện, không phải thời tiết."
      ],
      "why": "度 dùng cho nhiệt độ, và cũng là \"số\" điện: 一度電."
     }
    ],
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "電費一度五塊錢。",
       "Diàn fèi yí dù wǔ kuài qián.",
       "Tiền điện năm tệ một số."
      ],
      "o": [
       {
        "l": [
         "可以看電力公司的帳單算錢嗎？",
         "Kě yǐ kàn diàn lì gōng sī de zhàng dān suàn qián ma?",
         "Tính tiền theo hóa đơn của công ty điện được không ạ?"
        ],
        "r": [
         "……可以。你很聰明。",
         "… kě yǐ. Nǐ hěn cōng míng.",
         "…Được. Cô thông minh đấy."
        ]
       },
       {
        "l": [
         "我可以先拍電表嗎？",
         "Wǒ kě yǐ xiān pāi diàn biǎo ma?",
         "Tôi chụp đồng hồ điện trước được không ạ?"
        ],
        "r": [
         "可以。拍清楚。",
         "Kě yǐ. Pāi qīng chu.",
         "Được. Chụp cho rõ."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "電費每度五塊，每兩個月結算一次。以前的房客都是這樣算的。",
       "Diàn fèi měi dù wǔ kuài, měi liǎng ge yuè jié suàn yí cì. Yǐ qián de fáng kè dōu shì zhè yàng suàn de.",
       "Tiền điện năm tệ một số, hai tháng tính một lần. Người thuê trước đều tính như thế."
      ],
      "o": [
       {
        "l": [
         "據我了解，每度的價錢不能超過帳單上的平均電價。",
         "Jù wǒ liǎo jiě, měi dù de jià qián bù néng chāo guò zhàng dān shàng de píng jūn diàn jià.",
         "Theo tôi được biết, giá mỗi số không được vượt quá giá điện trung bình trên hóa đơn."
        ],
        "r": [
         "……你查得很仔細。好，以帳單為準。",
         "… nǐ chá de hěn zǎi xì. Hǎo, yǐ zhàng dān wèi zhǔn.",
         "…Cô tra kỹ đấy. Được, lấy hóa đơn làm chuẩn."
        ]
       },
       {
        "l": [
         "那起算的度數，我們今天一起拍照記錄，好嗎？",
         "Nà qǐ suàn de dù shù, wǒ mén jīn tiān yì qǐ pāi zhào jì lù, hǎo ma?",
         "Vậy số điện bắt đầu tính, hôm nay mình cùng chụp ảnh ghi lại nhé?"
        ],
        "r": [
         "好習慣。以後沒得吵。",
         "Hǎo xí guàn. Yǐ hòu méi dé chǎo.",
         "Thói quen tốt. Sau này khỏi cãi."
        ]
       },
       {
        "l": [
         "以前的房客一定很有錢。",
         "Yǐ qián de fáng kè yí dìng hěn yǒu qián.",
         "Người thuê trước chắc giàu lắm."
        ],
        "r": [
         "他有沒有錢，跟電費沒關係。",
         "Tā yǒu méi yǒu qián, gēn diàn fèi méi guān xi.",
         "Anh ta có tiền hay không chẳng liên quan tới tiền điện."
        ],
        "why": "Nói bóng gió không giúp được gì. Hãy hỏi thẳng cách tính: 可以照帳單算嗎？"
       }
      ]
     }
    }
   },
   "zb5": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "東西壞了要先跟我說，不可以自己修。",
     "Dōng xi huài le yào xiān gēn wǒ shuō, bù kě yǐ zì jǐ xiū.",
     "Đồ hỏng phải báo tôi trước, không được tự sửa."
    ],
    "g": "Hỏi ai chịu tiền sửa.",
    "o": [
     {
      "t": "ok",
      "l": [
       "如果冷氣壞了，修理費是誰付？",
       "Rú guǒ lěng qì huài le, xiū lǐ fèi shì shuí fù?",
       "Nếu máy lạnh hỏng thì ai trả tiền sửa ạ?"
      ],
      "rel": 1,
      "go": "zb6",
      "r": [
       "正常用壞的，我付。你弄壞的，你付。",
       "Zhèng cháng yòng huài de, wǒ fù. Nǐ nòng huài de, nǐ fù.",
       "Dùng bình thường mà hỏng, tôi trả. Cô làm hỏng, cô trả."
      ],
      "nat": [
       "冷氣要是壞了，算誰的？",
       "Lěng qì yào shì huài le, suàn shuí de?",
       "算誰的: \"tính cho ai\", hỏi ai chịu tiền, rất đời thường."
      ]
     },
     {
      "t": "ok",
      "l": [
       "好，那可以把這個寫進合約裡嗎？",
       "Hǎo, nà kě yǐ bǎ zhè ge xiě jìn hé yuē lǐ ma?",
       "Vâng, vậy viết điều này vào hợp đồng được không ạ?"
      ],
      "rel": 2,
      "go": "zb6",
      "r": [
       "可以。寫下來，大家都清楚。",
       "Kě yǐ. Xiě xià lái, dà jiā dōu qīng chu.",
       "Được. Viết ra thì ai cũng rõ."
      ]
     },
     {
      "t": "bad",
      "l": [
       "好，我壞了會跟您說。",
       "Hǎo, wǒ huài le huì gēn nín shuō.",
       "Vâng, tôi hỏng thì sẽ báo ông."
      ],
      "rel": 0,
      "r": [
       "你壞了？那要找醫生，不是找我。",
       "Nǐ huài le? Nà yào zhǎo yī shēng, bú shì zhǎo wǒ.",
       "Cô hỏng? Thế thì tìm bác sĩ, đừng tìm tôi."
      ],
      "why": "我壞了 là \"tôi bị hỏng\". Phải nói 東西壞了，我會跟您說."
     }
    ],
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "東西壞了，要打電話給我。",
       "Dōng xi huài le, yào dǎ diàn huà gěi wǒ.",
       "Đồ hỏng thì phải gọi cho tôi."
      ],
      "o": [
       {
        "l": [
         "冷氣壞了，誰要付錢？",
         "Lěng qì huài le, shuí yào fù qián?",
         "Máy lạnh hỏng thì ai phải trả tiền ạ?"
        ],
        "r": [
         "太舊了，壞了，我付。你弄壞的，你付。",
         "Tài jiù le, huài le, wǒ fù. Nǐ nòng huài de, nǐ fù.",
         "Cũ quá mà hỏng thì tôi trả. Cô làm hỏng thì cô trả."
        ]
       },
       {
        "l": [
         "好。這個可以寫在合約上嗎？",
         "Hǎo. Zhè ge kě yǐ xiě zài hé yuē shàng ma?",
         "Vâng. Điều này viết vào hợp đồng được không ạ?"
        ],
        "r": [
         "可以。寫下來比較清楚。",
         "Kě yǐ. Xiě xià lái bǐ jiào qīng chu.",
         "Được. Viết ra cho rõ."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "設備如果故障，務必先通知我。沒經過我同意就找人來修，費用自理。",
       "Shè bèi rú guǒ gù zhàng, wù bì xiān tōng zhī wǒ. Méi jīng guò wǒ tóng yì jiù zhǎo rén lái xiū, fèi yòng zì lǐ.",
       "Thiết bị mà hỏng thì nhất định phải báo tôi trước. Chưa được tôi đồng ý mà gọi người tới sửa thì tự chịu tiền."
      ],
      "o": [
       {
        "l": [
         "自然老化造成的故障，應該是由您負擔吧？",
         "Zì rán lǎo huà zào chéng de gù zhàng, yīng gāi shì yóu nín fù dān ba?",
         "Hỏng do cũ đi tự nhiên thì chắc là ông chịu chứ ạ?"
        ],
        "r": [
         "那當然。人為的，才算你的。",
         "Nà dāng rán. Rén wèi de, cái suàn nǐ de.",
         "Đương nhiên. Do người làm thì mới tính cho cô."
        ]
       },
       {
        "l": [
         "那麼雙方各自負責的範圍，能不能明確寫進合約？",
         "Nà me shuāng fāng gè zì fù zé de fàn wéi, néng bù néng míng què xiě jìn hé yuē?",
         "Vậy phần trách nhiệm của mỗi bên có thể ghi rõ vào hợp đồng không ạ?"
        ],
        "r": [
         "可以。白紙黑字，大家都安心。",
         "Kě yǐ. Bái zhǐ hēi zì, dà jiā dōu ān xīn.",
         "Được. Giấy trắng mực đen, ai cũng yên tâm."
        ]
       },
       {
        "l": [
         "費用自理，就是您自己處理的意思吧？",
         "Fèi yòng zì lǐ, jiù shì nín zì jǐ chǔ lǐ de yì si ba?",
         "\"Phí tự lo\" nghĩa là ông tự xử lý, đúng không ạ?"
        ],
        "r": [
         "不是我。是「你」自己付錢。",
         "Bú shì wǒ. Shì “nǐ” zì jǐ fù qián.",
         "Không phải tôi. Là \"cô\" tự trả tiền."
        ],
        "why": "費用自理 là người làm tự trả tiền. Ở đây là người thuê, không phải chủ nhà."
       }
      ]
     }
    }
   },
   "zb6": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "不能養寵物，也不能太吵。這裡住的多半是老人家。",
     "Bù néng yǎng chǒng wù, yě bù néng tài chǎo. Zhè lǐ zhù de duō bàn shì lǎo rén jiā.",
     "Không được nuôi thú cưng, cũng không được ồn quá. Ở đây phần lớn là người già."
    ],
    "g": "Đáp lại quy định của nhà.",
    "o": [
     {
      "t": "ok",
      "l": [
       "沒問題，我不養寵物，也很早睡。",
       "Méi wèn tí, wǒ bù yǎng chǒng wù, yě hěn zǎo shuì.",
       "Không vấn đề ạ, tôi không nuôi con gì, cũng ngủ sớm."
      ],
      "rel": 1,
      "go": "zb7",
      "r": [
       "嗯。早睡好。",
       "Ēn. Zǎo shuì hǎo.",
       "Ừm. Ngủ sớm là tốt."
      ]
     },
     {
      "t": "ok",
      "l": [
       "了解。那朋友偶爾來過夜，可以嗎？",
       "Liǎo jiě. Nà péng you ǒu ěr lái guò yè, kě yǐ ma?",
       "Tôi hiểu. Vậy thỉnh thoảng bạn tới ngủ lại có được không ạ?"
      ],
      "rel": 1,
      "go": "zb7",
      "r": [
       "一兩天可以。先跟我說一聲。",
       "Yì liǎng tiān kě yǐ. Xiān gēn wǒ shuō yì shēng.",
       "Một hai hôm thì được. Báo tôi trước một tiếng."
      ]
     },
     {
      "t": "bad",
      "l": [
       "為什麼不能養老人家？",
       "Wèi shén me bù néng yǎng lǎo rén jiā?",
       "Sao lại không được nuôi người già ạ?"
      ],
      "rel": 0,
      "r": [
       "……我說的是貓跟狗。",
       "… wǒ shuō de shì māo gēn gǒu.",
       "…Tôi nói mèo với chó."
      ],
      "why": "養寵物 là nuôi thú cưng. Với người già phải nói 照顧老人家."
     }
    ],
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "這裡不可以養貓、養狗，晚上也要安靜。",
       "Zhè lǐ bù kě yǐ yǎng māo, yǎng gǒu, wǎn shàng yě yào ān jìng.",
       "Ở đây không được nuôi mèo, nuôi chó, buổi tối cũng phải yên lặng."
      ],
      "o": [
       {
        "l": [
         "好，我沒有貓，也沒有狗。",
         "Hǎo, wǒ méi yǒu māo, yě méi yǒu gǒu.",
         "Vâng, tôi không có mèo, cũng không có chó."
        ],
        "r": [
         "嗯。很好。",
         "Ēn. Hěn hǎo.",
         "Ừm. Rất tốt."
        ]
       },
       {
        "l": [
         "好。我的朋友可以來玩嗎？",
         "Hǎo. Wǒ de péng you kě yǐ lái wán ma?",
         "Vâng. Bạn tôi tới chơi được không ạ?"
        ],
        "r": [
         "可以。不要太晚。",
         "Kě yǐ. Bú yào tài wǎn.",
         "Được. Đừng muộn quá."
        ]
       },
       {
        "l": [
         "沒問題，我只養一隻小狗。",
         "Méi wèn tí, wǒ zhǐ yǎng yì zhī xiǎo gǒu.",
         "Không vấn đề, tôi chỉ nuôi một con chó nhỏ."
        ],
        "r": [
         "小狗也是狗。",
         "Xiǎo gǒu yě shì gǒu.",
         "Chó nhỏ cũng là chó."
        ],
        "why": "Đã nói không được nuôi chó thì chó nhỏ cũng không được. Đáp: 我沒有養寵物."
       }
      ]
     },
     "B2": {
      "l": [
       "不能養寵物，十點以後請降低音量。這棟樓的住戶大多上了年紀，禁不起吵。",
       "Bù néng yǎng chǒng wù, shí diǎn yǐ hòu qǐng jiàng dī yīn liàng. Zhè dòng lóu de zhù hù dà duō shàng le nián jì, jīn bù qǐ chǎo.",
       "Không được nuôi thú cưng, sau mười giờ xin giảm âm lượng. Người ở tòa này phần lớn đã có tuổi, không chịu được ồn."
      ],
      "o": [
       {
        "l": [
         "您放心，我作息很規律，也會提醒來訪的朋友。",
         "Nín fàng xīn, wǒ zuò xī hěn guī lǜ, yě huì tí xǐng lái fǎng de péng you.",
         "Ông yên tâm, tôi sinh hoạt rất điều độ, cũng sẽ nhắc bạn bè tới chơi."
        ],
        "r": [
         "嗯。希望你說到做到。",
         "Ēn. Xī wàng nǐ shuō dào zuò dào.",
         "Ừm. Mong cô nói được làm được."
        ]
       },
       {
        "l": [
         "我能配合。不過，如果家人來台灣，可以借住幾天嗎？",
         "Wǒ néng pèi hé. Bú guò, rú guǒ jiā rén lái Tái Wān, kě yǐ jiè zhù jǐ tiān ma?",
         "Tôi làm theo được ạ. Nhưng nếu người nhà sang Đài Loan thì ở nhờ vài hôm được không ạ?"
        ],
        "r": [
         "家人可以。事先告訴我，幾個人、住幾天。",
         "Jiā rén kě yǐ. Shì xiān gào sù wǒ, jǐ ge rén, zhù jǐ tiān.",
         "Người nhà thì được. Báo trước cho tôi, mấy người, ở mấy ngày."
        ]
       },
       {
        "l": [
         "上了年紀的人，本來就聽不到吧？",
         "Shàng le nián jì de rén, běn lái jiù tīng bú dào ba?",
         "Người có tuổi thì vốn đâu có nghe thấy gì?"
        ],
        "r": [
         "……這種話，不要在我面前說。",
         "… zhè zhǒng huà, bú yào zài wǒ miàn qián shuō.",
         "…Đừng nói câu đó trước mặt tôi."
        ],
        "why": "Câu này thiếu tôn trọng người già. Hãy hứa giữ yên lặng: 我會注意音量."
       }
      ]
     }
    }
   },
   "zb7": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "沒問題的話，在這裡簽名。",
     "Méi wèn tí de huà, zài zhè lǐ qiān míng.",
     "Không có vấn đề gì thì ký tên vào đây."
    ],
    "g": "Đọc kỹ trước khi ký.",
    "o": [
     {
      "t": "ok",
      "l": [
       "等一下，這一條寫「提早搬走，押金不退」，可以改嗎？",
       "Děng yí xià, zhè yì tiáo xiě “tí zǎo bān zǒu, yā jīn bú tuì”, kě yǐ gǎi ma?",
       "Khoan đã, điều này ghi \"dọn đi sớm không trả cọc\", sửa được không ạ?"
      ],
      "rel": 2,
      "go": "zb8",
      "r": [
       "……可以。改成一個月前通知，最多扣一個月。",
       "… kě yǐ. Gǎi chéng yí ge yuè qián tōng zhī, zuì duō kòu yí ge yuè.",
       "…Được. Sửa thành báo trước một tháng, trừ tối đa một tháng."
      ],
      "nat": [
       "不好意思，第九條我覺得不太合理。",
       "Bù hǎo yì si, dì jiǔ tiáo wǒ jué de bú tài hé lǐ.",
       "不太合理: \"không hợp lý lắm\", phản đối mà vẫn giữ hòa khí."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請等我一下，我想把每一條都看完。",
       "Qǐng děng wǒ yí xià, wǒ xiǎng bǎ měi yì tiáo dōu kàn wán.",
       "Xin đợi tôi một chút, tôi muốn đọc hết từng điều."
      ],
      "rel": 1,
      "go": "zb8",
      "r": [
       "看吧。……第九條？好，那條我改。提早搬，一個月前通知。",
       "Kàn ba.… dì jiǔ tiáo? Hǎo, nà tiáo wǒ gǎi. Tí zǎo bān, yí ge yuè qián tōng zhī.",
       "Đọc đi. …Điều chín à? Được, điều đó tôi sửa. Dọn sớm thì báo trước một tháng."
      ]
     },
     {
      "t": "bad",
      "l": [
       "好，我不用看，我相信您。",
       "Hǎo, wǒ bú yòng kàn, wǒ xiāng xìn nín.",
       "Vâng, tôi không cần đọc, tôi tin ông."
      ],
      "rel": 0,
      "r": [
       "不看就簽？那我說什麼你都要聽囉？",
       "Bú kàn jiù qiān? Nà wǒ shuō shén me nǐ dōu yào tīng luo?",
       "Không đọc mà ký? Thế tôi nói gì cô cũng phải nghe à?"
      ],
      "why": "Tin người là chuyện tốt, nhưng hợp đồng thì phải đọc hết. Nói 我想先看完."
     }
    ],
    "nar": "Ông La đẩy cây bút qua. Ở điều chín có dòng chữ nhỏ: \"提早搬走，押金不退\".",
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "好了，請在這裡寫你的名字。",
       "Hǎo le, qǐng zài zhè lǐ xiě nǐ de míng zì.",
       "Xong rồi, mời cô viết tên vào đây."
      ],
      "o": [
       {
        "l": [
         "等一下，這裡寫「早一點搬走，不還押金」，我覺得不好。",
         "Děng yí xià, zhè lǐ xiě “zǎo yì diǎn bān zǒu, bù huán yā jīn”, wǒ jué de bù hǎo.",
         "Khoan đã, chỗ này ghi \"dọn đi sớm thì không trả cọc\", tôi thấy không ổn ạ."
        ],
        "r": [
         "……好，我改。搬走以前一個月告訴我，就可以。",
         "… hǎo, wǒ gǎi. Bān zǒu yǐ qián yí ge yuè gào sù wǒ, jiù kě yǐ.",
         "…Được, tôi sửa. Trước khi dọn một tháng báo tôi là được."
        ]
       },
       {
        "l": [
         "請等一下，我還沒看完。",
         "Qǐng děng yí xià, wǒ hái méi kàn wán.",
         "Xin đợi một chút, tôi chưa đọc xong ạ."
        ],
        "r": [
         "慢慢看。……第九條我改一下：搬走以前一個月告訴我。",
         "Màn màn kàn.… dì jiǔ tiáo wǒ gǎi yí xià: bān zǒu yǐ qián yí ge yuè gào sù wǒ.",
         "Cứ đọc từ từ. …Điều chín để tôi sửa: trước khi dọn một tháng báo tôi."
        ]
       },
       {
        "l": [
         "好，我不看了，字太多。",
         "Hǎo, wǒ bú kàn le, zì tài duō.",
         "Vâng, tôi không đọc nữa, nhiều chữ quá."
        ],
        "r": [
         "字多，更要看。",
         "Zì duō, gèng yào kàn.",
         "Nhiều chữ thì càng phải đọc."
        ],
        "why": "Chưa đọc xong thì đừng ký. Nói 請等一下，我還沒看完."
       }
      ]
     },
     "B2": {
      "l": [
       "如果都沒有疑問，就請在最後一頁簽名蓋章。",
       "Rú guǒ dōu méi yǒu yí wèn, jiù qǐng zài zuì hòu yí yè qiān míng gài zhāng.",
       "Nếu không còn thắc mắc gì, mời cô ký tên đóng dấu ở trang cuối."
      ],
      "o": [
       {
        "l": [
         "第九條規定提前解約就沒收全部押金，這對我不太公平。",
         "Dì jiǔ tiáo guī dìng tí qián jiě yuē jiù mò shōu quán bù yā jīn, zhè duì wǒ bú tài gōng píng.",
         "Điều chín quy định hủy hợp đồng sớm thì tịch thu toàn bộ tiền cọc, điều này không công bằng với tôi lắm ạ."
        ],
        "r": [
         "……有道理。改成一個月前通知，最多賠一個月租金。",
         "… yǒu dào lǐ. Gǎi chéng yí ge yuè qián tōng zhī, zuì duō péi yí ge yuè zū jīn.",
         "…Có lý. Sửa thành báo trước một tháng, bồi thường tối đa một tháng tiền thuê."
        ]
       },
       {
        "l": [
         "在簽之前，請容許我把附註也逐條看過。",
         "Zài qiān zhī qián, qǐng róng xǔ wǒ bǎ fù zhù yě zhú tiáo kàn guò.",
         "Trước khi ký, xin cho phép tôi xem từng điều cả phần ghi chú ạ."
        ],
        "r": [
         "……你是說第九條的小字吧。好，我改成一個月前通知就行。",
         "… nǐ shì shuō dì jiǔ tiáo de xiǎo zì ba. Hǎo, wǒ gǎi chéng yí ge yuè qián tōng zhī jiù xíng.",
         "…Cô nói dòng chữ nhỏ ở điều chín chứ gì. Được, tôi sửa thành báo trước một tháng là xong."
        ]
       },
       {
        "l": [
         "疑問是沒有，只是我看不懂第九條，不過算了。",
         "Yí wèn shì méi yǒu, zhǐ shì wǒ kàn bù dǒng dì jiǔ tiáo, bú guò suàn le.",
         "Thắc mắc thì không, chỉ là tôi không hiểu điều chín, nhưng mà thôi."
        ],
        "r": [
         "看不懂就是有疑問。問。",
         "Kàn bù dǒng jiù shì yǒu yí wèn. Wèn.",
         "Không hiểu tức là có thắc mắc. Hỏi đi."
        ],
        "why": "Đừng bỏ qua điều mình không hiểu: 請問第九條是什麼意思？"
       }
      ]
     }
    }
   },
   "zb8": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "鑰匙兩把，收好。還有事嗎？",
     "Yào shi liǎng bǎ, shōu hǎo. Hái yǒu shì ma?",
     "Hai chìa khóa, cất kỹ. Còn gì nữa không?"
    ],
    "g": "Giữ lại một bằng chứng cho ngày trả phòng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "搬進來以前，我想把房間都拍下來。",
       "Bān jìn lái yǐ qián, wǒ xiǎng bǎ fáng jiān dōu pāi xià lái.",
       "Trước khi dọn vào, tôi muốn chụp lại cả căn phòng."
      ],
      "rel": 1,
      "go": "zb9",
      "r": [
       "拍。牆角那塊黑的，也拍。",
       "Pāi. Qiáng jiǎo nà kuài hēi de, yě pāi.",
       "Chụp đi. Chỗ đen ở góc tường cũng chụp luôn."
      ],
      "set": "anh"
     },
     {
      "t": "ok",
      "l": [
       "牆角的水漬，可以寫在合約後面嗎？",
       "Qiáng jiǎo de shuǐ zì, kě yǐ xiě zài hé yuē hòu miàn ma?",
       "Vết nước ở góc tường, ghi vào cuối hợp đồng được không ạ?"
      ],
      "rel": 1,
      "go": "zb9",
      "r": [
       "寫吧。我不會佔你便宜。",
       "Xiě ba. Wǒ bú huì zhàn nǐ pián yi.",
       "Ghi đi. Tôi không lợi dụng cô đâu."
      ],
      "set": "ghi"
     },
     {
      "t": "off",
      "l": [
       "沒事了，再見。",
       "Méi shì le, zài jiàn.",
       "Không còn gì ạ, tạm biệt."
      ],
      "rel": 0,
      "r": [
       "就這樣？搬家不留紀錄，以後說不清楚。",
       "Jiù zhè yàng? Bān jiā bù liú jì lù, yǐ hòu shuō bù qīng chu.",
       "Thế thôi à? Dọn vào mà không ghi lại gì, sau này khó nói lắm."
      ],
      "why": "Trước khi ở, nên chụp ảnh hoặc ghi lại chỗ đã hỏng sẵn. Đây là bằng chứng khi đòi cọc."
     }
    ],
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "這是鑰匙，一共兩把。還有問題嗎？",
       "Zhè shì yào shi, yí gòng liǎng bǎ. Hái yǒu wèn tí ma?",
       "Chìa khóa đây, tất cả hai cái. Còn câu hỏi gì không?"
      ],
      "o": [
       {
        "l": [
         "我想先給房間拍照。",
         "Wǒ xiǎng xiān gěi fáng jiān pāi zhào.",
         "Tôi muốn chụp ảnh căn phòng trước ạ."
        ],
        "r": [
         "拍吧。那個黑的地方也要拍。",
         "Pāi ba. Nà ge hēi de dì fāng yě yào pāi.",
         "Chụp đi. Chỗ đen kia cũng phải chụp."
        ]
       },
       {
        "l": [
         "牆上有水的地方，可以寫在合約上嗎？",
         "Qiáng shàng yǒu shuǐ de dì fāng, kě yǐ xiě zài hé yuē shàng ma?",
         "Chỗ tường bị nước, ghi vào hợp đồng được không ạ?"
        ],
        "r": [
         "可以。你寫，我簽名。",
         "Kě yǐ. Nǐ xiě, wǒ qiān míng.",
         "Được. Cô viết, tôi ký tên."
        ]
       },
       {
        "l": [
         "沒有，謝謝，再見。",
         "Méi yǒu, xiè xie, zài jiàn.",
         "Không có ạ, cảm ơn, tạm biệt."
        ],
        "r": [
         "真的沒有？牆上黑黑的，你不想先拍照？",
         "Zhēn de méi yǒu? Qiáng shàng hēi hēi de, nǐ bù xiǎng xiān pāi zhào?",
         "Thật sự không có? Tường đen đen thế kia, cô không muốn chụp ảnh trước à?"
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "兩把鑰匙，請清點。遺失的話，換鎖的費用由你負擔。還有其他事項嗎？",
       "Liǎng bǎ yào shi, qǐng qīng diǎn. Yí shī de huà, huàn suǒ de fèi yòng yóu nǐ fù dān. Hái yǒu qí tā shì xiàng ma?",
       "Hai chìa khóa, mời cô kiểm. Nếu làm mất, phí thay khóa cô chịu. Còn việc gì khác không?"
      ],
      "o": [
       {
        "l": [
         "為了避免日後的爭議，我想先把屋況拍照存證。",
         "Wèi le bì miǎn rì hòu de zhēng yì, wǒ xiǎng xiān bǎ wū kuàng pāi zhào cún zhèng.",
         "Để tránh tranh cãi về sau, tôi muốn chụp ảnh hiện trạng căn phòng làm bằng chứng trước ạ."
        ],
        "r": [
         "應該的。牆角那塊，拍近一點。",
         "Yīng gāi de. Qiáng jiǎo nà kuài, pāi jìn yì diǎn.",
         "Nên thế. Chỗ góc tường ấy, chụp gần vào."
        ]
       },
       {
        "l": [
         "牆角原有的水漬，能不能在合約上加註說明？",
         "Qiáng jiǎo yuán yǒu de shuǐ zì, néng bù néng zài hé yuē shàng jiā zhù shuō míng?",
         "Vết nước có sẵn ở góc tường, có thể ghi chú thêm vào hợp đồng không ạ?"
        ],
        "r": [
         "可以。日期也寫上，我簽名。",
         "Kě yǐ. Rì qí yě xiě shàng, wǒ qiān míng.",
         "Được. Ghi cả ngày vào, tôi ký tên."
        ]
       },
       {
        "l": [
         "沒有了，屋況有問題，我以後再說。",
         "Méi yǒu le, wū kuàng yǒu wèn tí, wǒ yǐ hòu zài shuō.",
         "Không còn ạ, căn phòng có vấn đề gì thì sau này tôi nói."
        ],
        "r": [
         "以後？以後就說不清是誰弄的了。",
         "Yǐ hòu? Yǐ hòu jiù shuō bù qīng shì shuí nòng de le.",
         "Sau này? Sau này thì khó nói rõ ai làm rồi."
        ],
        "why": "屋況 là hiện trạng căn nhà. Phải ghi lại ngay hôm nhận phòng, để sau thì không còn bằng chứng."
       }
      ]
     }
    }
   },
   "zb9": {
    "bg": "quan",
    "who": "wu",
    "mood": "calm",
    "l": [
     "你搬來啦！奶奶煮了綠豆湯，要不要喝？",
     "Nǐ bān lái la! Nǎi nǎi zhǔ le lǜ dòu tāng, yào bú yào hē?",
     "Cháu dọn tới rồi à! Bà nấu chè đậu xanh, uống không?"
    ],
    "g": "Nhận lòng tốt của bà Ngô.",
    "o": [
     {
      "t": "ok",
      "l": [
       "謝謝奶奶！碗我洗好再還您。",
       "Xiè xie nǎi nǎi! Wǎn wǒ xǐ hǎo zài huán nín.",
       "Cháu cảm ơn bà! Bát cháu rửa sạch rồi trả bà ạ."
      ],
      "rel": 1,
      "go": "zbA",
      "r": [
       "不急不急，喝完再說！",
       "Bù jí bù jí, hē wán zài shuō!",
       "Không vội, không vội, uống xong đã!"
      ],
      "nat": [
       "哇，謝謝奶奶，您太客氣了！",
       "Wā, xiè xie nǎi nǎi, nín tài kè qì le!",
       "您太客氣了: câu nhận quà quen thuộc, vừa cảm ơn vừa khiêm tốn."
      ]
     },
     {
      "t": "ok",
      "l": [
       "好香喔！奶奶要不要進來坐一下？",
       "Hǎo xiāng o! Nǎi nǎi yào bú yào jìn lái zuò yí xià?",
       "Thơm quá! Bà có vào ngồi chơi một lát không ạ?"
      ],
      "rel": 2,
      "go": "zbB",
      "r": [
       "你說什麼？……喔，坐！好好好！",
       "Nǐ shuō shén me?… o, zuò! Hǎo hǎo hǎo!",
       "Cháu nói gì cơ? …À, ngồi! Được được được!"
      ]
     },
     {
      "t": "off",
      "l": [
       "不用。",
       "Bú yòng.",
       "Không cần."
      ],
      "rel": 0,
      "r": [
       "喔……不用啊。那奶奶拿回去了。",
       "O… bú yòng a. Nà nǎi nǎi ná huí qù le.",
       "À… không cần à. Thế bà mang về vậy."
      ],
      "why": "Hai chữ này quá cụt với người lớn tuổi. Muốn từ chối: 謝謝奶奶，我剛吃飽."
     }
    ],
    "nar": "Năm giờ chiều. Thùng đồ cuối cùng vừa vào phòng thì có tiếng gõ cửa: cốc, cốc, cốc.",
    "pl": "Hành lang tầng ba",
    "at": [
     6,
     1020
    ],
    "lv": {
     "A2": {
      "l": [
       "你來了！奶奶有綠豆湯，你要喝嗎？",
       "Nǐ lái le! Nǎi nǎi yǒu lǜ dòu tāng, nǐ yào hē ma?",
       "Cháu tới rồi! Bà có chè đậu xanh, cháu uống không?"
      ],
      "o": [
       {
        "l": [
         "謝謝奶奶！我喝完再洗碗。",
         "Xiè xie nǎi nǎi! Wǒ hē wán zài xǐ wǎn.",
         "Cháu cảm ơn bà! Uống xong cháu rửa bát ạ."
        ],
        "r": [
         "好，慢慢喝！",
         "Hǎo, màn màn hē!",
         "Được, uống từ từ thôi!"
        ]
       },
       {
        "l": [
         "謝謝奶奶！請進來坐。",
         "Xiè xie nǎi nǎi! Qǐng jìn lái zuò.",
         "Cháu cảm ơn bà! Mời bà vào ngồi ạ."
        ],
        "r": [
         "你說什麼？……喔，坐！好好好！",
         "Nǐ shuō shén me?… o, zuò! Hǎo hǎo hǎo!",
         "Cháu nói gì cơ? …À, ngồi! Được được được!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "終於搬好啦？奶奶熬了一鍋綠豆湯，天氣這麼熱，來一碗消消暑！",
       "Zhōng yú bān hǎo la? Nǎi nǎi áo le yì guō lǜ dòu tāng, tiān qì zhè me rè, lái yì wǎn xiāo xiāo shǔ!",
       "Dọn xong rồi à? Bà nấu một nồi chè đậu xanh, trời nóng thế này, uống một bát cho mát người!"
      ],
      "o": [
       {
        "l": [
         "您太照顧我了！我喝完把碗洗乾淨，再給您送過去。",
         "Nín tài zhào gù wǒ le! Wǒ hē wán bǎ wǎn xǐ gān jìng, zài gěi nín sòng guò qù.",
         "Bà chăm cháu quá! Cháu uống xong rửa bát sạch rồi mang qua cho bà ạ."
        ],
        "r": [
         "不急不急，碗放著也不會跑！",
         "Bù jí bù jí, wǎn fàng zhe yě bú huì pǎo!",
         "Không vội không vội, cái bát để đó cũng có chạy đâu!"
        ]
       },
       {
        "l": [
         "光聞味道就覺得涼快了！您要不要進來一起喝？",
         "Guāng wén wèi dào jiù jué de liáng kuài le! Nín yào bú yào jìn lái yì qǐ hē?",
         "Chỉ ngửi mùi thôi đã thấy mát rồi! Bà có vào uống cùng cháu không ạ?"
        ],
        "r": [
         "你說什麼？……一起喝？好好好，奶奶去拿碗！",
         "Nǐ shuō shén me?… yì qǐ hē? Hǎo hǎo hǎo, nǎi nǎi qù ná wǎn!",
         "Cháu nói gì cơ? …Uống cùng à? Được được được, bà đi lấy bát!"
        ]
       },
       {
        "l": [
         "不用麻煩，我不習慣跟鄰居來往。",
         "Bú yòng má fan, wǒ bù xí guàn gēn lín jū lái wǎng.",
         "Khỏi phiền ạ, cháu không quen qua lại với hàng xóm."
        ],
        "r": [
         "喔……這樣啊。那奶奶不吵你了。",
         "O… zhè yàng a. Nà nǎi nǎi bù chǎo nǐ le.",
         "À… vậy à. Thế bà không làm phiền cháu nữa."
        ],
        "why": "Câu này đóng sập cửa với một người tốt bụng. Nếu bận: 謝謝奶奶，我晚一點再喝."
       }
      ]
     }
    }
   },
   "zbA": {
    "bg": "quan",
    "who": "wu",
    "mood": "calm",
    "l": [
     "碗還得這麼乾淨！明天奶奶再煮紅豆湯！",
     "Wǎn huán de zhè me gān jìng! Míng tiān nǎi nǎi zài zhǔ hóng dòu tāng!",
     "Bát trả sạch thế này! Mai bà lại nấu chè đậu đỏ!"
    ],
    "end": [
     "Chiếc bát đi qua đi lại",
     "Từ hôm đó, chiếc bát sứ hoa xanh cứ đi qua đi lại giữa hai căn phòng. Chưa lần nào nó đi mà rỗng."
    ],
    "pl": "Hành lang tầng ba",
    "lv": {
     "A2": {
      "l": [
       "碗好乾淨！明天奶奶再煮紅豆湯給你喝！",
       "Wǎn hǎo gān jìng! Míng tiān nǎi nǎi zài zhǔ hóng dòu tāng gěi nǐ hē!",
       "Bát sạch quá! Mai bà nấu chè đậu đỏ cho cháu uống nữa!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "唉呀，你還在碗裡放了水果？你這孩子，比我兒子還貼心！",
       "Āi ya, nǐ hái zài wǎn lǐ fàng le shuǐ guǒ? Nǐ zhè hái zi, bǐ wǒ ér zi hái tiē xīn!",
       "Ôi chao, cháu còn để trái cây trong bát nữa à? Con bé này, còn chu đáo hơn cả con trai bà!"
      ],
      "o": []
     }
    }
   },
   "zbB": {
    "bg": "quan",
    "who": "wu",
    "mood": "calm",
    "l": [
     "這個房間啊，以前是我兒子的書房喔。",
     "Zhè ge fáng jiān a, yǐ qián shì wǒ ér zi de shū fáng o.",
     "Căn phòng này ấy, hồi trước là phòng học của con trai bà đấy."
    ],
    "end": [
     "Phòng học cũ",
     "Bà Ngô vuốt nhẹ khung cửa sổ. Trên mép gỗ có mấy vạch bút chì đo chiều cao, vạch cuối cùng đề năm lớp sáu."
    ],
    "pl": "Phòng cho thuê",
    "at": [
     6,
     1030
    ],
    "lv": {
     "A2": {
      "l": [
       "以前，我兒子在這個房間念書。",
       "Yǐ qián, wǒ ér zi zài zhè ge fáng jiān niàn shū.",
       "Ngày trước, con trai bà học bài ở căn phòng này."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "這間以前是我兒子的書房。他啊，從小就什麼都要算得清清楚楚。",
       "Zhè jiān yǐ qián shì wǒ ér zi de shū fáng. Tā a, cóng xiǎo jiù shén me dōu yào suàn de qīng qīng chu chu.",
       "Phòng này hồi trước là phòng học của con trai bà. Nó ấy à, từ bé cái gì cũng phải tính cho rõ ràng rành mạch."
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
    "簽約",
    "qiān yuē",
    "ký hợp đồng",
    "C1"
   ],
   [
    "房東",
    "fáng dōng",
    "chủ nhà",
    "A2"
   ],
   [
    "證件",
    "zhèng jiàn",
    "giấy tờ tùy thân",
    "C1"
   ],
   [
    "轉帳",
    "zhuǎn zhàng",
    "chuyển khoản",
    "C1"
   ],
   [
    "帳單",
    "zhàng dān",
    "hóa đơn",
    "B2"
   ],
   [
    "修理",
    "xiū lǐ",
    "sửa chữa",
    "B2"
   ],
   [
    "寵物",
    "chǒng wù",
    "thú cưng",
    ""
   ],
   [
    "提早",
    "tí zǎo",
    "sớm hơn dự định",
    "C1"
   ]
  ]
 },
 "thue3": {
  "start": "zc1",
  "nodes": {
   "zc1": {
    "bg": "quan",
    "who": "an",
    "mood": "calm",
    "l": [
     "阿梅？這麼晚了，你怎麼還沒睡？",
     "Ā Méi? Zhè me wǎn le, nǐ zěn me hái méi shuì?",
     "Mai à? Muộn thế này rồi, sao bạn còn chưa ngủ?"
    ],
    "g": "Kể chuyện tiếng ồn.",
    "o": [
     {
      "t": "ok",
      "l": [
       "有人一直在放音樂，我睡不著。",
       "Yǒu rén yì zhí zài fàng yīn lè, wǒ shuì bú zháo.",
       "Có ai cứ bật nhạc suốt, mình không ngủ được."
      ],
      "rel": 1,
      "go": "zc2",
      "r": [
       "現在？都十一點半了耶……",
       "Xiàn zài? Dōu shí yī diǎn bàn le ye…",
       "Bây giờ á? Mười một giờ rưỡi rồi mà…"
      ],
      "nat": [
       "不知道誰在放音樂，吵得我睡不著。",
       "Bù zhī dào shuí zài fàng yīn lè, chǎo de wǒ shuì bú zháo.",
       "吵得我睡不著: ồn tới mức mình không ngủ được."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我被吵醒了，好像是樓上的聲音。",
       "Wǒ bèi chǎo xǐng le, hǎo xiàng shì lóu shàng de shēng yīn.",
       "Mình bị ồn làm tỉnh, hình như là tiếng ở trên lầu."
      ],
      "rel": 1,
      "go": "zc2",
      "r": [
       "樓上啊……那個，你知道是誰住的嗎？",
       "Lóu shàng a… nà ge, nǐ zhī dào shì shuí zhù de ma?",
       "Trên lầu à… À, bạn có biết ai ở đó không?"
      ]
     },
     {
      "t": "bad",
      "l": [
       "因為我睡著了。",
       "Yīn wèi wǒ shuì zháo le.",
       "Vì mình ngủ mất rồi."
      ],
      "rel": 0,
      "r": [
       "咦？睡著了……還可以傳訊息嗎？",
       "Yí? Shuì zháo le… hái kě yǐ chuán xùn xī ma?",
       "Ơ? Ngủ mất rồi… mà vẫn nhắn tin được à?"
      ],
      "why": "睡著 là đã ngủ được. Không ngủ được là 睡不著."
     }
    ],
    "nar": "Đêm thứ ba ở phòng mới. Đúng mười một giờ, có tiếng nhạc cũ vọng vào phòng bạn.",
    "pl": "Tin nhắn",
    "at": [
     5,
     1410
    ],
    "lv": {
     "A2": {
      "l": [
       "阿梅，已經很晚了，你怎麼不睡覺？",
       "Ā Méi, yǐ jīng hěn wǎn le, nǐ zěn me bú shuì jué?",
       "Mai ơi, muộn lắm rồi, sao bạn không ngủ?"
      ],
      "o": [
       {
        "l": [
         "外面有音樂，太大聲了。",
         "Wài miàn yǒu yīn lè, tài dà shēng le.",
         "Bên ngoài có nhạc, to quá."
        ],
        "r": [
         "現在嗎？都十一點半了耶……",
         "Xiàn zài ma? Dōu shí yī diǎn bàn le ye…",
         "Bây giờ á? Mười một giờ rưỡi rồi mà…"
        ]
       },
       {
        "l": [
         "我聽到樓上有聲音。",
         "Wǒ tīng dào lóu shàng yǒu shēng yīn.",
         "Mình nghe thấy trên lầu có tiếng động."
        ],
        "r": [
         "樓上啊……你認識他們嗎？",
         "Lóu shàng a… nǐ rèn shì tā mén ma?",
         "Trên lầu à… Bạn có quen họ không?"
        ]
       },
       {
        "l": [
         "因為我已經睡覺了。",
         "Yīn wèi wǒ yǐ jīng shuì jué le.",
         "Vì mình ngủ rồi."
        ],
        "r": [
         "咦？你在睡覺……可是你在傳訊息耶。",
         "Yí? Nǐ zài shuì jué… kě shì nǐ zài chuán xùn xī ye.",
         "Ơ? Bạn đang ngủ… nhưng bạn đang nhắn tin mà."
        ],
        "why": "Đang nhắn tin tức là chưa ngủ. Nói lý do: 太吵了，我睡不著."
       }
      ]
     },
     "B2": {
      "l": [
       "阿梅？你平常不是十點就睡了嗎？該不會又在加班吧？",
       "Ā Méi? Nǐ píng cháng bú shì shí diǎn jiù shuì le ma? Gāi bú huì yòu zài jiā bān ba?",
       "Mai à? Bình thường mười giờ bạn đã ngủ rồi mà? Chẳng lẽ lại tăng ca à?"
      ],
      "o": [
       {
        "l": [
         "不是，是有人半夜放老歌，害我翻來覆去睡不著。",
         "Bú shì, shì yǒu rén bàn yè fàng lǎo gē, hài wǒ fān lái fù qù shuì bú zháo.",
         "Không, có người nửa đêm bật nhạc xưa, làm mình trằn trọc không ngủ được."
        ],
        "r": [
         "半夜放老歌……那個，聽起來有點可怕耶。",
         "Bàn yè fàng lǎo gē… nà ge, tīng qǐ lái yǒu diǎn kě pà ye.",
         "Nửa đêm bật nhạc xưa… À, nghe hơi đáng sợ đấy."
        ]
       },
       {
        "l": [
         "連續三天了，每到十一點就有音樂，我猜是樓上。",
         "Lián xù sān tiān le, měi dào shí yī diǎn jiù yǒu yīn lè, wǒ cāi shì lóu shàng.",
         "Ba ngày liên tiếp rồi, cứ tới mười một giờ là có nhạc, mình đoán là tầng trên."
        ],
        "r": [
         "三天啊……那個，你確定是樓上嗎？",
         "Sān tiān a… nà ge, nǐ què dìng shì lóu shàng ma?",
         "Ba ngày à… À, bạn chắc là tầng trên không?"
        ]
       },
       {
        "l": [
         "對，我在加油站。",
         "Duì, wǒ zài jiā yóu zhàn.",
         "Ừ, mình đang ở trạm xăng."
        ],
        "r": [
         "咦？我是說「加班」，不是「加油」……",
         "Yí? Wǒ shì shuō “jiā bān”, bú shì “jiā yóu”…",
         "Ơ? Mình nói \"tăng ca\", không phải \"đổ xăng\"…"
        ],
        "why": "加班 là làm thêm giờ, 加油 là đổ xăng hoặc cố lên."
       }
      ]
     }
    }
   },
   "zc2": {
    "bg": "quan",
    "who": "an",
    "mood": "calm",
    "l": [
     "那個……要不要先跟鄰居好好說？我第一次也很緊張。",
     "Nà ge… yào bú yào xiān gēn lín jū hǎo hǎo shuō? Wǒ dì yī cì yě hěn jǐn zhāng.",
     "À… hay là nói chuyện tử tế với hàng xóm trước? Lần đầu mình cũng hồi hộp lắm."
    ],
    "g": "Quyết định sẽ làm gì.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，我明天去樓上問問看。",
       "Hǎo, wǒ míng tiān qù lóu shàng wèn wen kàn.",
       "Ừ, mai mình lên lầu hỏi thử xem."
      ],
      "rel": 1,
      "go": "zc3",
      "r": [
       "嗯！加油。說的時候記得笑一下。",
       "Ēn! Jiā yóu. Shuō de shí hòu jì de xiào yí xià.",
       "Ừ! Cố lên. Lúc nói nhớ cười một chút."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我怕吵架，不知道怎麼開口。",
       "Wǒ pà chǎo jià, bù zhī dào zěn me kāi kǒu.",
       "Mình sợ cãi nhau, không biết mở lời thế nào."
      ],
      "rel": 2,
      "go": "zc3",
      "r": [
       "先說「不好意思」，再說你的感覺，就不像罵人了。",
       "Xiān shuō “bù hǎo yì si”, zài shuō nǐ de gǎn jué, jiù bú xiàng mà rén le.",
       "Nói \"ngại quá\" trước, rồi nói cảm giác của bạn, thì không giống mắng người."
      ]
     },
     {
      "t": "off",
      "l": [
       "我現在就上去罵他！",
       "Wǒ xiàn zài jiù shàng qù mà tā!",
       "Mình lên mắng họ ngay bây giờ!"
      ],
      "rel": 0,
      "r": [
       "現在？等、等一下……你先喝杯水好不好？",
       "Xiàn zài? Děng, děng yí xià… nǐ xiān hē bēi shuǐ hǎo bù hǎo?",
       "Bây giờ á? Khoan, khoan đã… bạn uống cốc nước trước được không?"
      ],
      "why": "Đi mắng lúc nửa đêm chỉ làm to chuyện. Để hôm sau rồi hỏi nhẹ nhàng: 不好意思，想問一下……"
     }
    ],
    "pl": "Tin nhắn",
    "lv": {
     "A2": {
      "l": [
       "那個……你可以去跟他說，要客氣一點。",
       "Nà ge… nǐ kě yǐ qù gēn tā shuō, yào kè qì yì diǎn.",
       "À… bạn có thể tới nói với họ, nhẹ nhàng một chút."
      ],
      "o": [
       {
        "l": [
         "好，我明天去樓上問他。",
         "Hǎo, wǒ míng tiān qù lóu shàng wèn tā.",
         "Ừ, mai mình lên lầu hỏi họ."
        ],
        "r": [
         "嗯！加油！",
         "Ēn! Jiā yóu!",
         "Ừ! Cố lên!"
        ]
       },
       {
        "l": [
         "我有一點怕，要怎麼說？",
         "Wǒ yǒu yì diǎn pà, yào zěn me shuō?",
         "Mình hơi sợ, phải nói thế nào?"
        ],
        "r": [
         "先說「不好意思」，再慢慢說。",
         "Xiān shuō “bù hǎo yì si”, zài màn màn shuō.",
         "Nói \"ngại quá\" trước, rồi nói từ từ."
        ]
       },
       {
        "l": [
         "我不客氣，我現在就去！",
         "Wǒ bú kè qì, wǒ xiàn zài jiù qù!",
         "Mình không khách sáo đâu, mình đi ngay bây giờ!"
        ],
        "r": [
         "等、等一下……你先喝水好不好？",
         "Děng, děng yí xià… nǐ xiān hē shuǐ hǎo bù hǎo?",
         "Khoan, khoan đã… bạn uống nước trước được không?"
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "那個……與其一直忍耐，不如好好溝通。不過，講話的方式很重要。",
       "Nà ge… yǔ qí yì zhí rěn nài, bù rú hǎo hǎo gōu tōng. Bú guò, jiǎng huà de fāng shì hěn zhòng yào.",
       "À… thay vì cứ nhịn mãi, chi bằng nói chuyện tử tế. Có điều cách nói rất quan trọng."
      ],
      "o": [
       {
        "l": [
         "你說得對，明天我先去打個招呼，再慢慢提這件事。",
         "Nǐ shuō de duì, míng tiān wǒ xiān qù dǎ ge zhāo hū, zài màn màn tí zhè jiàn shì.",
         "Bạn nói đúng, mai mình tới chào hỏi trước rồi từ từ nhắc chuyện này."
        ],
        "r": [
         "嗯！先認識，就比較好說話了。",
         "Ēn! Xiān rèn shì, jiù bǐ jiào hǎo shuō huà le.",
         "Ừ! Quen nhau trước thì dễ nói hơn."
        ]
       },
       {
        "l": [
         "我怕話說重了，以後見面會尷尬。",
         "Wǒ pà huà shuō zhòng le, yǐ hòu jiàn miàn huì gān gà.",
         "Mình sợ nói nặng lời, sau này gặp nhau sẽ ngại."
        ],
        "r": [
         "那就說你的感受，不要說他的錯。我是這樣學的。",
         "Nà jiù shuō nǐ de gǎn shòu, bú yào shuō tā de cuò. Wǒ shì zhè yàng xué de.",
         "Vậy thì nói cảm giác của bạn, đừng nói lỗi của họ. Mình học được như thế."
        ]
       },
       {
        "l": [
         "溝通沒用，我直接報警比較快。",
         "Gōu tōng méi yòng, wǒ zhí jiē bào jǐng bǐ jiào kuài.",
         "Nói chuyện vô ích, mình báo cảnh sát luôn cho nhanh."
        ],
        "r": [
         "報警？那個……你們都還沒見過面耶。",
         "Bào jǐng? Nà ge… nǐ mén dōu hái méi jiàn guò miàn ye.",
         "Báo cảnh sát? À… hai người còn chưa gặp nhau mà."
        ],
        "why": "Báo cảnh sát là bước sau cùng. Lần đầu nên gõ cửa nói chuyện."
       }
      ]
     }
    }
   },
   "zc3": {
    "bg": "quan",
    "who": "kai",
    "mood": "calm",
    "l": [
     "誰啊？……喔，你是樓下新搬來的？",
     "Shuí a?… o, nǐ shì lóu xià xīn bān lái de?",
     "Ai đấy? …Ồ, bạn là người mới dọn tới tầng dưới à?"
    ],
    "g": "Chào và mở lời.",
    "o": [
     {
      "t": "ok",
      "l": [
       "你好，我住三樓。不好意思，想問你一件事。",
       "Nǐ hǎo, wǒ zhù sān lóu. Bù hǎo yì si, xiǎng wèn nǐ yí jiàn shì.",
       "Chào bạn, mình ở tầng ba. Ngại quá, mình muốn hỏi bạn một chuyện."
      ],
      "rel": 1,
      "go": "zc4",
      "r": [
       "問啊問啊，不用這麼客氣！",
       "Wèn a wèn a, bú yòng zhè me kè qì!",
       "Hỏi đi hỏi đi, khỏi khách sáo thế!"
      ],
      "nat": [
       "不好意思打擾了，我是住樓下的阿梅。",
       "Bù hǎo yì si dǎ rǎo le, wǒ shì zhù lóu xià de Ā Méi.",
       "我是住樓下的……: cách tự giới thiệu với hàng xóm."
      ]
     },
     {
      "t": "ok",
      "l": [
       "早安，我叫阿梅。現在方便說話嗎？",
       "Zǎo ān, wǒ jiào Ā Méi. Xiàn zài fāng biàn shuō huà ma?",
       "Chào buổi sáng, mình là Mai. Giờ bạn tiện nói chuyện không?"
      ],
      "rel": 1,
      "go": "zc4",
      "r": [
       "方便！我叫阿凱，剛起床，別嚇到。",
       "Fāng biàn! Wǒ jiào Ā Kǎi, gāng qǐ chuáng, bié xià dào.",
       "Tiện! Mình là A Khải, vừa ngủ dậy, đừng hoảng nhé."
      ]
     },
     {
      "t": "bad",
      "l": [
       "對，我是樓下。",
       "Duì, wǒ shì lóu xià.",
       "Đúng, tôi là tầng dưới."
      ],
      "rel": 0,
      "r": [
       "你是「樓下」？哈哈，我是「樓上」！",
       "Nǐ shì “lóu xià”? Hā hā, wǒ shì “lóu shàng”!",
       "Bạn là \"tầng dưới\"? Ha ha, mình là \"tầng trên\"!"
      ],
      "why": "Nói nơi ở phải có 住: 我住樓下."
     }
    ],
    "nar": "Sáng thứ Bảy. Người mở cửa cầm một đôi dùi trống.",
    "pl": "Cửa nhà tầng bốn",
    "at": [
     6,
     600
    ],
    "lv": {
     "A2": {
      "l": [
       "你是誰？……喔，你住樓下，對不對？",
       "Nǐ shì shuí?… o, nǐ zhù lóu xià, duì bú duì?",
       "Bạn là ai? …Ồ, bạn ở tầng dưới, đúng không?"
      ],
      "o": [
       {
        "l": [
         "對，我住三樓。我想問你一件事。",
         "Duì, wǒ zhù sān lóu. Wǒ xiǎng wèn nǐ yí jiàn shì.",
         "Đúng, mình ở tầng ba. Mình muốn hỏi bạn một chuyện."
        ],
        "r": [
         "好啊，你問！",
         "Hǎo a, nǐ wèn!",
         "Được chứ, bạn hỏi đi!"
        ]
       },
       {
        "l": [
         "對，我叫阿梅。你現在忙嗎？",
         "Duì, wǒ jiào Ā Méi. Nǐ xiàn zài máng ma?",
         "Đúng, mình tên Mai. Giờ bạn bận không?"
        ],
        "r": [
         "不忙！我叫阿凱，剛起床！",
         "Bù máng! Wǒ jiào Ā Kǎi, gāng qǐ chuáng!",
         "Không bận! Mình là A Khải, vừa ngủ dậy!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "誰啊，一大早的……喔！你就是那個新搬來的鄰居？抱歉抱歉，我頭髮很亂。",
       "Shuí a, yí dà zǎo de… o! Nǐ jiù shì nà ge xīn bān lái de lín jū? Bào qiàn bào qiàn, wǒ tóu fà hěn luàn.",
       "Ai đấy, sáng sớm thế… Ồ! Bạn là hàng xóm mới dọn tới à? Xin lỗi xin lỗi, tóc mình rối quá."
      ],
      "o": [
       {
        "l": [
         "不好意思，吵醒你了嗎？我有件小事想請教你。",
         "Bù hǎo yì si, chǎo xǐng nǐ le ma? Wǒ yǒu jiàn xiǎo shì xiǎng qǐng jiào nǐ.",
         "Ngại quá, mình làm bạn thức giấc à? Mình có chuyện nhỏ muốn hỏi bạn."
        ],
        "r": [
         "沒事沒事，反正也該起床了！",
         "Méi shì méi shì, fǎn zhèng yě gāi qǐ chuáng le!",
         "Không sao không sao, đằng nào cũng tới giờ dậy rồi!"
        ]
       },
       {
        "l": [
         "別在意。我住你正下方，早就該來打個招呼了。",
         "Bié zài yì. Wǒ zhù nǐ zhèng xià fāng, zǎo jiù gāi lái dǎ ge zhāo hū le.",
         "Đừng bận tâm. Mình ở ngay dưới phòng bạn, đáng ra phải tới chào từ sớm."
        ],
        "r": [
         "太客氣了吧！我叫阿凱，以後缺什麼就上來借！",
         "Tài kè qì le ba! Wǒ jiào Ā Kǎi, yǐ hòu quē shén me jiù shàng lái jiè!",
         "Khách sáo quá đi! Mình là A Khải, sau này thiếu gì cứ lên mượn!"
        ]
       },
       {
        "l": [
         "你的頭髮真的很亂，應該去剪。",
         "Nǐ de tóu fà zhēn de hěn luàn, yīng gāi qù jiǎn.",
         "Tóc bạn rối thật đấy, nên đi cắt đi."
        ],
        "r": [
         "呃……我們才剛認識耶。",
         "È… wǒ mén cái gāng rèn shì ye.",
         "Ờ… mình vừa mới quen nhau mà."
        ],
        "why": "Người ta tự chê mình là để xã giao. Đáp nhẹ: 別在意 hoặc 沒關係."
       }
      ]
     }
    }
   },
   "zc4": {
    "bg": "quan",
    "who": "kai",
    "mood": "calm",
    "l": [
     "真的假的？我吵到你了？",
     "Zhēn de jiǎ de? Wǒ chǎo dào nǐ le?",
     "Thật hay đùa đấy? Mình làm ồn bạn à?"
    ],
    "g": "Nói về tiếng ồn mà không buộc tội.",
    "o": [
     {
      "t": "ok",
      "l": [
       "晚上十一點以後，我常常聽到音樂的聲音。",
       "Wǎn shàng shí yī diǎn yǐ hòu, wǒ cháng cháng tīng dào yīn lè de shēng yīn.",
       "Sau mười một giờ đêm, mình hay nghe thấy tiếng nhạc."
      ],
      "rel": 1,
      "go": "zc5",
      "r": [
       "十一點？等等，不對喔！",
       "Shí yī diǎn? Děng děng, bú duì o!",
       "Mười một giờ? Khoan, không đúng nhé!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "我不確定是不是你，所以想先問問看。",
       "Wǒ bú què dìng shì bú shì nǐ, suǒ yǐ xiǎng xiān wèn wen kàn.",
       "Mình không chắc có phải bạn không, nên muốn hỏi trước."
      ],
      "rel": 2,
      "go": "zc5",
      "r": [
       "哇，你人也太好了吧。不過，不是我耶。",
       "Wā, nǐ rén yě tài hǎo le ba. Bú guò, bú shì wǒ ye.",
       "Ôi, bạn tử tế quá đi. Nhưng mà không phải mình đâu."
      ]
     },
     {
      "t": "bad",
      "l": [
       "對，你這個人很吵。",
       "Duì, nǐ zhè ge rén hěn chǎo.",
       "Đúng, con người bạn ồn ào lắm."
      ],
      "rel": 0,
      "r": [
       "欸欸欸，我們才認識一分鐘耶！",
       "Èi èi èi, wǒ mén cái rèn shì yì fēn zhōng ye!",
       "Ê ê ê, mình mới quen nhau một phút thôi mà!"
      ],
      "why": "Câu này chê con người chứ không nói sự việc. Nói lúc nào, nghe thấy gì: 晚上十一點以後……"
     }
    ],
    "pl": "Cửa nhà tầng bốn",
    "lv": {
     "A2": {
      "l": [
       "什麼事？我太吵了嗎？",
       "Shén me shì? Wǒ tài chǎo le ma?",
       "Chuyện gì thế? Mình ồn quá à?"
      ],
      "o": [
       {
        "l": [
         "晚上十一點，我聽到音樂。",
         "Wǎn shàng shí yī diǎn, wǒ tīng dào yīn lè.",
         "Mười một giờ đêm mình nghe thấy tiếng nhạc."
        ],
        "r": [
         "十一點？不對喔！",
         "Shí yī diǎn? Bú duì o!",
         "Mười một giờ? Không đúng nhé!"
        ]
       },
       {
        "l": [
         "我不知道是誰，所以來問你。",
         "Wǒ bù zhī dào shì shuí, suǒ yǐ lái wèn nǐ.",
         "Mình không biết là ai, nên tới hỏi bạn."
        ],
        "r": [
         "你人真好。可是，不是我耶。",
         "Nǐ rén zhēn hǎo. Kě shì, bú shì wǒ ye.",
         "Bạn tốt bụng thật. Nhưng không phải mình đâu."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "看你的表情，該不會是我打鼓吵到你了吧？真的假的？",
       "Kàn nǐ de biǎo qíng, gāi bú huì shì wǒ dǎ gǔ chǎo dào nǐ le ba? Zhēn de jiǎ de?",
       "Nhìn vẻ mặt bạn, chẳng lẽ mình đánh trống làm ồn bạn à? Thật hay đùa đấy?"
      ],
      "o": [
       {
        "l": [
         "這幾天過了十一點，總會傳來音樂聲，我有點睡不好。",
         "Zhè jǐ tiān guò le shí yī diǎn, zǒng huì chuán lái yīn lè shēng, wǒ yǒu diǎn shuì bù hǎo.",
         "Mấy hôm nay quá mười một giờ là lại có tiếng nhạc vọng tới, mình ngủ không ngon lắm."
        ],
        "r": [
         "過了十一點？等等，時間對不起來啊！",
         "Guò le shí yī diǎn? Děng děng, shí jiān duì bù qǐ lái a!",
         "Quá mười một giờ? Khoan, giờ giấc không khớp mà!"
        ]
       },
       {
        "l": [
         "我也不敢肯定，所以想先聽聽你的說法。",
         "Wǒ yě bù gǎn kěn dìng, suǒ yǐ xiǎng xiān tīng ting nǐ de shuō fǎ.",
         "Mình cũng không dám chắc, nên muốn nghe bạn nói trước."
        ],
        "r": [
         "哇，你也太講道理了吧！可是真的不是我。",
         "Wā, nǐ yě tài jiǎng dào lǐ le ba! Kě shì zhēn de bú shì wǒ.",
         "Ôi, bạn biết điều quá đi! Nhưng thật sự không phải mình."
        ]
       },
       {
        "l": [
         "除了你，還會有誰這麼沒水準？",
         "Chú le nǐ, hái huì yǒu shuí zhè me méi shuǐ zhǔn?",
         "Ngoài bạn ra thì còn ai thiếu ý thức thế này?"
        ],
        "r": [
         "欸欸欸，話不能這樣講吧！",
         "Èi èi èi, huà bù néng zhè yàng jiǎng ba!",
         "Ê ê ê, không thể nói thế được đâu nhé!"
        ],
        "why": "沒水準 là lời chê nặng (thiếu ý thức). Chưa chắc chắn thì chỉ nên tả sự việc."
       }
      ]
     }
    }
   },
   "zc5": {
    "bg": "quan",
    "who": "kai",
    "mood": "calm",
    "l": [
     "我打的是電子鼓，都戴耳機。而且十一點，我在便利商店上班！",
     "Wǒ dǎ de shì diàn zi gǔ, dōu dài ěr jī. Ér qiě shí yī diǎn, wǒ zài biàn lì shāng diàn shàng bān!",
     "Mình đánh trống điện tử, lúc nào cũng đeo tai nghe. Mà mười một giờ thì mình đang làm ở cửa hàng tiện lợi!"
    ],
    "g": "Bạn đã hiểu lầm. Sửa thế nào?",
    "o": [
     {
      "t": "ok",
      "l": [
       "啊，是我誤會你了，真的很抱歉。",
       "A, shì wǒ wù huì nǐ le, zhēn de hěn bào qiàn.",
       "A, là mình hiểu lầm bạn, thật sự xin lỗi."
      ],
      "rel": 2,
      "go": "zc6",
      "r": [
       "沒事沒事！換成我，我也會先懷疑打鼓的。",
       "Méi shì méi shì! Huàn chéng wǒ, wǒ yě huì xiān huái yí dǎ gǔ de.",
       "Không sao không sao! Là mình thì mình cũng nghi thằng đánh trống trước."
      ],
      "nat": [
       "抱歉抱歉，我搞錯了。",
       "Bào qiàn bào qiàn, wǒ gǎo cuò le.",
       "搞錯了: nhầm rồi, cách nhận lỗi thoải mái giữa người trẻ."
      ]
     },
     {
      "t": "ok",
      "l": [
       "那你有沒有聽到什麼聲音？",
       "Nà nǐ yǒu méi yǒu tīng dào shén me shēng yīn?",
       "Vậy bạn có nghe thấy tiếng gì không?"
      ],
      "rel": 1,
      "go": "zc6",
      "r": [
       "有！放假的時候聽過，好像是老歌，從你們那層來的。",
       "Yǒu! Fàng jià de shí hòu tīng guò, hǎo xiàng shì lǎo gē, cóng nǐ mén nà céng lái de.",
       "Có! Hôm nghỉ mình từng nghe, hình như là nhạc xưa, từ tầng của bạn đấy."
      ]
     },
     {
      "t": "bad",
      "l": [
       "你不要騙我，一定是你。",
       "Nǐ bú yào piàn wǒ, yí dìng shì nǐ.",
       "Đừng lừa tôi, chắc chắn là bạn."
      ],
      "rel": 0,
      "r": [
       "真的不是我啦！你看，我的班表。",
       "Zhēn de bú shì wǒ la! Nǐ kàn, wǒ de bān biǎo.",
       "Thật sự không phải mình mà! Bạn xem, lịch làm của mình đây."
      ],
      "why": "Chưa có bằng chứng mà nói 一定是你 thì dễ mất lòng. Khi sai, nói 是我誤會了."
     }
    ],
    "pl": "Cửa nhà tầng bốn",
    "lv": {
     "A2": {
      "l": [
       "我打鼓的時候都用耳機。晚上十一點，我在上班！",
       "Wǒ dǎ gǔ de shí hòu dōu yòng ěr jī. Wǎn shàng shí yī diǎn, wǒ zài shàng bān!",
       "Lúc đánh trống mình đều dùng tai nghe. Mười một giờ đêm thì mình đang đi làm!"
      ],
      "o": [
       {
        "l": [
         "對不起，我弄錯了。",
         "Duì bù qǐ, wǒ nòng cuò le.",
         "Xin lỗi, mình nhầm rồi."
        ],
        "r": [
         "沒事沒事！很多人都這樣想！",
         "Méi shì méi shì! Hěn duō rén dōu zhè yàng xiǎng!",
         "Không sao không sao! Nhiều người cũng nghĩ thế!"
        ]
       },
       {
        "l": [
         "那你有聽到音樂嗎？",
         "Nà nǐ yǒu tīng dào yīn lè ma?",
         "Vậy bạn có nghe thấy nhạc không?"
        ],
        "r": [
         "有！好像是從三樓來的！",
         "Yǒu! Hǎo xiàng shì cóng sān lóu lái de!",
         "Có! Hình như là từ tầng ba!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "拜託，我練的是電子鼓，外面根本聽不到。再說，十一點我都在便利商店搬貨！",
       "Bài tuō, wǒ liàn de shì diàn zi gǔ, wài miàn gēn běn tīng bú dào. Zài shuō, shí yī diǎn wǒ dōu zài biàn lì shāng diàn bān huò!",
       "Trời ơi, mình tập trống điện tử, bên ngoài hoàn toàn không nghe thấy. Vả lại mười một giờ mình toàn đang bê hàng ở cửa hàng tiện lợi!"
      ],
      "o": [
       {
        "l": [
         "原來是我錯怪你了，實在很過意不去。",
         "Yuán lái shì wǒ cuò guài nǐ le, shí zài hěn guò yì bú qù.",
         "Hóa ra mình trách nhầm bạn, thật sự áy náy quá."
        ],
        "r": [
         "沒事沒事！請我喝罐咖啡就原諒你！",
         "Méi shì méi shì! Qǐng wǒ hē guàn kā fēi jiù yuán liàng nǐ!",
         "Không sao không sao! Mời mình lon cà phê là tha!"
        ]
       },
       {
        "l": [
         "這樣說來，聲音另有來源。你自己有聽過嗎？",
         "Zhè yàng shuō lái, shēng yīn lìng yǒu lái yuán. Nǐ zì jǐ yǒu tīng guò ma?",
         "Nói vậy thì tiếng đó từ chỗ khác. Bản thân bạn có nghe thấy bao giờ chưa?"
        ],
        "r": [
         "有！放假那天聽過，是老歌，從你們那層傳上來的！",
         "Yǒu! Fàng jià nà tiān tīng guò, shì lǎo gē, cóng nǐ mén nà céng chuán shàng lái de!",
         "Có! Hôm nghỉ mình nghe rồi, là nhạc xưa, từ tầng của bạn vọng lên!"
        ]
       },
       {
        "l": [
         "誰知道你說的是真是假。",
         "Shuí zhī dào nǐ shuō de shì zhēn shì jiǎ.",
         "Ai biết bạn nói thật hay giả."
        ],
        "r": [
         "真的啦！不信你去問店長！",
         "Zhēn de la! Bú xìn nǐ qù wèn diàn zhǎng!",
         "Thật mà! Không tin thì hỏi cửa hàng trưởng đi!"
        ],
        "why": "Bạn ấy đã giải thích rõ mà vẫn nghi thì dễ mất lòng. Nhận lỗi: 是我錯怪你了."
       }
      ]
     }
    }
   },
   "zc6": {
    "bg": "quan",
    "who": "kai",
    "mood": "calm",
    "l": [
     "不然今天晚上你仔細聽，看聲音是從哪裡來的。",
     "Bù rán jīn tiān wǎn shàng nǐ zǎi xì tīng, kàn shēng yīn shì cóng nǎ lǐ lái de.",
     "Hay là tối nay bạn nghe kỹ xem tiếng đó từ đâu tới."
    ],
    "g": "Nhận lời làm thám tử.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，我一聽到就傳訊息給你。",
       "Hǎo, wǒ yì tīng dào jiù chuán xùn xī gěi nǐ.",
       "Được, vừa nghe thấy là mình nhắn bạn ngay."
      ],
      "rel": 1,
      "go": "zc7",
      "r": [
       "讚！三樓偵探，靠你了！",
       "Zàn! Sān lóu zhēn tàn, kào nǐ le!",
       "Tuyệt! Thám tử tầng ba, trông vào bạn đấy!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "會不會是隔壁？可是隔壁只住了一位奶奶。",
       "Huì bú huì shì gé bì? Kě shì gé bì zhǐ zhù le yí wèi nǎi nǎi.",
       "Liệu có phải phòng bên không? Nhưng bên đó chỉ có một bà cụ ở."
      ],
      "rel": 2,
      "go": "zc7",
      "r": [
       "奶奶開演唱會？真的假的！",
       "Nǎi nǎi kāi yǎn chàng huì? Zhēn de jiǎ de!",
       "Bà cụ mở liveshow? Thật hay đùa vậy!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我是從越南來的。",
       "Wǒ shì cóng Yuè Nán lái de.",
       "Mình từ Việt Nam tới."
      ],
      "rel": 0,
      "r": [
       "哈哈，我是說「聲音」從哪裡來啦！",
       "Hā hā, wǒ shì shuō “shēng yīn” cóng nǎ lǐ lái la!",
       "Ha ha, mình nói \"tiếng nhạc\" từ đâu tới cơ!"
      ],
      "why": "Chủ ngữ ở đây là 聲音 (tiếng động), không phải bạn."
     }
    ],
    "pl": "Cửa nhà tầng bốn",
    "lv": {
     "A2": {
      "l": [
       "今天晚上你再聽一次，看是哪一間。",
       "Jīn tiān wǎn shàng nǐ zài tīng yí cì, kàn shì nǎ yì jiān.",
       "Tối nay bạn nghe lại lần nữa, xem là phòng nào."
      ],
      "o": [
       {
        "l": [
         "好，聽到的時候，我告訴你。",
         "Hǎo, tīng dào de shí hòu, wǒ gào sù nǐ.",
         "Được, lúc nghe thấy mình báo bạn."
        ],
        "r": [
         "讚！等你的訊息！",
         "Zàn! Děng nǐ de xùn xī!",
         "Tuyệt! Chờ tin của bạn!"
        ]
       },
       {
        "l": [
         "是旁邊那間嗎？可是那裡住一位奶奶。",
         "Shì páng biān nà jiān ma? Kě shì nà lǐ zhù yí wèi nǎi nǎi.",
         "Có phải phòng bên cạnh không? Nhưng ở đó là một bà cụ."
        ],
        "r": [
         "奶奶？真的假的！",
         "Nǎi nǎi? Zhēn de jiǎ de!",
         "Bà cụ? Thật hay đùa vậy!"
        ]
       },
       {
        "l": [
         "我住三樓那一間。",
         "Wǒ zhù sān lóu nà yì jiān.",
         "Mình ở phòng tầng ba đó."
        ],
        "r": [
         "我知道啊！我是問「聲音」在哪一間！",
         "Wǒ zhī dào a! Wǒ shì wèn “shēng yīn” zài nǎ yì jiān!",
         "Mình biết mà! Mình hỏi \"tiếng nhạc\" ở phòng nào cơ!"
        ],
        "why": "Bạn ấy muốn biết 聲音 phát ra từ phòng nào."
       }
      ]
     },
     "B2": {
      "l": [
       "這樣好了，今晚你當偵探，循著聲音找，看源頭到底在哪裡！",
       "Zhè yàng hǎo le, jīn wǎn nǐ dāng zhēn tàn, xún zhe shēng yīn zhǎo, kàn yuán tóu dào dǐ zài nǎ lǐ!",
       "Thế này đi, tối nay bạn làm thám tử, lần theo tiếng nhạc xem rốt cuộc nguồn ở đâu!"
      ],
      "o": [
       {
        "l": [
         "沒問題，一有線索我立刻通知你。",
         "Méi wèn tí, yì yǒu xiàn suǒ wǒ lì kè tōng zhī nǐ.",
         "Không vấn đề, có manh mối là mình báo bạn ngay."
        ],
        "r": [
         "讚！我在店裡待命，隨時支援！",
         "Zàn! Wǒ zài diàn lǐ dài mìng, suí shí zhī yuán!",
         "Tuyệt! Mình trực ở cửa hàng, lúc nào cũng sẵn sàng hỗ trợ!"
        ]
       },
       {
        "l": [
         "其實我心裡有個人選，只是不太敢相信。",
         "Qí shí wǒ xīn lǐ yǒu ge rén xuǎn, zhǐ shì bú tài gǎn xiāng xìn.",
         "Thật ra trong lòng mình có một người rồi, chỉ là không dám tin lắm."
        ],
        "r": [
         "誰？……你隔壁的奶奶？真的假的！",
         "Shuí?… nǐ gé bì de nǎi nǎi? Zhēn de jiǎ de!",
         "Ai? …Bà cụ phòng bên bạn? Thật hay đùa vậy!"
        ]
       },
       {
        "l": [
         "我沒有源頭，只有枕頭。",
         "Wǒ méi yǒu yuán tóu, zhǐ yǒu zhěn tóu.",
         "Mình không có nguồn, chỉ có gối thôi."
        ],
        "r": [
         "哈哈哈，你是不是真的很睏？",
         "Hā hā hā, nǐ shì bú shì zhēn de hěn kùn?",
         "Ha ha ha, có phải bạn buồn ngủ lắm rồi không?"
        ],
        "why": "源頭 là nguồn gốc, 枕頭 là cái gối. Chỉ giống nhau chữ 頭."
       }
      ]
     }
    }
   },
   "zc7": {
    "bg": "quan",
    "who": "kai",
    "mood": "calm",
    "l": [
     "十一點了！怎麼樣，聽到了嗎？",
     "Shí yī diǎn le! Zěn me yàng, tīng dào le ma?",
     "Mười một giờ rồi! Sao, nghe thấy chưa?"
    ],
    "g": "Báo điều bạn nghe được.",
    "o": [
     {
      "t": "ok",
      "l": [
       "聽到了，是隔壁奶奶的收音機！",
       "Tīng dào le, shì gé bì nǎi nǎi de shōu yīn jī!",
       "Nghe thấy rồi, là đài radio của bà phòng bên!"
      ],
      "rel": 1,
      "go": "zc8",
      "r": [
       "真的是奶奶！破案了！",
       "Zhēn de shì nǎi nǎi! Pò àn le!",
       "Đúng là bà cụ! Phá án rồi!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "是一首很老的歌，奶奶還跟著唱。",
       "Shì yì shǒu hěn lǎo de gē, nǎi nǎi hái gēn zhe chàng.",
       "Là một bài hát rất xưa, bà còn hát theo nữa."
      ],
      "rel": 2,
      "go": "zc8",
      "r": [
       "也太可愛了吧……這樣誰敢去罵她啊？",
       "Yě tài kě ài le ba… zhè yàng shuí gǎn qù mà tā a?",
       "Đáng yêu quá đi… thế này ai dám mắng bà chứ?"
      ]
     },
     {
      "t": "bad",
      "l": [
       "我聽說了，是奶奶。",
       "Wǒ tīng shuō le, shì nǎi nǎi.",
       "Mình nghe nói rồi, là bà cụ."
      ],
      "rel": 0,
      "r": [
       "聽說？誰跟你說的？你不是在現場嗎？",
       "Tīng shuō? Shuí gēn nǐ shuō de? Nǐ bú shì zài xiàn chǎng ma?",
       "Nghe nói? Ai nói với bạn? Chẳng phải bạn đang ở hiện trường sao?"
      ],
      "why": "聽說 là nghe người khác kể. Tự tai mình nghe thấy là 聽到."
     }
    ],
    "nar": "Bạn áp tai vào tường. Tiếng hát xưa vọng qua từ phòng bà Ngô.",
    "pl": "Tin nhắn",
    "at": [
     6,
     1380
    ],
    "lv": {
     "A2": {
      "l": [
       "十一點了！有音樂嗎？",
       "Shí yī diǎn le! Yǒu yīn lè ma?",
       "Mười một giờ rồi! Có nhạc không?"
      ],
      "o": [
       {
        "l": [
         "有！是隔壁奶奶的房間！",
         "Yǒu! Shì gé bì nǎi nǎi de fáng jiān!",
         "Có! Là phòng của bà cụ bên cạnh!"
        ],
        "r": [
         "真的是奶奶！",
         "Zhēn de shì nǎi nǎi!",
         "Đúng là bà cụ thật!"
        ]
       },
       {
        "l": [
         "有，是很老的歌，奶奶也在唱。",
         "Yǒu, shì hěn lǎo de gē, nǎi nǎi yě zài chàng.",
         "Có, là bài hát rất xưa, bà cũng đang hát."
        ],
        "r": [
         "好可愛喔！我不敢生氣了！",
         "Hǎo kě ài o! Wǒ bù gǎn shēng qì le!",
         "Đáng yêu quá! Mình không dám giận nữa!"
        ]
       },
       {
        "l": [
         "有，我很喜歡聽音樂。",
         "Yǒu, wǒ hěn xǐ huān tīng yīn lè.",
         "Có, mình rất thích nghe nhạc."
        ],
        "r": [
         "哈哈，我是問你「現在」有沒有聽到啦！",
         "Hā hā, wǒ shì wèn nǐ “xiàn zài” yǒu méi yǒu tīng dào la!",
         "Ha ha, mình hỏi \"bây giờ\" bạn có nghe thấy không cơ!"
        ],
        "why": "Bạn ấy hỏi 現在有音樂嗎, không hỏi sở thích."
       }
      ]
     },
     "B2": {
      "l": [
       "十一點整！偵探，現場狀況如何？請回報！",
       "Shí yī diǎn zhěng! Zhēn tàn, xiàn chǎng zhuàng kuàng rú hé? Qǐng huí bào!",
       "Đúng mười một giờ! Thám tử, tình hình hiện trường ra sao? Xin báo cáo!"
      ],
      "o": [
       {
        "l": [
         "確認了，聲音來自隔壁，應該是奶奶的收音機。",
         "Què rèn le, shēng yīn lái zì gé bì, yīng gāi shì nǎi nǎi de shōu yīn jī.",
         "Xác nhận rồi, tiếng phát ra từ phòng bên, chắc là đài của bà cụ."
        ],
        "r": [
         "破案！兇手居然是綠豆湯奶奶！",
         "Pò àn! Xiōng shǒu jū rán shì lǜ dòu tāng nǎi nǎi!",
         "Phá án! Thủ phạm hóa ra là bà cụ chè đậu xanh!"
        ]
       },
       {
        "l": [
         "是一首老情歌，她一邊聽一邊跟著哼，我都不忍心敲門了。",
         "Shì yì shǒu lǎo qíng gē, tā yì biān tīng yì biān gēn zhe hēng, wǒ dōu bù rěn xīn qiāo mén le.",
         "Là một bản tình ca xưa, bà vừa nghe vừa ngân nga theo, mình không nỡ gõ cửa nữa."
        ],
        "r": [
         "唉唷……這誰狠得下心去抗議啊？",
         "Āi yō… zhè shuí hěn de xià xīn qù kàng yì a?",
         "Ôi trời… ai mà nỡ lòng đi phản đối chứ?"
        ]
       },
       {
        "l": [
         "現場沒有人受傷。",
         "Xiàn chǎng méi yǒu rén shòu shāng.",
         "Hiện trường không ai bị thương."
        ],
        "r": [
         "哈哈哈，不是那種現場啦！聲音呢？",
         "Hā hā hā, bú shì nà zhǒng xiàn chǎng la! Shēng yīn ne?",
         "Ha ha ha, không phải hiện trường kiểu đó! Tiếng nhạc đâu?"
        ],
        "why": "現場 ở đây là nói đùa, ý hỏi tình hình tiếng nhạc."
       }
      ]
     }
    }
   },
   "zc8": {
    "bg": "quan",
    "who": "wu",
    "mood": "calm",
    "l": [
     "你說什麼？大聲一點！奶奶耳朵不好。",
     "Nǐ shuō shén me? Dà shēng yì diǎn! Nǎi nǎi ěr duǒ bù hǎo.",
     "Cháu nói gì cơ? Nói to lên! Tai bà kém lắm."
    ],
    "g": "Mở lời với bà, nói chậm và rõ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "奶奶，您每天晚上都聽收音機嗎？",
       "Nǎi nǎi, nín měi tiān wǎn shàng dōu tīng shōu yīn jī ma?",
       "Bà ơi, tối nào bà cũng nghe đài ạ?"
      ],
      "rel": 2,
      "go": "zc9",
      "r": [
       "對啊！那是爺爺以前最愛的節目。",
       "Duì a! Nà shì yé ye yǐ qián zuì ài de jié mù.",
       "Ừ! Đó là chương trình ông nhà bà ngày xưa thích nhất."
      ],
      "nat": [
       "奶奶，您晚上都有聽廣播喔？",
       "Nǎi nǎi, nín wǎn shàng dōu yǒu tīng guǎng bō o?",
       "廣播: chương trình phát thanh. Người Đài Loan nói 聽廣播 hay 聽收音機 đều được."
      ]
     },
     {
      "t": "ok",
      "l": [
       "奶奶，您最近是不是聽不太清楚？",
       "Nǎi nǎi, nín zuì jìn shì bú shì tīng bú tài qīng chu?",
       "Bà ơi, dạo này có phải bà nghe không rõ lắm không ạ?"
      ],
      "rel": 1,
      "go": "zc9",
      "r": [
       "是啊，所以收音機要開大聲一點嘛！",
       "Shì a, suǒ yǐ shōu yīn jī yào kāi dà shēng yì diǎn ma!",
       "Ừ, thế nên đài phải mở to lên chứ!"
      ]
     },
     {
      "t": "off",
      "l": [
       "奶奶，您太吵了，不要再聽了。",
       "Nǎi nǎi, nín tài chǎo le, bú yào zài tīng le.",
       "Bà ơi, bà ồn quá, đừng nghe nữa."
      ],
      "rel": 0,
      "r": [
       "啊……不要聽了？可是，那是爺爺的……",
       "A… bú yào tīng le? Kě shì, nà shì yé ye de…",
       "A… đừng nghe nữa? Nhưng mà, đó là của ông…"
      ],
      "why": "Câu này làm bà buồn mà chưa giải quyết được gì. Hãy hỏi thăm trước: 奶奶，您是不是聽不太清楚？"
     }
    ],
    "pl": "Hành lang tầng ba",
    "at": [
     7,
     570
    ],
    "lv": {
     "A2": {
      "l": [
       "你說什麼？奶奶聽不到，請大聲一點！",
       "Nǐ shuō shén me? Nǎi nǎi tīng bú dào, qǐng dà shēng yì diǎn!",
       "Cháu nói gì cơ? Bà không nghe thấy, nói to lên nào!"
      ],
      "o": [
       {
        "l": [
         "奶奶，您晚上喜歡聽歌嗎？",
         "Nǎi nǎi, nín wǎn shàng xǐ huān tīng gē ma?",
         "Bà ơi, buổi tối bà thích nghe hát ạ?"
        ],
        "r": [
         "喜歡啊！爺爺以前也喜歡這些歌。",
         "Xǐ huān a! Yé ye yǐ qián yě xǐ huān zhè xiē gē.",
         "Thích chứ! Ông nhà bà ngày xưa cũng thích mấy bài này."
        ]
       },
       {
        "l": [
         "奶奶，您的耳朵不舒服嗎？",
         "Nǎi nǎi, nín de ěr duǒ bù shū fú ma?",
         "Bà ơi, tai bà khó chịu ạ?"
        ],
        "r": [
         "老了嘛！聽不清楚，要開大聲一點！",
         "Lǎo le ma! Tīng bù qīng chu, yào kāi dà shēng yì diǎn!",
         "Già rồi mà! Nghe không rõ, phải mở to lên!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "你說什麼？唉呀，奶奶這對耳朵，十句話只聽得到三句！",
       "Nǐ shuō shén me? Āi ya, nǎi nǎi zhè duì ěr duǒ, shí jù huà zhǐ tīng de dào sān jù!",
       "Cháu nói gì cơ? Ôi chao, đôi tai này của bà, mười câu chỉ nghe được ba!"
      ],
      "o": [
       {
        "l": [
         "奶奶，我晚上聽到很懷念的老歌，是您在聽嗎？",
         "Nǎi nǎi, wǒ wǎn shàng tīng dào hěn huái niàn de lǎo gē, shì nín zài tīng ma?",
         "Bà ơi, buổi tối cháu nghe thấy mấy bài nhạc xưa rất hoài niệm, là bà đang nghe ạ?"
        ],
        "r": [
         "是啊！爺爺走了以後，我每天都聽他最愛的節目。",
         "Shì a! Yé ye zǒu le yǐ hòu, wǒ měi tiān dōu tīng tā zuì ài de jié mù.",
         "Ừ! Từ khi ông mất, ngày nào bà cũng nghe chương trình ông thích nhất."
        ]
       },
       {
        "l": [
         "奶奶，您的聽力是最近才變差的嗎？有沒有去檢查過？",
         "Nǎi nǎi, nín de tīng lì shì zuì jìn cái biàn chà de ma? Yǒu méi yǒu qù jiǎn chá guò?",
         "Bà ơi, thính lực của bà mới kém đi gần đây ạ? Bà đã đi khám chưa?"
        ],
        "r": [
         "好幾年囉！檢查？年紀大了都這樣啦，聲音開大就好。",
         "Hǎo jǐ nián luo! Jiǎn chá? Nián jì dà le dōu zhè yàng la, shēng yīn kāi dà jiù hǎo.",
         "Mấy năm rồi! Khám à? Có tuổi ai chẳng thế, mở tiếng to lên là được."
        ]
       },
       {
        "l": [
         "既然聽不到，那收音機關掉不是更省電？",
         "Jì rán tīng bú dào, nà shōu yīn jī guān diào bú shì gèng shěng diàn?",
         "Đã không nghe thấy thì tắt đài đi chẳng phải đỡ tốn điện hơn sao ạ?"
        ],
        "r": [
         "……關掉的話，這個家就太安靜了。",
         "… guān diào de huà, zhè ge jiā jiù tài ān jìng le.",
         "…Tắt đi thì cái nhà này yên lặng quá."
        ],
        "why": "Có lý về tiền điện nhưng vô tâm: chiếc đài là bạn của bà. Hãy hỏi thăm trước."
       }
      ]
     }
    }
   },
   "zc9": {
    "bg": "quan",
    "who": "wu",
    "mood": "calm",
    "l": [
     "唉呀……是不是我吵到你睡覺了？怎麼不早說呢！",
     "Āi ya… shì bú shì wǒ chǎo dào nǐ shuì jué le? Zěn me bù zǎo shuō ne!",
     "Ôi chao… có phải bà làm cháu mất ngủ không? Sao không nói sớm!"
    ],
    "g": "Thành thật mà vẫn ấm áp.",
    "o": [
     {
      "t": "ok",
      "l": [
       "有一點。不過沒關係，我們一起想辦法。",
       "Yǒu yì diǎn. Bú guò méi guān xi, wǒ mén yì qǐ xiǎng bàn fǎ.",
       "Có một chút ạ. Nhưng không sao, mình cùng nghĩ cách bà nhé."
      ],
      "rel": 2,
      "go": "zc10",
      "r": [
       "好，好。你這孩子，真乖。",
       "Hǎo, hǎo. Nǐ zhè hái zi, zhēn guāi.",
       "Được, được. Con bé này ngoan thật."
      ]
     },
     {
      "t": "ok",
      "l": [
       "那些歌很好聽，只是晚上聲音大了一點。",
       "Nà xiē gē hěn hǎo tīng, zhǐ shì wǎn shàng shēng yīn dà le yì diǎn.",
       "Mấy bài đó hay lắm ạ, chỉ là buổi tối tiếng hơi to một chút."
      ],
      "rel": 1,
      "go": "zc10",
      "r": [
       "你也喜歡？那奶奶教你唱！",
       "Nǐ yě xǐ huān? Nà nǎi nǎi jiào nǐ chàng!",
       "Cháu cũng thích à? Thế bà dạy cháu hát!"
      ]
     },
     {
      "t": "off",
      "l": [
       "沒有，我每天都睡得很好。",
       "Méi yǒu, wǒ měi tiān dōu shuì de hěn hǎo.",
       "Không ạ, ngày nào cháu cũng ngủ rất ngon."
      ],
      "rel": 0,
      "r": [
       "可是……你的眼睛黑黑的耶，像熊貓。",
       "Kě shì… nǐ de yǎn jīng hēi hēi de ye, xiàng xióng māo.",
       "Nhưng mà… mắt cháu thâm quầng kìa, như gấu trúc ấy."
      ],
      "why": "Giấu đi thì tối nay vẫn ồn. Nói thật mà nhẹ: 有一點，不過沒關係."
     }
    ],
    "pl": "Hành lang tầng ba",
    "lv": {
     "A2": {
      "l": [
       "唉呀，你晚上睡不好，是因為奶奶嗎？",
       "Āi ya, nǐ wǎn shàng shuì bù hǎo, shì yīn wèi nǎi nǎi ma?",
       "Ôi chao, buổi tối cháu ngủ không ngon là vì bà à?"
      ],
      "o": [
       {
        "l": [
         "有一點，可是沒關係，奶奶。",
         "Yǒu yì diǎn, kě shì méi guān xi, nǎi nǎi.",
         "Một chút thôi ạ, nhưng không sao đâu bà."
        ],
        "r": [
         "你真乖。奶奶不知道，對不起喔。",
         "Nǐ zhēn guāi. Nǎi nǎi bù zhī dào, duì bù qǐ o.",
         "Cháu ngoan quá. Bà không biết, xin lỗi cháu nhé."
        ]
       },
       {
        "l": [
         "歌很好聽，只是有一點大聲。",
         "Gē hěn hǎo tīng, zhǐ shì yǒu yì diǎn dà shēng.",
         "Hát hay lắm ạ, chỉ là hơi to một chút."
        ],
        "r": [
         "好聽喔？那奶奶教你唱！",
         "Hǎo tīng o? Nà nǎi nǎi jiào nǐ chàng!",
         "Hay à? Thế bà dạy cháu hát!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "唉呀！牆壁這麼薄，我是不是害你好幾天沒睡好？你怎麼都不吭聲呢！",
       "Āi ya! Qiáng bì zhè me báo, wǒ shì bú shì hài nǐ hǎo jǐ tiān méi shuì hǎo? Nǐ zěn me dōu bù kēng shēng ne!",
       "Ôi chao! Tường mỏng thế này, có phải bà làm cháu mấy ngày ngủ không ngon không? Sao cháu chẳng nói gì cả!"
      ],
      "o": [
       {
        "l": [
         "老實說有受到一點影響，不過一定有兩全其美的辦法。",
         "Lǎo shí shuō yǒu shòu dào yì diǎn yǐng xiǎng, bú guò yí dìng yǒu liǎng quán qí měi de bàn fǎ.",
         "Nói thật là có ảnh hưởng một chút, nhưng nhất định có cách vẹn cả đôi đường ạ."
        ],
        "r": [
         "兩全其美……好，奶奶聽你的。",
         "Liǎng quán qí měi… hǎo, nǎi nǎi tīng nǐ de.",
         "Vẹn cả đôi đường… được, bà nghe cháu."
        ]
       },
       {
        "l": [
         "我不想讓您為難，因為我聽得出來，那些歌對您很重要。",
         "Wǒ bù xiǎng ràng nín wéi nán, yīn wèi wǒ tīng de chū lái, nà xiē gē duì nín hěn zhòng yào.",
         "Cháu không muốn làm bà khó xử, vì cháu nghe ra được những bài hát đó rất quan trọng với bà."
        ],
        "r": [
         "你這孩子……說得奶奶眼睛都濕了。",
         "Nǐ zhè hái zi… shuō de nǎi nǎi yǎn jīng dōu shī le.",
         "Con bé này… nói làm mắt bà ướt cả rồi."
        ]
       },
       {
        "l": [
         "哪有，是我自己愛熬夜。",
         "Nǎ yǒu, shì wǒ zì jǐ ài áo yè.",
         "Đâu có ạ, tại cháu thích thức khuya thôi."
        ],
        "r": [
         "別騙奶奶，你十點就關燈了，我都看得到。",
         "Bié piàn nǎi nǎi, nǐ shí diǎn jiù guān dēng le, wǒ dōu kàn de dào.",
         "Đừng lừa bà, mười giờ cháu đã tắt đèn rồi, bà nhìn thấy hết."
        ],
        "why": "Nói dối cho vui lòng thì vấn đề vẫn còn. Nói thật nhẹ nhàng: 老實說有一點影響."
       }
      ]
     }
    }
   },
   "zc10": {
    "bg": "quan",
    "who": "kai",
    "mood": "calm",
    "l": [
     "我有一個主意！我多一副耳機，送奶奶好不好？",
     "Wǒ yǒu yí ge zhǔ yì! Wǒ duō yí fù ěr jī, sòng nǎi nǎi hǎo bù hǎo?",
     "Mình có ý này! Mình thừa một cái tai nghe, tặng bà nhé?"
    ],
    "g": "Chọn cách giải quyết.",
    "o": [
     {
      "t": "ok",
      "l": [
       "太好了！我來教奶奶怎麼用。",
       "Tài hǎo le! Wǒ lái jiào nǎi nǎi zěn me yòng.",
       "Tuyệt quá! Để mình dạy bà cách dùng."
      ],
      "rel": 1,
      "go": "zcA",
      "r": [
       "分工合作！我負責充電！",
       "Fēn gōng hé zuò! Wǒ fù zé chōng diàn!",
       "Chia nhau mà làm! Mình lo sạc pin!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "好啊，不過我想先陪奶奶去檢查耳朵。",
       "Hǎo a, bú guò wǒ xiǎng xiān péi nǎi nǎi qù jiǎn chá ěr duǒ.",
       "Được đó, nhưng mình muốn đưa bà đi khám tai trước."
      ],
      "rel": 2,
      "go": "zcB",
      "r": [
       "對耶！我怎麼沒想到。我騎車載你們……啊，坐不下。",
       "Duì ye! Wǒ zěn me méi xiǎng dào. Wǒ qí chē zài nǐ mén… a, zuò bú xià.",
       "Ừ nhỉ! Sao mình không nghĩ ra. Mình chở hai người… à, không đủ chỗ."
      ]
     },
     {
      "t": "bad",
      "l": [
       "好主意，我們把收音機丟掉吧。",
       "Hǎo zhǔ yì, wǒ mén bǎ shōu yīn jī diū diào ba.",
       "Ý hay, mình vứt cái đài đi."
      ],
      "rel": 0,
      "r": [
       "丟掉？那是爺爺留給她的耶！",
       "Diū diào? Nà shì yé ye liú gěi tā de ye!",
       "Vứt đi? Đó là đồ ông để lại cho bà mà!"
      ],
      "why": "丟掉 là vứt đi. Chiếc đài là kỷ vật, cách tốt là giữ đài mà bớt tiếng."
     }
    ],
    "nar": "Cửa cầu thang bật mở. A Khải chạy xuống, tay giơ cao một chiếc hộp.",
    "pl": "Hành lang tầng ba",
    "at": [
     7,
     590
    ],
    "lv": {
     "A2": {
      "l": [
       "奶奶，我有兩個耳機，這個送您！阿梅，好不好？",
       "Nǎi nǎi, wǒ yǒu liǎng ge ěr jī, zhè ge sòng nín! Ā Méi, hǎo bù hǎo?",
       "Bà ơi, cháu có hai cái tai nghe, cái này tặng bà! Mai ơi, được không?"
      ],
      "o": [
       {
        "l": [
         "太好了！我教奶奶用。",
         "Tài hǎo le! Wǒ jiào nǎi nǎi yòng.",
         "Tuyệt quá! Mình dạy bà dùng."
        ],
        "r": [
         "好！我們一起教！",
         "Hǎo! Wǒ mén yì qǐ jiào!",
         "Được! Mình cùng dạy!"
        ]
       },
       {
        "l": [
         "好，可是先帶奶奶去看醫生吧。",
         "Hǎo, kě shì xiān dài nǎi nǎi qù kàn yī shēng ba.",
         "Được, nhưng đưa bà đi khám trước đã."
        ],
        "r": [
         "對耶！看耳朵比較重要！",
         "Duì ye! Kàn ěr duǒ bǐ jiào zhòng yào!",
         "Ừ nhỉ! Khám tai quan trọng hơn!"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "我想到了！我有一副多出來的無線耳機，音量再大也不會吵到別人。奶奶，要不要試試看？",
       "Wǒ xiǎng dào le! Wǒ yǒu yí fù duō chū lái de wú xiàn ěr jī, yīn liàng zài dà yě bú huì chǎo dào bié rén. Nǎi nǎi, yào bú yào shì shì kàn?",
       "Cháu nghĩ ra rồi! Cháu có một cái tai nghe không dây thừa, mở to tới mấy cũng không ồn ai. Bà ơi, bà thử không?"
      ],
      "o": [
       {
        "l": [
         "這個點子真棒！操作的部分，就包在我身上。",
         "Zhè ge diǎn zi zhēn bàng! Cāo zuò de bù fèn, jiù bāo zài wǒ shēn shàng.",
         "Ý này hay quá! Phần sử dụng cứ để mình lo."
        ],
        "r": [
         "太有默契了吧！那充電就交給我！",
         "Tài yǒu mò qì le ba! Nà chōng diàn jiù jiāo gěi wǒ!",
         "Ăn ý quá đi! Thế sạc pin cứ giao cho mình!"
        ]
       },
       {
        "l": [
         "謝謝你！不過為了長遠著想，還是先帶奶奶做聽力檢查吧。",
         "Xiè xie nǐ! Bú guò wèi le cháng yuǎn zhuó xiǎng, hái shì xiān dài nǎi nǎi zuò tīng lì jiǎn chá ba.",
         "Cảm ơn bạn! Nhưng tính đường dài thì vẫn nên đưa bà đi kiểm tra thính lực trước."
        ],
        "r": [
         "還是你想得周到！星期二我休假，一起去！",
         "Hái shì nǐ xiǎng de zhōu dào! Xīng qí èr wǒ xiū jià, yì qǐ qù!",
         "Vẫn là bạn nghĩ chu đáo! Thứ Ba mình được nghỉ, đi cùng nhau nhé!"
        ]
       },
       {
        "l": [
         "耳機太貴重了，你還是自己留著賣錢吧。",
         "Ěr jī tài guì zhòng le, nǐ hái shì zì jǐ liú zhe mài qián ba.",
         "Tai nghe quý quá, bạn cứ giữ lại mà bán lấy tiền."
        ],
        "r": [
         "蛤？我是要送奶奶耶，不是要做生意！",
         "Há? Wǒ shì yào sòng nǎi nǎi ye, bú shì yào zuò shēng yì!",
         "Hả? Mình định tặng bà mà, có phải buôn bán đâu!"
        ],
        "why": "Nói vậy làm hỏng lòng tốt của A Khải. Khen và nhận phần việc: 包在我身上."
       }
      ]
     }
    }
   },
   "zcA": {
    "bg": "quan",
    "who": "wu",
    "mood": "calm",
    "l": [
     "聽到了！聽到了！好像爺爺就在旁邊唱！",
     "Tīng dào le! Tīng dào le! Hǎo xiàng yé ye jiù zài páng biān chàng!",
     "Nghe thấy rồi! Nghe thấy rồi! Cứ như ông đang hát ngay bên cạnh!"
    ],
    "end": [
     "Mười một giờ, yên lặng",
     "Đêm đó cả tầng ba lặng như tờ. Chỉ có bà Ngô đeo tai nghe, vừa cười vừa gõ nhịp lên thành ghế."
    ],
    "pl": "Hành lang tầng ba",
    "at": [
     7,
     1380
    ],
    "lv": {
     "A2": {
      "l": [
       "我聽到了！這是爺爺最喜歡的歌！",
       "Wǒ tīng dào le! Zhè shì yé ye zuì xǐ huān de gē!",
       "Bà nghe thấy rồi! Đây là bài hát ông thích nhất!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "唉呀，連他以前跟著哼的那一段，我都聽得清清楚楚！",
       "Āi ya, lián tā yǐ qián gēn zhe hēng de nà yí duàn, wǒ dōu tīng de qīng qīng chu chu!",
       "Ôi chao, tới cả đoạn ngày xưa ông ấy hay ngân nga theo, bà cũng nghe rõ mồn một!"
      ],
      "o": []
     }
    }
   },
   "zcB": {
    "bg": "quan",
    "who": "wu",
    "mood": "calm",
    "l": [
     "醫生幫我戴了助聽器。……唉呀，原來你的聲音這麼好聽！",
     "Yī shēng bāng wǒ dài le zhù tīng qì.… āi ya, yuán lái nǐ de shēng yīn zhè me hǎo tīng!",
     "Bác sĩ đeo máy trợ thính cho bà rồi. …Ôi chao, hóa ra giọng cháu hay thế này!"
    ],
    "end": [
     "Lần đầu nghe rõ",
     "Bà Ngô đứng ở hành lang nghe tiếng mưa rất lâu. Bà bảo đã ba năm rồi bà tưởng trời không còn mưa nữa."
    ],
    "pl": "Hành lang tầng ba",
    "at": [
     2,
     960
    ],
    "wx": "mua",
    "lv": {
     "A2": {
      "l": [
       "我現在聽得到了！你的聲音好好聽喔！",
       "Wǒ xiàn zài tīng de dào le! Nǐ de shēng yīn hǎo hǎo tīng o!",
       "Giờ bà nghe được rồi! Giọng cháu hay quá!"
      ],
      "o": []
     },
     "B2": {
      "l": [
       "戴上助聽器，整個世界都回來了！……原來下雨的聲音，還是跟以前一樣好聽。",
       "Dài shàng zhù tīng qì, zhěng ge shì jiè dōu huí lái le!… yuán lái xià yǔ de shēng yīn, hái shì gēn yǐ qián yí yàng hǎo tīng.",
       "Đeo máy trợ thính vào, cả thế giới quay trở lại! …Hóa ra tiếng mưa vẫn hay như ngày xưa."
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
    "鄰居",
    "lín jū",
    "hàng xóm",
    "B1"
   ],
   [
    "吵",
    "chǎo",
    "ồn",
    "B1"
   ],
   [
    "誤會",
    "wù huì",
    "hiểu lầm",
    "C1"
   ],
   [
    "抱歉",
    "bào qiàn",
    "xin lỗi",
    "B2"
   ],
   [
    "耳機",
    "ěr jī",
    "tai nghe",
    "B1"
   ],
   [
    "收音機",
    "shōu yīn jī",
    "đài radio",
    ""
   ],
   [
    "仔細",
    "zǎi xì",
    "kỹ, cẩn thận",
    "B2"
   ],
   [
    "辦法",
    "bàn fǎ",
    "cách giải quyết",
    "A2"
   ]
  ]
 },
 "thue4": {
  "start": "zd1",
  "nodes": {
   "zd1": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "我是羅先生。什麼事？",
     "Wǒ shì Luó xiān shēng. Shén me shì?",
     "La đây. Có chuyện gì?"
    ],
    "g": "Báo trước rằng bạn sẽ dọn đi.",
    "o": [
     {
      "t": "ok",
      "l": [
       "羅先生您好，我下個月底要搬走，先跟您說一聲。",
       "Luó xiān shēng nín hǎo, wǒ xià ge yuè dǐ yào bān zǒu, xiān gēn nín shuō yì shēng.",
       "Chào ông La, cuối tháng sau tôi dọn đi, xin báo ông trước một tiếng."
      ],
      "rel": 1,
      "go": "zd2",
      "r": [
       "下個月底。好，我記下來。",
       "Xià ge yuè dǐ. Hǎo, wǒ jì xià lái.",
       "Cuối tháng sau. Được, tôi ghi lại."
      ],
      "nat": [
       "羅先生，我租到下個月底，之後就不續租了。",
       "Luó xiān shēng, wǒ zū dào xià ge yuè dǐ, zhī hòu jiù bú xù zū le.",
       "不續租: không thuê tiếp. Nói đúng từ này thì chủ nhà hiểu ngay."
      ]
     },
     {
      "t": "ok",
      "l": [
       "公司要我去高雄上班，所以租約到期就不續租了。",
       "Gōng sī yào wǒ qù Gāo Xióng shàng bān, suǒ yǐ zū yuē dào qí jiù bú xù zū le.",
       "Công ty cử tôi xuống Cao Hùng làm, nên hết hạn hợp đồng tôi không thuê tiếp nữa."
      ],
      "rel": 1,
      "go": "zd2",
      "r": [
       "高雄？……好。工作要緊。",
       "Gāo Xióng?… hǎo. Gōng zuò yào jǐn.",
       "Cao Hùng? …Được. Công việc quan trọng."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我明天就搬走，再見。",
       "Wǒ míng tiān jiù bān zǒu, zài jiàn.",
       "Mai tôi dọn đi luôn, tạm biệt."
      ],
      "rel": 0,
      "r": [
       "明天？合約寫的是一個月前通知。",
       "Míng tiān? Hé yuē xiě de shì yí ge yuè qián tōng zhī.",
       "Mai? Hợp đồng ghi là báo trước một tháng."
      ],
      "why": "Hợp đồng đã sửa thành báo trước một tháng. Hãy nói rõ ngày: 我下個月底要搬走."
     }
    ],
    "nar": "Gần một năm sau. Công ty chuyển bạn xuống Cao Hùng, bạn nhấc máy gọi cho chủ nhà.",
    "pl": "Điện thoại",
    "at": [
     1,
     1140
    ],
    "lv": {
     "A2": {
      "l": [
       "喂，我是羅先生。有什麼事？",
       "Wéi, wǒ shì Luó xiān shēng. Yǒu shén me shì?",
       "A lô, tôi là La đây. Có việc gì?"
      ],
      "o": [
       {
        "l": [
         "羅先生好，下個月底我要搬家。",
         "Luó xiān shēng hǎo, xià ge yuè dǐ wǒ yào bān jiā.",
         "Chào ông La, cuối tháng sau tôi chuyển nhà."
        ],
        "r": [
         "下個月底。好，知道了。",
         "Xià ge yuè dǐ. Hǎo, zhī dào le.",
         "Cuối tháng sau. Được, tôi biết rồi."
        ]
       },
       {
        "l": [
         "我要去高雄工作，所以不住這裡了。",
         "Wǒ yào qù Gāo Xióng gōng zuò, suǒ yǐ bú zhù zhè lǐ le.",
         "Tôi sẽ xuống Cao Hùng làm việc, nên không ở đây nữa."
        ],
        "r": [
         "高雄？……好。工作重要。",
         "Gāo Xióng?… hǎo. Gōng zuò zhòng yào.",
         "Cao Hùng? …Được. Công việc quan trọng."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "我是羅先生。這個月的房租收到了。還有別的事？",
       "Wǒ shì Luó xiān shēng. Zhè ge yuè de fáng zū shōu dào le. Hái yǒu bié de shì?",
       "La đây. Tiền thuê tháng này tôi nhận rồi. Còn việc gì khác?"
      ],
      "o": [
       {
        "l": [
         "我想依照合約提前一個月通知您，我下個月底退租。",
         "Wǒ xiǎng yī zhào hé yuē tí qián yí ge yuè tōng zhī nín, wǒ xià ge yuè dǐ tuì zū.",
         "Theo hợp đồng, tôi muốn báo trước cho ông một tháng, cuối tháng sau tôi trả phòng."
        ],
        "r": [
         "照合約來。好，我記下日期。",
         "Zhào hé yuē lái. Hǎo, wǒ jì xià rì qí.",
         "Theo hợp đồng mà làm. Được, tôi ghi lại ngày."
        ]
       },
       {
        "l": [
         "公司把我調到高雄，租約期滿以後，恐怕沒辦法續租了。",
         "Gōng sī bǎ wǒ diào dào Gāo Xióng, zū yuē qí mǎn yǐ hòu, kǒng pà méi bàn fǎ xù zū le.",
         "Công ty điều tôi xuống Cao Hùng, sau khi hết hạn hợp đồng e là không thuê tiếp được nữa."
        ],
        "r": [
         "高雄？……可惜。你是準時付房租的人。",
         "Gāo Xióng?… kě xī. Nǐ shì zhǔn shí fù fáng zū de rén.",
         "Cao Hùng? …Tiếc đấy. Cô là người trả tiền thuê đúng hạn."
        ]
       },
       {
        "l": [
         "我今晚就走，鑰匙放在門口的鞋子裡。",
         "Wǒ jīn wǎn jiù zǒu, yào shi fàng zài mén kǒu de xié zi lǐ.",
         "Tối nay tôi đi luôn, chìa khóa để trong chiếc giày trước cửa."
        ],
        "r": [
         "合約寫了一個月前通知。鞋子？不行。",
         "Hé yuē xiě le yí ge yuè qián tōng zhī. Xié zi? Bù xíng.",
         "Hợp đồng ghi báo trước một tháng. Giày? Không được."
        ],
        "why": "Phải báo trước một tháng và bàn giao chìa khóa trực tiếp, nếu không dễ mất cọc."
       }
      ]
     }
    }
   },
   "zd2": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "照規矩，退租那天我去看房子。",
     "Zhào guī jǔ, tuì zū nà tiān wǒ qù kàn fáng zi.",
     "Theo quy tắc, hôm trả phòng tôi tới xem nhà."
    ],
    "g": "Hỏi hoặc hứa về ngày trả phòng.",
    "o": [
     {
      "t": "ok",
      "l": [
       "好，我會先把房間打掃乾淨。",
       "Hǎo, wǒ huì xiān bǎ fáng jiān dǎ sǎo gān jìng.",
       "Vâng, tôi sẽ dọn phòng sạch sẽ trước."
      ],
      "rel": 1,
      "go": "zd3",
      "r": [
       "嗯。星期六早上十點。",
       "Ēn. Xīng qí liù zǎo shàng shí diǎn.",
       "Ừm. Mười giờ sáng thứ Bảy."
      ]
     },
     {
      "t": "ok",
      "l": [
       "請問當天就可以退押金嗎？",
       "Qǐng wèn dāng tiān jiù kě yǐ tuì yā jīn ma?",
       "Cho hỏi trả cọc ngay hôm đó được không ạ?"
      ],
      "rel": 1,
      "go": "zd3",
      "r": [
       "看完房子再說。",
       "Kàn wán fáng zi zài shuō.",
       "Xem nhà xong rồi nói."
      ]
     },
     {
      "t": "bad",
      "l": [
       "好，那天我會退押金給您。",
       "Hǎo, nà tiān wǒ huì tuì yā jīn gěi nín.",
       "Vâng, hôm đó tôi sẽ trả tiền cọc cho ông."
      ],
      "rel": 0,
      "r": [
       "……押金在我這裡。是我退給你。",
       "… yā jīn zài wǒ zhè lǐ. Shì wǒ tuì gěi nǐ.",
       "…Tiền cọc đang ở chỗ tôi. Là tôi trả lại cô."
      ],
      "why": "Người trả lại (退) tiền cọc là chủ nhà: 您退押金給我."
     }
    ],
    "pl": "Điện thoại",
    "lv": {
     "A2": {
      "l": [
       "好。你搬走那天，我去看房子。",
       "Hǎo. Nǐ bān zǒu nà tiān, wǒ qù kàn fáng zi.",
       "Được. Hôm cô dọn đi, tôi tới xem nhà."
      ],
      "o": [
       {
        "l": [
         "好，我會先打掃房間。",
         "Hǎo, wǒ huì xiān dǎ sǎo fáng jiān.",
         "Vâng, tôi sẽ quét dọn phòng trước."
        ],
        "r": [
         "嗯。星期六早上十點見。",
         "Ēn. Xīng qí liù zǎo shàng shí diǎn jiàn.",
         "Ừm. Mười giờ sáng thứ Bảy gặp."
        ]
       },
       {
        "l": [
         "那天可以給我押金嗎？",
         "Nà tiān kě yǐ gěi wǒ yā jīn ma?",
         "Hôm đó đưa lại tiền cọc cho tôi được không ạ?"
        ],
        "r": [
         "先看房子，再說。",
         "Xiān kàn fáng zi, zài shuō.",
         "Xem nhà trước, rồi nói."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "退租當天，我會到場點交。該修的、該清的，你先處理好。",
       "Tuì zū dāng tiān, wǒ huì dào chǎng diǎn jiāo. Gāi xiū de, gāi qīng de, nǐ xiān chǔ lǐ hǎo.",
       "Hôm trả phòng tôi sẽ có mặt để bàn giao. Cái gì cần sửa, cần dọn thì cô xử lý trước."
      ],
      "o": [
       {
        "l": [
         "沒問題，我會恢復成搬進來時的樣子。",
         "Méi wèn tí, wǒ huì huī fù chéng bān jìn lái shí de yàng zi.",
         "Không vấn đề ạ, tôi sẽ trả lại nguyên trạng như lúc dọn vào."
        ],
        "r": [
         "嗯。星期六早上十點，準時。",
         "Ēn. Xīng qí liù zǎo shàng shí diǎn, zhǔn shí.",
         "Ừm. Mười giờ sáng thứ Bảy, đúng giờ."
        ]
       },
       {
        "l": [
         "點交完成以後，押金大約多久會退還？",
         "Diǎn jiāo wán chéng yǐ hòu, yā jīn dà yuē duō jiǔ huì tuì huán?",
         "Bàn giao xong thì khoảng bao lâu tiền cọc được trả lại ạ?"
        ],
        "r": [
         "沒有問題就退。有問題，再說。",
         "Méi yǒu wèn tí jiù tuì. Yǒu wèn tí, zài shuō.",
         "Không có vấn đề thì trả. Có vấn đề thì tính sau."
        ]
       },
       {
        "l": [
         "點交？我那天不想點餐。",
         "Diǎn jiāo? Wǒ nà tiān bù xiǎng diǎn cān.",
         "Bàn giao? Hôm đó tôi không muốn gọi món."
        ],
        "r": [
         "點交。不是點餐。是檢查房子、還鑰匙。",
         "Diǎn jiāo. Bú shì diǎn cān. Shì jiǎn chá fáng zi, huán yào shi.",
         "Bàn giao. Không phải gọi món. Là kiểm tra nhà, trả chìa khóa."
        ],
        "why": "點交 là kiểm tra và bàn giao nhà, 點餐 là gọi món."
       }
      ]
     }
    }
   },
   "zd3": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "牆角這塊黑的，是你弄的吧？重新油漆，要扣一個月押金。",
     "Qiáng jiǎo zhè kuài hēi de, shì nǐ nòng de ba? Chóng xīn yóu qī, yào kòu yí ge yuè yā jīn.",
     "Chỗ đen ở góc tường này, cô làm phải không? Sơn lại phải trừ một tháng tiền cọc."
    ],
    "g": "Dùng bằng chứng, giữ bình tĩnh.",
    "o": [
     {
      "t": "ok",
      "l": [
       "您看，這是搬進來那天拍的，那時候就有了。",
       "Nín kàn, zhè shì bān jìn lái nà tiān pāi de, nà shí hòu jiù yǒu le.",
       "Ông xem, đây là ảnh chụp hôm dọn vào, lúc đó đã có rồi ạ."
      ],
      "rel": 3,
      "go": "zd4",
      "r": [
       "……這張照片，是我叫你拍的。",
       "… zhè zhāng zhào piān, shì wǒ jiào nǐ pāi de.",
       "…Tấm ảnh này là tôi bảo cô chụp."
      ],
      "need": "anh",
      "by": "Nhờ bạn đã chụp căn phòng hôm nhận chìa khóa"
     },
     {
      "t": "ok",
      "l": [
       "合約最後一頁有寫，這塊水漬本來就在。",
       "Hé yuē zuì hòu yí yè yǒu xiě, zhè kuài shuǐ zì běn lái jiù zài.",
       "Trang cuối hợp đồng có ghi, vết nước này vốn đã có sẵn ạ."
      ],
      "rel": 3,
      "go": "zd4",
      "r": [
       "……是我的字。沒錯。",
       "… shì wǒ de zì. Méi cuò.",
       "…Đúng là chữ của tôi. Không sai."
      ],
      "need": "ghi",
      "by": "Nhờ bạn đã ghi vết nước vào hợp đồng"
     },
     {
      "t": "ok",
      "l": [
       "這塊不是我弄的，您可以問小葉，她也看過。",
       "Zhè kuài bú shì wǒ nòng de, nín kě yǐ wèn Xiǎo Yè, tā yě kàn guò.",
       "Chỗ này không phải tôi làm, ông có thể hỏi Tiểu Diệp, cô ấy cũng thấy rồi."
      ],
      "rel": 1,
      "go": "zd4",
      "r": [
       "小葉？她只會說採光很好。",
       "Xiǎo Yè? Tā zhǐ huì shuō cǎi guāng hěn hǎo.",
       "Tiểu Diệp? Cô ấy chỉ biết nói ánh sáng tốt."
      ],
      "nat": [
       "這個我搬進來之前就有了。",
       "Zhè ge wǒ bān jìn lái zhī qián jiù yǒu le.",
       "……之前就有了: \"có từ trước khi…\", câu then chốt khi bị đổ lỗi."
      ]
     },
     {
      "t": "off",
      "l": [
       "對不起，都是我的錯。",
       "Duì bù qǐ, dōu shì wǒ de cuò.",
       "Xin lỗi, đều là lỗi của tôi."
      ],
      "rel": 0,
      "r": [
       "你的錯？那就扣囉。……你確定？",
       "Nǐ de cuò? Nà jiù kòu luo.… nǐ què dìng?",
       "Lỗi của cô? Thế thì trừ nhé. …Cô chắc không?"
      ],
      "why": "Đừng nhận lỗi mình không gây ra. Nói rõ sự thật: 這塊水漬本來就在."
     }
    ],
    "nar": "Sáng thứ Bảy. Đồ đạc đã đóng thùng, sàn nhà bóng loáng. Ông La đi thẳng tới góc tường.",
    "pl": "Phòng cho thuê",
    "at": [
     6,
     600
    ],
    "lv": {
     "A2": {
      "l": [
       "這裡黑黑的，是你弄的吧？要扣你一個月押金。",
       "Zhè lǐ hēi hēi de, shì nǐ nòng de ba? Yào kòu nǐ yí ge yuè yā jīn.",
       "Chỗ này đen đen, là cô làm phải không? Phải trừ cô một tháng tiền cọc."
      ],
      "o": [
       {
        "l": [
         "您看照片，我搬來那天就有了。",
         "Nín kàn zhào piān, wǒ bān lái nà tiān jiù yǒu le.",
         "Ông xem ảnh đi ạ, hôm tôi dọn tới đã có rồi."
        ],
        "r": [
         "……這張照片，是我叫你拍的。",
         "… zhè zhāng zhào piān, shì wǒ jiào nǐ pāi de.",
         "…Tấm ảnh này là tôi bảo cô chụp."
        ]
       },
       {
        "l": [
         "您看合約，這裡寫了，以前就有。",
         "Nín kàn hé yuē, zhè lǐ xiě le, yǐ qián jiù yǒu.",
         "Ông xem hợp đồng đi ạ, chỗ này ghi rồi, trước đây đã có."
        ],
        "r": [
         "……是我的名字。沒錯。",
         "… shì wǒ de míng zì. Méi cuò.",
         "…Là tên của tôi. Không sai."
        ]
       },
       {
        "l": [
         "不是我弄的，小葉也知道。",
         "Bú shì wǒ nòng de, Xiǎo Yè yě zhī dào.",
         "Không phải tôi làm, Tiểu Diệp cũng biết ạ."
        ],
        "r": [
         "小葉？她只會說房間很亮。",
         "Xiǎo Yè? Tā zhǐ huì shuō fáng jiān hěn liàng.",
         "Tiểu Diệp? Cô ấy chỉ biết nói phòng rất sáng."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "地板不錯。但是牆角發黑成這樣，我得重新粉刷，這筆費用要從押金扣一個月。",
       "Dì bǎn bú cuò. Dàn shì qiáng jiǎo fā hēi chéng zhè yàng, wǒ děi chóng xīn fěn shuā, zhè bǐ fèi yòng yào cóng yā jīn kòu yí ge yuè.",
       "Sàn nhà được. Nhưng góc tường đen thế này, tôi phải sơn lại, khoản này phải trừ một tháng tiền cọc."
      ],
      "o": [
       {
        "l": [
         "這是入住當天拍的照片，上面有日期，水漬早就存在了。",
         "Zhè shì rù zhù dāng tiān pāi de zhào piān, shàng miàn yǒu rì qí, shuǐ zì zǎo jiù cún zài le.",
         "Đây là ảnh chụp đúng ngày dọn vào, có ngày tháng trên đó, vết nước đã có từ trước rồi ạ."
        ],
        "r": [
         "……日期沒錯。照片還是我叫你拍的。",
         "… rì qí méi cuò. Zhào piān hái shì wǒ jiào nǐ pāi de.",
         "…Ngày tháng không sai. Ảnh còn là tôi bảo cô chụp."
        ]
       },
       {
        "l": [
         "請您翻到合約最後一頁，當初已經註明了這塊水漬。",
         "Qǐng nín fān dào hé yuē zuì hòu yí yè, dāng chū yǐ jīng zhù míng liǎo zhè kuài shuǐ zì.",
         "Mời ông lật tới trang cuối hợp đồng, lúc đầu đã ghi chú vết nước này rồi ạ."
        ],
        "r": [
         "……日期、簽名，都有。是我簽的。",
         "… rì qí, qiān míng, dōu yǒu. Shì wǒ qiān de.",
         "…Ngày tháng, chữ ký đều có. Là tôi ký."
        ]
       },
       {
        "l": [
         "這是舊的漏水痕跡，當初帶看的小葉可以證明。",
         "Zhè shì jiù de lòu shuǐ hén jī, dāng chū dài kàn de Xiǎo Yè kě yǐ zhèng míng.",
         "Đây là dấu vết thấm nước cũ, Tiểu Diệp dẫn tôi xem nhà hồi đó có thể làm chứng ạ."
        ],
        "r": [
         "小葉？牆破個洞，她都會說通風很好。",
         "Xiǎo Yè? Qiáng pò ge dòng, tā dōu huì shuō tōng fēng hěn hǎo.",
         "Tiểu Diệp? Tường thủng một lỗ cô ấy cũng bảo là thoáng khí."
        ]
       },
       {
        "l": [
         "既然您這麼說，那就扣吧，我不想吵架。",
         "Jì rán nín zhè me shuō, nà jiù kòu ba, wǒ bù xiǎng chǎo jià.",
         "Ông đã nói vậy thì trừ đi, tôi không muốn cãi nhau."
        ],
        "r": [
         "哦？你不說明一下？那我真的扣了。",
         "Ó? Nǐ bù shuō míng yí xià? Nà wǒ zhēn de kòu le.",
         "Ồ? Cô không giải thích gì à? Thế tôi trừ thật đấy."
        ],
        "why": "Giữ hòa khí không có nghĩa là chịu thiệt. Đưa bằng chứng một cách bình tĩnh."
       }
      ]
     }
    }
   },
   "zd4": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "就算本來就有，油漆的錢，總要有人付。",
     "Jiù suàn běn lái jiù yǒu, yóu qī de qián, zǒng yào yǒu rén fù.",
     "Cho dù có sẵn từ trước, tiền sơn thì vẫn phải có người trả."
    ],
    "g": "Đưa ra lý lẽ.",
    "o": [
     {
      "t": "ok",
      "l": [
       "漏水是房子的問題，應該由房東處理。",
       "Lòu shuǐ shì fáng zi de wèn tí, yīng gāi yóu fáng dōng chǔ lǐ.",
       "Thấm nước là vấn đề của căn nhà, nên do chủ nhà xử lý ạ."
      ],
      "rel": 2,
      "go": "zd5",
      "r": [
       "……你讓我想一想。",
       "… nǐ ràng wǒ xiǎng yì xiǎng.",
       "…Để tôi nghĩ đã."
      ]
     },
     {
      "t": "ok",
      "l": [
       "您說過，房子沒壞，一塊錢都不會少。",
       "Nín shuō guò, fáng zi méi huài, yí kuài qián dōu bú huì shǎo.",
       "Ông từng nói, nhà không hỏng thì một đồng cũng không thiếu."
      ],
      "rel": 3,
      "go": "zd5",
      "r": [
       "……我說過？……我想一想。",
       "… wǒ shuō guò?… wǒ xiǎng yì xiǎng.",
       "…Tôi nói thế à? …Để tôi nghĩ đã."
      ],
      "need": "hua",
      "by": "Nhờ bạn đã hỏi trước chuyện trả cọc"
     },
     {
      "t": "ok",
      "l": [
       "我住了一年，都很愛惜房子，希望您再考慮一下。",
       "Wǒ zhù le yì nián, dōu hěn ài xī fáng zi, xī wàng nín zài kǎo lǜ yí xià.",
       "Tôi ở một năm, luôn giữ gìn căn nhà, mong ông cân nhắc lại ạ."
      ],
      "rel": 1,
      "go": "zd5",
      "r": [
       "地板是很乾淨。……我想一想。",
       "Dì bǎn shì hěn gān jìng.… wǒ xiǎng yì xiǎng.",
       "Sàn thì sạch thật. …Để tôi nghĩ."
      ]
     },
     {
      "t": "bad",
      "l": [
       "那請奶奶付吧。",
       "Nà qǐng nǎi nǎi fù ba.",
       "Vậy để bà cụ trả đi."
      ],
      "rel": 0,
      "r": [
       "關奶奶什麼事？",
       "Guān nǎi nǎi shén me shì?",
       "Liên quan gì tới bà cụ?"
      ],
      "why": "Đẩy sang người không liên quan thì mất lý. Nói ai có trách nhiệm: 應該由房東處理."
     }
    ],
    "pl": "Phòng cho thuê",
    "lv": {
     "A2": {
      "l": [
       "好，不是你弄的。可是油漆要錢，誰付？",
       "Hǎo, bú shì nǐ nòng de. Kě shì yóu qī yào qián, shuí fù?",
       "Được, không phải cô làm. Nhưng sơn thì tốn tiền, ai trả?"
      ],
      "o": [
       {
        "l": [
         "房子漏水，應該是房東付錢。",
         "Fáng zi lòu shuǐ, yīng gāi shì fáng dōng fù qián.",
         "Nhà bị thấm nước thì chủ nhà nên trả tiền ạ."
        ],
        "r": [
         "……我想一想。",
         "… wǒ xiǎng yì xiǎng.",
         "…Để tôi nghĩ đã."
        ]
       },
       {
        "l": [
         "您說過，房子沒壞，就全部還我。",
         "Nín shuō guò, fáng zi méi huài, jiù quán bù huán wǒ.",
         "Ông từng nói, nhà không hỏng thì trả tôi hết."
        ],
        "r": [
         "……我說過？……我想一想。",
         "… wǒ shuō guò?… wǒ xiǎng yì xiǎng.",
         "…Tôi nói thế à? …Để tôi nghĩ đã."
        ]
       },
       {
        "l": [
         "我每天都打掃，房子很乾淨，請您想一想。",
         "Wǒ měi tiān dōu dǎ sǎo, fáng zi hěn gān jìng, qǐng nín xiǎng yì xiǎng.",
         "Ngày nào tôi cũng quét dọn, nhà rất sạch, xin ông nghĩ lại ạ."
        ],
        "r": [
         "是很乾淨。……我想一想。",
         "Shì hěn gān jìng.… wǒ xiǎng yì xiǎng.",
         "Sạch thật. …Để tôi nghĩ."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "就算不是你造成的，這面牆總得重做。你住了一年，分攤一點也合情合理吧？",
       "Jiù suàn bú shì nǐ zào chéng de, zhè miàn qiáng zǒng děi chóng zuò. Nǐ zhù le yì nián, fēn tān yì diǎn yě hé qíng hé lǐ ba?",
       "Cho dù không phải cô gây ra, bức tường này vẫn phải làm lại. Cô ở một năm, chia sẻ một chút cũng hợp tình hợp lý chứ?"
      ],
      "o": [
       {
        "l": [
         "房屋漏水屬於結構問題，修繕的責任在房東。",
         "Fáng wū lòu shuǐ shǔ yú jié gòu wèn tí, xiū shàn de zé rèn zài fáng dōng.",
         "Nhà thấm nước thuộc về vấn đề kết cấu, trách nhiệm sửa chữa là của chủ nhà ạ."
        ],
        "r": [
         "……你讓我考慮一下。",
         "… nǐ ràng wǒ kǎo lǜ yí xià.",
         "…Để tôi cân nhắc đã."
        ]
       },
       {
        "l": [
         "您當初親口答應過，只要房子沒壞，一塊錢都不會少。",
         "Nín dāng chū qīn kǒu dā yìng guò, zhǐ yào fáng zi méi huài, yí kuài qián dōu bú huì shǎo.",
         "Hồi đầu chính miệng ông đã hứa, chỉ cần nhà không hỏng thì một đồng cũng không thiếu."
        ],
        "r": [
         "……我說話算話。但是，讓我想一想。",
         "… wǒ shuō huà suàn huà. Dàn shì, ràng wǒ xiǎng yì xiǎng.",
         "…Tôi nói là giữ lời. Nhưng để tôi nghĩ đã."
        ]
       },
       {
        "l": [
         "正常居住留下的痕跡，不應該從押金裡扣，請您再斟酌。",
         "Zhèng cháng jū zhù liú xià de hén jī, bù yīng gāi cóng yā jīn lǐ kòu, qǐng nín zài zhēn zhuó.",
         "Dấu vết do ở bình thường để lại không nên trừ vào tiền cọc, xin ông cân nhắc lại ạ."
        ],
        "r": [
         "斟酌。……好，我斟酌。",
         "Zhēn zhuó.… hǎo, wǒ zhēn zhuó.",
         "Cân nhắc. …Được, tôi cân nhắc."
        ]
       },
       {
        "l": [
         "合情合理的話，那您為什麼不自己住？",
         "Hé qíng hé lǐ de huà, nà nín wèi shén me bú zì jǐ zhù?",
         "Nếu hợp tình hợp lý thì sao ông không tự ở?"
        ],
        "r": [
         "……這兩件事有關係嗎？",
         "… zhè liǎng jiàn shì yǒu guān xì ma?",
         "…Hai chuyện này có liên quan không?"
        ],
        "why": "Vặn lại kiểu này lạc đề. Nói rõ trách nhiệm thuộc về ai: 修繕的責任在房東."
       }
      ]
     }
    }
   },
   "zd5": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "押金還沒退喔？哎唷，這個羅先生，小氣是出了名的啦！",
     "Yā jīn hái méi tuì o? Āi yō, zhè ge Luó xiān shēng, xiǎo qì shì chū le míng de la!",
     "Cọc còn chưa trả à? Ối dào, cái ông La này, keo kiệt có tiếng đấy!"
    ],
    "g": "Kể tình hình cho cô Lâm.",
    "o": [
     {
      "t": "ok",
      "l": [
       "他說要想一想，已經五天了。",
       "Tā shuō yào xiǎng yì xiǎng, yǐ jīng wǔ tiān le.",
       "Ông ấy bảo để nghĩ, đã năm ngày rồi ạ."
      ],
      "rel": 1,
      "go": "zd6",
      "r": [
       "五天！不能再等了，要寫訊息，留紀錄！",
       "Wǔ tiān! Bù néng zài děng le, yào xiě xùn xī, liú jì lù!",
       "Năm ngày! Không đợi nữa, phải viết tin nhắn, để lại dấu vết!"
      ],
      "nat": [
       "他一直說再想想，都過五天了。",
       "Tā yì zhí shuō zài xiǎng xiǎng, dōu guò wǔ tiān le.",
       "都過五天了: \"đã năm ngày rồi đấy\", 都 tỏ ý sốt ruột."
      ]
     },
     {
      "t": "ok",
      "l": [
       "阿姨，如果他一直不退，該怎麼辦？",
       "Ā yí, rú guǒ tā yì zhí bú tuì, gāi zěn me bàn?",
       "Cô ơi, nếu ông ấy cứ không trả thì làm sao ạ?"
      ],
      "rel": 2,
      "go": "zd6",
      "r": [
       "可以去區公所申請調解，不用錢的啦！不過先傳訊息。",
       "Kě yǐ qù qū gōng suǒ shēn qǐng diào jiě, bú yòng qián de la! Bú guò xiān chuán xùn xī.",
       "Có thể ra văn phòng quận xin hòa giải, không mất tiền đâu! Nhưng nhắn tin trước đã."
      ]
     },
     {
      "t": "off",
      "l": [
       "算了，錢送給他好了。",
       "Suàn le, qián sòng gěi tā hǎo le.",
       "Thôi ạ, cho ông ấy luôn số tiền đó."
      ],
      "rel": 0,
      "r": [
       "算了？哎唷，那是你辛苦賺的錢耶！",
       "Suàn le? Āi yō, nà shì nǐ xīn kǔ zhuàn de qián ye!",
       "Thôi? Ối dào, đó là tiền cháu vất vả kiếm được mà!"
      ],
      "why": "Tiền cọc là của bạn. 算了 là bỏ qua, chỉ nên dùng khi thật sự không cần."
     }
    ],
    "nar": "Tối thứ Năm. Tin nhắn cuối của ông La vẫn chỉ có ba chữ: \"再想想\".",
    "pl": "Điện thoại",
    "at": [
     4,
     1170
    ],
    "lv": {
     "A2": {
      "l": [
       "哎唷，羅先生還沒還你錢喔？他真的很小氣啦！",
       "Āi yō, Luó xiān shēng hái méi huán nǐ qián o? Tā zhēn de hěn xiǎo qì la!",
       "Ối dào, ông La vẫn chưa trả tiền cháu à? Ông ấy keo thật đấy!"
      ],
      "o": [
       {
        "l": [
         "對，我已經等五天了。",
         "Duì, wǒ yǐ jīng děng wǔ tiān le.",
         "Vâng, cháu đợi năm ngày rồi ạ."
        ],
        "r": [
         "五天！你要傳訊息給他！",
         "Wǔ tiān! Nǐ yào chuán xùn xī gěi tā!",
         "Năm ngày! Cháu phải nhắn tin cho ông ấy!"
        ]
       },
       {
        "l": [
         "阿姨，他不還錢，怎麼辦？",
         "Ā yí, tā bù huán qián, zěn me bàn?",
         "Cô ơi, ông ấy không trả tiền thì làm sao ạ?"
        ],
        "r": [
         "區公所可以幫忙，不用錢的啦！先傳訊息給他！",
         "Qū gōng suǒ kě yǐ bāng máng, bú yòng qián de la! Xiān chuán xùn xī gěi tā!",
         "Văn phòng quận giúp được, không mất tiền đâu! Nhắn tin cho ông ấy trước đã!"
        ]
       },
       {
        "l": [
         "沒關係，我不要錢了。",
         "Méi guān xi, wǒ bú yào qián le.",
         "Không sao ạ, cháu không cần tiền nữa."
        ],
        "r": [
         "哎唷，那是你的錢耶！",
         "Āi yō, nà shì nǐ de qián ye!",
         "Ối dào, đó là tiền của cháu mà!"
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "哎唷，都這麼多天了，押金還卡在他手上？那個羅先生喔，一毛不拔是出了名的啦！",
       "Āi yō, dōu zhè me duō tiān le, yā jīn hái kǎ zài tā shǒu shàng? Nà ge Luó xiān shēng o, yì máo bù bá shì chū le míng de la!",
       "Ối dào, bao nhiêu ngày rồi mà cọc vẫn kẹt trong tay ông ấy? Cái ông La đó à, vắt cổ chày ra nước có tiếng rồi!"
      ],
      "o": [
       {
        "l": [
         "他一直用「再想想」來拖延，都五天了，我有點不安。",
         "Tā yì zhí yòng “zài xiǎng xiǎng” lái tuō yán, dōu wǔ tiān le, wǒ yǒu diǎn bù ān.",
         "Ông ấy cứ lấy câu \"nghĩ thêm đã\" để trì hoãn, năm ngày rồi, cháu hơi bất an ạ."
        ],
        "r": [
         "不能讓他這樣拖啦！寫訊息，訂一個期限！",
         "Bù néng ràng tā zhè yàng tuō la! Xiě xùn xī, dìng yí ge qí xiàn!",
         "Không để ông ấy câu giờ thế được! Viết tin nhắn, đặt một thời hạn!"
        ]
       },
       {
        "l": [
         "萬一他堅持不退，我有什麼管道可以處理？",
         "Wàn yì tā jiān chí bú tuì, wǒ yǒu shén me guǎn dào kě yǐ chǔ lǐ?",
         "Lỡ ông ấy nhất quyết không trả, cháu có kênh nào để giải quyết không ạ?"
        ],
        "r": [
         "區公所的調解委員會啊，免費的啦！不過，先禮後兵！",
         "Qū gōng suǒ de diào jiě wěi yuán huì a, miǎn fèi de la! Bú guò, xiān lǐ hòu bīng!",
         "Ủy ban hòa giải ở văn phòng quận ấy, miễn phí! Nhưng mà lễ phép trước, mạnh tay sau!"
        ]
       },
       {
        "l": [
         "也許他比我更需要這筆錢吧。",
         "Yě xǔ tā bǐ wǒ gèng xū yào zhè bǐ qián ba.",
         "Có lẽ ông ấy cần khoản tiền này hơn cháu."
        ],
        "r": [
         "哎唷，他有三間房子，你有幾間啦？",
         "Āi yō, tā yǒu sān jiān fáng zi, nǐ yǒu jǐ jiān la?",
         "Ối dào, ông ấy có ba căn nhà, cháu có mấy căn nào?"
        ],
        "why": "Nhường nhịn đúng chỗ là tốt, nhưng tiền cọc là quyền của người thuê."
       }
      ]
     }
    }
   },
   "zd6": {
    "bg": "quan",
    "who": "lin",
    "mood": "calm",
    "l": [
     "那你要怎麼寫？念給阿姨聽聽看。",
     "Nà nǐ yào zěn me xiě? Niàn gěi ā yí tīng ting kàn.",
     "Thế cháu định viết thế nào? Đọc cho cô nghe thử."
    ],
    "g": "Soạn tin nhắn đòi cọc.",
    "o": [
     {
      "t": "ok",
      "l": [
       "「羅先生您好，我已經搬走了，請您在月底以前退還押金，謝謝。」",
       "“Luó xiān shēng nín hǎo, wǒ yǐ jīng bān zǒu le, qǐng nín zài yuè dǐ yǐ qián tuì huán yā jīn, xiè xie.”",
       "\"Chào ông La, tôi đã dọn đi rồi, xin ông trả lại tiền cọc trước cuối tháng, cảm ơn ông.\""
      ],
      "rel": 1,
      "go": "zd7",
      "r": [
       "有日期，有禮貌，很好！傳出去！",
       "Yǒu rì qí, yǒu lǐ mào, hěn hǎo! Chuán chū qù!",
       "Có ngày, có phép tắc, tốt lắm! Gửi đi!"
      ]
     },
     {
      "t": "ok",
      "l": [
       "「羅先生，月底以前如果沒有結果，我會申請調解。」",
       "“Luó xiān shēng, yuè dǐ yǐ qián rú guǒ méi yǒu jié guǒ, wǒ huì shēn qǐng diào jiě.”",
       "\"Ông La, nếu trước cuối tháng không có kết quả, tôi sẽ xin hòa giải.\""
      ],
      "rel": 2,
      "go": "zd7",
      "r": [
       "哎唷，有氣勢！這樣他就會怕了啦！",
       "Āi yō, yǒu qì shì! Zhè yàng tā jiù huì pà le la!",
       "Ối dào, có khí thế! Thế này là ông ấy sợ ngay!"
      ]
     },
     {
      "t": "bad",
      "l": [
       "「快還錢！不還的話，你就慘了！」",
       "“Kuài huán qián! Bù huán de huà, nǐ jiù cǎn le!”",
       "\"Trả tiền mau! Không trả thì ông thảm rồi!\""
      ],
      "rel": 0,
      "r": [
       "不行不行！這樣變成你在恐嚇他了啦！",
       "Bù xíng bù xíng! Zhè yàng biàn chéng nǐ zài kǒng hè tā le la!",
       "Không được không được! Thế này thành ra cháu đe dọa ông ấy đấy!"
      ],
      "why": "Lời đe dọa có thể khiến chính bạn gặp rắc rối. Viết rõ sự việc, số tiền, hạn chót là đủ."
     }
    ],
    "pl": "Điện thoại",
    "lv": {
     "A2": {
      "l": [
       "你要寫什麼？念給阿姨聽。",
       "Nǐ yào xiě shén me? Niàn gěi ā yí tīng.",
       "Cháu định viết gì? Đọc cô nghe."
      ],
      "o": [
       {
        "l": [
         "「羅先生您好，請您這個月底以前把押金還給我。謝謝。」",
         "“Luó xiān shēng nín hǎo, qǐng nín zhè ge yuè dǐ yǐ qián bǎ yā jīn huán gěi wǒ. Xiè xie.”",
         "\"Chào ông La, xin ông trả tiền cọc cho tôi trước cuối tháng này. Cảm ơn ông.\""
        ],
        "r": [
         "很好，很有禮貌！傳出去！",
         "Hěn hǎo, hěn yǒu lǐ mào! Chuán chū qù!",
         "Tốt lắm, rất lễ phép! Gửi đi!"
        ]
       },
       {
        "l": [
         "「羅先生，您不還押金，我就去區公所。」",
         "“Luó xiān shēng, nín bù huán yā jīn, wǒ jiù qù qū gōng suǒ.”",
         "\"Ông La, nếu ông không trả cọc thì tôi sẽ ra văn phòng quận.\""
        ],
        "r": [
         "哎唷，很厲害喔！他會緊張啦！",
         "Āi yō, hěn lì hài o! Tā huì jǐn zhāng la!",
         "Ối dào, ghê đấy! Ông ấy sẽ lo cho xem!"
        ]
       },
       {
        "l": [
         "「你不還錢，我就打你！」",
         "“Nǐ bù huán qián, wǒ jiù dǎ nǐ!”",
         "\"Ông không trả tiền thì tôi đánh ông!\""
        ],
        "r": [
         "不行不行！不可以說這種話啦！",
         "Bù xíng bù xíng! Bù kě yǐ shuō zhè zhǒng huà la!",
         "Không được không được! Không được nói kiểu đó!"
        ]
       }
      ]
     },
     "B2": {
      "l": [
       "寫訊息要不卑不亢，讓他挑不出毛病！你打算怎麼寫？念給阿姨聽聽。",
       "Xiě xùn xī yào bù bēi bú kàng, ràng tā tiāo bù chū máo bìng! Nǐ dǎ suàn zěn me xiě? Niàn gěi ā yí tīng ting.",
       "Nhắn tin phải không nhún mà cũng không gắt, để ông ấy không bắt bẻ được! Cháu định viết thế nào? Đọc cô nghe xem."
      ],
      "o": [
       {
        "l": [
         "「羅先生您好，本人已於上週六完成點交，敬請於月底前退還押金兩個月。」",
         "“Luó xiān shēng nín hǎo, běn rén yǐ yú shàng zhōu liù wán chéng diǎn jiāo, jìng qǐng yú yuè dǐ qián tuì huán yā jīn liǎng ge yuè.”",
         "\"Chào ông La, tôi đã hoàn tất bàn giao vào thứ Bảy tuần trước, kính mong ông hoàn trả hai tháng tiền cọc trước cuối tháng.\""
        ],
        "r": [
         "哇，像公家機關寫的一樣！漂亮！",
         "Wā, xiàng gōng jiā jī guān xiě de yí yàng! Piào liàng!",
         "Ôi, như cơ quan nhà nước viết ấy! Đẹp!"
        ]
       },
       {
        "l": [
         "「羅先生，若月底前仍未收到押金，我將向區公所申請調解。」",
         "“Luó xiān shēng, ruò yuè dǐ qián réng wèi shōu dào yā jīn, wǒ jiāng xiàng qū gōng suǒ shēn qǐng diào jiě.”",
         "\"Ông La, nếu trước cuối tháng vẫn chưa nhận được tiền cọc, tôi sẽ nộp đơn xin hòa giải ở văn phòng quận.\""
        ],
        "r": [
         "哎唷，軟中帶硬！他看了一定坐不住啦！",
         "Āi yō, ruǎn zhōng dài yìng! Tā kàn le yí dìng zuò bú zhù la!",
         "Ối dào, mềm mà có cứng! Ông ấy đọc xong là ngồi không yên!"
        ]
       },
       {
        "l": [
         "「再不還錢，我就讓整條街都知道您是什麼樣的人！」",
         "“Zài bù huán qián, wǒ jiù ràng zhěng tiáo jiē dōu zhī dào nín shì shén me yàng de rén!”",
         "\"Còn không trả tiền, tôi sẽ cho cả con phố biết ông là người thế nào!\""
        ],
        "r": [
         "哎唷，這樣就變成你理虧了啦！",
         "Āi yō, zhè yàng jiù biàn chéng nǐ lǐ kuī le la!",
         "Ối dào, thế này thì thành ra cháu đuối lý mất!"
        ],
        "why": "Dọa bêu xấu người khác khiến bạn từ có lý thành đuối lý. Chỉ nêu sự việc và thời hạn."
       }
      ]
     }
    }
   },
   "zd7": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "看到了。不必去調解吧，那麼麻煩。",
     "Kàn dào le. Bú bì qù diào jiě ba, nà me má fan.",
     "Tôi thấy rồi. Không cần hòa giải đâu, phiền phức thế."
    ],
    "g": "Chọn cách giải quyết.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我也不想麻煩，那我們見面談，好嗎？",
       "Wǒ yě bù xiǎng má fan, nà wǒ mén jiàn miàn tán, hǎo ma?",
       "Tôi cũng không muốn phiền, vậy mình gặp nói chuyện được không ạ?"
      ],
      "rel": 1,
      "go": "zd8",
      "r": [
       "好。星期六下午兩點，月河咖啡。",
       "Hǎo. Xīng qí liù xià wǔ liǎng diǎn, Yuè Hé kā fēi.",
       "Được. Hai giờ chiều thứ Bảy, cà phê Nguyệt Hà."
      ]
     },
     {
      "t": "ok",
      "l": [
       "我覺得請別人幫忙看，對我們都公平。",
       "Wǒ jué de qǐng bié rén bāng máng kàn, duì wǒ mén dōu gōng píng.",
       "Tôi thấy nhờ người khác xem giúp thì công bằng cho cả hai."
      ],
      "rel": 1,
      "go": "zd9",
      "r": [
       "……公平。好，那就去。",
       "… gōng píng. Hǎo, nà jiù qù.",
       "…Công bằng. Được, vậy thì đi."
      ]
     },
     {
      "t": "bad",
      "l": [
       "調解很好吃嗎？",
       "Diào jiě hěn hǎo chī ma?",
       "Hòa giải ngon lắm à?"
      ],
      "rel": 0,
      "r": [
       "……你是餓了嗎？",
       "… nǐ shì è le ma?",
       "…Cô đói à?"
      ],
      "why": "調解 là hòa giải: có người thứ ba giúp hai bên thỏa thuận."
     }
    ],
    "nar": "Hai phút sau, điện thoại rung.",
    "pl": "Tin nhắn",
    "at": [
     4,
     1210
    ],
    "lv": {
     "A2": {
      "l": [
       "我看到了。不要去區公所，太麻煩。",
       "Wǒ kàn dào le. Bú yào qù qū gōng suǒ, tài má fan.",
       "Tôi thấy rồi. Đừng ra văn phòng quận, phiền lắm."
      ],
      "o": [
       {
        "l": [
         "好，那我們見面說，可以嗎？",
         "Hǎo, nà wǒ mén jiàn miàn shuō, kě yǐ ma?",
         "Vâng, vậy mình gặp nhau nói được không ạ?"
        ],
        "r": [
         "可以。星期六下午兩點，月河咖啡。",
         "Kě yǐ. Xīng qí liù xià wǔ liǎng diǎn, Yuè Hé kā fēi.",
         "Được. Hai giờ chiều thứ Bảy, cà phê Nguyệt Hà."
        ]
       },
       {
        "l": [
         "可是，有人幫忙，比較公平。",
         "Kě shì, yǒu rén bāng máng, bǐ jiào gōng píng.",
         "Nhưng có người giúp thì công bằng hơn ạ."
        ],
        "r": [
         "……好吧。那就去。",
         "… hǎo ba. Nà jiù qù.",
         "…Thôi được. Vậy thì đi."
        ]
       },
       {
        "l": [
         "區公所不遠，走路就到了。",
         "Qū gōng suǒ bù yuǎn, zǒu lù jiù dào le.",
         "Văn phòng quận không xa, đi bộ là tới."
        ],
        "r": [
         "我不是說路。我是說這件事。",
         "Wǒ bú shì shuō lù. Wǒ shì shuō zhè jiàn shì.",
         "Tôi không nói đường đi. Tôi nói chuyện này."
        ],
        "why": "麻煩 ở đây là phiền phức về thủ tục, không phải đường xa."
       }
      ]
     },
     "B2": {
      "l": [
       "訊息收到了。為了這點錢鬧到調解委員會，未免小題大作。",
       "Xùn xī shōu dào le. Wèi le zhè diǎn qián nào dào diào jiě wěi yuán huì, wèi miǎn xiǎo tí dà zuò.",
       "Tôi nhận tin rồi. Vì chút tiền này mà làm tới ủy ban hòa giải thì e là chuyện bé xé ra to."
      ],
      "o": [
       {
        "l": [
         "我也希望能私下解決，不如我們當面把話說清楚。",
         "Wǒ yě xī wàng néng sī xià jiě jué, bù rú wǒ mén dāng miàn bǎ huà shuō qīng chu.",
         "Tôi cũng mong giải quyết riêng được, hay là mình gặp mặt nói cho rõ ạ."
        ],
        "r": [
         "可以。星期六下午兩點，月河咖啡，我請。",
         "Kě yǐ. Xīng qí liù xià wǔ liǎng diǎn, Yuè Hé kā fēi, wǒ qǐng.",
         "Được. Hai giờ chiều thứ Bảy, cà phê Nguyệt Hà, tôi mời."
        ]
       },
       {
        "l": [
         "由第三方來協調，對您對我都是一種保障。",
         "Yóu dì sān fāng lái xié diào, duì nín duì wǒ dōu shì yì zhǒng bǎo zhàng.",
         "Có bên thứ ba dàn xếp thì với ông hay với tôi đều là một sự bảo đảm."
        ],
        "r": [
         "……保障。說得過去。那就去。",
         "… bǎo zhàng. Shuō de guò qù. Nà jiù qù.",
         "…Bảo đảm. Nghe cũng được. Vậy thì đi."
        ]
       },
       {
        "l": [
         "小題目也要認真寫，老師說的。",
         "Xiǎo tí mù yě yào rèn zhēn xiě, lǎo shī shuō de.",
         "Đề nhỏ cũng phải làm nghiêm túc, cô giáo bảo thế."
        ],
        "r": [
         "……我說的不是考試。",
         "… wǒ shuō de bú shì kǎo shì.",
         "…Tôi không nói chuyện thi cử."
        ],
        "why": "小題大作 là chuyện bé xé ra to, không liên quan tới đề thi."
       }
      ]
     }
    }
   },
   "zd8": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "我算過了，油漆三千塊。一人一半，怎麼樣？",
     "Wǒ suàn guò le, yóu qī sān qiān kuài. Yì rén yí bàn, zěn me yàng?",
     "Tôi tính rồi, tiền sơn ba nghìn. Mỗi người một nửa, thế nào?"
    ],
    "g": "Nhận hoặc giữ lập trường.",
    "o": [
     {
      "t": "ok",
      "l": [
       "可以，但是請寫下來，今天就轉帳給我。",
       "Kě yǐ, dàn shì qǐng xiě xià lái, jīn tiān jiù zhuǎn zhàng gěi wǒ.",
       "Được ạ, nhưng xin viết ra giấy, và chuyển khoản cho tôi ngay hôm nay."
      ],
      "rel": 1,
      "go": "zdA",
      "r": [
       "好。你做事，跟我一樣清楚。",
       "Hǎo. Nǐ zuò shì, gēn wǒ yí yàng qīng chu.",
       "Được. Cô làm việc rõ ràng như tôi vậy."
      ],
      "nat": [
       "那就寫個收據，今天轉給我，可以嗎？",
       "Nà jiù xiě ge shōu jù, jīn tiān zhuǎn gěi wǒ, kě yǐ ma?",
       "寫個收據: viết cái biên nhận. Thỏa thuận tiền bạc luôn nên có giấy."
      ]
     },
     {
      "t": "ok",
      "l": [
       "謝謝您，可是水漬不是我造成的，我希望全部退還。",
       "Xiè xie nín, kě shì shuǐ zì bú shì wǒ zào chéng de, wǒ xī wàng quán bù tuì huán.",
       "Cảm ơn ông, nhưng vết nước không phải do tôi gây ra, tôi mong được trả lại toàn bộ."
      ],
      "rel": 2,
      "go": "zdB",
      "r": [
       "……",
       "…",
       "…"
      ]
     },
     {
      "t": "bad",
      "l": [
       "一人一半？那我要左邊。",
       "Yì rén yí bàn? Nà wǒ yào zuǒ biān.",
       "Mỗi người một nửa? Vậy tôi lấy bên trái."
      ],
      "rel": 0,
      "r": [
       "我說的是錢，不是蛋糕。",
       "Wǒ shuō de shì qián, bú shì dàn gāo.",
       "Tôi nói tiền, không phải bánh ngọt."
      ],
      "why": "一人一半 ở đây là chia đôi số tiền phải trả."
     }
    ],
    "pl": "Quán Nguyệt Hà",
    "at": [
     6,
     840
    ],
    "lv": {
     "A2": {
      "l": [
       "油漆要三千塊。你付一半，我付一半，好嗎？",
       "Yóu qī yào sān qiān kuài. Nǐ fù yí bàn, wǒ fù yí bàn, hǎo ma?",
       "Sơn hết ba nghìn. Cô trả một nửa, tôi trả một nửa, được không?"
      ],
      "o": [
       {
        "l": [
         "好，可是請今天就給我錢，也請寫下來。",
         "Hǎo, kě shì qǐng jīn tiān jiù gěi wǒ qián, yě qǐng xiě xià lái.",
         "Được ạ, nhưng xin đưa tiền cho tôi ngay hôm nay, và viết ra giấy."
        ],
        "r": [
         "好。你很清楚。",
         "Hǎo. Nǐ hěn qīng chu.",
         "Được. Cô rất rõ ràng."
        ]
       },
       {
        "l": [
         "對不起，不是我弄的，我不想付。",
         "Duì bù qǐ, bú shì wǒ nòng de, wǒ bù xiǎng fù.",
         "Xin lỗi ông, không phải tôi làm, tôi không muốn trả ạ."
        ],
        "r": [
         "……",
         "…",
         "…"
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "我請人估過價，粉刷三千塊。各退一步，一人負擔一半，你能接受嗎？",
       "Wǒ qǐng rén gū guò jià, fěn shuā sān qiān kuài. Gè tuì yí bù, yì rén fù dān yí bàn, nǐ néng jiē shòu ma?",
       "Tôi nhờ người báo giá rồi, sơn lại ba nghìn. Mỗi bên lùi một bước, mỗi người chịu một nửa, cô chấp nhận được không?"
      ],
      "o": [
       {
        "l": [
         "為了早點結束，我可以接受，但請立字據，並且當場轉帳。",
         "Wèi le zǎo diǎn jié shù, wǒ kě yǐ jiē shòu, dàn qǐng lì zì jù, bìng qiě dāng chǎng zhuǎn zhàng.",
         "Để xong sớm thì tôi chấp nhận, nhưng xin lập giấy tờ và chuyển khoản tại chỗ ạ."
        ],
        "r": [
         "好。跟你打交道，不用說第二遍。",
         "Hǎo. Gēn nǐ dǎ jiāo dào, bú yòng shuō dì èr biàn.",
         "Được. Làm việc với cô không phải nói tới lần thứ hai."
        ]
       },
       {
        "l": [
         "我很感謝您的誠意，但原則上，不是我造成的，我不該負擔。",
         "Wǒ hěn gǎn xiè nín de chéng yì, dàn yuán zé shàng, bú shì wǒ zào chéng de, wǒ bù gāi fù dān.",
         "Tôi rất cảm ơn thiện chí của ông, nhưng về nguyên tắc, không phải tôi gây ra thì tôi không nên chịu ạ."
        ],
        "r": [
         "……原則。",
         "… yuán zé.",
         "…Nguyên tắc."
        ]
       },
       {
        "l": [
         "各退一步？那我先退到門口。",
         "Gè tuì yí bù? Nà wǒ xiān tuì dào mén kǒu.",
         "Mỗi bên lùi một bước? Vậy tôi lùi ra cửa trước."
        ],
        "r": [
         "……我是說讓步。坐下。",
         "… wǒ shì shuō ràng bù. Zuò xià.",
         "…Tôi nói nhượng bộ. Ngồi xuống."
        ],
        "why": "各退一步 là mỗi bên nhường một chút để thỏa thuận."
       }
      ]
     }
    }
   },
   "zd9": {
    "bg": "quan",
    "who": "tiao",
    "mood": "calm",
    "l": [
     "兩位請坐，一個一個來。請房客先說明。",
     "Liǎng wèi qǐng zuò, yí ge yí ge lái. Qǐng fáng kè xiān shuō míng.",
     "Mời hai vị ngồi, lần lượt từng người. Mời người thuê trình bày trước."
    ],
    "g": "Trình bày sự việc.",
    "o": [
     {
      "t": "ok",
      "l": [
       "我搬進來的時候，牆角就有水漬了，我有紀錄。",
       "Wǒ bān jìn lái de shí hòu, qiáng jiǎo jiù yǒu shuǐ zì le, wǒ yǒu jì lù.",
       "Lúc tôi dọn vào, góc tường đã có vết nước rồi, tôi có ghi lại ạ."
      ],
      "rel": 1,
      "go": "zd10",
      "r": [
       "好，紀錄我看到了，日期也很清楚。",
       "Hǎo, jì lù wǒ kàn dào le, rì qí yě hěn qīng chu.",
       "Được, tôi đã xem bản ghi, ngày tháng cũng rõ ràng."
      ]
     },
     {
      "t": "ok",
      "l": [
       "房子沒有損壞，所以我希望拿回兩個月的押金。",
       "Fáng zi méi yǒu sǔn huài, suǒ yǐ wǒ xī wàng ná huí liǎng ge yuè de yā jīn.",
       "Căn nhà không bị hư hại, nên tôi mong lấy lại hai tháng tiền cọc."
      ],
      "rel": 1,
      "go": "zd10",
      "r": [
       "你的要求很清楚。房東，請先讓她說完。",
       "Nǐ de yāo qiú hěn qīng chu. Fáng dōng, qǐng xiān ràng tā shuō wán.",
       "Yêu cầu của cô rất rõ. Chủ nhà, xin để cô ấy nói hết đã."
      ]
     },
     {
      "t": "bad",
      "l": [
       "他很小氣，他是壞人！",
       "Tā hěn xiǎo qì, tā shì huài rén!",
       "Ông ấy keo kiệt, ông ấy là người xấu!"
      ],
      "rel": 0,
      "r": [
       "請說事情，不要批評人。",
       "Qǐng shuō shì qíng, bú yào pī píng rén.",
       "Xin nói sự việc, đừng phê phán con người."
      ],
      "why": "Khi hòa giải, hãy nói thời gian, sự việc, yêu cầu. Chê bai làm bạn mất điểm."
     }
    ],
    "pl": "Văn phòng quận",
    "at": [
     2,
     600
    ],
    "lv": {
     "A2": {
      "l": [
       "請坐。房客先說，房東等一下再說。",
       "Qǐng zuò. Fáng kè xiān shuō, fáng dōng děng yí xià zài shuō.",
       "Mời ngồi. Người thuê nói trước, chủ nhà lát nữa nói."
      ],
      "o": [
       {
        "l": [
         "我搬來的時候，牆上就黑黑的了。",
         "Wǒ bān lái de shí hòu, qiáng shàng jiù hēi hēi de le.",
         "Lúc tôi dọn tới, tường đã đen đen rồi ạ."
        ],
        "r": [
         "好，我看到紀錄了。",
         "Hǎo, wǒ kàn dào jì lù le.",
         "Được, tôi thấy bản ghi rồi."
        ]
       },
       {
        "l": [
         "房子沒有壞，請他還我兩個月的押金。",
         "Fáng zi méi yǒu huài, qǐng tā huán wǒ liǎng ge yuè de yā jīn.",
         "Nhà không hỏng, xin ông ấy trả tôi hai tháng tiền cọc."
        ],
        "r": [
         "好，我知道你的意思了。",
         "Hǎo, wǒ zhī dào nǐ de yì si le.",
         "Được, tôi hiểu ý cô rồi."
        ]
       },
       null
      ]
     },
     "B2": {
      "l": [
       "調解的目的是取得共識，不是分輸贏。請房客先陳述事情的經過。",
       "Diào jiě de mù dì shì qǔ de gòng shí, bú shì fēn shū yíng. Qǐng fáng kè xiān chén shù shì qíng de jīng guò.",
       "Mục đích của hòa giải là đạt được đồng thuận, không phải phân thắng thua. Mời người thuê trình bày diễn biến sự việc trước."
      ],
      "o": [
       {
        "l": [
         "入住時牆角已有水漬，我當天就留下了紀錄，請您過目。",
         "Rù zhù shí qiáng jiǎo yǐ yǒu shuǐ zì, wǒ dāng tiān jiù liú xià le jì lù, qǐng nín guò mù.",
         "Lúc vào ở góc tường đã có vết nước, tôi lưu lại ngay hôm đó, mời bà xem qua ạ."
        ],
        "r": [
         "時間和內容都很明確，謝謝。",
         "Shí jiān hé nèi róng dōu hěn míng què, xiè xie.",
         "Thời gian và nội dung đều rất rõ ràng, cảm ơn cô."
        ]
       },
       {
        "l": [
         "我按時付租，房屋也沒有人為損壞，因此請求全額退還押金。",
         "Wǒ àn shí fù zū, fáng wū yě méi yǒu rén wèi sǔn huài, yīn cǐ qǐng qiú quán é tuì huán yā jīn.",
         "Tôi trả tiền thuê đúng hạn, căn nhà cũng không bị ai làm hỏng, vì vậy tôi đề nghị hoàn trả toàn bộ tiền cọc."
        ],
        "r": [
         "訴求很清楚。羅先生，請先聽她說完。",
         "Sù qiú hěn qīng chu. Luó xiān shēng, qǐng xiān tīng tā shuō wán.",
         "Yêu cầu rất rõ. Ông La, xin nghe cô ấy nói hết đã."
        ]
       },
       {
        "l": [
         "反正我一定要贏，他一定要輸。",
         "Fǎn zhèng wǒ yí dìng yào yíng, tā yí dìng yào shū.",
         "Dù sao thì tôi phải thắng, ông ấy phải thua."
        ],
        "r": [
         "剛才說過了，這裡不分輸贏。",
         "Gāng cái shuō guò le, zhè lǐ bù fēn shū yíng.",
         "Vừa nói rồi, ở đây không phân thắng thua."
        ],
        "why": "Hòa giải cần 共識 (đồng thuận). Trình bày sự việc và yêu cầu, đừng nói chuyện thắng thua."
       }
      ]
     }
    }
   },
   "zd10": {
    "bg": "quan",
    "who": "tiao",
    "mood": "calm",
    "l": [
     "房東擔心修理費太高。你有什麼建議嗎？",
     "Fáng dōng dān xīn xiū lǐ fèi tài gāo. Nǐ yǒu shén me jiàn yì ma?",
     "Chủ nhà lo phí sửa chữa quá cao. Cô có đề nghị gì không?"
    ],
    "g": "Đề nghị một cách mà cả hai cùng chịu được.",
    "o": [
     {
      "t": "ok",
      "l": [
       "修理費不應該由我付，請他全部退還。",
       "Xiū lǐ fèi bù yīng gāi yóu wǒ fù, qǐng tā quán bù tuì huán.",
       "Phí sửa chữa không nên do tôi trả, xin ông ấy trả lại toàn bộ."
      ],
      "rel": 1,
      "go": "zdB",
      "r": [
       "房客的說法有道理。羅先生，您的意思呢？",
       "Fáng kè de shuō fǎ yǒu dào lǐ. Luó xiān shēng, nín de yì si ne?",
       "Người thuê nói có lý. Ông La, ý ông thế nào?"
      ]
     },
     {
      "t": "ok",
      "l": [
       "如果他把漏水修好，我可以介紹朋友來租。",
       "Rú guǒ tā bǎ lòu shuǐ xiū hǎo, wǒ kě yǐ jiè shào péng you lái zū.",
       "Nếu ông ấy sửa xong chỗ thấm, tôi có thể giới thiệu bạn tới thuê."
      ],
      "rel": 3,
      "go": "zdC",
      "r": [
       "這個提議對雙方都好。",
       "Zhè ge tí yì duì shuāng fāng dōu hǎo.",
       "Đề nghị này tốt cho cả hai bên."
      ]
     },
     {
      "t": "bad",
      "l": [
       "我建議他多運動。",
       "Wǒ jiàn yì tā duō yùn dòng.",
       "Tôi đề nghị ông ấy tập thể dục nhiều hơn."
      ],
      "rel": 0,
      "r": [
       "……我是問修理費的事。",
       "… wǒ shì wèn xiū lǐ fèi de shì.",
       "…Tôi hỏi chuyện phí sửa chữa."
      ],
      "why": "建議 là đề nghị, nhưng phải đúng chủ đề đang bàn: 修理費."
     }
    ],
    "pl": "Văn phòng quận",
    "lv": {
     "A2": {
      "l": [
       "房東說，修房子很貴。你覺得怎麼做比較好？",
       "Fáng dōng shuō, xiū fáng zi hěn guì. Nǐ jué de zěn me zuò bǐ jiào hǎo?",
       "Chủ nhà nói sửa nhà rất đắt. Cô thấy làm thế nào thì tốt hơn?"
      ],
      "o": [
       {
        "l": [
         "那是房東的事，請他把錢都還給我。",
         "Nà shì fáng dōng de shì, qǐng tā bǎ qián dōu huán gěi wǒ.",
         "Đó là việc của chủ nhà, xin ông ấy trả hết tiền cho tôi ạ."
        ],
        "r": [
         "你說得對。羅先生，您覺得呢？",
         "Nǐ shuō de duì. Luó xiān shēng, nín jué de ne?",
         "Cô nói đúng. Ông La, ông thấy sao?"
        ]
       },
       {
        "l": [
         "請他修好房子，我可以找朋友來住。",
         "Qǐng tā xiū hǎo fáng zi, wǒ kě yǐ zhǎo péng you lái zhù.",
         "Xin ông ấy sửa nhà cho tốt, tôi có thể tìm bạn tới ở."
        ],
        "r": [
         "這個辦法很好，兩位都高興。",
         "Zhè ge bàn fǎ hěn hǎo, liǎng wèi dōu gāo xìng.",
         "Cách này hay, cả hai đều vui."
        ]
       },
       {
        "l": [
         "我覺得這裡很冷。",
         "Wǒ jué de zhè lǐ hěn lěng.",
         "Tôi thấy ở đây lạnh quá."
        ],
        "r": [
         "……我把冷氣關小一點。那，修房子的事呢？",
         "… wǒ bǎ lěng qì guān xiǎo yì diǎn. Nà, xiū fáng zi de shì ne?",
         "…Để tôi giảm máy lạnh. Thế còn chuyện sửa nhà?"
        ],
        "why": "Người ta hỏi cách giải quyết chuyện sửa nhà. Hãy đưa ra ý kiến của bạn."
       }
      ]
     },
     "B2": {
      "l": [
       "房東也有他的難處，整面牆的防水工程所費不貲。你是否有折衷的方案？",
       "Fáng dōng yě yǒu tā de nán chù, zhěng miàn qiáng de fáng shuǐ gōng chéng suǒ fèi bù zī. Nǐ shì fǒu yǒu zhé zhōng de fāng àn?",
       "Chủ nhà cũng có cái khó của ông ấy, làm chống thấm cả bức tường tốn không ít. Cô có phương án dung hòa nào không?"
      ],
      "o": [
       {
        "l": [
         "我能體諒，但責任歸屬很清楚，押金還是應該全額退還。",
         "Wǒ néng tǐ liàng, dàn zé rèn guī shǔ hěn qīng chu, yā jīn hái shì yīng gāi quán é tuì huán.",
         "Tôi thông cảm được, nhưng trách nhiệm thuộc về ai đã rất rõ, tiền cọc vẫn nên được hoàn trả toàn bộ ạ."
        ],
        "r": [
         "於法於理都說得通。羅先生，您的看法是？",
         "Yú fǎ yú lǐ dōu shuō de tōng. Luó xiān shēng, nín de kàn fǎ shì?",
         "Xét luật hay xét lý đều thông. Ông La, quan điểm của ông thế nào?"
        ]
       },
       {
        "l": [
         "如果他願意徹底修好，我可以推薦可靠的朋友接著租，他就不怕空屋了。",
         "Rú guǒ tā yuàn yì chè dǐ xiū hǎo, wǒ kě yǐ tuī jiàn kě kào de péng you jiē zhe zū, tā jiù bú pà kōng wū le.",
         "Nếu ông ấy chịu sửa triệt để, tôi có thể giới thiệu người bạn đáng tin thuê tiếp, ông ấy khỏi lo nhà bỏ trống."
        ],
        "r": [
         "各取所需，這正是調解最理想的結果。",
         "Gè qǔ suǒ xū, zhè zhèng shì diào jiě zuì lǐ xiǎng de jié guǒ.",
         "Ai cũng được điều mình cần, đây chính là kết quả lý tưởng nhất của hòa giải."
        ]
       },
       {
        "l": [
         "防水的話，我建議他穿雨衣。",
         "Fáng shuǐ de huà, wǒ jiàn yì tā chuān yǔ yī.",
         "Nói chống thấm thì tôi đề nghị ông ấy mặc áo mưa."
        ],
        "r": [
         "……是牆壁要防水，不是羅先生。",
         "… shì qiáng bì yào fáng shuǐ, bú shì Luó xiān shēng.",
         "…Là bức tường cần chống thấm, không phải ông La."
        ],
        "why": "防水工程 là thi công chống thấm cho nhà. Câu đáp cần bàn về chi phí và trách nhiệm."
       }
      ]
     }
    }
   },
   "zdA": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "轉好了，你看一下。……高雄熱，多喝水。",
     "Zhuǎn hǎo le, nǐ kàn yí xià.… Gāo Xióng rè, duō hē shuǐ.",
     "Chuyển xong rồi, cô xem đi. …Cao Hùng nóng, uống nhiều nước vào."
    ],
    "end": [
     "Nửa thùng sơn",
     "Tin báo tiền về hiện lên. Ở ô ghi chú, ông La viết: \"gửi người thuê tốt nhất từ trước tới nay\"."
    ],
    "pl": "Quán Nguyệt Hà",
    "lv": {
     "A2": {
      "l": [
       "錢給你了，你看一下。高雄很熱，多喝水。",
       "Qián gěi nǐ le, nǐ kàn yí xià. Gāo Xióng hěn rè, duō hē shuǐ.",
       "Tiền đưa cô rồi, cô xem đi. Cao Hùng nóng lắm, uống nhiều nước vào."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "轉過去了，請核對金額。……到了高雄，租房子也要記得拍照。",
       "Zhuǎn guò qù le, qǐng hé duì jīn é.… dào le Gāo Xióng, zū fáng zi yě yào jì de pāi zhào.",
       "Chuyển rồi, mời cô đối chiếu số tiền. …Xuống Cao Hùng, thuê nhà cũng nhớ chụp ảnh đấy."
      ],
      "o": []
     }
    }
   },
   "zdB": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "兩個月，一塊錢都不少。……隔壁的吳奶奶是我媽。她說，你很照顧她。",
     "Liǎng ge yuè, yí kuài qián dōu bù shǎo.… gé bì de Wú nǎi nǎi shì wǒ mā. Tā shuō, nǐ hěn zhào gù tā.",
     "Hai tháng, không thiếu một đồng. …Bà Ngô phòng bên là mẹ tôi. Bà bảo cháu chăm bà lắm."
    ],
    "end": [
     "Con trai của bà Ngô",
     "Bạn nhớ lại chén chè đậu xanh và những đêm mười một giờ. Ông La ho một tiếng, rồi nói nhỏ câu \"cảm ơn cháu\" đầu tiên trong một năm."
    ],
    "pl": "Điện thoại",
    "lv": {
     "A2": {
      "l": [
       "兩個月的錢都給你了。……吳奶奶是我媽媽。謝謝你幫她。",
       "Liǎng ge yuè de qián dōu gěi nǐ le.… Wú nǎi nǎi shì wǒ mā mā. Xiè xie nǐ bāng tā.",
       "Tiền hai tháng đưa cô hết rồi. …Bà Ngô là mẹ tôi. Cảm ơn cháu đã giúp bà."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "押金全額退還，一塊不少。……吳奶奶是我母親。這一年，承蒙你照顧了。",
       "Yā jīn quán é tuì huán, yí kuài bù shǎo.… Wú nǎi nǎi shì wǒ mǔ qīn. Zhè yì nián, chéng méng nǐ zhào gù le.",
       "Tiền cọc hoàn trả toàn bộ, không thiếu một đồng. …Bà Ngô là mẹ tôi. Một năm qua, nhờ cháu chăm sóc bà."
      ],
      "o": []
     }
    }
   },
   "zdC": {
    "bg": "quan",
    "who": "luo",
    "mood": "calm",
    "l": [
     "漏水，我下星期就修。你的朋友……會不會煮綠豆湯？我媽愛喝。",
     "Lòu shuǐ, wǒ xià xīng qí jiù xiū. Nǐ de péng you… huì bú huì zhǔ lǜ dòu tāng? Wǒ mā ài hē.",
     "Chỗ thấm, tuần sau tôi sửa. Bạn của cháu… có biết nấu chè đậu xanh không? Mẹ tôi thích uống."
    ],
    "end": [
     "Người thuê tiếp theo",
     "Hóa ra bà Ngô là mẹ ông La. Tháng sau, căn phòng có người mới, góc tường trắng tinh, và chiếc bát hoa xanh lại bắt đầu đi qua đi lại."
    ],
    "pl": "Văn phòng quận",
    "lv": {
     "A2": {
      "l": [
       "下星期我會修房子。你的朋友會煮綠豆湯嗎？我媽媽很喜歡。",
       "Xià xīng qí wǒ huì xiū fáng zi. Nǐ de péng you huì zhǔ lǜ dòu tāng ma? Wǒ mā mā hěn xǐ huān.",
       "Tuần sau tôi sửa nhà. Bạn của cháu biết nấu chè đậu xanh không? Mẹ tôi thích lắm."
      ],
      "o": []
     },
     "B2": {
      "l": [
       "防水我下星期就動工。至於你那位朋友……不必多會煮飯，肯陪我媽說說話就好。",
       "Fáng shuǐ wǒ xià xīng qí jiù dòng gōng. Zhì yú nǐ nà wèi péng you… bú bì duō huì zhǔ fàn, kěn péi wǒ mā shuō shuō huà jiù hǎo.",
       "Chống thấm thì tuần sau tôi khởi công. Còn người bạn của cháu… không cần nấu ăn giỏi, chịu trò chuyện với mẹ tôi là được."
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
    "退租",
    "tuì zū",
    "trả phòng",
    ""
   ],
   [
    "退還",
    "tuì huán",
    "hoàn trả",
    "C2+"
   ],
   [
    "紀錄",
    "jì lù",
    "ghi chép, bằng chứng",
    "B2"
   ],
   [
    "申請",
    "shēn qǐng",
    "xin, nộp đơn",
    "B2"
   ],
   [
    "調解",
    "diào jiě",
    "hòa giải",
    "C2+"
   ],
   [
    "處理",
    "chǔ lǐ",
    "xử lý",
    "B2"
   ],
   [
    "公平",
    "gōng píng",
    "công bằng",
    "B2"
   ],
   [
    "建議",
    "jiàn yì",
    "đề nghị",
    "B1"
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
    if (v.pre) y.pre = x.pre.map((m, j) => ({ who: m.who, l: v.pre[j] }));
    if (x.alt && v.alt) y.alt = { need: x.alt.need, l: v.alt };
    if (x.o) y.o = x.o.map((o, j) => { const q = v.o[j]; if (!q) return o; const z = Object.assign({}, o, q); if (lv !== 'A2') delete z.nat; return z; });
  });
  return Object.assign({}, c, { nodes });
};
/* Người chơi không chọn cấp. Mỗi lượt máy lấy một trong ba bộ câu (dễ, vừa, khó) hợp với sức người chơi, ưu tiên bộ chưa gặp; hết chương thì ước tính cấp.
   sv: phần lưu lâu dài của người chơi (thêm sv.seen, sv.est); run: ván đang chơi (thêm run.lv, run.by). Khung chat tự lưu hai thứ này. */
window.TALK = (() => {
  const LV = ['A2', 'B1', 'B2'], memo = {}, at = (k, lv) => memo[k + lv] || (memo[k + lv] = window.storyAt(k, lv).nodes);
  // t: sức người chơi trên thang 0 (A2), 1 (B1), 2 (B2); t = d nghĩa là hiểu chắc một nửa số câu bộ d, t = d + 1 là khoảng chín phần mười
  const est = (sv) => sv.est || (sv.est = { t: 1.3, n: 0 }), name = (t) => (t < .5 ? 'A1' : t < 1.45 ? 'A2' : t < 2.4 ? 'B1' : 'B2');
  return {
    node(sv, run, id) {   // nút của lượt này; gọi lại cùng ván thì vẫn ra đúng bộ câu cũ
      const x = window.STORY[run.k].nodes[id]; run.lv = run.lv || {}; sv.seen = sv.seen || {};
      if (!(id in run.lv)) {
        const s = sv.seen[id] = sv.seen[id] || [0, 0, 0], t = est(sv).t + .25 * Math.min(3, sv.est.s || 0), cost = (i) => s[i] * 2.2 + Math.abs(i + .5 - t), tie = x.tie && sv.tie && sv.tie[x.tie];
        const i = !x.lv ? 1 : tie !== undefined ? tie : [1, 0, 2].reduce((a, b) => (cost(b) < cost(a) ? b : a));
        run.lv[id] = i; s[i]++; (sv.tie = sv.tie || {})[id] = i;
      }
      return at(run.k, LV[run.lv[id]])[id];
    },
    mark(sv, run, id, ok, opts) {   // chỉ gọi cho câu đáp đầu tiên của mỗi lượt; opts: các câu đáp đang hiện
      const e = est(sv), d = run.lv[id], c = opts.filter((o) => o.t === 'ok').length / opts.length, p = c + (1 - c) / (1 + Math.exp(2.2 * (d - e.t)));
      e.t = Math.max(-.8, Math.min(3.2, e.t + (e.n < 25 ? .7 : .4) * ((ok ? 1 : 0) - p))); e.n++; e.s = ok ? (e.s || 0) + 1 : 0;   // s: số lượt đúng liền nhau, càng dài càng thử câu khó hơn
     
      const b = (run.by = run.by || [[0, 0], [0, 0], [0, 0]])[d]; b[1]++; if (ok) b[0]++;
    },
    level(sv) { return sv.est && sv.est.n >= 6 ? name(sv.est.t) : ''; },   // rỗng: chưa đủ câu để ước tính
  };
})();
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
  },
  "ye": {
   "zh": "房仲小葉",
   "py": "fáng zhòng Xiǎo Yè",
   "vi": "Tiểu Diệp, môi giới nhà",
   "ch": "葉",
   "col": "g",
   "g": "f",
   "tone": [
    1.3,
    1.14
   ],
   "say": "Lời nào cũng như quảng cáo: 很搶手, 您運氣真好, 還在還在！"
  },
  "luo": {
   "zh": "羅先生",
   "py": "Luó xiān shēng",
   "vi": "ông La, chủ nhà",
   "ch": "羅",
   "col": "b",
   "g": "m",
   "tone": [
    0.62,
    0.88
   ],
   "say": "Khô khan, tính từng đồng: 照規矩, 寫下來. Nói ít nhưng giữ lời."
  },
  "wu": {
   "zh": "吳奶奶",
   "py": "Wú nǎi nai",
   "vi": "bà Ngô, phòng bên cạnh",
   "ch": "吳",
   "col": "o",
   "g": "f",
   "tone": [
    0.86,
    0.74
   ],
   "say": "Nặng tai, hay hỏi 你說什麼？ Tự xưng 奶奶, lặp chữ: 好好好, 不急不急."
  },
  "kai": {
   "zh": "阿凱",
   "py": "Ā Kǎi",
   "vi": "A Khải, tầng trên, chơi trống",
   "ch": "凱",
   "col": "r",
   "g": "m",
   "tone": [
    1.0,
    1.18
   ],
   "say": "Xởi lởi, hay kêu 真的假的？ 沒事沒事, 也太……了吧."
  },
  "tiao": {
   "zh": "調解委員",
   "py": "tiáo jiě wěi yuán",
   "vi": "hòa giải viên",
   "ch": "調",
   "col": "v",
   "g": "f",
   "tone": [
    0.92,
    0.82
   ],
   "say": "Điềm đạm, công bằng: 請, 一個一個來, 對雙方都好."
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
  },
  {
   "id": "thue",
   "zh": "租屋族 · 阿梅",
   "vi": "Người thuê nhà",
   "ds": "Mai vừa có việc ở Đài Bắc, phải tự tìm phòng, ký hợp đồng và giữ lấy tiền cọc.",
   "chs": [
    "thue",
    "thue2",
    "thue3",
    "thue4"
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
  ],
  "thue": [
   "Căn phòng có góc tường đen",
   "A2–B1"
  ],
  "thue2": [
   "Từng chữ trong hợp đồng",
   "B1"
  ],
  "thue3": [
   "Tiếng nhạc lúc mười một giờ",
   "A2–B1"
  ],
  "thue4": [
   "Hai tháng tiền cọc",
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
  ],
  [
   "za5",
   "ye",
   "Khen \"ánh sáng tự nhiên\" cả lúc trời tối."
  ],
  [
   "zaB",
   "ye",
   "Bị hỏi khó thì đi hỏi chủ nhà thật."
  ],
  [
   "zb3",
   "luo",
   "Nói gì cũng muốn có dấu vết để lại."
  ],
  [
   "hua",
   "luo",
   "Từng hứa: nhà không hỏng thì trả đủ cọc."
  ],
  [
   "zd5",
   "luo",
   "Keo kiệt có tiếng, theo lời cô Lâm."
  ],
  [
   "zdB",
   "luo",
   "Là con trai bà Ngô."
  ],
  [
   "zdC",
   "luo",
   "Là con trai bà Ngô."
  ],
  [
   "za8",
   "wu",
   "Bảo khu nhà \"yên tĩnh lắm\", vì bà không nghe thấy gì."
  ],
  [
   "zb9",
   "wu",
   "Hay nấu chè cho hàng xóm."
  ],
  [
   "zbB",
   "wu",
   "Phòng bạn thuê từng là phòng học của con trai bà."
  ],
  [
   "zc8",
   "wu",
   "Đêm nào cũng nghe chương trình mà ông nhà bà thích."
  ],
  [
   "zc5",
   "kai",
   "Đánh trống nhưng luôn đeo tai nghe. Làm ca đêm ở cửa hàng tiện lợi."
  ],
  [
   "zd9",
   "tiao",
   "Chỉ nghe sự việc, không nghe lời chê bai."
  ],
  [
   "zd5",
   "lin",
   "Biết cách xin hòa giải miễn phí ở văn phòng quận."
  ],
  [
   "zc2",
   "an",
   "Từng rất hồi hộp khi nói chuyện với hàng xóm lần đầu."
  ]
 ]
};
