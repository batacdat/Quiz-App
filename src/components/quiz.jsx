import React, {  useEffect, useState } from "react";
import Results from "./rusults";
const quizData = [
  // ==== HTML (6 câu) ====
  {
    question: "Thẻ HTML nào được dùng để chèn hình ảnh?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    answer: "<img>",
  },
  {
    question: "Thuộc tính nào của thẻ <a> dùng để mở link trong tab mới?",
    options: ["href", "target='_blank'", "rel", "newtab"],
    answer: "target='_blank'",
  },
  {
    question: "HTML5 giới thiệu thẻ nào để định nghĩa nội dung điều hướng?",
    options: ["<section>", "<article>", "<nav>", "<aside>"],
    answer: "<nav>",
  },
  {
    question: "Thẻ nào trong HTML5 được sử dụng để phát video?",
    options: ["<media>", "<video>", "<movie>", "<player>"],
    answer: "<video>",
  },
  {
    question: "Thuộc tính nào của form giúp gửi dữ liệu bằng phương thức POST?",
    options: ["action='post'", "method='post'", "submit='post'", "type='post'"],
    answer: "method='post'",
  },
  {
    question: "HTML có nghĩa là gì?",
    options: [
      "Hyperlinks and Text Markup Language",
      "Hyper Text Markup Language",
      "Home Tool Markup Language",
      "Hyper Transfer Mark Language",
    ],
    answer: "Hyper Text Markup Language",
  },

  // ==== CSS (6 câu) ====
  {
    question: "Thuộc tính CSS nào thay đổi màu chữ?",
    options: ["background-color", "color", "font-color", "text-color"],
    answer: "color",
  },
  {
    question: "Thuộc tính nào để tạo bo góc cho phần tử?",
    options: ["corner-radius", "border-style", "border-radius", "radius"],
    answer: "border-radius",
  },
  {
    question: "Giá trị nào của position giúp phần tử cố định khi cuộn trang?",
    options: ["relative", "absolute", "fixed", "sticky"],
    answer: "fixed",
  },
  {
    question: "CSS Grid dùng thuộc tính nào để định nghĩa hàng/cột?",
    options: ["grid-layout", "grid-template", "grid-template-rows/columns", "grid-area"],
    answer: "grid-template-rows/columns",
  },
  {
    question: "Pseudo-class nào để chọn phần tử khi rê chuột vào?",
    options: [":focus", ":hover", ":checked", ":active"],
    answer: ":hover",
  },
  {
    question: "Trong Flexbox, thuộc tính nào căn giữa theo trục chính?",
    options: ["align-items", "justify-content", "text-align", "align-content"],
    answer: "justify-content",
  },

  // ==== JavaScript (8 câu) ====
  {
    question: "Trong JavaScript, từ khóa nào để khai báo hằng số?",
    options: ["var", "let", "const", "static"],
    answer: "const",
  },
  {
    question: "Kết quả của `typeof NaN` là gì?",
    options: ["'NaN'", "'number'", "'undefined'", "'object'"],
    answer: "'number'",
  },
  {
    question: "Phương thức nào dùng để thêm phần tử vào cuối mảng?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()",
  },
  {
    question: "JavaScript là ngôn ngữ chạy ở đâu?",
    options: ["Trình duyệt và Node.js", "Chỉ trên server", "Chỉ trên client", "Chỉ trong database"],
    answer: "Trình duyệt và Node.js",
  },
  {
    question: "Async/Await trong JS được dùng để làm gì?",
    options: [
      "Xử lý đồng bộ",
      "Xử lý bất đồng bộ dễ đọc hơn",
      "Tạo biến toàn cục",
      "Tăng tốc độ mạng",
    ],
    answer: "Xử lý bất đồng bộ dễ đọc hơn",
  },
  {
    question: "Câu lệnh nào chuyển đổi JSON string thành Object?",
    options: ["JSON.toObject()", "JSON.parse()", "JSON.stringify()", "parse.JSON()"],
    answer: "JSON.parse()",
  },
  {
    question: "Event nào kích hoạt khi người dùng nhấn nút trong form?",
    options: ["change", "submit", "click", "keydown"],
    answer: "submit",
  },
  {
    question: "Kết quả của `[1,2,3] + [4,5]` trong JS là gì?",
    options: ["[1,2,3,4,5]", "'1,2,34,5'", "NaN", "Error"],
    answer: "'1,2,34,5'",
  },

  // ==== React (8 câu) ====
  {
    question: "React được phát triển bởi công ty nào?",
    options: ["Google", "Facebook (Meta)", "Microsoft", "Amazon"],
    answer: "Facebook (Meta)",
  },
  {
    question: "Hook nào trong React được dùng để quản lý state?",
    options: ["useState", "useEffect", "useReducer", "useContext"],
    answer: "useState",
  },
  {
    question: "JSX trong React là gì?",
    options: [
      "Một template engine",
      "Cú pháp mở rộng cho JavaScript để viết UI",
      "Một loại CSS",
      "Một loại database",
    ],
    answer: "Cú pháp mở rộng cho JavaScript để viết UI",
  },
  {
    question: "Hook nào được dùng để xử lý side effects?",
    options: ["useEffect", "useState", "useMemo", "useRef"],
    answer: "useEffect",
  },
  {
    question: "Trong React, props là gì?",
    options: [
      "Trạng thái nội bộ của component",
      "Dữ liệu được truyền từ component cha sang con",
      "Một loại hook",
      "Thư viện quản lý state",
    ],
    answer: "Dữ liệu được truyền từ component cha sang con",
  },
  {
    question: "React sử dụng Virtual DOM để làm gì?",
    options: [
      "Tăng tốc render UI",
      "Thay thế CSS",
      "Lưu trữ dữ liệu",
      "Cải thiện SEO",
    ],
    answer: "Tăng tốc render UI",
  },
  {
    question: "Cách nào đúng để render danh sách trong React?",
    options: [
      "array.forEach()",
      "array.map() với key duy nhất",
      "for loop",
      "while loop",
    ],
    answer: "array.map() với key duy nhất",
  },
  {
    question: "Context API trong React dùng để làm gì?",
    options: [
      "Quản lý route",
      "Quản lý dữ liệu dùng chung giữa các component",
      "Tạo hiệu ứng UI",
      "Tối ưu bundle",
    ],
    answer: "Quản lý dữ liệu dùng chung giữa các component",
  },

  // ==== Thuật toán (6 câu) ====
  {
    question: "Cấu trúc dữ liệu nào hoạt động theo LIFO (Last In First Out)?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: "Stack",
  },
  {
    question: "Độ phức tạp thời gian trung bình của Quick Sort là gì?",
    options: ["O(n)", "O(n log n)", "O(n^2)", "O(log n)"],
    answer: "O(n log n)",
  },
  {
    question: "Tìm kiếm nhị phân yêu cầu dữ liệu phải như thế nào?",
    options: ["Ngẫu nhiên", "Đã sắp xếp", "Liên tục", "Dạng cây"],
    answer: "Đã sắp xếp",
  },
  {
    question: "Thuật toán Dijkstra dùng để làm gì?",
    options: [
      "Sắp xếp mảng",
      "Tìm đường đi ngắn nhất trong đồ thị",
      "Nén dữ liệu",
      "Mã hóa dữ liệu",
    ],
    answer: "Tìm đường đi ngắn nhất trong đồ thị",
  },
  {
    question: "Big O của thuật toán Bubble Sort trong trường hợp xấu nhất là?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(n^2)"],
    answer: "O(n^2)",
  },
  {
    question: "Hash Table thường có độ phức tạp trung bình cho tìm kiếm là?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    answer: "O(1)",
  },

  // ==== TailwindCSS (6 câu) ====
  {
    question: "TailwindCSS là gì?",
    options: [
      "Framework UI dựa trên component",
      "Framework CSS utility-first",
      "CSS preprocessor",
      "Thư viện animation",
    ],
    answer: "Framework CSS utility-first",
  },
  {
    question: "Class nào trong Tailwind dùng để căn giữa theo trục ngang?",
    options: ["text-center", "mx-auto", "items-center", "justify-center"],
    answer: "mx-auto",
  },
  {
    question: "Trong Tailwind, `bg-red-500` có nghĩa là gì?",
    options: [
      "Màu nền đỏ với cường độ 500",
      "Màu chữ đỏ 500",
      "Border đỏ 500",
      "Shadow đỏ",
    ],
    answer: "Màu nền đỏ với cường độ 500",
  },
  {
    question: "Class nào để ẩn phần tử trên mobile nhưng hiện trên desktop?",
    options: ["hidden md:block", "block sm:hidden", "invisible md:visible", "none md:block"],
    answer: "hidden md:block",
  },
  {
    question: "Tailwind hỗ trợ pseudo-class như hover bằng cách nào?",
    options: ["hover:bg-blue-500", "hover-blue-500", "bg-hover-blue", "hover:color-blue"],
    answer: "hover:bg-blue-500",
  },
  {
    question: "File cấu hình mặc định của Tailwind là gì?",
    options: ["tailwind.config.js", "config.tailwind.js", "tw.config.json", "tailwind.json"],
    answer: "tailwind.config.js",
  },
];


const Quiz = () => {
    // dùng useState để lưu lựa chọn của người dùng
    const [optionSelected, setOptionSelected] = useState("");

    // dùng useState để lưu câu trả lời của người dùng
    const [userAnswer, setUserAnswer] = useState(Array.from({ length: quizData.length }));

    // dùng useState để lưu câu hỏi hiện tại
    const [currentQuestion, setCurrentQuestion] = useState(0);

    // dùng useState để kiểm tra quiz đã kết thúc hay chưa
    const [isQuizEnded, setIsQuizEnded] = useState(false);

    //dung useState để lưu điểm số
    const [score, setScore] = useState(0);

    // hàm xử lý khi người dùng chọn 1 đáp án
    const handleSelectedOption = (option, index) => {
        // dùng  để tính điểm khi quiz kết thúc
    if (optionSelected === quizData[currentQuestion].answer) {
        setScore((prev) => prev + 1);
    }
    setOptionSelected(option);
    const newUserAnswer = [...userAnswer];
    newUserAnswer[currentQuestion] = index;
    setUserAnswer(newUserAnswer);
};
// hàm xử lý khi người dùng bấm nút "Tiếp theo"
    const goNextQuestion = () => {
        
        // nếu là câu hỏi cuối cùng thì kết thúc quiz
        if (currentQuestion === quizData.length - 1) {
            setIsQuizEnded(true);
        }
        else {
            setCurrentQuestion((prev) => prev + 1);
        }
    };
// hàm xử lý khi người dùng bấm nút "Quay lại"
    const goPrevQuestion = () => {
        if (currentQuestion > 0) {
            setCurrentQuestion((prev) => prev - 1);
        }         
    };

    const resetQuiz = () => {
        setOptionSelected("");
        setUserAnswer(Array.from({ length: quizData.length }));
        setCurrentQuestion(0);
        setIsQuizEnded(false);
        setScore(0);
    };

    // dùng useEffect để cập nhật lựa chọn khi chuyển câu hỏi mới
useEffect(() => {
    const answer = Number(userAnswer[currentQuestion ]);
    const passOptionSelected = quizData[currentQuestion].options[answer];
    if (answer !== undefined) {
        setOptionSelected(passOptionSelected);
    }
    else {
        setOptionSelected("");
    }
}, [currentQuestion, userAnswer]);


if( isQuizEnded ) {
    return (
        <Results 
        score={score} 
        totalQuestions={quizData.length} 
        resetQuiz={resetQuiz}
        />
    );
}
return (
<div>
    <h2>Câu hỏi {currentQuestion +1 } </h2>
    <p className="question">{quizData[currentQuestion].question}</p>

   {quizData[currentQuestion].options.map((option, index) => (
       <button 
       key={option}
       className={`option ${optionSelected === option ? "selected" : ""}`} 
       disabled={!!optionSelected && optionSelected !== option}
       onClick={() => handleSelectedOption(option, index)}
   >
       {option}
   </button>
   ))}
{
    optionSelected ? (
            optionSelected === quizData[currentQuestion].answer ? (
        <p className="correct-answer">Câu trả lời của bạn chính xác!</p>
    ) :  (
        <p className="incorrect-answer">Câu trả lời của bạn chưa chính xác! </p>
    )
    ) : ( "")}


  
    <div className="nav-buttons">
        <button onClick={goPrevQuestion} disabled={currentQuestion === 0}>Quay lại</button>
        <button onClick={goNextQuestion} disabled={!optionSelected}>
            {currentQuestion === quizData.length - 1 ? "Hoàn thành" : "Tiếp theo"}
            </button>
    </div>
</div>
);

};
export default Quiz;




