import React from "react";
const Results = ({ score, totalQuestions, resetQuiz }) => {
    return (
        <div>
            <h2>Kết quả</h2>
            <p className="result">

            Bạn đã trả lời đúng {score}/{totalQuestions} câu hỏi.
            </p>
            <div className="resultButtonsContainer">
                <button className="result-button">Xem lại</button>
                <button className="result-button" onClick={resetQuiz}>Chơi lại</button>
            </div>

        </div>
    );
};
            
          

export default Results;






