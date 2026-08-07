// Ngữ pháp Minna no Nihongo I (bài 1-25)
// lesson: số bài | pattern: mẫu câu | usage: cách dùng (tiếng Việt) | ex: ví dụ | ex_vi: dịch ví dụ
const GRAMMAR_MINNA = [
  // ===== BÀI 1 =====
  { lesson: 1, pattern: "N1 は N2 です", usage: "X là Y. は đánh dấu chủ đề câu.", ex: "わたしは マイク・ミラー です。", ex_vi: "Tôi là Mike Miller." },
  { lesson: 1, pattern: "N1 は N2 じゃ ありません", usage: "X không phải là Y (phủ định; dùng では ありません khi trang trọng).", ex: "サントスさん は がくせいじゃ ありません。", ex_vi: "Anh Santos không phải là học sinh." },
  { lesson: 1, pattern: "N1 は N2 ですか", usage: "X có phải là Y không? Thêm か cuối câu để hỏi.", ex: "ミラーさん は アメリカじん ですか。", ex_vi: "Anh Miller là người Mỹ phải không?" },
  { lesson: 1, pattern: "N1 も N2 です", usage: "X cũng là Y (dùng khi nói thêm, cùng ý với câu trước).", ex: "グプタさん も かいしゃいん です。", ex_vi: "Anh Gupta cũng là nhân viên công ty." },
  { lesson: 1, pattern: "N1 の N2", usage: "の nối hai danh từ: N2 thuộc về/nổi bật bởi N1.", ex: "ミラーさん は IMC の しゃいん です。", ex_vi: "Anh Miller là nhân viên của công ty IMC." },
  { lesson: 1, pattern: "〜さん", usage: "Hậu tố lịch sự gắn sau tên người khác, không gắn vào tên mình.", ex: "キムさん、おなまえは？", ex_vi: "Anh Kim, tên anh là gì?" },

  // ===== BÀI 2 =====
  { lesson: 2, pattern: "これ / それ / あれ", usage: "Cái này (gần người nói) / cái đó (gần người nghe) / cái kia (xa cả hai).", ex: "これは ほんです。", ex_vi: "Đây là sách." },
  { lesson: 2, pattern: "この / その / あの + N", usage: "Danh từ đứng ngay sau đại từ chỉ định.", ex: "この ほん は わたしのです。", ex_vi: "Cuốn sách này là của tôi." },
  { lesson: 2, pattern: "そうです / そうじゃ ありません", usage: "Trả lời khẳng định/phủ định cho câu hỏi.", ex: "ー それは ペンですか。 ー はい、そうです。", ex_vi: "— Cái đó là bút phải không? — Vâng, đúng vậy." },
  { lesson: 2, pattern: "S1 か、S2 か", usage: "Hỏi lựa chọn: là S1 hay S2?", ex: "それは 9ですか、4ですか。", ex_vi: "Đó là số 9 hay số 4?" },
  { lesson: 2, pattern: "N1 の N2", usage: "の chỉ nội dung hoặc sở hữu.", ex: "コンピューターの ほん", ex_vi: "sách về máy tính" },
  { lesson: 2, pattern: "そうですか", usage: "Cách nói 'ra vậy' khi biết thông tin mới.", ex: "ー あした やすみです。 ー そうですか。", ex_vi: "— Mai nghỉ. — Ra vậy." },

  // ===== BÀI 3 =====
  { lesson: 3, pattern: "ここ / そこ / あそこ", usage: "Chỗ này / chỗ đó / chỗ kia (địa điểm).", ex: "ここは きょうしつです。", ex_vi: "Đây là phòng học." },
  { lesson: 3, pattern: "〜は ここ / そこ / あそこ です", usage: "X ở chỗ này/đó/kia.", ex: "うけつけは あそこです。", ex_vi: "Quầy tiếp tân ở đằng kia." },
  { lesson: 3, pattern: "どこ / どちら", usage: "Hỏi nơi chốn (どちら lịch sự hơn).", ex: "おくには どこですか。", ex_vi: "Quê anh ở đâu?" },
  { lesson: 3, pattern: "N1 の N2 (xuất xứ)", usage: "の chỉ xuất xứ/nơi sản xuất.", ex: "イタリアの くつ", ex_vi: "giày (làm từ) Ý" },
  { lesson: 3, pattern: "〜は 〜円です", usage: "Hỏi/trả lời giá cả.", ex: "この かばん は いくらですか。", ex_vi: "Chiếc cặp này bao nhiêu tiền?" },
  { lesson: 3, pattern: "お〜 (tiền tố)", usage: "お gắn trước một số từ để lịch sự.", ex: "おくに、おなまえ、おちゃ", ex_vi: "quê hương, tên, trà (lịch sự)" },

  // ===== BÀI 4 =====
  { lesson: 4, pattern: "〜時 〜分", usage: "Chỉ giờ phút. 何時 (nan ji) = mấy giờ.", ex: "いま 9じ です。", ex_vi: "Bây giờ là 9 giờ." },
  { lesson: 4, pattern: "〜時から 〜時まで です", usage: "Từ giờ ~ đến giờ ~ (dùng với danh từ).", ex: "ぎんこう は 9じから 3じまでです。", ex_vi: "Ngân hàng mở từ 9 giờ đến 3 giờ." },
  { lesson: 4, pattern: "〜は 〜曜日と 〜曜日です", usage: "Mở cửa vào thứ ~ và thứ ~.", ex: "びょういん は げつようびと もくようびです。", ex_vi: "Bệnh viện mở cửa thứ hai và thứ năm." },
  { lesson: 4, pattern: "〜から 〜まで Vます", usage: "Từ ~ đến ~ (khoảng thời gian làm gì).", ex: "9じから 5じまで はたらきます。", ex_vi: "Làm việc từ 9 giờ đến 5 giờ." },
  { lesson: 4, pattern: "〜時に Vます", usage: "Làm gì vào lúc ~ giờ. 何時 (nan ji) hỏi giờ.", ex: "7じに おきます。", ex_vi: "Tôi dậy lúc 7 giờ." },
  { lesson: 4, pattern: "Vます / ません / ました / ませんでした", usage: "Thì hiện tại (khẳng định/phủ định) và quá khứ (khẳng định/phủ định).", ex: "べんきょうしませんでした。", ex_vi: "Tôi đã không học bài." },

  // ===== BÀI 5 =====
  { lesson: 5, pattern: "〜へ Vます", usage: "Đi đến đâu (へ chỉ hướng đi).", ex: "きょうとへ いきます。", ex_vi: "Tôi đi Kyoto." },
  { lesson: 5, pattern: "〜で Vます (phương tiện)", usage: "Đi bằng phương tiện gì.", ex: "でんしゃで いきます。", ex_vi: "Tôi đi bằng tàu điện." },
  { lesson: 5, pattern: "〜と Vます (cùng đi)", usage: "Đi cùng với ai.", ex: "ともだちと いきます。", ex_vi: "Tôi đi cùng bạn." },
  { lesson: 5, pattern: "〜に Vます (thời điểm/địa điểm)", usage: "Làm gì vào ngày/tháng/năm nào, đến nơi nào.", ex: "にちようびに スーパーへ いきます。", ex_vi: "Chủ nhật tôi đi siêu thị." },
  { lesson: 5, pattern: "いつ / なんにち / なんがつ", usage: "Hỏi thời gian: khi nào, ngày mấy, tháng mấy.", ex: "いつ 日本へ きましたか。", ex_vi: "Bạn đến Nhật khi nào?" },
  { lesson: 5, pattern: "〜月 〜日 です", usage: "Nói ngày tháng (sinh nhật, ngày nghỉ...).", ex: "たんじょうび は 10がつ 31にちです。", ex_vi: "Sinh nhật tôi là 31/10." },

  // ===== BÀI 6 =====
  { lesson: 6, pattern: "〜を Vます", usage: "Vật tác động của động từ (を chỉ tân ngữ).", ex: "コーヒーを のみます。", ex_vi: "Tôi uống cà phê." },
  { lesson: 6, pattern: "〜で Vます (nơi chốn)", usage: "Làm gì ở đâu.", ex: "こうえんで さんぽします。", ex_vi: "Tôi đi dạo ở công viên." },
  { lesson: 6, pattern: "いっしょに 〜ませんか", usage: "Mời ai làm gì cùng (thân thiện).", ex: "いっしょに ごはんを たべませんか。", ex_vi: "Cùng ăn cơm với tôi nhé?" },
  { lesson: 6, pattern: "〜ましょう", usage: "Rủ/cùng làm gì; đáp lại lời mời.", ex: "いっしょに かえりましょう。", ex_vi: "Cùng về nào." },
  { lesson: 6, pattern: "何を Vますか", usage: "Hỏi làm gì.", ex: "なにを のみますか。", ex_vi: "Bạn uống gì?" },
  { lesson: 6, pattern: "〜を ください", usage: "Xin cho tôi ~ (trong giao tiếp mua bán).", ex: "コーラを ください。", ex_vi: "Cho tôi một ly cola." },

  // ===== BÀI 7 =====
  { lesson: 7, pattern: "〜で Vます (công cụ, ngôn ngữ)", usage: "Làm bằng công cụ/ngôn ngữ gì.", ex: "はしで たべます。", ex_vi: "Tôi ăn bằng đũa." },
  { lesson: 7, pattern: "Nは 〜語で 〜です", usage: "Nói/viết bằng ngôn ngữ nào.", ex: "それは にほんごで なんですか。", ex_vi: "Cái đó gọi bằng tiếng Nhật là gì?" },
  { lesson: 7, pattern: "わたしは 〜に 〜を あげます", usage: "Tôi cho/tặng ai cái gì.", ex: "わたしは ともだちに プレゼントを あげます。", ex_vi: "Tôi tặng quà cho bạn." },
  { lesson: 7, pattern: "わたしは 〜に（から） 〜を もらいます", usage: "Tôi nhận từ ai cái gì.", ex: "わたしは やまださんに プレゼントを もらいます。", ex_vi: "Tôi nhận quà từ anh Yamada." },
  { lesson: 7, pattern: "もう 〜ました / まだです", usage: "Đã làm xong rồi / chưa làm.", ex: "ー もう たべましたか。 ー いいえ、まだです。", ex_vi: "— ăn chưa? — Chưa." },
  { lesson: 7, pattern: "〜で 行きます / 送ります", usage: "Gửi/bưu kiện bằng phương tiện gì.", ex: "ゆうびんきょくで だんぼうを おくります。", ex_vi: "Tôi gửi bưu kiện ở bưu điện." },

  // ===== BÀI 8 =====
  { lesson: 8, pattern: "〜は な形容詞 です", usage: "X thì (tính từ na). Phủ định: 〜じゃ ありません.", ex: "この へや は しずかです。", ex_vi: "Căn phòng này yên tĩnh." },
  { lesson: 8, pattern: "〜は い形容詞 です", usage: "X thì (tính từ i). Phủ định: bỏ い thêm くない です.", ex: "さくらは きれいです。 / あつくないです。", ex_vi: "Hoa anh đào đẹp. / Không nóng." },
  { lesson: 8, pattern: "〜は な形容詞な N です", usage: "Tính từ na bổ nghĩa danh từ (thêm な).", ex: "しずかな へや です。", ex_vi: "Đó là căn phòng yên tĩnh." },
  { lesson: 8, pattern: "〜は い形容詞 N です", usage: "Tính từ i bổ nghĩa danh từ (giữ nguyên い).", ex: "あたらしい くつ です。", ex_vi: "Đôi giày mới." },
  { lesson: 8, pattern: "とても / あまり / ぜんぜん", usage: "Trạng từ mức độ: rất / không...lắm / hoàn toàn không.", ex: "とても おいしいです。", ex_vi: "Rất ngon." },
  { lesson: 8, pattern: "どんな N ですか", usage: "Hỏi về đặc điểm của danh từ.", ex: "どんな ひとですか。", ex_vi: "Anh ấy là người thế nào?" },

  // ===== BÀI 9 =====
  { lesson: 9, pattern: "〜は 〜が すきです", usage: "Thích ~ (nói về chủ đề).", ex: "わたしは にほんごが すきです。", ex_vi: "Tôi thích tiếng Nhật." },
  { lesson: 9, pattern: "〜は 〜が じょうずです / へたです", usage: "Giỏi / kém về ~.", ex: "マイクさんは うたが じょうずです。", ex_vi: "Anh Mike hát giỏi." },
  { lesson: 9, pattern: "〜は 〜が わかります", usage: "Hiểu ~.", ex: "わたしは スペインごが わかりません。", ex_vi: "Tôi không hiểu tiếng Tây Ban Nha." },
  { lesson: 9, pattern: "〜は 〜が あります", usage: "Có ~ (vật, đồ đạc).", ex: "じかんが あります。", ex_vi: "Tôi có thời gian." },
  { lesson: 9, pattern: "〜から (lý do)", usage: "Vì ~ (đưa lý do ở cuối câu).", ex: "あめが ふりますから、いきません。", ex_vi: "Vì trời mưa nên tôi không đi." },
  { lesson: 9, pattern: "〜が あります / わかります + か", usage: "Hỏi về sự có/không hiểu.", ex: "きむらさん は ピアノが できますか。", ex_vi: "Anh Kimura biết chơi piano không?" },

  // ===== BÀI 10 =====
  { lesson: 10, pattern: "〜に 〜が います", usage: "Có người/động vật ở đâu.", ex: "こうえんに こどもが います。", ex_vi: "Trong công viên có trẻ em." },
  { lesson: 10, pattern: "〜に 〜が あります", usage: "Có đồ vật ở đâu.", ex: "つくえの うえに ほんが あります。", ex_vi: "Trên bàn có sách." },
  { lesson: 10, pattern: "〜は 〜に います / あります", usage: "Người/vật ở đâu.", ex: "ねこは いすの したに います。", ex_vi: "Con mèo ở dưới ghế." },
  { lesson: 10, pattern: "〜や 〜 (など)", usage: "Liệt kê một vài thứ tiêu biểu (không đầy đủ).", ex: "つくえの うえに ほんや ノートが あります。", ex_vi: "Trên bàn có sách, vở... (và những thứ khác)." },
  { lesson: 10, pattern: "〜に 〜が います (số lượng)", usage: "Chỉ số lượng sinh vật.", ex: "うちに ねこが 3ひき います。", ex_vi: "Trong nhà có 3 con mèo." },
  { lesson: 10, pattern: "どこに / なにが", usage: "Hỏi vị trí / hỏi cái gì ở đâu.", ex: "どこに ねこが いますか。", ex_vi: "Con mèo ở đâu?" },

  // ===== BÀI 11 =====
  { lesson: 11, pattern: "〜は 〜に 〜回 Vます", usage: "Chỉ số lần làm việc gì (頻度).", ex: "しゅうに 2かい えいがを みます。", ex_vi: "Mỗi tuần tôi xem phim 2 lần." },
  { lesson: 11, pattern: "〜や 〜など", usage: "Liệt kê không đầy đủ.", ex: "ぎゅうにゅうや たまごを かいました。", ex_vi: "Tôi đã mua sữa, trứng... (và những thứ khác)." },
  { lesson: 11, pattern: "〜から 〜まで (khoảng cách)", usage: "Khoảng cách/đoạn đường.", ex: "うちから かいしゃまで 30ぷん かかります。", ex_vi: "Từ nhà đến công ty mất 30 phút." },
  { lesson: 11, pattern: "〜だけ", usage: "Chỉ có ~.", ex: "コーヒーだけ のみます。", ex_vi: "Tôi chỉ uống cà phê." },
  { lesson: 11, pattern: "〜で 行きます (phương tiện)", usage: "Đi bằng gì.", ex: "ひこうきで いきます。", ex_vi: "Tôi đi bằng máy bay." },
  { lesson: 11, pattern: "〜に いきます / きます / かえります", usage: "Đi/đến/về với mục đích gì.", ex: "かいに いきます。", ex_vi: "Tôi đi mua sắm." },

  // ===== BÀI 12 =====
  { lesson: 12, pattern: "〜は 〜が ほしいです", usage: "Tôi muốn có ~ (vật).", ex: "わたしは くるまが ほしいです。", ex_vi: "Tôi muốn có ô tô." },
  { lesson: 12, pattern: "〜は 〜を Vたいです", usage: "Tôi muốn làm ~.", ex: "日本へ いきたいです。", ex_vi: "Tôi muốn đi Nhật." },
  { lesson: 12, pattern: "〜たり 〜たり します", usage: "Làm việc này việc kia (liệt kê tiêu biểu).", ex: "かんだんばんを みたり おんがくを きいたり します。", ex_vi: "Tôi xem tin tức, nghe nhạc... v.v." },
  { lesson: 12, pattern: "〜ても いいです", usage: "Được phép làm gì.", ex: "たばこを すっても いいですか。", ex_vi: "Tôi hút thuốc được không?" },
  { lesson: 12, pattern: "〜て は いけません", usage: "Không được làm gì.", ex: "ここで たべては いけません。", ex_vi: "Không được ăn ở đây." },
  { lesson: 12, pattern: "〜なければ なりません", usage: "Phải làm gì (bắt buộc).", ex: "あした はやく おきなければ なりません。", ex_vi: "Mai tôi phải dậy sớm." },

  // ===== BÀI 13 =====
  { lesson: 13, pattern: "〜が ほしいです（希望）", usage: "Muốn có vật gì (lặp lại ôn).", ex: "こどもに ほしいです。", ex_vi: "Tôi muốn có cho con." },
  { lesson: 13, pattern: "〜を Vたいです（希望）", usage: "Muốn làm gì (lặp lại ôn).", ex: "なにを たべたいですか。", ex_vi: "Bạn muốn ăn gì?" },
  { lesson: 13, pattern: "〜に なります", usage: "Trở thành ~.", ex: "もう すぐ 12じに なります。", ex_vi: "Sắp đến 12 giờ rồi." },
  { lesson: 13, pattern: "〜が あります（数量）", usage: "Chỉ số lượng thời gian/giá.", ex: "1じかんぐらい あります。", ex_vi: "Có khoảng 1 tiếng." },
  { lesson: 13, pattern: "〜で 行きます", usage: "Đi bằng phương tiện (ôn).", ex: "バスで いきます。", ex_vi: "Tôi đi bằng xe buýt." },
  { lesson: 13, pattern: "〜に かかります（時間）", usage: "Tốn ~ thời gian.", ex: "いくら かかりますか。", ex_vi: "Tốn bao nhiêu tiền?" },

  // ===== BÀI 14 =====
  { lesson: 14, pattern: "〜て います（動作継続）", usage: "Đang làm gì (hành động đang tiếp diễn).", ex: "テレビを みています。", ex_vi: "Tôi đang xem TV." },
  { lesson: 14, pattern: "〜て ください", usage: "Xin hãy làm ~.", ex: "ちょっと まって ください。", ex_vi: "Xin hãy đợi một chút." },
  { lesson: 14, pattern: "〜て います（状態）", usage: "Chỉ trạng thái sau khi hành động (đang/mãi là).", ex: "ともだちが きています。", ex_vi: "Bạn tôi (đang) đến đây." },
  { lesson: 14, pattern: "〜ましょうか", usage: "Đề nghị làm gì giúp ai.", ex: "かばんを もちましょうか。", ex_vi: "Tôi cầm giúp cặp cho bạn nhé?" },
  { lesson: 14, pattern: "〜て も いいですか", usage: "Hỏi xin phép làm gì.", ex: "いま でんわして も いいですか。", ex_vi: "Bây giờ tôi gọi điện được không?" },
  { lesson: 14, pattern: "〜て は いけません", usage: "Không được làm gì (ôn).", ex: "ここで はいしゃしては いけません。", ex_vi: "Không được nhổ răng ở đây (không được làm việc này)." },

  // ===== BÀI 15 =====
  { lesson: 15, pattern: "〜ても いいです", usage: "Được phép làm gì (ôn, lịch sự).", ex: "この いすに すわっても いいですか。", ex_vi: "Tôi ngồi ghế này được không?" },
  { lesson: 15, pattern: "〜て は いけません", usage: "Không được làm gì (ôn).", ex: "ここに くるまを とめては いけません。", ex_vi: "Không được đỗ xe ở đây." },
  { lesson: 15, pattern: "〜て います（習慣）", usage: "Chỉ thói quen/thực trạng.", ex: "しごとで パソコンを つかっています。", ex_vi: "Tôi dùng máy tính trong công việc." },
  { lesson: 15, pattern: "〜ても かまいません", usage: "Không sao, được phép (lịch sự hơn).", ex: "くつを ぬいでも かまいません。", ex_vi: "Cởi giày cũng không sao." },
  { lesson: 15, pattern: "〜て みます", usage: "Thử làm gì.", ex: "りょうりを つくって みました。", ex_vi: "Tôi đã thử nấu ăn." },
  { lesson: 15, pattern: "〜ながら 〜ます", usage: "Vừa làm A vừa làm B.", ex: "おんがくを ききながら ほんを よみます。", ex_vi: "Tôi vừa nghe nhạc vừa đọc sách." },

  // ===== BÀI 16 =====
  { lesson: 16, pattern: "〜に 〜があります/います", usage: "Có gì ở đâu (ôn bài 10).", ex: "いすの うえに ねこが います。", ex_vi: "Trên ghế có con mèo." },
  { lesson: 16, pattern: "〜に 〜を おきます / かけます", usage: "Đặt/treo vật gì ở đâu.", ex: "かばんを つくえの うえに おきます。", ex_vi: "Tôi đặt cặp trên bàn." },
  { lesson: 16, pattern: "〜に 〜を いれます / だします", usage: "Bỏ vào/lấy ra từ đâu.", ex: "かぎを ポケットに いれます。", ex_vi: "Tôi bỏ chìa khóa vào túi." },
  { lesson: 16, pattern: "〜に 〜を のせます", usage: "Đặt lên trên gì.", ex: "ての うえに ほんを のせます。", ex_vi: "Tôi đặt sách lên tay." },
  { lesson: 16, pattern: "〜に 〜を かけます", usage: "Treo lên.", ex: "かばんを かべに かけます。", ex_vi: "Tôi treo cặp lên tường." },
  { lesson: 16, pattern: "〜て あります（状態）", usage: "Vật được đặt sẵn trong trạng thái nào đó.", ex: "まどが あけて あります。", ex_vi: "Cửa sổ (được) mở sẵn." },

  // ===== BÀI 17 =====
  { lesson: 17, pattern: "〜なければ なりません", usage: "Phải làm gì (ôn).", ex: "くすりを のまなければ なりません。", ex_vi: "Tôi phải uống thuốc." },
  { lesson: 17, pattern: "〜なくて も いいです", usage: "Không cần phải làm gì.", ex: "あした こなくても いいです。", ex_vi: "Mai bạn không cần đến." },
  { lesson: 17, pattern: "〜て ください（依頼）", usage: "Xin hãy làm gì (ôn, lịch sự).", ex: "ここに なまえを かいて ください。", ex_vi: "Xin hãy viết tên vào đây." },
  { lesson: 17, pattern: "〜と いいます", usage: "Tên gọi là ~.", ex: "これは にほんごで なんと いいますか。", ex_vi: "Cái này gọi bằng tiếng Nhật là gì?" },
  { lesson: 17, pattern: "〜を ください（丁寧）", usage: "Xin cho ~ (lịch sự).", ex: "みずを ください。", ex_vi: "Cho tôi một cốc nước." },
  { lesson: 17, pattern: "〜ことが できます", usage: "Có thể làm gì / biết làm gì.", ex: "およぐことが できます。", ex_vi: "Tôi biết bơi." },

  // ===== BÀI 18 =====
  { lesson: 18, pattern: "〜が できます（能力）", usage: "Có thể/biết làm gì.", ex: "ピアノが できます。", ex_vi: "Tôi chơi được piano." },
  { lesson: 18, pattern: "〜を おぼえます", usage: "Nhớ/ghi nhớ.", ex: "かんじを おぼえます。", ex_vi: "Tôi học thuộc chữ kanji." },
  { lesson: 18, pattern: "〜を わすれます", usage: "Quên.", ex: "なまえを わすれました。", ex_vi: "Tôi đã quên tên." },
  { lesson: 18, pattern: "〜を しります / しりません", usage: "Biết / không biết.", ex: "この はなしを しりません。", ex_vi: "Tôi không biết câu chuyện này." },
  { lesson: 18, pattern: "〜を くれます", usage: "Ai đó cho tôi.", ex: "せんせいが きょうかしょを くれます。", ex_vi: "Thầy cho tôi sách giáo khoa." },
  { lesson: 18, pattern: "〜から 〜をもらいました", usage: "Nhận từ ai.", ex: "ともだちから てがみを もらいました。", ex_vi: "Tôi nhận được thư từ bạn." },

  // ===== BÀI 19 =====
  { lesson: 19, pattern: "〜たことが あります", usage: "Đã từng làm gì (kinh nghiệm).", ex: "富士山に のぼったことが あります。", ex_vi: "Tôi từng leo núi Phú Sĩ." },
  { lesson: 19, pattern: "〜たり 〜たり します（過去）", usage: "Đã làm việc này việc kia.", ex: "あそんだり テレビを みたり しました。", ex_vi: "Tôi đã chơi, xem TV... v.v." },
  { lesson: 19, pattern: "〜た り します", usage: "Làm một trong nhiều việc (ôn).", ex: "おんがくを きいたり します。", ex_vi: "Tôi nghe nhạc chẳng hạn." },
  { lesson: 19, pattern: "〜た あとで、〜", usage: "Sau khi làm ~.", ex: "ごはんを たべたあとで、さんぽします。", ex_vi: "Sau khi ăn cơm, tôi đi dạo." },
  { lesson: 19, pattern: "〜たほうが いいです", usage: "Nên làm gì hơn.", ex: "くすりを のんだほうが いいです。", ex_vi: "Bạn nên uống thuốc." },
  { lesson: 19, pattern: "〜ないで ください", usage: "Xin đừng làm gì.", ex: "たばこを すわないで ください。", ex_vi: "Xin đừng hút thuốc." },

  // ===== BÀI 20 =====
  { lesson: 20, pattern: "〜は 〜です（普通形）", usage: "Thể thường của câu (dùng trong hội thoại thân mật).", ex: "あした やすみだよ。", ex_vi: "Mai nghỉ đấy." },
  { lesson: 20, pattern: "〜と おもいます", usage: "Tôi nghĩ là ~ (trình bày suy nghĩ).", ex: "あした あめが ふると おもいます。", ex_vi: "Tôi nghĩ mai trời mưa." },
  { lesson: 20, pattern: "〜と いいます（伝聞）", usage: "Nghe nói là ~ / người ta nói ~.", ex: "あの ひとは せんせいと いいます。", ex_vi: "Người ta nói người kia là giáo viên." },
  { lesson: 20, pattern: "〜でしょう", usage: "Chắc là ~ (đoán, chưa chắc).", ex: "あした はれるでしょう。", ex_vi: "Mai chắc trời nắng." },
  { lesson: 20, pattern: "〜そう です", usage: "Nghe nói / trông có vẻ (ôn).", ex: "おいしそうですね。", ex_vi: "Trông ngon quá nhỉ." },
  { lesson: 20, pattern: "〜から（理由・普通形）", usage: "Vì ~ (trong câu thường).", ex: "びょうきだから、いきません。", ex_vi: "Vì bệnh nên không đi." },

  // ===== BÀI 21 =====
  { lesson: 21, pattern: "〜と おもいます", usage: "Tôi nghĩ ~ (ôn, đã chắc chắn hơn).", ex: "その えいがは おもしろいと おもいます。", ex_vi: "Tôi nghĩ bộ phim đó hay." },
  { lesson: 21, pattern: "〜と いいます", usage: "Người ta nói ~ (ôn).", ex: "ここは きれいと いいます。", ex_vi: "Người ta nói chỗ này đẹp." },
  { lesson: 21, pattern: "〜と ききました", usage: "Tôi nghe nói ~.", ex: "あの レストランは おいしいと ききました。", ex_vi: "Tôi nghe nói nhà hàng đó ngon." },
  { lesson: 21, pattern: "〜と 書いてあります", usage: "Được viết là ~.", ex: "ここに なまえと かいてあります。", ex_vi: "Ở đây có ghi tên." },
  { lesson: 21, pattern: "〜ので、〜（理由）", usage: "Vì ~ nên (lịch sự hơn から).", ex: "あめなので、いきません。", ex_vi: "Vì trời mưa nên tôi không đi." },
  { lesson: 21, pattern: "〜でしょう（推量）", usage: "Chắc là ~ (ôn).", ex: "たぶん あしたも あめでしょう。", ex_vi: "Chắc mai cũng mưa." },

  // ===== BÀI 22 =====
  { lesson: 22, pattern: "〜と おもいます（引用）", usage: "Dùng と để trích dẫn suy nghĩ.", ex: "ことばが わからないと おもいます。", ex_vi: "Tôi nghĩ là không hiểu từ." },
  { lesson: 22, pattern: "〜と いいます（引用）", usage: "Trích dẫn lời nói.", ex: "「さようなら」と いいました。", ex_vi: "Tôi đã nói 'sayonara'." },
  { lesson: 22, pattern: "〜なければ なりません（名詞/形容詞）", usage: "Phải là ~ (với danh từ/tính từ na).", ex: "あしたは やすみじゃ なければ なりません。", ex_vi: "Mai không phải nghỉ." },
  { lesson: 22, pattern: "〜なくて も いいです（名詞/形容詞）", usage: "Không cần phải là ~.", ex: "くつで なくて も いいです。", ex_vi: "Không cần phải là giày." },
  { lesson: 22, pattern: "〜て いいます", usage: "Nói rằng ~.", ex: "わたしの なまえは たろうと いいます。", ex_vi: "Tên tôi là Tarou." },
  { lesson: 22, pattern: "〜た ほうが いいです", usage: "Nên làm ~ (ôn).", ex: "はやく ねたほうが いいですよ。", ex_vi: "Nên ngủ sớm đấy." },

  // ===== BÀI 23 =====
  { lesson: 23, pattern: "〜とき、〜", usage: "Khi ~ thì ~.", ex: "ひまなとき、としょかんへ いきます。", ex_vi: "Khi rảnh tôi đến thư viện." },
  { lesson: 23, pattern: "〜とき、〜（辞書形）", usage: "Khi làm gì (thể từ điển) thì ~.", ex: "かえるとき、でんきを けします。", ex_vi: "Khi về nhà tôi tắt đèn." },
  { lesson: 23, pattern: "〜と、〜（条件）", usage: "Hễ làm ~ thì ~ (điều kiện tự nhiên).", ex: "この ボタンを おすと、まどが あきます。", ex_vi: "Bấm nút này thì cửa sổ mở." },
  { lesson: 23, pattern: "〜ない とき、〜", usage: "Khi không làm ~ thì ~.", ex: "べんきょうしないとき、テレビを みます。", ex_vi: "Khi không học tôi xem TV." },
  { lesson: 23, pattern: "〜た とき、〜", usage: "Khi đã làm ~ thì ~.", ex: "日本へ きたとき、にほんごを ならいました。", ex_vi: "Khi đến Nhật tôi đã học tiếng Nhật." },
  { lesson: 23, pattern: "〜あいだ、〜", usage: "Trong lúc ~ thì ~.", ex: "やすみのあいだ、りょこうしました。", ex_vi: "Trong kỳ nghỉ tôi đã đi du lịch." },

  // ===== BÀI 24 =====
  { lesson: 24, pattern: "〜を くれます", usage: "Ai đó cho tôi (ôn, nhấn mạnh).", ex: "ともだちが プレゼントを くれました。", ex_vi: "Bạn tôi đã tặng quà cho tôi." },
  { lesson: 24, pattern: "〜て あげます", usage: "Làm gì giúp ai.", ex: "きむらさんが にほんごを おしえて あげます。", ex_vi: "Anh Kimura dạy tiếng Nhật (giúp tôi)." },
  { lesson: 24, pattern: "〜て もらいます", usage: "Nhờ ai làm gì / ai làm cho mình.", ex: "わたしは せんせいに ほんを かして もらいます。", ex_vi: "Tôi nhờ thầy cho mượn sách." },
  { lesson: 24, pattern: "〜て くれます", usage: "Ai làm cho mình (biết ơn).", ex: "やまださんが てつだって くれます。", ex_vi: "Anh Yamada giúp tôi." },
  { lesson: 24, pattern: "〜た ほうが いいです（丁寧）", usage: "Nên làm gì (lịch sự, ôn).", ex: "あさ さんぽしたほうが いいですよ。", ex_vi: "Buổi sáng nên đi dạo đấy." },
  { lesson: 24, pattern: "〜ないで ください（丁寧）", usage: "Xin đừng làm gì (ôn).", ex: "ここで しゃしんを とらないで ください。", ex_vi: "Xin đừng chụp ảnh ở đây." },

  // ===== BÀI 25 =====
  { lesson: 25, pattern: "〜たら、〜（条件）", usage: "Nếu ~ thì ~ (điều kiện).", ex: "ひまだったら、いっしょに ごはんを たべましょう。", ex_vi: "Nếu rảnh thì cùng ăn cơm nhé." },
  { lesson: 25, pattern: "〜たら、〜（確定）", usage: "Sau khi làm ~ thì ~ (thời điểm đã biết).", ex: "かえったら、でんわします。", ex_vi: "Về đến nhà tôi sẽ gọi điện." },
  { lesson: 25, pattern: "〜ても、〜", usage: "Dù có làm ~ thì vẫn ~ (nhượng bộ).", ex: "あめが ふっても、いきます。", ex_vi: "Dù mưa tôi vẫn đi." },
  { lesson: 25, pattern: "〜ても、〜（い形容詞）", usage: "Tính từ i + くても.", ex: "たかくても、かいます。", ex_vi: "Dù đắt tôi vẫn mua." },
  { lesson: 25, pattern: "〜ても、〜（な形容詞/名詞）", usage: "Tính từ na/danh từ + でも.", ex: "しずかでも、すきです。", ex_vi: "Dù yên tĩnh tôi vẫn thích." },
  { lesson: 25, pattern: "〜と、〜（反復・事実）", usage: "Hễ ~ thì ~ (thói quen, sự thật).", ex: "この きかいを おすと、おとが なります。", ex_vi: "Bấm cái máy này thì có tiếng kêu." }
];
