// Dữ liệu Chương 5 — chuyển từ CHƯƠNG 5.docx
// Sửa câu hỏi trực tiếp tại đây. correctAnswer là chỉ số bắt đầu từ 0 (a=0, b=1, c=2, d=3).
// optionExplanations: giải thích cho từng phương án, theo đúng thứ tự trong options.
window.CHAPTER_DATA = window.CHAPTER_DATA || {};
window.CHAPTER_DATA[13] = {
  "title": "Chương 5: Quản lý kiểm thử",
  "num": 5,
  "questions": [
    {
      "id": 1,
      "question": "Trong giai đoạn đầu của việc thực thi kiểm thử, một lỗi được phát hiện, giải quyết và vượt qua kiểm thử xác nhận, nhưng sau đó lại xuất hiện trong các lần kiểm thử tiếp theo. Yếu tố nào liên quan đến quản lý cấu hình kiểm thử có thể đã gặp sự cố?",
      "options": [
        "Tính truy xuất.",
        "Kiểm soát cấu hình.",
        "Xác định mục cấu hình.",
        "Quản lý tài liệu kiểm thử."
      ],
      "correctAnswer": 1,
      "type": "single",
      "image": null,
      "explanation": "Configuration control quản lý việc phê duyệt, theo dõi và kiểm soát các thay đổi đối với các mục cấu hình. Khi kiểm soát cấu hình lỏng lẻo, bản sửa lỗi đã qua xác nhận (confirmation testing) có thể bị ghi đè hoặc mất ở bản dựng/phiên bản sau.",
      "optionExplanations": [
        "Liên quan đến khả năng liên kết giữa yêu cầu, trường hợp kiểm thử, kết quả và lỗi; không trực tiếp ngăn việc bản sửa lỗi bị ghi đè khi cập nhật mã/bản dựng.",
        "Configuration control quản lý việc phê duyệt, theo dõi và kiểm soát các thay đổi đối với các mục cấu hình. Khi kiểm soát cấu hình lỏng lẻo, bản sửa lỗi đã qua xác nhận (confirmation testing) có thể bị ghi đè hoặc mất ở bản dựng/phiên bản sau.",
        "Là việc đặt tên, đánh phiên bản và xác định các thành phần/tài liệu/mã nguồn thuộc phạm vi quản lý cấu hình, chứ không phải cơ chế kiểm soát thay đổi gây mất bản sửa lỗi.",
        "Tập trung vào lưu trữ, tổ chức và phân phối tài liệu kiểm thử; không giải quyết trực tiếp việc thay đổi mã/cấu hình làm tái xuất hiện lỗi."
      ]
    },
    {
      "id": 2,
      "question": "Bạn đang viết kế hoạch kiểm thử và hiện đang hoàn thành phần rủi ro. Yếu tố nào dưới đây có khả năng được liệt kê là một rủi ro dự án?",
      "options": [
        "Hư hỏng dữ liệu dưới tình trạng tắc nghẽn mạng.",
        "Không xử lý được một tình huống sử dụng quan trọng.",
        "Thời gian xử lý giao dịch quá chậm.",
        "Bệnh tật bất ngờ của một thành viên chủ chốt trong nhóm."
      ],
      "correctAnswer": 3,
      "type": "single",
      "image": null,
      "explanation": "Là rủi ro dự án (project risk), vì xuất phát từ yếu tố nhân sự/nguồn lực có thể ảnh hưởng đến tiến độ, chi phí và kế hoạch thực hiện dự án.",
      "optionExplanations": [
        "Là rủi ro sản phẩm (product risk), vì liên quan đến tính đúng đắn/toàn vẹn dữ liệu của hệ thống khi vận hành.",
        "Là rủi ro sản phẩm, vì liên quan đến khả năng đáp ứng chức năng/nghiệp vụ của phần mềm.",
        "Là rủi ro sản phẩm, vì liên quan đến hiệu năng (performance) của hệ thống.",
        "Là rủi ro dự án (project risk), vì xuất phát từ yếu tố nhân sự/nguồn lực có thể ảnh hưởng đến tiến độ, chi phí và kế hoạch thực hiện dự án."
      ]
    },
    {
      "id": 3,
      "question": "Điều gì sẽ xuất hiện trong báo cáo tiến độ kiểm thử mà sẽ không có trong báo cáo tóm tắt kiểm thử?",
      "options": [
        "Các yếu tố đã cản trở hoặc tiếp tục cản trở tiến độ.",
        "Tình trạng các hoạt động kiểm thử so với kế hoạch kiểm thử.",
        "Tóm tắt các kiểm thử đã thực hiện.",
        "Các sản phẩm kiểm thử có thể tái sử dụng đã được sản xuất."
      ],
      "correctAnswer": 0,
      "type": "single",
      "image": null,
      "explanation": "Báo cáo tiến độ kiểm thử (test progress report) được lập định kỳ trong quá trình thực hiện để theo dõi sát sao và nêu các vướng mắc/trở ngại đang hoặc đã cản trở tiến độ nhằm điều chỉnh kịp thời. Báo cáo tóm tắt kiểm thử (test summary report) lập ở cuối giai đoạn/dự án để tổng kết kết quả chung.",
      "optionExplanations": [
        "Báo cáo tiến độ kiểm thử (test progress report) được lập định kỳ trong quá trình thực hiện để theo dõi sát sao và nêu các vướng mắc/trở ngại đang hoặc đã cản trở tiến độ nhằm điều chỉnh kịp thời. Báo cáo tóm tắt kiểm thử (test summary report) lập ở cuối giai đoạn/dự án để tổng kết kết quả chung.",
        "Việc so sánh tình hình thực hiện với kế hoạch có thể xuất hiện ở cả báo cáo tiến độ và báo cáo tổng kết.",
        "Tóm tắt các kiểm thử đã thực hiện là nội dung đặc trưng của báo cáo tóm tắt kiểm thử (hoặc tổng hợp cuối kỳ), không phải điểm riêng chỉ có ở báo cáo tiến độ.",
        "Các tài sản/sản phẩm kiểm thử có thể tái sử dụng (reusable testware) thường được liệt kê ở báo cáo tóm tắt kiểm thử/hoàn thành kiểm thử để phục vụ các dự án hoặc chu kỳ sau."
      ]
    },
    {
      "id": 4,
      "question": "Sự khác biệt chính giữa kế hoạch kiểm thử, đặc tả thiết kế kiểm thử và đặc tả quy trình kiểm thử là gì?",
      "options": [
        "Kế hoạch kiểm thử dành cho quản lý, đặc tả thiết kế kiểm thử dành cho các nhà phát triển, và đặc tả quy trình kiểm thử dành cho kiểm thử viên thực hiện tự động hóa kiểm thử.",
        "Kế hoạch kiểm thử ít chi tiết nhất, đặc tả quy trình kiểm thử chi tiết nhất, và đặc tả thiết kế kiểm thử nằm ở giữa hai mức này.",
        "Kế hoạch kiểm thử hoàn thành trong một phần ba đầu tiên của dự án, đặc tả thiết kế kiểm thử hoàn thành giữa dự án, và đặc tả quy trình kiểm thử hoàn thành ở phần cuối của dự án.",
        "Kế hoạch kiểm thử mô tả một hoặc nhiều cấp độ kiểm thử, đặc tả thiết kế kiểm thử xác định các trường hợp kiểm thử cấp cao liên quan, và đặc tả quy trình kiểm thử mô tả các hành động thực hiện kiểm thử."
      ],
      "correctAnswer": 3,
      "type": "single",
      "image": null,
      "explanation": "Đúng theo cấu trúc tài liệu kiểm thử chuẩn (như IEEE 829): Test Plan xác định phạm vi/cấp độ kiểm thử và kế hoạch tổng thể; Test Design Specification xác định các điều kiện và trường hợp kiểm thử cấp cao; Test Procedure Specification mô tả các bước/hành động chi tiết để thực thi kiểm thử.",
      "optionExplanations": [
        "Sai vì phân vai đối tượng sử dụng như vậy không đúng bản chất tài liệu kiểm thử chuẩn (kế hoạch kiểm thử phục vụ nhiều bên liên quan, không chỉ quản lý; đặc tả thiết kế/quy trình phục vụ hoạt động kiểm thử).",
        "Chỉ nói về mức độ chi tiết tương đối mà chưa nêu đúng bản chất chức năng/nội dung cốt lõi phân biệt ba loại tài liệu này.",
        "Sai vì thời điểm hoàn thành các tài liệu này phụ thuộc vòng đời và mô hình phát triển/lập kế hoạch lặp, không cố định theo các mốc tỷ lệ dự án như vậy.",
        "Đúng theo cấu trúc tài liệu kiểm thử chuẩn (như IEEE 829): Test Plan xác định phạm vi/cấp độ kiểm thử và kế hoạch tổng thể; Test Design Specification xác định các điều kiện và trường hợp kiểm thử cấp cao; Test Procedure Specification mô tả các bước/hành động chi tiết để thực thi kiểm thử."
      ]
    },
    {
      "id": 5,
      "question": "Quản lý kiểm thử có thể sử dụng phương pháp nào để đảm bảo rằng các trường hợp kiểm thử được thiết kế phù hợp với yêu cầu của khách hàng?",
      "options": [
        "Kiểm thử chấp nhận.",
        "Phân tích yêu cầu và đánh giá chất lượng từ khách hàng.",
        "Kiểm thử hồi quy.",
        "Kiểm thử chức năng."
      ],
      "correctAnswer": 1,
      "type": "single",
      "image": null,
      "explanation": "Phân tích yêu cầu (requirements analysis) kết hợp đánh giá/phản hồi từ phía khách hàng giúp kiểm chứng và đảm bảo các trường hợp kiểm thử phản ánh đúng nhu cầu và yêu cầu thực sự của khách hàng.",
      "optionExplanations": [
        "Kiểm thử chấp nhận (acceptance testing) là một cấp độ thực thi kiểm thử trên sản phẩm/hệ thống, không phải phương pháp đảm bảo ngay từ khâu thiết kế trường hợp kiểm thử có bám sát yêu cầu khách hàng.",
        "Phân tích yêu cầu (requirements analysis) kết hợp đánh giá/phản hồi từ phía khách hàng giúp kiểm chứng và đảm bảo các trường hợp kiểm thử phản ánh đúng nhu cầu và yêu cầu thực sự của khách hàng.",
        "Kiểm thử hồi quy (regression testing) nhằm phát hiện lỗi phát sinh ở các phần hiện có sau khi thay đổi, không đảm bảo tính phù hợp ban đầu với yêu cầu khách hàng.",
        "Kiểm thử chức năng (functional testing) kiểm tra hệ thống làm gì theo đặc tả chức năng, không tự động đảm bảo quá trình thiết kế test case khớp mọi kỳ vọng của khách hàng."
      ]
    },
    {
      "id": 6,
      "question": "Theo từ điển ISTQB, “phương pháp kiểm thử” là gì?",
      "options": [
        "Tài liệu mô tả các yêu cầu chung đối với kiểm thử của một hoặc nhiều dự án trong một tổ chức, cung cấp chi tiết về cách thức kiểm thử sẽ được thực hiện.",
        "Tài liệu mô tả các mục tiêu kiểm thử cần đạt được và các phương tiện và lịch trình để đạt được chúng, được tổ chức để phối hợp các hoạt động kiểm thử.",
        "Việc triển khai chiến lược kiểm thử cho một dự án cụ thể.",
        "Tập hợp các hoạt động liên quan bao gồm lập kế hoạch kiểm thử, giám sát và kiểm soát kiểm thử, phân tích kiểm thử, thiết kế kiểm thử, triển khai kiểm thử, thực thi kiểm thử và hoàn thành kiểm thử."
      ],
      "correctAnswer": 2,
      "type": "single",
      "image": null,
      "explanation": "Đúng theo thuật ngữ ISTQB: test approach là cách triển khai/áp dụng chiến lược kiểm thử (test strategy) vào thực tế của một dự án cụ thể.",
      "optionExplanations": [
        "Mô tả gần với chính sách kiểm thử (test policy) hoặc tiêu chuẩn/hướng dẫn chung của tổ chức, không phải định nghĩa của test approach (phương pháp kiểm thử).",
        "Mô tả kế hoạch kiểm thử (test plan), tập trung vào mục tiêu, nguồn lực, phương tiện và lịch trình.",
        "Đúng theo thuật ngữ ISTQB: test approach là cách triển khai/áp dụng chiến lược kiểm thử (test strategy) vào thực tế của một dự án cụ thể.",
        "Mô tả quy trình kiểm thử (test process) gồm các nhóm hoạt động từ lập kế hoạch đến hoàn thành kiểm thử."
      ]
    },
    {
      "id": 7,
      "question": "Một chuyên gia trong lĩnh vực kinh doanh đã đưa ra lời khuyên và hướng dẫn về cách thức kiểm thử nên được thực hiện, và một chuyên gia công nghệ đã đề xuất sử dụng danh sách kiểm tra các loại lỗi phổ biến. Hai chiến lược kiểm thử nào đang được sử dụng?",
      "options": [
        "Phân tích và Tuân thủ quy trình.",
        "Định hướng và Có phương pháp.",
        "Tránh hồi quy và Phân tích.",
        "Phản ứng và Có phương pháp."
      ],
      "correctAnswer": 1,
      "type": "single",
      "image": null,
      "explanation": "Lời khuyên, chỉ dẫn về cách tiến hành kiểm thử từ chuyên gia nghiệp vụ mang tính định hướng (directive approach); việc sử dụng danh sách kiểm tra các loại lỗi phổ biến theo hệ thống là cách tiếp cận có phương pháp (methodical approach).",
      "optionExplanations": [
        "Không phản ánh đúng việc nhận chỉ dẫn/hướng dẫn chuyên môn từ chuyên gia nghiệp vụ và dùng checklist lỗi có hệ thống của chuyên gia kỹ thuật.",
        "Lời khuyên, chỉ dẫn về cách tiến hành kiểm thử từ chuyên gia nghiệp vụ mang tính định hướng (directive approach); việc sử dụng danh sách kiểm tra các loại lỗi phổ biến theo hệ thống là cách tiếp cận có phương pháp (methodical approach).",
        "Không đề cập đến kiểm thử hồi quy hay phân tích rủi ro/yêu cầu đặc thù như định nghĩa của analytical approach.",
        "Cách tiếp cận reactive thường dựa vào phản ứng động theo kết quả kiểm thử/phát hiện lỗi khi thực thi, trong khi dùng checklist lỗi phổ biến là đặc trưng của methodical approach."
      ]
    },
    {
      "id": 8,
      "question": "Bạn đang làm kiểm thử viên cho một dự án phát triển hệ thống bán hàng cho các cửa hàng tạp hóa và các cửa hàng bán lẻ tương tự. Yếu tố nào dưới đây là một rủi ro sản phẩm cho dự án này?",
      "options": [
        "Việc không chấp nhận thẻ tín dụng cho phép.",
        "Sự xuất hiện của một sản phẩm đối thủ đáng tin cậy hơn trên thị trường.",
        "Một số lượng lớn các sửa lỗi bị thất bại trong kiểm thử xác nhận.",
        "Việc giao một bản phát hành kiểm thử chưa hoàn chỉnh cho chu kỳ kiểm thử hệ thống đầu tiên."
      ],
      "correctAnswer": 0,
      "type": "single",
      "image": null,
      "explanation": "Là rủi ro sản phẩm, vì hệ thống bán hàng không hỗ trợ phương thức thanh toán thẻ tín dụng được phép là lỗi/khiếm khuyết trực tiếp ở tính năng sản phẩm.",
      "optionExplanations": [
        "Là rủi ro sản phẩm, vì hệ thống bán hàng không hỗ trợ phương thức thanh toán thẻ tín dụng được phép là lỗi/khiếm khuyết trực tiếp ở tính năng sản phẩm.",
        "Là rủi ro kinh doanh/thị trường bên ngoài, không phải rủi ro sản phẩm phần mềm.",
        "Là rủi ro dự án, phản ánh chất lượng sửa lỗi/quy trình phát triển làm ảnh hưởng đến tiến độ và kế hoạch kiểm thử.",
        "Là rủi ro dự án, liên quan đến sự sẵn sàng và tiến độ bàn giao bản dựng kiểm thử của đội phát triển."
      ]
    },
    {
      "id": 9,
      "question": "Trong một báo cáo lỗi, kiểm thử viên có đưa ra tuyên bố sau: “Hệ thống xử lý thanh toán không chấp nhận các khoản thanh toán từ chủ thẻ American Express, điều này được coi là tính năng phải hoạt động cho phiên bản này.” Tuyên bố này có thể được tìm thấy trong phần nào dưới đây của báo cáo lỗi?",
      "options": [
        "Xác định mục kiểm thử.",
        "Phạm vi hoặc mức độ ảnh hưởng của lỗi.",
        "Tóm tắt lỗi.",
        "Mô tả lỗi."
      ],
      "correctAnswer": 3,
      "type": "single",
      "image": null,
      "explanation": "Theo chuẩn ISTQB / IEEE 829, phần Mô tả lỗi (defect description) trình bày chi tiết vấn đề, kết quả thực tế/kỳ vọng và bối cảnh yêu cầu chức năng (ở đây là thanh toán thẻ American Express bắt buộc có ở phiên bản này).",
      "optionExplanations": [
        "Phần nhận diện mục/trường hợp kiểm thử chỉ ghi mã/tên định danh mục kiểm thử liên quan, không chứa toàn bộ nội dung mô tả hành vi và yêu cầu của phiên bản.",
        "Đây là cụm từ nhiễu dịch từ tiếng Anh (Scope or impact of the defect); theo chuẩn ISTQB, thông tin phân loại dùng Severity (mức độ nghiêm trọng) hoặc Priority (mức độ ưu tiên), không phải tên mục chuẩn này.",
        "Tóm tắt lỗi (summary) chỉ nêu ngắn gọn tiêu đề/vấn đề chính ở mức khái quát, không trình bày chi tiết yêu cầu của phiên bản như câu trên.",
        "Theo chuẩn ISTQB / IEEE 829, phần Mô tả lỗi (defect description) trình bày chi tiết vấn đề, kết quả thực tế/kỳ vọng và bối cảnh yêu cầu chức năng (ở đây là thanh toán thẻ American Express bắt buộc có ở phiên bản này)."
      ]
    },
    {
      "id": 10,
      "question": "Trong một báo cáo lỗi, kiểm thử viên đưa ra tuyên bố sau: “Vào lúc này, tôi mong đợi nhận được một thông báo lỗi giải thích lý do từ chối đầu vào không hợp lệ và yêu cầu tôi nhập lại đầu vào hợp lệ. Thay vào đó, hệ thống chấp nhận đầu vào, hiển thị biểu tượng đồng hồ cát từ một đến năm giây, và cuối cùng kết thúc bất thường, đưa ra thông báo 'Loại dữ liệu không mong muốn: 15. Nhấn để tiếp tục'”. Tuyên bố này có thể được tìm thấy trong phần nào dưới đây của báo cáo lỗi?",
      "options": [
        "Mô tả lỗi.",
        "Tác động.",
        "Tóm tắt.",
        "Tiêu chí pass/fail của mục kiểm thử."
      ],
      "correctAnswer": 0,
      "type": "single",
      "image": null,
      "explanation": "Phần Mô tả lỗi ghi lại kết quả mong đợi (expected result) và kết quả thực tế (actual result) kèm diễn biến chi tiết khi thực hiện (chấp nhận dữ liệu sai, treo đồng hồ cát 1–5 giây, kết thúc bất thường và thông báo lỗi cụ thể).",
      "optionExplanations": [
        "Phần Mô tả lỗi ghi lại kết quả mong đợi (expected result) và kết quả thực tế (actual result) kèm diễn biến chi tiết khi thực hiện (chấp nhận dữ liệu sai, treo đồng hồ cát 1–5 giây, kết thúc bất thường và thông báo lỗi cụ thể).",
        "Phần tác động tập trung vào hậu quả/mức độ ảnh hưởng đối với người dùng, nghiệp vụ hoặc hệ thống, không phải nơi ghi chi tiết bước/kết quả thực tế và kỳ vọng như vậy.",
        "Tóm tắt chỉ là câu tiêu đề ngắn gọn tóm lược lỗi, không chứa diễn biến chi tiết từng bước và thông báo hệ thống đầy đủ.",
        "Tiêu chí pass/fail thuộc đặc tả/kết quả của trường hợp kiểm thử, không phải nội dung trình bày diễn biến lỗi trong báo cáo lỗi."
      ]
    },
    {
      "id": 11,
      "question": "Xem xét các tiêu chí thoát sau có thể có trong kế hoạch kiểm thử:\nI. Không có lỗi quan trọng đối với khách hàng.\nII. Tất cả các giao diện giữa các thành phần đã được kiểm thử.\nIII. Bao phủ mã 100% đối với tất cả các đơn vị.\nIV. Tất cả các yêu cầu đã được đáp ứng.\nV. Chức năng hệ thống phù hợp với hệ thống cũ đối với tất cả các quy tắc kinh doanh.\nCâu nào dưới đây là đúng về việc liệu các tiêu chí thoát này có thuộc về kế hoạch kiểm thử chấp nhận hay không?",
      "options": [
        "Chỉ có các câu I, IV và V thuộc về kế hoạch kiểm thử chấp nhận.",
        "Chỉ có các câu I, II và V thuộc về kế hoạch kiểm thử chấp nhận.",
        "Chỉ có câu I thuộc về kế hoạch kiểm thử chấp nhận.",
        "Tất cả các câu đều thuộc về kế hoạch kiểm thử chấp nhận."
      ],
      "correctAnswer": 0,
      "type": "single",
      "image": null,
      "explanation": "Kiểm thử chấp nhận (acceptance testing) đánh giá mức độ sẵn sàng đáp ứng nhu cầu/nghiệp vụ của khách hàng, nên các tiêu chí phù hợp là: không còn lỗi nghiêm trọng cho khách hàng (I), đáp ứng yêu cầu (IV), và khớp quy tắc kinh doanh với hệ thống cũ (V).",
      "optionExplanations": [
        "Kiểm thử chấp nhận (acceptance testing) đánh giá mức độ sẵn sàng đáp ứng nhu cầu/nghiệp vụ của khách hàng, nên các tiêu chí phù hợp là: không còn lỗi nghiêm trọng cho khách hàng (I), đáp ứng yêu cầu (IV), và khớp quy tắc kinh doanh với hệ thống cũ (V).",
        "Sai vì II (kiểm thử giao diện giữa các thành phần) đặc trưng cho kiểm thử tích hợp (integration testing), không phải tiêu chí thoát trọng tâm của kiểm thử chấp nhận.",
        "Sai vì IV và V cũng là các tiêu chí hợp lệ của kiểm thử chấp nhận.",
        "Sai vì II và III (bao phủ mã 100% cho mọi đơn vị) thuộc về kiểm thử thành phần/đơn vị và tích hợp ở mức kỹ thuật/mã nguồn, không phải tiêu chí thoát của kiểm thử chấp nhận."
      ]
    },
    {
      "id": 12,
      "question": "Trong số các nhiệm vụ điển hình của một quản lý kiểm thử, nhiệm vụ nào sau đây đúng?",
      "options": [
        "Thu thập và báo cáo các chỉ số tiến độ kiểm thử.",
        "Phát triển các yêu cầu hệ thống, thiết kế thông số kỹ thuật và mô hình sử dụng.",
        "Giữ các kiểm thử và phạm vi kiểm thử ẩn khỏi các nhà phát triển.",
        "Xử lý tất cả các nhiệm vụ tự động hóa kiểm thử."
      ],
      "correctAnswer": 0,
      "type": "single",
      "image": null,
      "explanation": "Giám sát và báo cáo tiến độ kiểm thử thông qua các chỉ số (test metrics) là nhiệm vụ cốt lõi và điển hình của quản lý kiểm thử (test manager).",
      "optionExplanations": [
        "Giám sát và báo cáo tiến độ kiểm thử thông qua các chỉ số (test metrics) là nhiệm vụ cốt lõi và điển hình của quản lý kiểm thử (test manager).",
        "Việc xây dựng yêu cầu hệ thống, đặc tả thiết kế và mô hình sử dụng thuộc về phân tích yêu cầu/thiết kế hệ thống, không phải nhiệm vụ chính của quản lý kiểm thử.",
        "Giấu phạm vi và kiểm thử khỏi nhà phát triển là hành vi phản tác dụng, cản trở phối hợp và phòng ngừa lỗi sớm.",
        "Tự động hóa kiểm thử thường do kỹ sư kiểm thử/tự động hóa thực hiện, quản lý kiểm thử lập kế hoạch và phân bổ nguồn lực chứ không tự làm toàn bộ."
      ]
    },
    {
      "id": 13,
      "question": "Bạn và các bên liên quan của dự án đã phát triển một danh sách các rủi ro sản phẩm và rủi ro dự án trong giai đoạn lập kế hoạch của dự án. Bạn nên làm gì tiếp theo với danh sách các rủi ro này trong quá trình lập kế hoạch kiểm thử?",
      "options": [
        "Thực hiện đủ các bài kiểm thử cho các rủi ro sản phẩm, dựa trên khả năng xảy ra và tác động của mỗi rủi ro sản phẩm và thực hiện các hành động giảm thiểu cho tất cả các rủi ro dự án.",
        "Lấy các nguồn lực cần thiết để hoàn toàn bao phủ mỗi rủi ro sản phẩm bằng các bài kiểm thử và chuyển trách nhiệm cho các rủi ro dự án cho người quản lý dự án.",
        "Không cần hành động quản lý rủi ro nào nữa trong giai đoạn lập kế hoạch kiểm thử.",
        "Xác định mức độ kiểm thử cần thiết cho các rủi ro sản phẩm và các hành động giảm thiểu và dự phòng cần thiết cho các rủi ro dự án."
      ],
      "correctAnswer": 3,
      "type": "single",
      "image": null,
      "explanation": "Chính xác: xác định mức độ kiểm thử (level of testing) tương ứng cho rủi ro sản phẩm và xây dựng các hành động giảm thiểu (mitigation) lẫn dự phòng (contingency) cho rủi ro dự án.",
      "optionExplanations": [
        "Trong giai đoạn lập kế hoạch kiểm thử, bước tiếp theo sau khi xác định rủi ro là lập kế hoạch xử lý (mức độ kiểm thử, biện pháp giảm thiểu/dự phòng), chứ chưa phải là giai đoạn \"thực hiện\" kiểm thử hay hành động giảm thiểu.",
        "Không phải lúc nào cũng có đủ nguồn lực để bao phủ tuyệt đối mọi rủi ro (cần ưu tiên theo mức độ rủi ro) và quản lý kiểm thử không đơn giản \"đẩy hết\" rủi ro dự án đi mà cần phối hợp lập kế hoạch giảm thiểu/dự phòng.",
        "Sai vì sau khi liệt kê rủi ro, lập kế hoạch kiểm thử bắt buộc phải xác định cách ứng phó với từng loại rủi ro.",
        "Chính xác: xác định mức độ kiểm thử (level of testing) tương ứng cho rủi ro sản phẩm và xây dựng các hành động giảm thiểu (mitigation) lẫn dự phòng (contingency) cho rủi ro dự án."
      ]
    },
    {
      "id": 14,
      "question": "Quản lý kiểm thử cần làm gì khi gặp phải vấn đề về tài nguyên, chẳng hạn như thiếu kiểm thử viên hoặc công cụ kiểm thử không phù hợp?",
      "options": [
        "Chuyển toàn bộ công việc kiểm thử sang nhóm phát triển để họ tự kiểm thử.",
        "Cắt giảm số lượng kiểm thử và chỉ tập trung vào kiểm thử quan trọng nhất.",
        "Đánh giá lại các yêu cầu dự án, điều chỉnh kế hoạch kiểm thử và yêu cầu các nguồn lực bổ sung.",
        "Tiếp tục kế hoạch kiểm thử hiện tại và hy vọng rằng vấn đề sẽ được giải quyết."
      ],
      "correctAnswer": 2,
      "type": "single",
      "image": null,
      "explanation": "Quản lý kiểm thử cần rà soát lại mức độ ưu tiên/yêu cầu, cập nhật kế hoạch kiểm thử cho sát thực tế và đề xuất bổ sung nhân sự/công cụ phù hợp.",
      "optionExplanations": [
        "Đẩy toàn bộ việc kiểm thử cho nhóm phát triển làm mất tính khách quan và không giải quyết triệt để bài toán thiếu hụt nguồn lực/công cụ kiểm thử.",
        "Chỉ cắt giảm số lượng test case một cách đơn lẻ chưa đủ nếu thiếu công cụ phù hợp hoặc thiếu nhân lực kéo dài; cần điều chỉnh kế hoạch tổng thể và làm việc về nguồn lực/phạm vi.",
        "Quản lý kiểm thử cần rà soát lại mức độ ưu tiên/yêu cầu, cập nhật kế hoạch kiểm thử cho sát thực tế và đề xuất bổ sung nhân sự/công cụ phù hợp.",
        "Thụ động chờ đợi mà không cập nhật kế hoạch hay đề xuất giải pháp dễ dẫn đến trễ hạn và bỏ sót rủi ro chất lượng."
      ]
    },
    {
      "id": 15,
      "question": "Nhược điểm của kiểm thử độc lập là gì?",
      "options": [
        "Kiểm thử độc lập có thể tìm thấy nhiều lỗi hơn.",
        "Các nhà phát triển có thể mất trách nhiệm đối với chất lượng.",
        "Kiểm thử viên độc lập có thể quá quen thuộc với hệ thống.",
        "Kiểm thử độc lập có thể tìm thấy cùng một lỗi như các nhà phát triển."
      ],
      "correctAnswer": 1,
      "type": "single",
      "image": null,
      "explanation": "Khi có đội kiểm thử độc lập riêng biệt, lập trình viên dễ sinh tâm lý ỷ lại (\"đã có team test lo\") và giảm trách nhiệm tự đảm bảo chất lượng mã nguồn của mình — đây là nhược điểm điển hình.",
      "optionExplanations": [
        "Tìm thấy nhiều lỗi hơn là ưu điểm/lợi ích của kiểm thử độc lập nhờ góc nhìn khách quan, không phải nhược điểm.",
        "Khi có đội kiểm thử độc lập riêng biệt, lập trình viên dễ sinh tâm lý ỷ lại (\"đã có team test lo\") và giảm trách nhiệm tự đảm bảo chất lượng mã nguồn của mình — đây là nhược điểm điển hình.",
        "Kiểm thử viên độc lập thường ít bị chi phối bởi giả định thiết kế ban đầu hơn người viết mã, không phải vấn đề \"quá quen thuộc\" như người tự viết code.",
        "Việc phát hiện lỗi trùng lặp không phải là nhược điểm mang tính đặc trưng của kiểm thử độc lập."
      ]
    },
    {
      "id": 16,
      "question": "Yếu tố nào dưới đây là một phần quan trọng trong việc quản lý phạm vi kiểm thử?",
      "options": [
        "Chỉ kiểm thử các tính năng có mức độ ưu tiên cao nhất.",
        "Đảm bảo rằng tất cả các tính năng đều được kiểm thử theo cách thủ công.",
        "Tập trung vào việc kiểm thử giao diện người dùng (UI).",
        "Đảm bảo rằng tất cả các yêu cầu của khách hàng đều được kiểm thử."
      ],
      "correctAnswer": 3,
      "type": "single",
      "image": null,
      "explanation": "Quản lý phạm vi kiểm thử đảm bảo phạm vi kiểm thử bao quát đầy đủ các yêu cầu của khách hàng/hệ thống đã được xác định, tránh bỏ sót hoặc làm sai lệch phạm vi.",
      "optionExplanations": [
        "Chỉ kiểm thử tính năng ưu tiên cao nhất là kỹ thuật ưu tiên/cắt giảm khi thiếu nguồn lực, không phải định nghĩa cốt lõi của quản lý phạm vi kiểm thử.",
        "Không có nguyên tắc nào bắt buộc mọi tính năng đều phải kiểm thử thủ công; nhiều phần có thể hoặc nên tự động hóa.",
        "Tập trung riêng vào UI chỉ là một khía cạnh kỹ thuật, không đại diện cho việc quản lý phạm vi kiểm thử.",
        "Quản lý phạm vi kiểm thử đảm bảo phạm vi kiểm thử bao quát đầy đủ các yêu cầu của khách hàng/hệ thống đã được xác định, tránh bỏ sót hoặc làm sai lệch phạm vi."
      ]
    },
    {
      "id": 17,
      "question": "Khi nào quản lý kiểm thử nên đánh giá lại kế hoạch kiểm thử?",
      "options": [
        "Chỉ khi có sự thay đổi lớn trong yêu cầu của khách hàng.",
        "Sau khi phát hiện lỗi trong giai đoạn kiểm thử cuối cùng.",
        "Chỉ khi kiểm thử viên báo cáo gặp khó khăn trong công việc.",
        "Khi có thay đổi trong các yếu tố như thời gian, nguồn lực hoặc phạm vi của dự án."
      ],
      "correctAnswer": 3,
      "type": "single",
      "image": null,
      "explanation": "Kế hoạch kiểm thử là tài liệu sống và cần được điều chỉnh mỗi khi các biến số nền tảng như thời gian (time), nguồn lực (resources) hoặc phạm vi (scope) thay đổi.",
      "optionExplanations": [
        "Quá hẹp; thay đổi về lịch trình, nhân sự, công cụ hoặc phạm vi cũng đòi hỏi phải cập nhật lại kế hoạch kiểm thử.",
        "Chờ đến khi phát hiện lỗi ở giai đoạn cuối mới đánh giá lại kế hoạch là quá muộn để điều chỉnh nguồn lực hay chiến lược hiệu quả.",
        "Khó khăn cá nhân của kiểm thử viên chỉ là một tín hiệu nhỏ, không phải điều kiện duy nhất để rà soát kế hoạch kiểm thử.",
        "Kế hoạch kiểm thử là tài liệu sống và cần được điều chỉnh mỗi khi các biến số nền tảng như thời gian (time), nguồn lực (resources) hoặc phạm vi (scope) thay đổi."
      ]
    },
    {
      "id": 18,
      "question": "Theo từ điển ISTQB, khi gọi ai đó là “Quản lý kiểm thử”, điều đó có nghĩa là gì?",
      "options": [
        "Quản lý kiểm thử lập kế hoạch và kiểm soát các hoạt động kiểm thử.",
        "Quản lý kiểm thử thiết lập các môi trường kiểm thử.",
        "Quản lý kiểm thử tạo một lịch trình thực thi kiểm thử chi tiết.",
        "Quản lý kiểm thử quản lý một nhóm kiểm thử viên cấp dưới."
      ],
      "correctAnswer": 0,
      "type": "single",
      "image": null,
      "explanation": "Theo định nghĩa ISTQB, vai trò quản lý kiểm thử (test manager) tập trung vào việc lập kế hoạch (planning), giám sát và kiểm soát (monitoring and control) các hoạt động kiểm thử.",
      "optionExplanations": [
        "Theo định nghĩa ISTQB, vai trò quản lý kiểm thử (test manager) tập trung vào việc lập kế hoạch (planning), giám sát và kiểm soát (monitoring and control) các hoạt động kiểm thử.",
        "Thiết lập môi trường kiểm thử thường do kỹ sư hệ thống/môi trường hoặc kiểm thử viên kỹ thuật thực hiện.",
        "Lập lịch chạy test chi tiết có thể do trưởng nhóm/kiểm thử viên thực hiện trong quá trình triển khai, không phải định nghĩa cốt lõi của chức danh quản lý kiểm thử.",
        "Không phải lúc nào quản lý kiểm thử cũng chỉ gắn với việc quản lý hành chính một nhóm cấp dưới; trọng tâm chuyên môn theo ISTQB là lập kế hoạch và kiểm soát kiểm thử."
      ]
    },
    {
      "id": 19,
      "question": "Có năm bài kiểm thử cần được thực hiện. Một bài kiểm thử có độ ưu tiên cao đã được lên lịch là bài kiểm thử thứ ba trong chuỗi năm bài, thay vì bài đầu tiên. Yếu tố nào dưới đây không phải là lý do tốt cho việc này?",
      "options": [
        "Tất cả các bài kiểm thử đều có cùng mức độ ưu tiên và đây là trình tự kiểm thử hiệu quả nhất.",
        "Ba bài kiểm thử đầu tiên có cùng mức độ ưu tiên, vì vậy không quan trọng thứ tự chúng được thực hiện.",
        "Các bài kiểm thử đã được lên lịch trước đó có khả năng thành công cao hơn, vì vậy sẽ mất ít thời gian hơn và cung cấp phản hồi nhanh hơn.",
        "Bài kiểm thử ưu tiên cao có sự phụ thuộc logic vào hai bài kiểm thử trước đó."
      ],
      "correctAnswer": 0,
      "type": "single",
      "image": null,
      "explanation": "Mâu thuẫn trực tiếp với giả thiết đề bài (\"Một bài kiểm thử có độ ưu tiên cao đã được lên lịch là bài thứ ba...\"), nên không thể là lý do hợp lý cho tình huống này.",
      "optionExplanations": [
        "Mâu thuẫn trực tiếp với giả thiết đề bài (\"Một bài kiểm thử có độ ưu tiên cao đã được lên lịch là bài thứ ba...\"), nên không thể là lý do hợp lý cho tình huống này.",
        "Nếu ba bài đầu đều nằm trong cùng một nhóm mức độ ưu tiên tương đương, việc sắp xếp thứ tự giữa chúng có thể linh hoạt theo tính thuận tiện thực thi.",
        "Theo đề gốc ISTQB Foundation Level (Chương 5), việc chạy trước các bài kiểm thử có khả năng thành công cao/nhanh gọn có thể giúp xác nhận luồng cơ bản và đưa ra phản hồi sớm trước các trường hợp phức tạp hoặc dễ thất bại hơn.",
        "Nếu bài kiểm thử ưu tiên cao phụ thuộc vào kết quả hoặc dữ liệu/trạng thái tạo ra từ hai bài trước đó thì buộc phải chạy sau hai bài đó."
      ]
    },
    {
      "id": 20,
      "question": "Chỉ số nào dưới đây sẽ hữu ích nhất để theo dõi trong suốt quá trình thực thi kiểm thử?",
      "options": [
        "Số lượng lỗi đã được phát hiện và sửa.",
        "Tỷ lệ phần trăm yêu cầu đã có bài kiểm thử.",
        "Số lượng môi trường kiểm thử còn lại cần cấu hình.",
        "Tỷ lệ phần trăm các bài kiểm thử đã được viết."
      ],
      "correctAnswer": 0,
      "type": "single",
      "image": null,
      "explanation": "Phản ánh trực tiếp tiến độ chạy kiểm thử, tình hình phát sinh lỗi và tốc độ khắc phục lỗi ngay trong giai đoạn thực thi kiểm thử (test execution).",
      "optionExplanations": [
        "Phản ánh trực tiếp tiến độ chạy kiểm thử, tình hình phát sinh lỗi và tốc độ khắc phục lỗi ngay trong giai đoạn thực thi kiểm thử (test execution).",
        "Đo lường độ bao phủ thiết kế test case theo yêu cầu, phù hợp theo dõi ở giai đoạn phân tích/thiết kế kiểm thử hơn là thực thi.",
        "Phản ánh khâu chuẩn bị môi trường trước khi chạy kiểm thử ổn định.",
        "Đo lường tiến độ soạn thảo/viết test case, thuộc giai đoạn chuẩn bị/thiết kế kiểm thử hơn là quá trình thực thi kiểm thử."
      ]
    }
  ]
};
